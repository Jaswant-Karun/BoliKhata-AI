from pydantic import BaseModel

from app.schemas.customer import CustomerResponse
from app.schemas.transaction import TransactionResponse


class PeriodSummary(BaseModel):
    credit_total: float
    repayment_total: float
    transaction_count: int


class BusinessSummaryResponse(BaseModel):
    total_outstanding_credit: float
    total_repaid: float
    total_credit_issued: float
    customer_count: int
    transaction_count: int
    daily_summary: PeriodSummary
    weekly_summary: PeriodSummary
    recent_transactions: list[TransactionResponse]


class LedgerDetailResponse(BaseModel):
    customer: CustomerResponse
    transactions: list[TransactionResponse]
