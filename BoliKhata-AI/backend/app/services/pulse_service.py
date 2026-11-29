from datetime import datetime, time, timedelta, timezone

from pydantic import BaseModel
from pymongo import DESCENDING
from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.customer_repo import CustomerRepository
from app.repositories.transaction_repo import TransactionRepository


class PulseInsight(BaseModel):
    id: str
    severity: str  # "info" | "positive" | "warning"
    title: str
    explanation: str
    supporting_metric: str


class DuplicateCandidate(BaseModel):
    customer_name: str
    transaction_type: str
    amount: float
    first_transaction_id: str
    second_transaction_id: str
    minutes_apart: float


class BusinessPulseResponse(BaseModel):
    today_credit: float
    today_repaid: float
    yesterday_repaid: float
    total_outstanding: float
    pending_customers_count: int
    disputed_receipts_count: int
    pending_ack_count: int
    insights: list[PulseInsight]
    duplicate_candidates: list[DuplicateCandidate]


def _ensure_utc(dt: datetime) -> datetime:
    return dt.replace(tzinfo=timezone.utc) if dt.tzinfo is None else dt


class BusinessPulseService:
    """Deterministic, transaction-backed explainable business insights."""

    def __init__(self, db: AsyncDatabase):
        self.db = db
        self.customers = CustomerRepository(db)
        self.transactions = TransactionRepository(db)

    async def get_pulse(self, merchant_id: str) -> BusinessPulseResponse:
        now = datetime.now(timezone.utc)
        today_start = datetime.combine(now.date(), time.min, tzinfo=timezone.utc)
        yesterday_start = today_start - timedelta(days=1)

        customers = await self.customers.list_for_merchant(merchant_id)
        txs = await self.transactions.list_for_merchant(merchant_id, limit=200)
        receipts = await self.db.receipt_records.find(
            {"merchant_id": merchant_id}, {"_id": 0}
        ).to_list(length=300)

        today_credit = 0.0
        today_repaid = 0.0
        yesterday_repaid = 0.0
        customer_today_net: dict[str, float] = {}

        for t in txs:
            if t.get("reversed_by_transaction_id") or t.get("is_reversal"):
                continue
            dt = _ensure_utc(t["transaction_date"])
            amt = float(t["amount"])
            if dt >= today_start:
                if t["transaction_type"] == "CREDIT":
                    today_credit += amt
                    customer_today_net[t["customer_name"]] = (
                        customer_today_net.get(t["customer_name"], 0.0) + amt
                    )
                else:
                    today_repaid += amt
                    customer_today_net[t["customer_name"]] = (
                        customer_today_net.get(t["customer_name"], 0.0) - amt
                    )
            elif yesterday_start <= dt < today_start and t["transaction_type"] == "REPAYMENT":
                yesterday_repaid += amt

        pending = [c for c in customers if c["outstanding_balance"] > 0]
        total_outstanding = round(sum(c["outstanding_balance"] for c in pending), 2)
        disputed_count = sum(1 for r in receipts if r.get("status") == "DISPUTED")
        pending_ack_count = sum(1 for r in receipts if r.get("status") == "AWAITING_ACK")

        # Detect possible duplicate pairs (same customer, type, amount within 15 minutes)
        non_rev = [
            t for t in txs if not t.get("reversed_by_transaction_id") and not t.get("is_reversal")
        ]
        non_rev.sort(key=lambda x: _ensure_utc(x["transaction_date"]), reverse=True)
        duplicates: list[DuplicateCandidate] = []
        for i in range(len(non_rev)):
            for j in range(i + 1, min(i + 8, len(non_rev))):
                a, b = non_rev[i], non_rev[j]
                if (
                    a["customer_id"] == b["customer_id"]
                    and a["transaction_type"] == b["transaction_type"]
                    and a["amount"] == b["amount"]
                ):
                    diff_min = abs(
                        (_ensure_utc(a["transaction_date"]) - _ensure_utc(b["transaction_date"])).total_seconds()
                    ) / 60.0
                    if diff_min <= 15.0:
                        duplicates.append(
                            DuplicateCandidate(
                                customer_name=a["customer_name"],
                                transaction_type=a["transaction_type"],
                                amount=a["amount"],
                                first_transaction_id=b["transaction_id"],
                                second_transaction_id=a["transaction_id"],
                                minutes_apart=round(diff_min, 1),
                            )
                        )

        insights: list[PulseInsight] = []

        if pending:
            top_cust = max(pending, key=lambda c: c["outstanding_balance"])
            insights.append(
                PulseInsight(
                    id="pending_customers",
                    severity="info",
                    title=f"{len(pending)} customer(s) have pending repayments",
                    explanation=(
                        f"Total outstanding across {len(pending)} customer(s) is ₹{total_outstanding:g}. "
                        f"Highest balance: {top_cust['name']} (₹{top_cust['outstanding_balance']:g})."
                    ),
                    supporting_metric=f"₹{total_outstanding:g} due",
                )
            )

        for cname, net_delta in sorted(customer_today_net.items(), key=lambda x: -x[1]):
            if net_delta > 0:
                insights.append(
                    PulseInsight(
                        id=f"net_inc_{cname}",
                        severity="info",
                        title=f"{cname}'s outstanding balance increased by ₹{net_delta:g} today",
                        explanation="Calculated from confirmed credit minus repayment transactions recorded today.",
                        supporting_metric=f"+₹{net_delta:g} today",
                    )
                )
                break

        if today_repaid > yesterday_repaid and today_repaid > 0:
            insights.append(
                PulseInsight(
                    id="repay_vs_yesterday",
                    severity="positive",
                    title="Your recorded repayments were higher than yesterday",
                    explanation=f"Today's repayments (₹{today_repaid:g}) exceeded yesterday's (₹{yesterday_repaid:g}).",
                    supporting_metric=f"₹{today_repaid:g} vs ₹{yesterday_repaid:g}",
                )
            )

        if duplicates:
            d = duplicates[0]
            insights.append(
                PulseInsight(
                    id="possible_duplicate",
                    severity="warning",
                    title="Two transactions have similar amounts and timestamps. Review them.",
                    explanation=(
                        f"{d.customer_name}: two {d.transaction_type.lower()} entries of ₹{d.amount:g} "
                        f"recorded {d.minutes_apart} min apart."
                    ),
                    supporting_metric=f"{len(duplicates)} pair(s) flagged",
                )
            )

        if disputed_count > 0:
            insights.append(
                PulseInsight(
                    id="disputed_receipts",
                    severity="warning",
                    title=f"{disputed_count} TrustLoop receipt(s) reported as disputed",
                    explanation="Open TrustLoop to review customer discrepancy reasons and resolve them.",
                    supporting_metric=f"{disputed_count} disputed",
                )
            )

        return BusinessPulseResponse(
            today_credit=round(today_credit, 2),
            today_repaid=round(today_repaid, 2),
            yesterday_repaid=round(yesterday_repaid, 2),
            total_outstanding=total_outstanding,
            pending_customers_count=len(pending),
            disputed_receipts_count=disputed_count,
            pending_ack_count=pending_ack_count,
            insights=insights,
            duplicate_candidates=duplicates[:5],
        )
