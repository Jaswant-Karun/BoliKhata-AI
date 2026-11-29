from datetime import date, datetime, time, timezone

from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.customer_repo import CustomerRepository
from app.repositories.transaction_repo import TransactionRepository
from app.schemas.voice import VoiceInterpretRequest, VoiceInterpretResponse
from app.services.nlu.intent_parser import parse_merchant_utterance


def _date_bounds(date_hint: str | None) -> tuple[datetime | None, datetime | None, str]:
    if not date_hint:
        return None, None, "overall"
    d = date.fromisoformat(date_hint)
    start = datetime.combine(d, time.min, tzinfo=timezone.utc)
    end = datetime.combine(d, time.max, tzinfo=timezone.utc)
    label = "today" if d == datetime.now(timezone.utc).date() else date_hint
    return start, end, label


class VoiceService:
    """Read/parse-only voice intent & BI query service. Never modifies MongoDB balances directly."""

    def __init__(self, db: AsyncDatabase):
        self.customers = CustomerRepository(db)
        self.transactions = TransactionRepository(db)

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

        # BI Query 1: Who has pending payments / highest outstanding balance?
        if parsed.intent == "LIST_PENDING_PAYMENTS":
            pending = sorted(
                [c for c in merchant_customers if c["outstanding_balance"] > 0],
                key=lambda c: c["outstanding_balance"],
                reverse=True,
            )
            total_due = round(sum(c["outstanding_balance"] for c in pending), 2)
            if not pending:
                spoken = "You have no pending payments right now."
            else:
                names = ", ".join(
                    f"{c['name']} ({c['outstanding_balance']:g} rupees)" for c in pending[:5]
                )
                spoken = f"{len(pending)} customer(s) have pending payments totaling {total_due:g} rupees: {names}."
            return VoiceInterpretResponse(
                intent="LIST_PENDING_PAYMENTS",
                transcript=transcript,
                normalized_transcript=parsed.normalized_transcript,
                language=payload.language,
                query_result={
                    "kind": "customer_list",
                    "title": "Pending Payments",
                    "total_amount": total_due,
                    "count": len(pending),
                    "customers": [
                        {"name": c["name"], "balance": c["outstanding_balance"]}
                        for c in pending
                    ],
                },
                spoken_response=spoken,
            )

        # BI Query 2: Which customers have cleared their balances?
        if parsed.intent == "LIST_CLEARED_CUSTOMERS":
            cleared = [
                c
                for c in merchant_customers
                if c["outstanding_balance"] == 0 and c["total_credit"] > 0
            ]
            if not cleared:
                spoken = "No customers have cleared credit balances yet."
            else:
                names = ", ".join(c["name"] for c in cleared[:6])
                spoken = f"{len(cleared)} customer(s) have cleared their balances: {names}."
            return VoiceInterpretResponse(
                intent="LIST_CLEARED_CUSTOMERS",
                transcript=transcript,
                normalized_transcript=parsed.normalized_transcript,
                language=payload.language,
                query_result={
                    "kind": "customer_list",
                    "title": "Cleared Balances",
                    "total_amount": 0.0,
                    "count": len(cleared),
                    "customers": [
                        {"name": c["name"], "balance": 0.0} for c in cleared
                    ],
                },
                spoken_response=spoken,
            )

        # BI Query 3 & 4: Total credit or repayment in period (e.g. today)
        if parsed.intent in ("TOTAL_CREDIT_PERIOD", "TOTAL_REPAYMENT_PERIOD"):
            tx_type = "CREDIT" if parsed.intent == "TOTAL_CREDIT_PERIOD" else "REPAYMENT"
            start, end, period_label = _date_bounds(parsed.date_hint)
            txs = await self.transactions.list_for_merchant(
                merchant_id,
                transaction_type=tx_type,
                start_date=start,
                end_date=end,
                limit=200,
            )
            total = round(sum(t["amount"] for t in txs), 2)
            label_word = "credit" if tx_type == "CREDIT" else "repayments"
            spoken = (
                f"You recorded {total:g} rupees in {label_word} {period_label} across {len(txs)} transaction(s)."
                if txs
                else f"No {label_word} were recorded {period_label}."
            )
            return VoiceInterpretResponse(
                intent=parsed.intent,  # type: ignore[arg-type]
                transcript=transcript,
                normalized_transcript=parsed.normalized_transcript,
                language=payload.language,
                date_hint=parsed.date_hint,
                query_result={
                    "kind": "period_total",
                    "title": f"Total {label_word.title()} ({period_label})",
                    "total_amount": total,
                    "count": len(txs),
                },
                spoken_response=spoken,
            )

        # BI Query 5: Show my recent transactions
        if parsed.intent == "RECENT_TRANSACTIONS":
            txs = await self.transactions.list_for_merchant(merchant_id, limit=5)
            if not txs:
                spoken = "You have no recent transactions yet."
            else:
                latest = txs[0]
                spoken = (
                    f"You have {len(txs)} recent transaction(s). "
                    f"Latest: {latest['transaction_type'].lower()} of {latest['amount']:g} rupees for {latest['customer_name']}."
                )
            return VoiceInterpretResponse(
                intent="RECENT_TRANSACTIONS",
                transcript=transcript,
                normalized_transcript=parsed.normalized_transcript,
                language=payload.language,
                query_result={
                    "kind": "recent_transactions",
                    "title": "Recent Transactions",
                    "count": len(txs),
                    "transactions": [
                        {
                            "transaction_id": t["transaction_id"],
                            "customer_name": t["customer_name"],
                            "transaction_type": t["transaction_type"],
                            "amount": t["amount"],
                        }
                        for t in txs
                    ],
                },
                spoken_response=spoken,
            )

        matched_customer = (
            await self.customers.get_by_name(merchant_id, parsed.customer_name)
            if parsed.customer_name
            else None
        )

        # BI Query 6: How much does Ravi owe?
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
                query_result={
                    "kind": "customer_balance",
                    "title": f"{matched_customer['name']}'s Balance",
                    "total_credit": matched_customer["total_credit"],
                    "total_repaid": matched_customer["total_repaid"],
                    "outstanding_balance": bal,
                },
                spoken_response=f"{matched_customer['name']} currently owes {bal:g} rupees.",
            )

        # Transaction Intents: ADD_CREDIT or ADD_REPAYMENT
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
