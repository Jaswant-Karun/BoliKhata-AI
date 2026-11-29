from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field

ReceiptStatus = Literal[
    "AWAITING_ACK",
    "ACKNOWLEDGED",
    "DISPUTED",
    "REVOKED",
    "EXPIRED",
]


class AcknowledgeReceiptRequest(BaseModel):
    note: str | None = Field(default=None, max_length=240)


class DisputeReceiptRequest(BaseModel):
    reason: str = Field(..., min_length=3, max_length=300)


class ResolveDisputeRequest(BaseModel):
    resolution_note: str = Field(..., min_length=3, max_length=300)


class ReceiptRecordResponse(BaseModel):
    receipt_id: str
    receipt_token: str
    transaction_id: str
    transaction_reference: str
    merchant_business_name: str
    customer_id: str
    customer_name: str
    transaction_type: Literal["CREDIT", "REPAYMENT"]
    amount: float
    previous_balance: float
    updated_balance: float
    status: ReceiptStatus
    acknowledgement_note: str | None = None
    acknowledged_at: datetime | None = None
    dispute_reason: str | None = None
    disputed_at: datetime | None = None
    resolution_note: str | None = None
    resolved_at: datetime | None = None
    expires_at: datetime
    created_at: datetime


class PublicReceiptResponse(BaseModel):
    receipt_token: str
    transaction_reference: str
    merchant_business_name: str
    customer_name: str
    transaction_type: Literal["CREDIT", "REPAYMENT"]
    amount: float
    previous_balance: float
    updated_balance: float
    status: ReceiptStatus
    acknowledgement_note: str | None = None
    acknowledged_at: datetime | None = None
    dispute_reason: str | None = None
    disputed_at: datetime | None = None
    disclaimer: str
    expires_at: datetime
    created_at: datetime


class CustomerReconciliationItem(BaseModel):
    customer_id: str
    customer_name: str
    total_credit: float
    total_repaid: float
    outstanding_balance: float
    acknowledged_count: int
    pending_ack_count: int
    disputed_count: int


class TrustLoopSummaryResponse(BaseModel):
    awaiting_count: int
    acknowledged_count: int
    disputed_count: int
    revoked_or_expired_count: int
    receipts: list[ReceiptRecordResponse]
    customer_reconciliation: list[CustomerReconciliationItem]
