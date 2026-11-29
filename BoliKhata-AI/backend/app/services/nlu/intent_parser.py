import re
from dataclasses import dataclass

from app.services.nlu.normalizer import (
    extract_amount,
    extract_date_hint,
    normalize_transcript,
)

CREDIT_KEYWORDS = (
    "credit", "add", "udhaar", "udhar", "kadan", "baki", "baaki",
    "khata", "likh", "ezhudhu", "pannu", "கடன்", "उधार",
)

REPAYMENT_KEYWORDS = (
    "repay", "repayment", "paid", "pay", "received", "returned",
    "thiruppi", "koduthan", "kuduthan", "kodutha", "jama", "vasool",
    "wapas", "திருப்பி", "जमा",
)

BALANCE_KEYWORDS = (
    "owe", "owes", "balance", "how much", "evlo", "evalo",
    "kitna", "hisab", "meedhi", "மீதி", "कितना",
)

NAME_STOPWORDS = {
    "rupees", "rupee", "roobai", "rupaye", "rs", "inr", "credit",
    "repayment", "paid", "pay", "add", "much", "balance", "today",
    "yesterday", "inniku", "nethu", "aaj", "kal", "kadan", "udhaar",
    "udhar", "hisab", "please", "the", "for", "to", "from",
}


@dataclass
class ParsedIntent:
    intent: str  # ADD_CREDIT | ADD_REPAYMENT | CHECK_BALANCE | UNCLEAR
    normalized_transcript: str
    customer_name: str | None
    transaction_type: str | None  # CREDIT | REPAYMENT | None
    amount: float | None
    date_hint: str | None
    needs_clarification: bool
    clarification_reason: str | None
    clarification_prompt: str | None


def extract_customer_name(text: str, existing_names: list[str]) -> str | None:
    """Match an existing merchant customer or extract via English/Tanglish/Hinglish postpositions."""
    lower = text.lower()
    for name in sorted(existing_names, key=len, reverse=True):
        if re.search(rf"\b{re.escape(name.lower())}\b", lower):
            return name

    patterns = [
        # English prepositions
        r"\bto\s+([A-Za-z]{2,30})\b",
        r"\bfrom\s+([A-Za-z]{2,30})\b",
        r"\bfor\s+([A-Za-z]{2,30})\b",
        r"\bdoes\s+([A-Za-z]{2,30})\s+owe\b",
        # Tanglish postpositions: "Ravi ku 500 kadan", "Ravi kitta 200"
        r"\b([A-Za-z]{2,30})\s+(?:ku|kitta|kitte|oda)\b",
        # Hinglish postpositions: "Ravi ko 500 udhar", "Ravi se 200", "Ravi ka hisab"
        r"\b([A-Za-z]{2,30})\s+(?:ko|se|ka|ki|ke|ne)\b",
        # Leading name: "Ravi paid 200", "Ravi balance evlo"
        r"^([A-Za-z]{2,30})\s+(?:paid|balance|owes|owe|thiruppi|koduthan|wapas)\b",
    ]
    for pat in patterns:
        match = re.search(pat, text, flags=re.IGNORECASE)
        if match:
            candidate = match.group(1).strip()
            if candidate.lower() not in NAME_STOPWORDS:
                return candidate.title()
    return None


