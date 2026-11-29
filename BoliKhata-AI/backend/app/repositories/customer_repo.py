from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase

from app.utils.ids import generate_id, utc_now


class CustomerRepository:
    def __init__(self, db: AsyncDatabase):
        self.col = db.customers

    async def create(self, merchant_id: str, name: str, phone: str | None = None) -> dict:
        now = utc_now()
        doc = {
            "customer_id": generate_id("cust"),
            "merchant_id": merchant_id,
            "name": name.strip(),
            "normalized_name": name.strip().lower(),
            "phone": phone.strip() if phone else None,
            "total_credit": 0.0,
            "total_repaid": 0.0,
            "outstanding_balance": 0.0,
            "created_at": now,
            "updated_at": now,
        }
        await self.col.insert_one(doc)
        doc.pop("_id", None)
        return doc

    async def list_for_merchant(self, merchant_id: str, query_text: str | None = None) -> list[dict]:
        query: dict = {"merchant_id": merchant_id}
        if query_text and query_text.strip():
            query["normalized_name"] = {"$regex": query_text.strip().lower()}
        cursor = self.col.find(query, {"_id": 0}).sort("updated_at", -1)
        return await cursor.to_list(length=200)

    async def get_by_id(self, merchant_id: str, customer_id: str) -> dict | None:
        return await self.col.find_one(
            {"customer_id": customer_id, "merchant_id": merchant_id},
            {"_id": 0},
        )

    async def get_by_name(self, merchant_id: str, name: str) -> dict | None:
        return await self.col.find_one(
            {"merchant_id": merchant_id, "normalized_name": name.strip().lower()},
            {"_id": 0},
        )

    async def update_profile(
        self, merchant_id: str, customer_id: str, name: str | None, phone: str | None
    ) -> dict | None:
        updates: dict = {"updated_at": utc_now()}
        if name is not None:
            updates["name"] = name.strip()
            updates["normalized_name"] = name.strip().lower()
        if phone is not None:
            updates["phone"] = phone.strip() or None
        return await self.col.find_one_and_update(
            {"customer_id": customer_id, "merchant_id": merchant_id},
            {"$set": updates},
            projection={"_id": 0},
            return_document=ReturnDocument.AFTER,
        )

    async def delete(self, merchant_id: str, customer_id: str) -> bool:
        res = await self.col.delete_one(
            {"customer_id": customer_id, "merchant_id": merchant_id}
        )
        return res.deleted_count > 0

    async def apply_credit_atomic(self, merchant_id: str, customer_id: str, amount: float) -> dict | None:
        return await self.col.find_one_and_update(
            {"customer_id": customer_id, "merchant_id": merchant_id},
            {
                "$inc": {"total_credit": amount, "outstanding_balance": amount},
                "$set": {"updated_at": utc_now()},
            },
            projection={"_id": 0},
            return_document=ReturnDocument.AFTER,
        )

    async def apply_repayment_atomic(self, merchant_id: str, customer_id: str, amount: float) -> dict | None:
        return await self.col.find_one_and_update(
            {
                "customer_id": customer_id,
                "merchant_id": merchant_id,
                "outstanding_balance": {"$gte": amount},
            },
            {
                "$inc": {"total_repaid": amount, "outstanding_balance": -amount},
                "$set": {"updated_at": utc_now()},
            },
            projection={"_id": 0},
            return_document=ReturnDocument.AFTER,
        )
