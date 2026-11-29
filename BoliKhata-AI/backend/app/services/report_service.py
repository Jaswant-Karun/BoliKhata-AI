from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.customer_repo import CustomerRepository
from app.repositories.transaction_repo import TransactionRepository
from app.schemas.report import BusinessSummaryResponse
from app.schemas.transaction import TransactionResponse


class ReportService:
    def __init__(self, db: AsyncDatabase):
        self.customers = CustomerRepository(db)
        self.transactions = TransactionRepository(db)

    async def get_summary(self, merchant_id: str) -> BusinessSummaryResponse:
        customers = await self.customers.list_for_merchant(merchant_id)
        recent = await self.transactions.list_for_merchant(merchant_id, limit=10)
        total_tx = await self.transactions.col.count_documents({"merchant_id": merchant_id})

        return BusinessSummaryResponse(
            total_outstanding_credit=round(sum(c["outstanding_balance"] for c in customers), 2),
            total_repaid=round(sum(c["total_repaid"] for c in customers), 2),
            total_credit_issued=round(sum(c["total_credit"] for c in customers), 2),
            customer_count=len(customers),
            transaction_count=total_tx,
            recent_transactions=[TransactionResponse(**t) for t in recent],
        )
