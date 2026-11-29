import { authFetch } from "@/services/auth";
import { Customer, HealthStatus, Transaction } from "@/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:8000";

export async function fetchHealth(): Promise<HealthStatus> {
  const res = await fetch(`${API_BASE_URL}/api/health`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Health check failed with status ${res.status}`);
  }
  return res.json();
}

export async function fetchCustomers(query?: string): Promise<Customer[]> {
  const qs = query?.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
  const res = await authFetch(`/api/customers${qs}`);
  if (!res.ok) {
    throw new Error("Failed to load customers.");
  }
  return res.json();
}

export async function createCustomer(payload: {
  name: string;
  phone?: string;
}): Promise<Customer> {
  const res = await authFetch("/api/customers", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to create customer.");
  }
  return res.json();
}

export async function fetchTransactions(customerId?: string): Promise<Transaction[]> {
  const qs = customerId ? `?customer_id=${encodeURIComponent(customerId)}` : "";
  const res = await authFetch(`/api/transactions${qs}`);
  if (!res.ok) {
    throw new Error("Failed to load transactions.");
  }
  return res.json();
}
