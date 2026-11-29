from pymongo.asynchronous.database import AsyncDatabase

from app.utils.ids import generate_id, utc_now


class TransactionRepository:
    def __init__(self, db: AsyncDatabase):
        self.col = db.transactions

    async def find_by_idempotency_key(
        self, merchant_id: str, idempotency_key: str
    ) -> dict | None:
        return await self.col.find_one(
            {"merchant_id": merchant_id, "idempotency_key": idempotency_key},
            {"_id": 0},
        )

    async def create(
        self,
        merchant_id: str,
        customer_id: str,
        customer_name: str,
        transaction_type: str,
        amount: float,
        description: str,
        idempotency_key: str,
    ) -> dict:
        now = utc_now()
        doc = {
            "transaction_id": generate_id("tx"),
            "merchant_id": merchant_id,
            "customer_id": customer_id,
            "customer_name": customer_name,
            "transaction_type": transaction_type,
            "amount": round(float(amount), 2),
            "description": description.strip(),
            "idempotency_key": idempotency_key,
            "transaction_date": now,
            "created_at": now,
        }
        await self.col.insert_one(doc)
        doc.pop("_id", None)
        return doc

    async def list_for_merchant(
        self,
        merchant_id: str,
        customer_id: str | None = None,
        transaction_type: str | None = None,
        limit: int = 50,
    ) -> list[dict]:
        query: dict = {"merchant_id": merchant_id}
        if customer_id:
            query["customer_id"] = customer_id
        if transaction_type:
            query["transaction_type"] = transaction_type
        cursor = self.col.find(query, {"_id": 0}).sort("transaction_date", -1).limit(limit)
        return await cursor.to_list(length=limit)
