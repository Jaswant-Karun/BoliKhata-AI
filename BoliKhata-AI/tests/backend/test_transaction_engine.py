import asyncio
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from pymongo.errors import PyMongoError

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_tx_engine_test"

from app.core.config import settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402
from app.repositories.transaction_repo import TransactionRepository  # noqa: E402


@pytest.fixture(scope="module")
def client():
    settings.mongodb_db_name = "bolikhata_ai_tx_engine_test"

    async def _reset():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_tx_engine_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    asyncio.run(_reset())
    with TestClient(app, raise_server_exceptions=False) as c:
        yield c
    asyncio.run(_reset())


def test_filtering_reversal_and_reconciliation(client: TestClient):
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "name": "Tx Engine Merchant",
            "email": "txengine@bolikhata.in",
            "password": "StrongPassword123!",
        },
    )
    assert reg.status_code == 201
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    # 1. Add 500 credit to Ravi
    tx1 = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
            "description": "Groceries",
            "idempotency_key": "eng-tx-1",
        },
    ).json()["transaction"]
    ravi_id = tx1["customer_id"]

    # 2. Add 200 credit to Meena
    tx2 = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_name": "Meena",
            "transaction_type": "CREDIT",
            "amount": 200,
            "description": "Milk",
            "idempotency_key": "eng-tx-2",
        },
    ).json()["transaction"]

    # 3. Record 150 repayment from Ravi
    tx3 = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_id": ravi_id,
            "transaction_type": "REPAYMENT",
            "amount": 150,
            "idempotency_key": "eng-tx-3",
        },
    ).json()["transaction"]

    # Filter by customer and type
    ravi_credits = client.get(
        f"/api/v1/transactions?customer_id={ravi_id}&transaction_type=CREDIT",
        headers=headers,
    ).json()
    assert len(ravi_credits) == 1
    assert ravi_credits[0]["amount"] == 500.0

    # Filter by date range
    now = datetime.now(timezone.utc)
    start = (now - timedelta(hours=1)).isoformat()
    end = (now + timedelta(hours=1)).isoformat()
    in_range = client.get(
        "/api/v1/transactions",
        headers=headers,
        params={"start_date": start, "end_date": end},
    ).json()
    assert len(in_range) == 3

    # Reverse Ravi's 150 repayment -> Ravi balance returns to 500
    rev = client.post(
        f"/api/v1/transactions/{tx3['transaction_id']}/reverse",
        headers=headers,
        json={"reason": "Customer paid via wrong entry", "idempotency_key": "rev-tx-3"},
    )
    assert rev.status_code == 200
    assert rev.json()["customer_balance"] == 500.0

    # Double reversal blocked (409 Conflict)
    dup_rev = client.post(
        f"/api/v1/transactions/{tx3['transaction_id']}/reverse",
        headers=headers,
        json={"reason": "Retry", "idempotency_key": "rev-tx-3-dup"},
    )
    assert dup_rev.status_code == 409

    # Reverse Meena's 200 credit -> Meena balance becomes 0
    rev_meena = client.post(
        f"/api/v1/transactions/{tx2['transaction_id']}/reverse",
        headers=headers,
        json={"reason": "Cancelled order", "idempotency_key": "rev-tx-2"},
    )
    assert rev_meena.status_code == 200
    assert rev_meena.json()["customer_balance"] == 0.0

    # Ledger reconciliation check across all immutable transactions
    all_txs = client.get("/api/v1/transactions", headers=headers).json()
    credits = sum(t["amount"] for t in all_txs if t["transaction_type"] == "CREDIT")
    repayments = sum(t["amount"] for t in all_txs if t["transaction_type"] == "REPAYMENT")
    summary = client.get("/api/v1/reports/summary", headers=headers).json()
    assert round(credits - repayments, 2) == summary["total_outstanding_credit"] == 500.0


def test_concurrent_repayments_never_go_negative(client: TestClient):
    login = client.post(
        "/api/v1/auth/login",
        json={"email": "txengine@bolikhata.in", "password": "StrongPassword123!"},
    ).json()
    headers = {"Authorization": f"Bearer {login['access_token']}"}

    # Create customer with 500 credit
    c_res = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_name": "ConcurrentUser",
            "transaction_type": "CREDIT",
            "amount": 500,
            "idempotency_key": "conc-init-500",
        },
    ).json()
    cust_id = c_res["transaction"]["customer_id"]

    def attempt_repay(i: int):
        return client.post(
            "/api/v1/transactions/confirm",
            headers=headers,
            json={
                "customer_id": cust_id,
                "transaction_type": "REPAYMENT",
                "amount": 200,
                "idempotency_key": f"conc-repay-{i}",
            },
        )

    # Fire 5 concurrent repayments of 200 against 500 balance
    with ThreadPoolExecutor(max_workers=5) as pool:
        results = list(pool.map(attempt_repay, range(5)))

    successes = [r for r in results if r.status_code == 200]
    failures = [r for r in results if r.status_code == 400]
    assert len(successes) == 2
    assert len(failures) == 3

    bal = client.get(f"/api/v1/customers/{cust_id}/balance", headers=headers).json()
    assert bal["outstanding_balance"] == 100.0


def test_database_failure_handling(client: TestClient, monkeypatch):
    login = client.post(
        "/api/v1/auth/login",
        json={"email": "txengine@bolikhata.in", "password": "StrongPassword123!"},
    ).json()
    headers = {"Authorization": f"Bearer {login['access_token']}"}

    async def broken_create(*args, **kwargs):
        raise PyMongoError("Simulated MongoDB write failure")

    monkeypatch.setattr(TransactionRepository, "create", broken_create)
    res = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 100,
            "idempotency_key": "db-fail-001",
        },
    )
    assert res.status_code == 500
    assert res.json()["error"]["code"] == "INTERNAL_ERROR"
