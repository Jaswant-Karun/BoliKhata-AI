from fastapi import HTTPException, status
from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.customer_repo import CustomerRepository
from app.repositories.transaction_repo import TransactionRepository
from app.schemas.customer import CustomerResponse
from app.schemas.report import LedgerDetailResponse
from app.schemas.transaction import TransactionResponse


class LedgerService:
    def __init__(self, db: AsyncDatabase):
        self.customers = CustomerRepository(db)
        self.transactions = TransactionRepository(db)

    async def list_ledger(self, merchant_id: str) -> list[dict]:
        return await self.customers.list_for_merchant(merchant_id)

    async def get_customer_ledger(
        self, merchant_id: str, customer_id: str
    ) -> LedgerDetailResponse:
        customer = await self.customers.get_by_id(merchant_id, customer_id)
        if not customer:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found."
            )
        txs = await self.transactions.list_for_merchant(
            merchant_id, customer_id=customer_id, limit=100
        )
        return LedgerDetailResponse(
            customer=CustomerResponse(**customer),
            transactions=[TransactionResponse(**t) for t in txs],
        )
