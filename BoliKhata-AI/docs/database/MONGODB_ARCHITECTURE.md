# BoliKhata AI — MongoDB Database Architecture

## 1. Driver & Lifecycle
- Uses PyMongo's native asynchronous client (`pymongo.AsyncMongoClient` / `AsyncDatabase`) — **no deprecated Motor**.
- Connection lifecycle managed in `backend/app/database/mongodb.py` and wired into FastAPI `lifespan`:
  - Startup: `connect_with_retry()` (up to `MONGODB_MAX_RETRIES` with backoff) + `ensure_collections_and_indexes()`.
  - Health Check: `GET /api/health` executes `ping_database()`.
  - Shutdown: `close_mongo_client()` closes the connection pool gracefully.

## 2. Local vs MongoDB Atlas Configuration
Configured via environment variables in `.env`:
- **Local Mode (`MONGODB_MODE=local`)**: Uses `MONGODB_LOCAL_URI` (default: `mongodb://localhost:27017/bolikhata_ai`).
- **Docker Mode**: Set `MONGODB_URI=mongodb://mongo:27017/bolikhata_ai` (takes precedence when set).
- **Atlas Mode (`MONGODB_MODE=atlas`)**: Uses `MONGODB_ATLAS_URI` (`mongodb+srv://...`).

## 3. Collections & Schema Validation (`strict` / `error`)
1. **`users`**: Merchant accounts (`user_id`, `name`, `email`, `password_hash`, `business_name`, `business_category`, `preferred_language`, `location`, `onboarding_completed`, `created_at`).
2. **`sessions`**: Refresh token hashes (`session_id`, `user_id`, `token_hash`, `revoked`, `expires_at` TTL).
3. **`customers`**: Merchant-scoped customers (`customer_id`, `merchant_id`, `name`, `normalized_name`, `total_credit >= 0`, `total_repaid >= 0`, `outstanding_balance >= 0`).
4. **`transactions`**: Financial ledger entries (`transaction_id`, `merchant_id`, `customer_id`, `transaction_type` in `CREDIT|REPAYMENT`, `amount > 0`, `idempotency_key`, `transaction_date`).
5. **`audit_logs`**: Security & financial audit trail (`log_id`, `merchant_id`, `action`, `entity_type`, `entity_id`, `created_at`).
6. **`notification_records`**: Spoken/in-app notification log (`notification_id`, `merchant_id`, `channel`, `message`, `status`, `created_at`).

## 4. Indexes
- `users`: Unique on `email` and `user_id`.
- `sessions`: Unique on `token_hash`; TTL index on `expires_at`.
- `customers`: Unique on `customer_id`; compound on `(merchant_id, normalized_name)`.
- `transactions`: Unique on `transaction_id`; sparse unique on `(merchant_id, idempotency_key)`; compound on `(merchant_id, transaction_date)` and `(merchant_id, customer_id, transaction_date)`.
- `audit_logs` & `notification_records`: Unique on ID; compound on `(merchant_id, created_at)`.

## 5. Development Seed Script
```bash
backend\.venv\Scripts\python.exe database\seeds\seed_dev.py
```
Inserts clearly labeled `[DEV SEED]` records and refuses to run when `APP_ENV=production`.
