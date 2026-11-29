import asyncio
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_e2e_test"

from app.core.config import settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    settings.mongodb_db_name = "bolikhata_ai_e2e_test"

    async def _reset():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_e2e_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    asyncio.run(_reset())
    with TestClient(app) as c:
        yield c
    asyncio.run(_reset())


def test_complete_voice_workflow_and_edge_cases(client: TestClient):
    # 1. Register & onboard merchant
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "name": "Demo Merchant",
            "email": "e2e@bolikhata.in",
            "password": "StrongPassword123!",
        },
    )
    assert reg.status_code == 201
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    onboard = client.post(
        "/api/v1/auth/onboarding",
        headers=headers,
        json={
            "business_name": "E2E Kirana",
            "business_category": "Kirana Store",
            "preferred_language": "en-IN",
        },
    )
    assert onboard.status_code == 200

    # 2. Interpret: "Add 500 rupees credit to Ravi."
    interp = client.post(
        "/api/v1/voice/interpret",
        headers=headers,
        json={
            "transcript": "Add 500 rupees credit to Ravi.",
            "language": "en-IN",
            "confidence": 0.94,
        },
    )
    assert interp.status_code == 200
    body = interp.json()
    assert body["intent"] == "ADD_CREDIT"
    assert body["customer_name"] == "Ravi"
    assert body["amount"] == 500.0
    assert body["transaction_type"] == "CREDIT"

    # 3. Preview indicates customer does not exist yet (will_create_customer=True)
    prev1 = client.post(
        "/api/v1/transactions/preview",
        headers=headers,
        json={
            "customer_name": body["customer_name"],
            "transaction_type": body["transaction_type"],
            "amount": body["amount"],
        },
    )
    assert prev1.status_code == 200
    assert prev1.json()["will_create_customer"] is True

    # 4. Merchant confirms creating customer "Ravi"
    created_cust = client.post(
        "/api/v1/customers",
        headers=headers,
        json={"name": "Ravi"},
    )
    assert created_cust.status_code == 201
    ravi_id = created_cust.json()["customer_id"]

    # 5. Re-preview with created customer_id
    prev2 = client.post(
        "/api/v1/transactions/preview",
        headers=headers,
        json={
            "customer_id": ravi_id,
            "transaction_type": "CREDIT",
            "amount": 500,
        },
    )
    assert prev2.status_code == 200
    assert prev2.json()["will_create_customer"] is False
    assert prev2.json()["projected_balance"] == 500.0

    # 6. Confirm & save in MongoDB
    confirm = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_id": ravi_id,
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": "e2e-ravi-500",
        },
    )
    assert confirm.status_code == 200
    assert confirm.json()["customer_balance"] == 500.0

    # 7. Duplicate confirmation -> idempotent replay, balance remains 500
    dup = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_id": ravi_id,
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": "e2e-ravi-500",
        },
    )
    assert dup.status_code == 200
    assert dup.json()["idempotent_replay"] is True
    assert dup.json()["customer_balance"] == 500.0

    # 8. Balance inquiry: "How much does Ravi owe?"
    bal_q = client.post(
        "/api/v1/voice/interpret",
        headers=headers,
        json={"transcript": "How much does Ravi owe?", "language": "en-IN"},
    )
    assert bal_q.status_code == 200
    assert bal_q.json()["intent"] == "CHECK_BALANCE"
    assert bal_q.json()["outstanding_balance"] == 500.0
    assert "500 rupees" in bal_q.json()["spoken_response"]

    # 9. Edge cases: unknown customer, insufficient repayment, ambiguous input
    unknown_q = client.post(
        "/api/v1/voice/interpret",
        headers=headers,
        json={"transcript": "How much does GhostCustomer owe?", "language": "en-IN"},
    )
    assert unknown_q.status_code == 200
    assert "could not find" in unknown_q.json()["spoken_response"].lower()

    insufficient = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_id": ravi_id,
            "transaction_type": "REPAYMENT",
            "amount": 900,
            "idempotency_key": "e2e-over-repay",
        },
    )
    assert insufficient.status_code == 400

    ambiguous = client.post(
        "/api/v1/voice/interpret",
        headers=headers,
        json={"transcript": "Add 500 or 600 credit to Ravi", "language": "en-IN"},
    )
    assert ambiguous.status_code == 200
    assert ambiguous.json()["intent"] == "UNCLEAR"
    assert ambiguous.json()["needs_clarification"] is True
