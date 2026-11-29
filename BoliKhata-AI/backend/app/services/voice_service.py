from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.customer_repo import CustomerRepository
from app.schemas.voice import VoiceInterpretRequest, VoiceInterpretResponse
from app.services.nlu.intent_parser import parse_merchant_utterance


class VoiceService:
    """Read/parse-only voice intent interpreter. Never modifies MongoDB balances directly."""

    def __init__(self, db: AsyncDatabase):
        self.customers = CustomerRepository(db)

    async def interpret(
        self, merchant_id: str, payload: VoiceInterpretRequest
    ) -> VoiceInterpretResponse:
        transcript = payload.transcript.strip()
        merchant_customers = await self.customers.list_for_merchant(merchant_id)
        existing_names = [c["name"] for c in merchant_customers]

        parsed = parse_merchant_utterance(
            raw_transcript=transcript,
            existing_names=existing_names,
            confidence=payload.confidence,
        )

        if parsed.needs_clarification or parsed.intent == "UNCLEAR":
            return VoiceInterpretResponse(
                intent="UNCLEAR",
                transcript=transcript,
                normalized_transcript=parsed.normalized_transcript,
                language=payload.language,
                customer_name=parsed.customer_name,
                transaction_type=parsed.transaction_type,  # type: ignore[arg-type]
                amount=parsed.amount,
                date_hint=parsed.date_hint,
                needs_clarification=True,
                clarification_reason=parsed.clarification_reason,
                spoken_response=parsed.clarification_prompt
                or "Sorry, I did not understand. Please repeat.",
            )

        matched_customer = (
            await self.customers.get_by_name(merchant_id, parsed.customer_name)
            if parsed.customer_name
            else None
        )

        if parsed.intent == "CHECK_BALANCE":
            if not matched_customer:
                return VoiceInterpretResponse(
                    intent="CHECK_BALANCE",
                    transcript=transcript,
                    normalized_transcript=parsed.normalized_transcript,
                    language=payload.language,
                    customer_name=parsed.customer_name,
                    outstanding_balance=0.0,
                    date_hint=parsed.date_hint,
                    spoken_response=f"I could not find {parsed.customer_name} in your ledger.",
                )
            bal = matched_customer["outstanding_balance"]
            return VoiceInterpretResponse(
                intent="CHECK_BALANCE",
                transcript=transcript,
                normalized_transcript=parsed.normalized_transcript,
                language=payload.language,
                customer_id=matched_customer["customer_id"],
                customer_name=matched_customer["name"],
                outstanding_balance=bal,
                date_hint=parsed.date_hint,
                spoken_response=f"{matched_customer['name']} currently owes {bal:g} rupees.",
            )

        # ADD_CREDIT or ADD_REPAYMENT
        assert parsed.amount is not None
        assert parsed.customer_name is not None
        assert parsed.transaction_type is not None

        resolved_name = (
            matched_customer["name"] if matched_customer else parsed.customer_name
        )
        action_word = (
            "repayment from" if parsed.transaction_type == "REPAYMENT" else "credit to"
        )
        prompt = f"Confirm {parsed.amount:g} rupees {action_word} {resolved_name}?"
        spoken = f"I heard {parsed.amount:g} rupees {action_word} {resolved_name}. Please confirm to save."

        return VoiceInterpretResponse(
            intent=parsed.intent,  # type: ignore[arg-type]
            transcript=transcript,
            normalized_transcript=parsed.normalized_transcript,
            language=payload.language,
            customer_id=matched_customer["customer_id"] if matched_customer else None,
            customer_name=resolved_name,
            transaction_type=parsed.transaction_type,  # type: ignore[arg-type]
            amount=parsed.amount,
            date_hint=parsed.date_hint,
            confirmation_prompt=prompt,
            spoken_response=spoken,
        )
