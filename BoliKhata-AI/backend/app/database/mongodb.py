import asyncio
import logging

from pymongo import ASCENDING, DESCENDING, AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase
from pymongo.errors import CollectionInvalid, OperationFailure, PyMongoError

from app.core.config import settings

logger = logging.getLogger("bolikhata.database")

_client: AsyncMongoClient | None = None
_client_loop: asyncio.AbstractEventLoop | None = None

COLLECTION_VALIDATORS: dict[str, dict] = {
    "users": {
        "$jsonSchema": {
            "bsonType": "object",
            "required": ["user_id", "name", "email", "password_hash", "created_at"],
            "properties": {
                "user_id": {"bsonType": "string"},
                "name": {"bsonType": "string"},
                "email": {"bsonType": "string"},
                "password_hash": {"bsonType": "string"},
                "preferred_language": {"bsonType": "string"},
                "onboarding_completed": {"bsonType": "bool"},
            },
        }
    },
    "customers": {
        "$jsonSchema": {
            "bsonType": "object",
            "required": [
                "customer_id",
                "merchant_id",
                "name",
                "normalized_name",
                "total_credit",
                "total_repaid",
                "outstanding_balance",
                "created_at",
            ],
            "properties": {
                "customer_id": {"bsonType": "string"},
                "merchant_id": {"bsonType": "string"},
                "name": {"bsonType": "string"},
                "total_credit": {"bsonType": ["double", "int"], "minimum": 0},
                "total_repaid": {"bsonType": ["double", "int"], "minimum": 0},
                "outstanding_balance": {"bsonType": ["double", "int"], "minimum": 0},
            },
        }
    },
    "transactions": {
        "$jsonSchema": {
            "bsonType": "object",
            "required": [
                "transaction_id",
                "merchant_id",
                "customer_id",
                "customer_name",
                "transaction_type",
                "amount",
                "transaction_date",
                "created_at",
            ],
            "properties": {
                "transaction_id": {"bsonType": "string"},
                "merchant_id": {"bsonType": "string"},
                "customer_id": {"bsonType": "string"},
                "transaction_type": {"enum": ["CREDIT", "REPAYMENT"]},
                "amount": {"bsonType": ["double", "int"], "minimum": 0, "exclusiveMinimum": True},
            },
        }
    },
    "audit_logs": {
        "$jsonSchema": {
            "bsonType": "object",
            "required": ["log_id", "merchant_id", "action", "entity_type", "entity_id", "created_at"],
            "properties": {
                "log_id": {"bsonType": "string"},
                "merchant_id": {"bsonType": "string"},
                "action": {"bsonType": "string"},
            },
        }
    },
    "notification_records": {
        "$jsonSchema": {
            "bsonType": "object",
            "required": ["notification_id", "merchant_id", "channel", "message", "status", "created_at"],
            "properties": {
                "notification_id": {"bsonType": "string"},
                "merchant_id": {"bsonType": "string"},
                "channel": {"enum": ["VOICE", "IN_APP", "SMS_PLACEHOLDER"]},
                "status": {"enum": ["PENDING", "SENT", "FAILED"]},
            },
        }
    },
}


def get_mongo_client() -> AsyncMongoClient:
    """Return a PyMongo AsyncMongoClient bound to the active event loop."""
    global _client, _client_loop
    try:
        current_loop = asyncio.get_running_loop()
    except RuntimeError:
        current_loop = None

    if _client is None or (_client_loop is not None and current_loop is not _client_loop):
        uri = settings.resolve_mongodb_uri()
        _client = AsyncMongoClient(
            uri,
            serverSelectionTimeoutMS=settings.mongodb_connect_timeout_ms,
            connectTimeoutMS=settings.mongodb_connect_timeout_ms,
        )
        _client_loop = current_loop
    elif _client_loop is None and current_loop is not None:
        _client_loop = current_loop
    return _client


def get_database() -> AsyncDatabase:
    """Return the configured AsyncDatabase instance."""
    return get_mongo_client()[settings.mongodb_db_name]