def parse_merchant_utterance(
    raw_transcript: str,
    existing_names: list[str],
    confidence: float | None = None,
) -> ParsedIntent:
    """Deterministic multilingual NLU parser with confidence & ambiguity guards."""
    normalized = normalize_transcript(raw_transcript)
    lower = normalized.lower()
    date_hint = extract_date_hint(normalized)

    if confidence is not None and confidence < 0.45:
        return ParsedIntent(
            intent="UNCLEAR",
            normalized_transcript=normalized,
            customer_name=None,
            transaction_type=None,
            amount=None,
            date_hint=date_hint,
            needs_clarification=True,
            clarification_reason="Low speech recognition confidence.",
            clarification_prompt="Sorry, I could not hear that clearly. Please repeat your request.",
        )

    customer_name = extract_customer_name(normalized, existing_names)
    is_balance = any(kw in lower for kw in BALANCE_KEYWORDS)
    is_repayment = any(kw in lower for kw in REPAYMENT_KEYWORDS)
    is_credit = any(kw in lower for kw in CREDIT_KEYWORDS)
    amount = extract_amount(normalized)

    # 0. Business Intelligence (BI) queries (never require an amount)
    if any(
        p in lower
        for p in (
            "pending payment",
            "pending payments",
            "who owes",
            "who has pending",
            "highest outstanding",
            "highest balance",
            "owes the most",
            "owes me the most",
            "unpaid",
            "baaki list",
        )
    ):
        return ParsedIntent(
            intent="LIST_PENDING_PAYMENTS",
            normalized_transcript=normalized,
            customer_name=None,
            transaction_type=None,
            amount=None,
            date_hint=date_hint,
            needs_clarification=False,
            clarification_reason=None,
            clarification_prompt=None,
        )

    if any(p in lower for p in ("cleared", "settled", "paid off", "zero balance", "no balance")):
        return ParsedIntent(
            intent="LIST_CLEARED_CUSTOMERS",
            normalized_transcript=normalized,
            customer_name=None,
            transaction_type=None,
            amount=None,
            date_hint=date_hint,
            needs_clarification=False,
            clarification_reason=None,
            clarification_prompt=None,
        )

    if any(p in lower for p in ("recent transaction", "recent transactions", "last transactions", "transaction history", "show transactions")):
        return ParsedIntent(
            intent="RECENT_TRANSACTIONS",
            normalized_transcript=normalized,
            customer_name=customer_name,
            transaction_type=None,
            amount=None,
            date_hint=date_hint,
            needs_clarification=False,
            clarification_reason=None,
            clarification_prompt=None,
        )

    if amount is None and is_credit and any(p in lower for p in ("how much", "total", "give", "gave", "issued", "today", "yesterday", "inniku", "aaj")):
        return ParsedIntent(
            intent="TOTAL_CREDIT_PERIOD",
            normalized_transcript=normalized,
            customer_name=None,
            transaction_type="CREDIT",
            amount=None,
            date_hint=date_hint,
            needs_clarification=False,
            clarification_reason=None,
            clarification_prompt=None,
        )

    if amount is None and is_repayment and any(p in lower for p in ("how much", "total", "receive", "received", "collected", "today", "yesterday", "inniku", "aaj")):
        return ParsedIntent(
            intent="TOTAL_REPAYMENT_PERIOD",
            normalized_transcript=normalized,
            customer_name=None,
            transaction_type="REPAYMENT",
            amount=None,
            date_hint=date_hint,
            needs_clarification=False,
            clarification_reason=None,
            clarification_prompt=None,
        )

    # 1. Balance inquiry
    if is_balance and not (is_credit and amount is not None) and not (is_repayment and amount is not None):
        if not customer_name:
            return ParsedIntent(
                intent="UNCLEAR",
                normalized_transcript=normalized,
                customer_name=None,
                transaction_type=None,
                amount=None,
                date_hint=date_hint,
                needs_clarification=True,
                clarification_reason="Customer name missing for balance inquiry.",
                clarification_prompt="Which customer's balance would you like to check?",
            )
        return ParsedIntent(
            intent="CHECK_BALANCE",
            normalized_transcript=normalized,
            customer_name=customer_name,
            transaction_type=None,
            amount=None,
            date_hint=date_hint,
            needs_clarification=False,
            clarification_reason=None,
            clarification_prompt=None,
        )

    # 2. Ambiguous or incomplete transaction
    if is_repayment or is_credit:
        tx_type = "REPAYMENT" if is_repayment else "CREDIT"
        if not customer_name and amount is None:
            return ParsedIntent(
                intent="UNCLEAR",
                normalized_transcript=normalized,
                customer_name=None,
                transaction_type=tx_type,
                amount=None,
                date_hint=date_hint,
                needs_clarification=True,
                clarification_reason="Missing customer name and amount.",
                clarification_prompt="Please repeat with both the customer name and the rupee amount.",
            )
        if not customer_name:
            return ParsedIntent(
                intent="UNCLEAR",
                normalized_transcript=normalized,
                customer_name=None,
                transaction_type=tx_type,
                amount=amount,
                date_hint=date_hint,
                needs_clarification=True,
                clarification_reason="Customer name not recognized.",
                clarification_prompt=f"I heard {amount:g} rupees {tx_type.lower()}, but which customer is this for?",
            )
        if amount is None:
            return ParsedIntent(
                intent="UNCLEAR",
                normalized_transcript=normalized,
                customer_name=customer_name,
                transaction_type=tx_type,
                amount=None,
                date_hint=date_hint,
                needs_clarification=True,
                clarification_reason="Amount missing or ambiguous.",
                clarification_prompt=f"I heard {customer_name} for {tx_type.lower()}. What is the exact rupee amount?",
            )

        return ParsedIntent(
            intent="ADD_REPAYMENT" if tx_type == "REPAYMENT" else "ADD_CREDIT",
            normalized_transcript=normalized,
            customer_name=customer_name,
            transaction_type=tx_type,
            amount=amount,
            date_hint=date_hint,
            needs_clarification=False,
            clarification_reason=None,
            clarification_prompt=None,
        )

    # 3. Unclear intent (e.g. amount + name without credit/repayment verb)
    return ParsedIntent(
        intent="UNCLEAR",
        normalized_transcript=normalized,
        customer_name=customer_name,
        transaction_type=None,
        amount=amount,
        date_hint=date_hint,
        needs_clarification=True,
        clarification_reason="Could not determine whether this is credit, repayment, or balance inquiry.",
        clarification_prompt="Please say whether you want to add credit, record a repayment, or check a balance.",
    )
