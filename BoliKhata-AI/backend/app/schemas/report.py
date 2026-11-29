from pydantic import BaseModel

from app.schemas.customer import CustomerResponse
from app.schemas.transaction import TransactionResponse


class BusinessSummaryResponse(BaseModel):
    total_outstanding_credit: float
    total_repaid: float
    total_credit_issued: float
    customer_count: int
    transaction_count: int
    recent_transactions: list[TransactionResponse]


class LedgerDetailResponse(BaseModel):
    customer: CustomerResponse
    transactions: list[TransactionResponse]
