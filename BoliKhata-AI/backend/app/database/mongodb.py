from pymongo import ASCENDING, DESCENDING, MongoClient
from pymongo.database import Database

from app.core.config import settings

_client: MongoClient | None = None


def get_mongo_client() -> MongoClient:
    """Return a singleton MongoClient instance."""
    global _client
    if _client is None:
        _client = MongoClient(settings.mongodb_uri, serverSelectionTimeoutMS=3000)
    return _client


def get_database() -> Database:
    """Return the configured MongoDB database."""
    return get_mongo_client()[settings.mongodb_db_name]


def ping_database() -> bool:
    """Verify MongoDB connectivity."""
    try:
        get_mongo_client().admin.command("ping")
        return True
    except Exception:
        return False


def ensure_indexes(db: Database | None = None) -> None:
    """Create required MongoDB indexes for users, sessions, customers, transactions, and audit_logs."""
    target = db if db is not None else get_database()

    target.users.create_index([("email", ASCENDING)], unique=True)
    target.users.create_index([("user_id", ASCENDING)], unique=True)

    target.sessions.create_index([("token_hash", ASCENDING)], unique=True)
    target.sessions.create_index([("user_id", ASCENDING)])
    target.sessions.create_index([("expires_at", ASCENDING)], expireAfterSeconds=0)

    target.customers.create_index([("customer_id", ASCENDING)], unique=True)
    target.customers.create_index([("merchant_id", ASCENDING), ("normalized_name", ASCENDING)])

    target.transactions.create_index([("transaction_id", ASCENDING)], unique=True)
    target.transactions.create_index([("merchant_id", ASCENDING), ("created_at", DESCENDING)])

    target.audit_logs.create_index([("log_id", ASCENDING)], unique=True)
    target.audit_logs.create_index([("merchant_id", ASCENDING), ("created_at", DESCENDING)])