async def connect_with_retry() -> bool:
    """Verify MongoDB connectivity with exponential-backoff retries on startup."""
    for attempt in range(1, settings.mongodb_max_retries + 1):
        try:
            await get_mongo_client().admin.command("ping")
            return True
        except PyMongoError as exc:
            logger.warning(
                "MongoDB connection attempt %s/%s failed: %s",
                attempt,
                settings.mongodb_max_retries,
                type(exc).__name__,
            )
            if attempt < settings.mongodb_max_retries:
                await asyncio.sleep(0.5 * attempt)
    return False


async def ping_database() -> bool:
    """Perform a lightweight MongoDB health ping."""
    try:
        await get_mongo_client().admin.command("ping")
        return True
    except PyMongoError:
        return False


async def close_mongo_client() -> None:
    """Gracefully close the AsyncMongoClient during application shutdown."""
    global _client, _client_loop
    if _client is not None:
        await _client.close()
        _client = None
        _client_loop = None


async def ensure_collections_and_indexes(db: AsyncDatabase | None = None) -> None:
    """Create collections with JSON Schema validators and required indexes."""
    target = db if db is not None else get_database()
    existing = set(await target.list_collection_names())

    for name, validator in COLLECTION_VALIDATORS.items():
        if name not in existing:
            try:
                await target.create_collection(
                    name,
                    validator=validator,
                    validationLevel="strict",
                    validationAction="error",
                )
            except CollectionInvalid:
                pass
        else:
            try:
                await target.command(
                    {
                        "collMod": name,
                        "validator": validator,
                        "validationLevel": "strict",
                        "validationAction": "error",
                    }
                )
            except OperationFailure as exc:
                # Atlas readWrite users cannot run collMod on existing collections; skip gracefully.
                logger.warning(
                    "Skipping collMod validator sync for %s (%s)",
                    name,
                    getattr(exc, "code", "OperationFailure"),
                )

    # Users & Sessions
    await target.users.create_index([("email", ASCENDING)], unique=True)
    await target.users.create_index([("user_id", ASCENDING)], unique=True)

    await target.sessions.create_index([("token_hash", ASCENDING)], unique=True)
    await target.sessions.create_index([("user_id", ASCENDING)])
    await target.sessions.create_index([("expires_at", ASCENDING)], expireAfterSeconds=0)

    # Customers (merchant-scoped)
    await target.customers.create_index([("customer_id", ASCENDING)], unique=True)
    await target.customers.create_index([("merchant_id", ASCENDING), ("normalized_name", ASCENDING)])

    # Transactions (merchant-scoped + idempotency + date)
    await target.transactions.create_index([("transaction_id", ASCENDING)], unique=True)
    await target.transactions.create_index(
        [("merchant_id", ASCENDING), ("idempotency_key", ASCENDING)],
        unique=True,
        sparse=True,
    )
    await target.transactions.create_index([("merchant_id", ASCENDING), ("transaction_date", DESCENDING)])
    await target.transactions.create_index(
        [("merchant_id", ASCENDING), ("customer_id", ASCENDING), ("transaction_date", DESCENDING)]
    )

    # Audit Logs & Notification Records
    await target.audit_logs.create_index([("log_id", ASCENDING)], unique=True)
    await target.audit_logs.create_index([("merchant_id", ASCENDING), ("created_at", DESCENDING)])

    await target.notification_records.create_index([("notification_id", ASCENDING)], unique=True)
    await target.notification_records.create_index([("merchant_id", ASCENDING), ("created_at", DESCENDING)])

    # TrustLoop Receipts, Acknowledgements & Disputes
    await target.receipt_records.create_index([("receipt_id", ASCENDING)], unique=True)
    await target.receipt_records.create_index([("receipt_token", ASCENDING)], unique=True)
    await target.receipt_records.create_index(
        [("merchant_id", ASCENDING), ("transaction_id", ASCENDING)], unique=True
    )
    await target.receipt_records.create_index(
        [("merchant_id", ASCENDING), ("status", ASCENDING), ("created_at", DESCENDING)]
    )
    await target.disputes.create_index([("dispute_id", ASCENDING)], unique=True)
    await target.disputes.create_index([("merchant_id", ASCENDING), ("created_at", DESCENDING)])
