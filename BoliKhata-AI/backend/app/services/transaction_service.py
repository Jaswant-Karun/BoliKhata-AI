from datetime import datetime

from fastapi import HTTPException, status
from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.audit_repo import AuditRepository
from app.repositories.customer_repo import CustomerRepository
from app.repositories.transaction_repo import TransactionRepository
from app.schemas.transaction import (
    TransactionConfirmRequest,
    TransactionConfirmResponse,
    TransactionPreviewRequest,
    TransactionPreviewResponse,
    TransactionResponse,
    TransactionReversalRequest,
)


class TransactionService:
    def __init__(self, db: AsyncDatabase):
        self.customers = CustomerRepository(db)
        self.transactions = TransactionRepository(db)
        self.audit = AuditRepository(db)

    async def _resolve_customer(
        self, merchant_id: str, customer_id: str | None, customer_name: str | None
    ) -> dict | None:
        if customer_id:
            customer = await self.customers.get_by_id(merchant_id, customer_id)
            if not customer:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found."
                )
            return customer
        if customer_name:
            return await self.customers.get_by_name(merchant_id, customer_name)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Either customer_id or customer_name is required.",
        )

    async def preview(
        self, merchant_id: str, payload: TransactionPreviewRequest
    ) -> TransactionPreviewResponse:
        amount = round(payload.amount, 2)
        customer = await self._resolve_customer(
            merchant_id, payload.customer_id, payload.customer_name
        )

        if payload.transaction_type == "REPAYMENT":
            if not customer:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Cannot record repayment for an unknown customer.",
                )
            if amount > customer["outstanding_balance"]:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Repayment of ₹{amount:g} exceeds outstanding balance of ₹{customer['outstanding_balance']:g}.",
                )
            projected = round(customer["outstanding_balance"] - amount, 2)
            return TransactionPreviewResponse(
                valid=True,
                customer_id=customer["customer_id"],
                customer_name=customer["name"],
                will_create_customer=False,
                transaction_type="REPAYMENT",
                amount=amount,
                current_balance=customer["outstanding_balance"],
                projected_balance=projected,
                confirmation_prompt=f"Confirm repayment of {amount:g} rupees from {customer['name']}? New balance will be {projected:g} rupees.",
            )

        current = customer["outstanding_balance"] if customer else 0.0
        name = customer["name"] if customer else (payload.customer_name or "").strip()
        projected = round(current + amount, 2)
        return TransactionPreviewResponse(
            valid=True,
            customer_id=customer["customer_id"] if customer else None,
            customer_name=name,
            will_create_customer=customer is None,
            transaction_type="CREDIT",
            amount=amount,
            current_balance=current,
            projected_balance=projected,
            confirmation_prompt=f"Confirm adding {amount:g} rupees credit to {name}? New balance will be {projected:g} rupees.",
        )

    async def confirm(
        self, merchant_id: str, payload: TransactionConfirmRequest
    ) -> TransactionConfirmResponse:
        existing_tx = await self.transactions.find_by_idempotency_key(
            merchant_id, payload.idempotency_key
        )
        if existing_tx:
            cust = await self.customers.get_by_id(merchant_id, existing_tx["customer_id"])
            balance = cust["outstanding_balance"] if cust else 0.0
            return TransactionConfirmResponse(
                transaction=TransactionResponse(**existing_tx),
                customer_balance=balance,
                idempotent_replay=True,
                spoken_confirmation=f"Already recorded {existing_tx['amount']:g} rupees for {existing_tx['customer_name']}.",
            )

        amount = round(payload.amount, 2)
        customer = await self._resolve_customer(
            merchant_id, payload.customer_id, payload.customer_name
        )

        if payload.transaction_type == "CREDIT":
            if not customer:
                if not payload.customer_name:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail="Customer name is required to create a new customer.",
                    )
                customer = await self.customers.create(merchant_id, payload.customer_name)

            updated_customer = await self.customers.apply_credit_atomic(
                merchant_id, customer["customer_id"], amount
            )
        else:
            if not customer:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Cannot record repayment for an unknown customer.",
                )
            updated_customer = await self.customers.apply_repayment_atomic(
                merchant_id, customer["customer_id"], amount
            )
            if not updated_customer:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Repayment exceeds customer's outstanding credit balance.",
                )

        tx_doc = await self.transactions.create(
            merchant_id=merchant_id,
            customer_id=updated_customer["customer_id"],
            customer_name=updated_customer["name"],
            transaction_type=payload.transaction_type,
            amount=amount,
            description=payload.description,
            idempotency_key=payload.idempotency_key,
        )

        await self.audit.log(
            merchant_id,
            "TRANSACTION_CONFIRMED",
            "transaction",
            tx_doc["transaction_id"],
            {
                "customer_id": updated_customer["customer_id"],
                "transaction_type": payload.transaction_type,
                "amount": amount,
                "new_balance": updated_customer["outstanding_balance"],
            },
        )

        spoken = (
            f"Saved {amount:g} rupees {payload.transaction_type.lower()} for "
            f"{updated_customer['name']}. Updated balance is {updated_customer['outstanding_balance']:g} rupees."
        )
        await self.audit.record_notification(merchant_id, "VOICE", spoken, "SENT")

        return TransactionConfirmResponse(
            transaction=TransactionResponse(**tx_doc),
            customer_balance=updated_customer["outstanding_balance"],
            idempotent_replay=False,
            spoken_confirmation=spoken,
        )

    async def reverse_transaction(
        self, merchant_id: str, transaction_id: str, payload: TransactionReversalRequest
    ) -> TransactionConfirmResponse:
        # Idempotency check on reversal
        existing_reversal = await self.transactions.find_by_idempotency_key(
            merchant_id, payload.idempotency_key
        )
        if existing_reversal:
            cust = await self.customers.get_by_id(
                merchant_id, existing_reversal["customer_id"]
            )
            return TransactionConfirmResponse(
                transaction=TransactionResponse(**existing_reversal),
                customer_balance=cust["outstanding_balance"] if cust else 0.0,
                idempotent_replay=True,
                spoken_confirmation="Reversal already processed.",
            )

        orig = await self.transactions.find_by_id(merchant_id, transaction_id)
        if not orig:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Transaction not found."
            )
        if orig.get("is_reversal"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot reverse a reversal entry.",
            )
        if orig.get("reversed_by_transaction_id"):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This transaction has already been reversed.",
            )

        amount = orig["amount"]
        offset_type = "REPAYMENT" if orig["transaction_type"] == "CREDIT" else "CREDIT"

        if offset_type == "REPAYMENT":
            updated_customer = await self.customers.apply_repayment_atomic(
                merchant_id, orig["customer_id"], amount
            )
            if not updated_customer:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Cannot reverse credit because customer's remaining balance is lower than the credit amount.",
                )
        else:
            updated_customer = await self.customers.apply_credit_atomic(
                merchant_id, orig["customer_id"], amount
            )

        reversal_tx = await self.transactions.create(
            merchant_id=merchant_id,
            customer_id=orig["customer_id"],
            customer_name=orig["customer_name"],
            transaction_type=offset_type,
            amount=amount,
            description=f"Reversal of {orig['transaction_id']}: {payload.reason.strip()}",
            idempotency_key=payload.idempotency_key,
            is_reversal=True,
            reverses_transaction_id=orig["transaction_id"],
        )
        await self.transactions.mark_reversed(
            merchant_id, orig["transaction_id"], reversal_tx["transaction_id"]
        )
        await self.audit.log(
            merchant_id,
            "TRANSACTION_REVERSED",
            "transaction",
            orig["transaction_id"],
            {
                "reversal_transaction_id": reversal_tx["transaction_id"],
                "reason": payload.reason.strip(),
                "new_balance": updated_customer["outstanding_balance"],
            },
        )

        return TransactionConfirmResponse(
            transaction=TransactionResponse(**reversal_tx),
            customer_balance=updated_customer["outstanding_balance"],
            idempotent_replay=False,
            spoken_confirmation=f"Reversed {orig['transaction_type'].lower()} of {amount:g} rupees for {orig['customer_name']}.",
        )

    async def list_transactions(
        self,
        merchant_id: str,
        customer_id: str | None = None,
        transaction_type: str | None = None,
        start_date: datetime | None = None,
        end_date: datetime | None = None,
        search_text: str | None = None,
        limit: int = 50,
    ) -> list[dict]:
        return await self.transactions.list_for_merchant(
            merchant_id, customer_id, transaction_type, start_date, end_date, search_text, limit
        )
