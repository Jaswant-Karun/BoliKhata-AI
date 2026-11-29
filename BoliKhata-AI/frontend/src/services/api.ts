import { authFetch } from "@/services/auth";
import {
  Customer,
  HealthStatus,
  Transaction,
  TransactionType,
} from "@/types";

const API_BASE_URL =
  (
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000"
  ).replace(/\/$/, "");

export interface TransactionPreviewResponse {
  valid: boolean;
  customer_id: string | null;
  customer_name: string;
  will_create_customer: boolean;
  transaction_type: TransactionType;
  amount: number;
  current_balance: number;
  projected_balance: number;
  confirmation_prompt: string;
  duplicate_warning?: string | null;
}

export interface TransactionConfirmResponse {
  transaction: Transaction;
  customer_balance: number;
  idempotent_replay: boolean;
  spoken_confirmation: string;
  receipt_id?: string | null;
  receipt_token?: string | null;
}

export interface CustomerLedgerResponse {
  customer: Customer;
  transactions: Transaction[];
}

export interface PeriodSummary {
  credit_total: number;
  repayment_total: number;
  transaction_count: number;
}

export interface BusinessSummaryResponse {
  total_outstanding_credit: number;
  total_repaid: number;
  total_credit_issued: number;
  customer_count: number;
  transaction_count: number;
  daily_summary: PeriodSummary;
  weekly_summary: PeriodSummary;
  recent_transactions: Transaction[];
}

export interface ReminderRecord {
  notification_id: string;
  customer_id: string;
  customer_name: string;
  amount: number;
  message: string;
  status: "PENDING" | "SENT" | "FAILED";
  approved_by_merchant: boolean;
  created_at: string;
}

async function parseApiError(res: Response, fallback: string): Promise<string> {
  try {
    const body = await res.json();
    if (typeof body?.error?.message === "string") return body.error.message;
    if (typeof body?.detail === "string") return body.detail;
  } catch {
    // ignore
  }
  return fallback;
}

export async function fetchHealth(): Promise<HealthStatus> {
  const res = await fetch(`${API_BASE_URL}/api/v1/health`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Health check failed with status ${res.status}`);
  }
  return res.json();
}

export async function fetchCustomers(query?: string): Promise<Customer[]> {
  const qs = query?.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
  const res = await authFetch(`/api/v1/customers${qs}`);
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load customers."));
  }
  return res.json();
}

export async function createCustomer(payload: {
  name: string;
  phone?: string;
}): Promise<Customer> {
  const res = await authFetch("/api/v1/customers", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to create customer."));
  }
  return res.json();
}

export async function updateCustomer(
  customerId: string,
  payload: { name?: string; phone?: string }
): Promise<Customer> {
  const res = await authFetch(
    `/api/v1/customers/${encodeURIComponent(customerId)}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    }
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to update customer."));
  }
  return res.json();
}

export async function fetchCustomerLedger(
  customerId: string
): Promise<CustomerLedgerResponse> {
  const res = await authFetch(
    `/api/v1/ledger/${encodeURIComponent(customerId)}`
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load customer ledger."));
  }
  return res.json();
}

export async function previewTransaction(payload: {
  customer_id?: string;
  customer_name?: string;
  transaction_type: TransactionType;
  amount: number;
  description?: string;
}): Promise<TransactionPreviewResponse> {
  const res = await authFetch("/api/v1/transactions/preview", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Transaction validation failed."));
  }
  return res.json();
}

export async function confirmTransaction(payload: {
  customer_id?: string;
  customer_name?: string;
  transaction_type: TransactionType;
  amount: number;
  description?: string;
  idempotency_key: string;
}): Promise<TransactionConfirmResponse> {
  const res = await authFetch("/api/v1/transactions/confirm", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Transaction failed."));
  }
  return res.json();
}

export async function fetchTransactions(filters?: {
  customerId?: string;
  transactionType?: TransactionType | "";
  startDate?: string;
  endDate?: string;
  q?: string;
}): Promise<Transaction[]> {
  const params = new URLSearchParams();
  if (filters?.customerId) params.set("customer_id", filters.customerId);
  if (filters?.transactionType) params.set("transaction_type", filters.transactionType);
  if (filters?.q?.trim()) params.set("q", filters.q.trim());
  if (filters?.startDate) params.set("start_date", new Date(filters.startDate).toISOString());
  if (filters?.endDate) {
    const end = new Date(filters.endDate);
    end.setHours(23, 59, 59, 999);
    params.set("end_date", end.toISOString());
  }
  const qs = params.toString() ? `?${params.toString()}` : "";
  const res = await authFetch(`/api/v1/transactions${qs}`);
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load transactions."));
  }
  return res.json();
}

export async function reverseTransaction(
  transactionId: string,
  payload: { reason: string; idempotency_key: string }
): Promise<TransactionConfirmResponse> {
  const res = await authFetch(
    `/api/v1/transactions/${encodeURIComponent(transactionId)}/reverse`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to reverse transaction."));
  }
  return res.json();
}

export async function fetchBusinessSummary(): Promise<BusinessSummaryResponse> {
  const res = await authFetch("/api/v1/reports/summary");
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load business summary."));
  }
  return res.json();
}

export async function downloadLedgerCsv(): Promise<void> {
  const res = await authFetch("/api/v1/reports/export.csv");
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to export CSV."));
  }
  const csvText = await res.text();
  const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "bolikhata-ledger.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}

export async function fetchReminders(customerId?: string): Promise<ReminderRecord[]> {
  const qs = customerId ? `?customer_id=${encodeURIComponent(customerId)}` : "";
  const res = await authFetch(`/api/v1/reminders${qs}`);
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load reminders."));
  }
  return res.json();
}

