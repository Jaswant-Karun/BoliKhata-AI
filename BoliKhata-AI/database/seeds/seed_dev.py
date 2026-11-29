"""Development-only MongoDB seed script for BoliKhata AI.

Usage:
    backend\.venv\Scripts\python.exe database\seeds\seed_dev.py
"""

import asyncio
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

from app.core.config import settings  # noqa: E402
from app.core.security import hash_password  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    connect_with_retry,
    ensure_collections_and_indexes,
    get_database,
)
from app.utils.ids import utc_now  # noqa: E402


async def seed_dev_data() -> None:
    if settings.app_env.lower() == "production":
        raise RuntimeError("Refusing to run development seed script in production.")

    if not await connect_with_retry():
        raise RuntimeError("MongoDB is unreachable. Start MongoDB before seeding.")

    db = get_database()
    await ensure_collections_and_indexes(db)

    now = utc_now()
    merchant_id = "usr_dev_seed_001"
    email = "dev-merchant@bolikhata.local"

    if not await db.users.find_one({"email": email}):
        await db.users.insert_one(
            {
                "user_id": merchant_id,
                "name": "[DEV SEED] Karthik Merchant",
                "email": email,
                "password_hash": hash_password("DevSeedPass123!"),
                "business_name": "[DEV SEED] Sri Murugan Kirana",
                "business_category": "Kirana Store",
                "preferred_language": "en-IN",
                "location": "Chennai",
                "onboarding_completed": True,
                "created_at": now,
                "updated_at": now,
            }
        )

    customers = [
        {
            "customer_id": "cust_dev_ravi_001",
            "merchant_id": merchant_id,
            "name": "[DEV SEED] Ravi",
            "normalized_name": "[dev seed] ravi",
            "phone": "9000000001",
            "total_credit": 500.0,
            "total_repaid": 200.0,
            "outstanding_balance": 300.0,
            "created_at": now,
            "updated_at": now,
        },
        {
            "customer_id": "cust_dev_meena_002",
            "merchant_id": merchant_id,
            "name": "[DEV SEED] Meena",
            "normalized_name": "[dev seed] meena",
            "phone": "9000000002",
            "total_credit": 250.0,
            "total_repaid": 250.0,
            "outstanding_balance": 0.0,
            "created_at": now,
            "updated_at": now,
        },
    ]

    for cust in customers:
        if not await db.customers.find_one({"customer_id": cust["customer_id"]}):
            await db.customers.insert_one(cust)

    if not await db.transactions.find_one({"transaction_id": "tx_dev_001"}):
        await db.transactions.insert_one(
            {
                "transaction_id": "tx_dev_001",
                "merchant_id": merchant_id,
                "customer_id": "cust_dev_ravi_001",
                "customer_name": "[DEV SEED] Ravi",
                "transaction_type": "CREDIT",
                "amount": 500.0,
                "description": "[DEV SEED] Initial grocery credit",
                "idempotency_key": "dev-seed-tx-001",
                "transaction_date": now,
                "created_at": now,
            }
        )

    if not await db.notification_records.find_one({"notification_id": "notif_dev_001"}):
        await db.notification_records.insert_one(
            {
                "notification_id": "notif_dev_001",
                "merchant_id": merchant_id,
                "channel": "IN_APP",
                "message": "[DEV SEED] Welcome to BoliKhata AI development ledger.",
                "status": "SENT",
                "created_at": now,
            }
        )

    await close_mongo_client()
    print("Development seed data verified/inserted successfully.")


if __name__ == "__main__":
    asyncio.run(seed_dev_data())
