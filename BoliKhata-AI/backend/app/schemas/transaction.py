from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field

TransactionType = Literal["CREDIT", "REPAYMENT"]


class TransactionPreviewRequest(BaseModel):
    customer_id: str | None = None
    customer_name: str | None = Field(default=None, min_length=1, max_length=100)
    transaction_type: TransactionType
    amount: float = Field(..., gt=0, le=10_000_000)
    description: str = Field(default="Voice ledger entry", max_length=240)


class TransactionPreviewResponse(BaseModel):
    valid: bool
    customer_id: str | None = None
    customer_name: str
    will_create_customer: bool = False
    transaction_type: TransactionType
    amount: float
    current_balance: float
    projected_balance: float
    confirmation_prompt: str
    duplicate_warning: str | None = None


class TransactionConfirmRequest(BaseModel):
    customer_id: str | None = None
    customer_name: str | None = Field(default=None, min_length=1, max_length=100)
    transaction_type: TransactionType
    amount: float = Field(..., gt=0, le=10_000_000)
    description: str = Field(default="Voice ledger entry", max_length=240)
    idempotency_key: str = Field(..., min_length=4, max_length=120)


class TransactionReversalRequest(BaseModel):
    reason: str = Field(..., min_length=3, max_length=240)
    idempotency_key: str = Field(..., min_length=4, max_length=120)


class TransactionResponse(BaseModel):
    transaction_id: str
    merchant_id: str
    customer_id: str
    customer_name: str
    transaction_type: TransactionType
    amount: float
    description: str
    is_reversal: bool = False
    reverses_transaction_id: str | None = None
    reversed_by_transaction_id: str | None = None
    transaction_date: datetime
    created_at: datetime


class TransactionConfirmResponse(BaseModel):
    transaction: TransactionResponse
    customer_balance: float
    idempotent_replay: bool = False
    spoken_confirmation: str
    receipt_id: str | None = None
    receipt_token: str | None = None
