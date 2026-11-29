from typing import Any, Literal

from pydantic import BaseModel, Field

VoiceIntent = Literal[
    "ADD_CREDIT",
    "ADD_REPAYMENT",
    "CHECK_BALANCE",
    "LIST_PENDING_PAYMENTS",
    "LIST_CLEARED_CUSTOMERS",
    "TOTAL_CREDIT_PERIOD",
    "TOTAL_REPAYMENT_PERIOD",
    "RECENT_TRANSACTIONS",
    "UNCLEAR",
]


class VoiceInterpretRequest(BaseModel):
    transcript: str = Field(..., min_length=1, max_length=500)
    language: str = Field(default="en-IN", max_length=16)
    confidence: float | None = Field(default=None, ge=0.0, le=1.0)


class VoiceInterpretResponse(BaseModel):
    intent: VoiceIntent
    transcript: str
    normalized_transcript: str
    language: str
    customer_id: str | None = None
    customer_name: str | None = None
    transaction_type: Literal["CREDIT", "REPAYMENT"] | None = None
    amount: float | None = None
    outstanding_balance: float | None = None
    date_hint: str | None = None
    query_result: dict[str, Any] | None = None
    needs_clarification: bool = False
    clarification_reason: str | None = None
    confirmation_prompt: str | None = None
    spoken_response: str
