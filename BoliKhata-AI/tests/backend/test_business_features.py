import asyncio
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

os.environ["MONGODB_DB_NAME"] = "bolikhata_ai_biz_test"

from app.core.config import settings  # noqa: E402
from app.database.mongodb import (  # noqa: E402
    close_mongo_client,
    ensure_collections_and_indexes,
    get_database,
)
from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    settings.mongodb_db_name = "bolikhata_ai_biz_test"

    async def _reset():
        db = get_database()
        await db.client.drop_database("bolikhata_ai_biz_test")
        await ensure_collections_and_indexes(db)
        await close_mongo_client()

    asyncio.run(_reset())
    with TestClient(app) as c:
        yield c
    asyncio.run(_reset())


def test_daily_weekly_csv_search_and_reminders(client: TestClient):
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "name": "Biz Merchant",
            "email": "biz@bolikhata.in",
            "password": "StrongPassword123!",
        },
    )
    assert reg.status_code == 201
    headers = {"Authorization": f"Bearer {reg.json()['access_token']}"}

    tx = client.post(
        "/api/v1/transactions/confirm",
        headers=headers,
        json={
            "customer_name": "Ravi",
            "transaction_type": "CREDIT",
            "amount": 500,
            "description": "Rice bag 25kg",
            "idempotency_key": "biz-tx-1",
        },
    ).json()["transaction"]
    ravi_id = tx["customer_id"]

    # Daily & weekly summary
    summary = client.get("/api/v1/reports/summary", headers=headers).json()
    assert summary["daily_summary"]["credit_total"] == 500.0
    assert summary["weekly_summary"]["credit_total"] == 500.0
    assert summary["daily_summary"]["transaction_count"] == 1

    # CSV export
    csv_res = client.get("/api/v1/reports/export.csv", headers=headers)
    assert csv_res.status_code == 200
    assert "text/csv" in csv_res.headers["content-type"]
    assert "transaction_id,transaction_date,customer_name" in csv_res.text
    assert "Ravi,CREDIT,500.00,Rice bag 25kg" in csv_res.text

    # Transaction search by description
    search_res = client.get("/api/v1/transactions?q=Rice", headers=headers).json()
    assert len(search_res) == 1
    assert search_res[0]["description"] == "Rice bag 25kg"

    # Reminder draft -> PENDING -> merchant approval -> SENT
    draft = client.post(
        "/api/v1/reminders/draft",
        headers=headers,
        json={"customer_id": ravi_id},
    )
    assert draft.status_code == 201
    draft_data = draft.json()
    assert draft_data["status"] == "PENDING"
    assert draft_data["approved_by_merchant"] is False

    approved = client.post(
        f"/api/v1/reminders/{draft_data['notification_id']}/approve",
        headers=headers,
    )
    assert approved.status_code == 200
    assert approved.json()["approved_by_merchant"] is True
    assert approved.json()["status"] == "SENT"

    history = client.get(f"/api/v1/reminders?customer_id={ravi_id}", headers=headers).json()
    assert len(history) == 1