export async function createReminderDraft(
  customerId: string
): Promise<ReminderRecord> {
  const res = await authFetch("/api/v1/reminders/draft", {
    method: "POST",
    body: JSON.stringify({ customer_id: customerId }),
  });
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to create reminder draft."));
  }
  return res.json();
}

export async function approveReminder(
  notificationId: string
): Promise<ReminderRecord> {
  const res = await authFetch(
    `/api/v1/reminders/${encodeURIComponent(notificationId)}/approve`,
    { method: "POST" }
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to approve reminder."));
  }
  return res.json();
}

export type ReceiptStatus =
  | "AWAITING_ACK"
  | "ACKNOWLEDGED"
  | "DISPUTED"
  | "REVOKED"
  | "EXPIRED";

export interface ReceiptRecord {
  receipt_id: string;
  receipt_token: string;
  transaction_id: string;
  transaction_reference: string;
  merchant_business_name: string;
  customer_id: string;
  customer_name: string;
  transaction_type: TransactionType;
  amount: number;
  previous_balance: number;
  updated_balance: number;
  status: ReceiptStatus;
  acknowledgement_note: string | null;
  acknowledged_at: string | null;
  dispute_reason: string | null;
  disputed_at: string | null;
  resolution_note: string | null;
  resolved_at: string | null;
  expires_at: string;
  created_at: string;
}

export interface PublicReceipt {
  receipt_token: string;
  transaction_reference: string;
  merchant_business_name: string;
  customer_name: string;
  transaction_type: TransactionType;
  amount: number;
  previous_balance: number;
  updated_balance: number;
  status: ReceiptStatus;
  acknowledgement_note: string | null;
  acknowledged_at: string | null;
  dispute_reason: string | null;
  disputed_at: string | null;
  disclaimer: string;
  expires_at: string;
  created_at: string;
}

export interface CustomerReconciliationItem {
  customer_id: string;
  customer_name: string;
  total_credit: number;
  total_repaid: number;
  outstanding_balance: number;
  acknowledged_count: number;
  pending_ack_count: number;
  disputed_count: number;
}

export interface TrustLoopSummary {
  awaiting_count: number;
  acknowledged_count: number;
  disputed_count: number;
  revoked_or_expired_count: number;
  receipts: ReceiptRecord[];
  customer_reconciliation: CustomerReconciliationItem[];
}

export async function fetchTrustLoop(
  statusFilter?: string,
  customerId?: string
): Promise<TrustLoopSummary> {
  const params = new URLSearchParams();
  if (statusFilter && statusFilter !== "ALL") params.set("status_filter", statusFilter);
  if (customerId) params.set("customer_id", customerId);
  const qs = params.toString() ? `?${params.toString()}` : "";
  const res = await authFetch(`/api/v1/trustloop${qs}`);
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load TrustLoop summary."));
  }
  return res.json();
}

export async function generateReceiptForTransaction(
  transactionId: string
): Promise<ReceiptRecord> {
  const res = await authFetch(
    `/api/v1/trustloop/receipts/${encodeURIComponent(transactionId)}`,
    { method: "POST" }
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to generate receipt."));
  }
  return res.json();
}

export async function revokeTrustLoopReceipt(
  receiptId: string
): Promise<ReceiptRecord> {
  const res = await authFetch(
    `/api/v1/trustloop/receipts/${encodeURIComponent(receiptId)}/revoke`,
    { method: "POST" }
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to revoke receipt link."));
  }
  return res.json();
}

export async function resolveTrustLoopDispute(
  receiptId: string,
  resolutionNote: string
): Promise<ReceiptRecord> {
  const res = await authFetch(
    `/api/v1/trustloop/receipts/${encodeURIComponent(receiptId)}/resolve`,
    {
      method: "POST",
      body: JSON.stringify({ resolution_note: resolutionNote }),
    }
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to resolve dispute."));
  }
  return res.json();
}

export async function fetchPublicReceipt(token: string): Promise<PublicReceipt> {
  const res = await fetch(
    `${API_BASE_URL}/api/v1/trustloop/public/${encodeURIComponent(token)}`
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Receipt not found or invalid."));
  }
  return res.json();
}

export async function acknowledgePublicReceipt(
  token: string,
  note?: string
): Promise<PublicReceipt> {
  const res = await fetch(
    `${API_BASE_URL}/api/v1/trustloop/public/${encodeURIComponent(token)}/acknowledge`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note: note || null }),
    }
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Could not acknowledge receipt."));
  }
  return res.json();
}

export async function disputePublicReceipt(
  token: string,
  reason: string
): Promise<PublicReceipt> {
  const res = await fetch(
    `${API_BASE_URL}/api/v1/trustloop/public/${encodeURIComponent(token)}/dispute`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reason }),
    }
  );
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Could not submit discrepancy report."));
  }
  return res.json();
}

export interface PulseInsight {
  id: string;
  severity: "info" | "positive" | "warning";
  title: string;
  explanation: string;
  supporting_metric: string;
}

export interface DuplicateCandidate {
  customer_name: string;
  transaction_type: TransactionType;
  amount: number;
  first_transaction_id: string;
  second_transaction_id: string;
  minutes_apart: number;
}

export interface BusinessPulse {
  today_credit: number;
  today_repaid: number;
  yesterday_repaid: number;
  total_outstanding: number;
  pending_customers_count: number;
  disputed_receipts_count: number;
  pending_ack_count: number;
  insights: PulseInsight[];
  duplicate_candidates: DuplicateCandidate[];
}

export async function fetchBusinessPulse(): Promise<BusinessPulse> {
  const res = await authFetch("/api/v1/reports/pulse");
  if (!res.ok) {
    throw new Error(await parseApiError(res, "Failed to load Business Pulse."));
  }
  return res.json();
}
