import { authFetch } from "@/services/auth";
import {
  Customer,
  HealthStatus,
  Transaction,
  TransactionType,
} from "@/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:8000";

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
}

export interface TransactionConfirmResponse {
  transaction: Transaction;
  customer_balance: number;
  idempotent_replay: boolean;
  spoken_confirmation: string;
}

export interface CustomerLedgerResponse {
  customer: Customer;
  transactions: Transaction[];
}

export interface BusinessSummaryResponse {
  total_outstanding_credit: number;
  total_repaid: number;
  total_credit_issued: number;
  customer_count: number;
  transaction_count: number;
  recent_transactions: Transaction[];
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
}): Promise<Transaction[]> {
  const params = new URLSearchParams();
  if (filters?.customerId) params.set("customer_id", filters.customerId);
  if (filters?.transactionType) params.set("transaction_type", filters.transactionType);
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
