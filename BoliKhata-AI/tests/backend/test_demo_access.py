import asyncio
import os
import sys
import uuid
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_demo_test"

from app.core.config import settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    settings.mongodb_db_name = "bolikhata_ai_demo_test"

    async def _reset():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_demo_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    asyncio.run(_reset())
    with TestClient(app) as c:
        yield c
    asyncio.run(_reset())


def test_demo_login_seed_isolation_and_reset(client: TestClient):
    # 1. Start demo session via POST /api/v1/auth/demo
    demo_res = client.post("/api/v1/auth/demo")
    assert demo_res.status_code == 200, demo_res.text
    demo_data = demo_res.json()
    assert demo_data["user"]["is_demo"] is True
    assert demo_data["user"]["business_name"] == "BoliKhata Demo Store"
    demo_headers = {"Authorization": f"Bearer {demo_data['access_token']}"}

    # 2. Verify 5 seeded demo customers and Ravi's ₹800 balance (₹1000 credit - ₹200 repaid)
    cust_res = client.get("/api/v1/customers", headers=demo_headers)
    assert cust_res.status_code == 200
    customers = cust_res.json()
    names = {c["name"]: c for c in customers}
    assert {"Ravi", "Kumar", "Priya", "Suresh", "Meena"}.issubset(names.keys())
    assert names["Ravi"]["total_credit"] == 1000.0
    assert names["Ravi"]["total_repaid"] == 200.0
    assert names["Ravi"]["outstanding_balance"] == 800.0

    # 3. Verify "highest outstanding balance" voice query returns Ravi first
    q_high = client.post(
        "/api/v1/voice/interpret",
        headers=demo_headers,
        json={"transcript": "Who has the highest outstanding balance?", "language": "en-IN"},
    )
    assert q_high.status_code == 200
    q_data = q_high.json()
    assert q_data["intent"] == "LIST_PENDING_PAYMENTS"
    assert q_data["query_result"]["customers"][0]["name"] == "Ravi"

    # 4. Perform demo credit (+₹500) -> Ravi becomes ₹1300
    c_res = client.post(
        "/api/v1/transactions/confirm",
        headers=demo_headers,
        json={
            "customer_id": names["Ravi"]["customer_id"],
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": str(uuid.uuid4()),
        },
    )
    assert c_res.status_code in (200, 201)
    assert c_res.json()["customer_balance"] == 1300.0

    # 5. Verify normal merchant cannot see demo records and gets 403 on demo reset
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "name": "Real Shopkeeper",
            "email": "real_shop@example.com",
            "password": "Password123!",
            "business_name": "Real Kirana",
            "preferred_language": "ta-IN",
        },
    )
    assert reg.status_code == 201
    real_headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}
    assert client.get("/api/v1/customers", headers=real_headers).json() == []
    assert client.post("/api/v1/auth/demo/reset", headers=real_headers).status_code == 403

    # 6. Reset demo data -> Ravi returns to ₹800
    reset_res = client.post("/api/v1/auth/demo/reset", headers=demo_headers)
    assert reset_res.status_code == 200
    after_custs = {
        c["name"]: c for c in client.get("/api/v1/customers", headers=demo_headers).json()
    }
    assert after_custs["Ravi"]["outstanding_balance"] == 800.0
