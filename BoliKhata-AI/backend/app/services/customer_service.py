from fastapi import HTTPException, status
from pymongo.asynchronous.database import AsyncDatabase

from app.repositories.audit_repo import AuditRepository
from app.repositories.customer_repo import CustomerRepository
from app.schemas.customer import (
    CustomerBalanceResponse,
    CustomerCreateRequest,
    CustomerUpdateRequest,
)


class CustomerService:
    def __init__(self, db: AsyncDatabase):
        self.repo = CustomerRepository(db)
        self.audit = AuditRepository(db)

    async def create_customer(self, merchant_id: str, payload: CustomerCreateRequest) -> dict:
        existing = await self.repo.get_by_name(merchant_id, payload.name)
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Customer '{payload.name.strip()}' already exists.",
            )
        customer = await self.repo.create(merchant_id, payload.name, payload.phone)
        await self.audit.log(
            merchant_id,
            "CUSTOMER_CREATED",
            "customer",
            customer["customer_id"],
            {"name": customer["name"]},
        )
        return customer

    async def list_customers(self, merchant_id: str, query_text: str | None = None) -> list[dict]:
        return await self.repo.list_for_merchant(merchant_id, query_text)

    async def get_customer(self, merchant_id: str, customer_id: str) -> dict:
        customer = await self.repo.get_by_id(merchant_id, customer_id)
        if not customer:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found.")
        return customer

    async def get_balance(self, merchant_id: str, customer_id: str) -> CustomerBalanceResponse:
        c = await self.get_customer(merchant_id, customer_id)
        return CustomerBalanceResponse(
            customer_id=c["customer_id"],
            customer_name=c["name"],
            total_credit=c["total_credit"],
            total_repaid=c["total_repaid"],
            outstanding_balance=c["outstanding_balance"],
        )

    async def update_customer(
        self, merchant_id: str, customer_id: str, payload: CustomerUpdateRequest
    ) -> dict:
        updated = await self.repo.update_profile(
            merchant_id, customer_id, payload.name, payload.phone
        )
        if not updated:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found.")
        return updated

    async def delete_customer(self, merchant_id: str, customer_id: str) -> dict:
        deleted = await self.repo.delete(merchant_id, customer_id)
        if not deleted:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found.")
        return {"deleted": True, "customer_id": customer_id}
