import re

from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.customer_repo import CustomerRepository
from app.schemas.voice import VoiceInterpretRequest, VoiceInterpretResponse

CREDIT_KEYWORDS = ("credit", "add", "udhaar", "udhar", "kadan", "baki", "give", "gave")
REPAYMENT_KEYWORDS = ("repay", "repayment", "paid", "pay", "received", "returned", "thiruppi", "koduthan")
BALANCE_KEYWORDS = ("owe", "owes", "balance", "how much", "evlo", "total", "kitna")


def _extract_amount(text: str) -> float | None:
    matches = re.findall(r"\b(\d+(?:\.\d{1,2})?)\b", text)
    if len(matches) != 1:
        # Never guess if zero or multiple ambiguous numbers appear
        return None
    val = float(matches[0])
    return val if val > 0 else None


def _extract_customer_name(text: str, existing_names: list[str]) -> str | None:
    lower = text.lower()
    # 1. Prefer matching an existing merchant customer name
    for name in sorted(existing_names, key=len, reverse=True):
        if re.search(rf"\b{re.escape(name.lower())}\b", lower):
            return name

    # 2. Pattern-based extraction for new customer names (English & Tanglish)
    patterns = [
        r"\bto\s+([A-Za-z]{2,30})\b",
        r"\bfrom\s+([A-Za-z]{2,30})\b",
        r"\bfor\s+([A-Za-z]{2,30})\b",
        r"\bdoes\s+([A-Za-z]{2,30})\s+owe\b",
        r"^([A-Za-z]{2,30})\s+(?:paid|ku|balance|owes|owe)\b",
    ]
    stopwords = {"rupees", "rs", "inr", "credit", "repayment", "add", "much", "balance"}
    for pat in patterns:
        match = re.search(pat, text, flags=re.IGNORECASE)
        if match:
            candidate = match.group(1).strip()
            if candidate.lower() not in stopwords:
                return candidate.title()
    return None


class VoiceService:
    """Read/parse-only voice intent interpreter. Never modifies MongoDB balances directly."""

    def __init__(self, db: AsyncDatabase):
        self.customers = CustomerRepository(db)

    async def interpret(
        self, merchant_id: str, payload: VoiceInterpretRequest
    ) -> VoiceInterpretResponse:
        transcript = payload.transcript.strip()
        lower = transcript.lower()

        if payload.confidence is not None and payload.confidence < 0.45:
            return VoiceInterpretResponse(
                intent="UNCLEAR",
                transcript=transcript,
                language=payload.language,
                needs_clarification=True,
                clarification_reason="Low speech recognition confidence.",
                spoken_response="Sorry, I could not hear that clearly. Please repeat your request.",
            )

        merchant_customers = await self.customers.list_for_merchant(merchant_id)
        existing_names = [c["name"] for c in merchant_customers]
        customer_name = _extract_customer_name(transcript, existing_names)
        matched_customer = (
            await self.customers.get_by_name(merchant_id, customer_name)
            if customer_name
            else None
        )

        # Balance inquiry
        if any(kw in lower for kw in BALANCE_KEYWORDS):
            if not customer_name:
                return VoiceInterpretResponse(
                    intent="UNCLEAR",
                    transcript=transcript,
                    language=payload.language,
                    needs_clarification=True,
                    clarification_reason="Customer name not recognized.",
                    spoken_response="Which customer's balance would you like to check?",
                )
            if not matched_customer:
                return VoiceInterpretResponse(
                    intent="CHECK_BALANCE",
                    transcript=transcript,
                    language=payload.language,
                    customer_name=customer_name,
                    outstanding_balance=0.0,
                    spoken_response=f"I could not find {customer_name} in your ledger.",
                )
            bal = matched_customer["outstanding_balance"]
            return VoiceInterpretResponse(
                intent="CHECK_BALANCE",
                transcript=transcript,
                language=payload.language,
                customer_id=matched_customer["customer_id"],
                customer_name=matched_customer["name"],
                outstanding_balance=bal,
                spoken_response=f"{matched_customer['name']} currently owes {bal:g} rupees.",
            )

        # Transaction intent (CREDIT or REPAYMENT)
        is_repayment = any(kw in lower for kw in REPAYMENT_KEYWORDS)
        is_credit = any(kw in lower for kw in CREDIT_KEYWORDS)
        amount = _extract_amount(transcript)

        if (is_credit or is_repayment) and (amount is None or not customer_name):
            return VoiceInterpretResponse(
                intent="UNCLEAR",
                transcript=transcript,
                language=payload.language,
                customer_name=customer_name,
                amount=amount,
                needs_clarification=True,
                clarification_reason="Missing or ambiguous customer name or amount.",
                spoken_response="Please repeat clearly with both the customer name and the exact rupee amount.",
            )

        if is_repayment and amount is not None and customer_name:
            return VoiceInterpretResponse(
                intent="ADD_REPAYMENT",
                transcript=transcript,
                language=payload.language,
                customer_id=matched_customer["customer_id"] if matched_customer else None,
                customer_name=matched_customer["name"] if matched_customer else customer_name,
                transaction_type="REPAYMENT",
                amount=amount,
                confirmation_prompt=f"Confirm repayment of {amount:g} rupees from {customer_name}?",
                spoken_response=f"I heard a repayment of {amount:g} rupees from {customer_name}. Please confirm to save.",
            )

        if is_credit and amount is not None and customer_name:
            return VoiceInterpretResponse(
                intent="ADD_CREDIT",
                transcript=transcript,
                language=payload.language,
                customer_id=matched_customer["customer_id"] if matched_customer else None,
                customer_name=matched_customer["name"] if matched_customer else customer_name,
                transaction_type="CREDIT",
                amount=amount,
                confirmation_prompt=f"Confirm adding {amount:g} rupees credit to {customer_name}?",
                spoken_response=f"I heard {amount:g} rupees credit for {customer_name}. Please confirm to save.",
            )

        return VoiceInterpretResponse(
            intent="UNCLEAR",
            transcript=transcript,
            language=payload.language,
            needs_clarification=True,
            clarification_reason="Could not determine transaction intent.",
            spoken_response="Sorry, I did not understand. Try saying: Add 500 rupees credit to Ravi.",
        )
