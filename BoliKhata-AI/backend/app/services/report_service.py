import csv
from datetime import datetime, time, timedelta, timezone
import io

from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.customer_repo import CustomerRepository
from app.repositories.transaction_repo import TransactionRepository
from app.schemas.report import BusinessSummaryResponse, PeriodSummary
from app.schemas.transaction import TransactionResponse


def _compute_period(txs: list[dict], since: datetime) -> PeriodSummary:
    filtered = []
    for t in txs:
        dt = t["transaction_date"]
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        if dt >= since:
            filtered.append(t)

    credit_total = round(
        sum(t["amount"] for t in filtered if t["transaction_type"] == "CREDIT"), 2
    )
    repayment_total = round(
        sum(t["amount"] for t in filtered if t["transaction_type"] == "REPAYMENT"), 2
    )
    return PeriodSummary(
        credit_total=credit_total,
        repayment_total=repayment_total,
        transaction_count=len(filtered),
    )


class ReportService:
    def __init__(self, db: AsyncDatabase):
        self.customers = CustomerRepository(db)
        self.transactions = TransactionRepository(db)

    async def get_summary(self, merchant_id: str) -> BusinessSummaryResponse:
        customers = await self.customers.list_for_merchant(merchant_id)
        all_txs = await self.transactions.list_for_merchant(merchant_id, limit=500)
        total_tx = await self.transactions.col.count_documents({"merchant_id": merchant_id})

        now = datetime.now(timezone.utc)
        today_start = datetime.combine(now.date(), time.min, tzinfo=timezone.utc)
        week_start = today_start - timedelta(days=6)

        return BusinessSummaryResponse(
            total_outstanding_credit=round(
                sum(c["outstanding_balance"] for c in customers), 2
            ),
            total_repaid=round(sum(c["total_repaid"] for c in customers), 2),
            total_credit_issued=round(sum(c["total_credit"] for c in customers), 2),
            customer_count=len(customers),
            transaction_count=total_tx,
            daily_summary=_compute_period(all_txs, today_start),
            weekly_summary=_compute_period(all_txs, week_start),
            recent_transactions=[TransactionResponse(**t) for t in all_txs[:10]],
        )

    async def export_csv(self, merchant_id: str) -> str:
        txs = await self.transactions.list_for_merchant(merchant_id, limit=500)
        output = io.StringIO()
        writer = csv.writer(output)
        writer.writerow(
            [
                "transaction_id",
                "transaction_date",
                "customer_name",
                "transaction_type",
                "amount_inr",
                "description",
                "is_reversal",
            ]
        )
        for t in txs:
            writer.writerow(
                [
                    t["transaction_id"],
                    t["transaction_date"].isoformat(),
                    t["customer_name"],
                    t["transaction_type"],
                    f"{t['amount']:.2f}",
                    t["description"],
                    bool(t.get("is_reversal", False)),
                ]
            )
        return output.getvalue()
