# MongoDB Atlas Production Setup (BoliKhata AI)

## 1. Cluster & Database
- **Database Name:** `bolikhata_ai`
- **Collections (auto-created with `$jsonSchema` validators & indexes on FastAPI startup):**
  - `users` (unique: `email`, `user_id`)
  - `sessions` (unique: `token_hash`, TTL: `expires_at`)
  - `customers` (unique: `customer_id`, compound: `(merchant_id, normalized_name)`)
  - `transactions` (unique: `transaction_id`, sparse unique: `(merchant_id, idempotency_key)`, compound: `(merchant_id, transaction_date)`)
  - `audit_logs` (unique: `log_id`, compound: `(merchant_id, created_at)`)
  - `notification_records` (unique: `notification_id`, compound: `(merchant_id, created_at)`)

## 2. Database User (Least Privilege)
1. In Atlas **Database Access**, create a dedicated user (e.g., `bolikhata_app`).
2. Grant **Built-in Role:** `readWrite` scoped specifically to the `bolikhata_ai` database (do not grant `atlasAdmin` or cluster-wide roles).

## 3. Connection String Format
```
mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/bolikhata_ai?retryWrites=true&w=majority
```

## 4. Network Access
- **Recommended:** Add Render's static outbound IP addresses (available on paid Render plans) to Atlas **Network Access**.
- **Initial Testing / Free-Tier Render:** Render free-tier services use dynamic outbound IPs. If you temporarily add `0.0.0.0/0` for initial hackathon verification, flag it as temporary and restrict to static outbound IPs before live merchant rollout.

## 5. Backups & Data Safety
- Enable Atlas automated snapshots/continuous backup for production merchant data.
- Never run `database/seeds/seed_dev.py` against production (`APP_ENV=production` blocks it).
