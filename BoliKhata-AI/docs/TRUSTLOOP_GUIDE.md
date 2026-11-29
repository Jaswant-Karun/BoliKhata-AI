# BoliKhata TrustLoop Guide

**Speak. Verify. Remember. Reconcile.**

## Workflow
1. Merchant confirms a credit or repayment transaction via Voice Assistant (`/app/voice`) or Ledger (`/app/ledger`).
2. `TransactionService.confirm()` persists the transaction in MongoDB and automatically generates a cryptographically random `receipt_token` in `receipt_records`.
3. Merchant opens or copies the public verification link (`/receipt/<token>`), which displays a scannable QR code, merchant business name, customer name, amount, previous balance, updated balance, and explicit financial disclaimer.
4. Customer can **Acknowledge Record** (`ACKNOWLEDGED`) or **Report Discrepancy** (`DISPUTED` with reason). Original transactions are never silently deleted or altered.
5. Merchant reviews all receipts, revokes links, resolves disputes with an audit note, and inspects per-customer **Smart Khata Reconciliation** at `/app/trustloop`.
