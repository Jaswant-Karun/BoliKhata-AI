from datetime import datetime

from pydantic import BaseModel, Field


class CustomerCreateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    phone: str | None = Field(default=None, max_length=20)


class CustomerUpdateRequest(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=100)
    phone: str | None = Field(default=None, max_length=20)


class CustomerResponse(BaseModel):
    customer_id: str
    merchant_id: str
    name: str
    phone: str | None = None
    total_credit: float
    total_repaid: float
    outstanding_balance: float
    created_at: datetime
    updated_at: datetime


class CustomerBalanceResponse(BaseModel):
    customer_id: str
    customer_name: str
    total_credit: float
    total_repaid: float
    outstanding_balance: float
