"use client";

import { useCallback, useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import {
  PageHeader,
  DataTable,
  Badge,
  LoadingState,
  ErrorState,
  EmptyState,
  type Column,
} from "@/components/ui";
import { fetchCustomers } from "@/services/api";
import { Customer } from "@/types";

const COLUMNS: Column<Customer>[] = [
  {
    key: "name",
    header: "Customer",
    render: (c) => <span className="font-semibold text-slate-900">{c.name}</span>,
  },
  {
    key: "credit",
    header: "Total Credit",
    align: "right",
    render: (c) => (
      <span className="font-mono text-slate-700">
        ₹{c.total_credit.toLocaleString("en-IN")}
      </span>
    ),
  },
  {
    key: "repaid",
    header: "Total Repaid",
    align: "right",
    render: (c) => (
      <span className="font-mono text-emerald-700">
        ₹{c.total_repaid.toLocaleString("en-IN")}
      </span>
    ),
  },
  {
    key: "balance",
    header: "Outstanding",
    align: "right",
    render: (c) => (
      <Badge variant={c.outstanding_balance > 0 ? "primary" : "success"}>
        <span className="font-mono font-semibold">
          ₹{c.outstanding_balance.toLocaleString("en-IN")}
        </span>
      </Badge>
    ),
  },
];

export default function AppLedgerPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadLedger = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCustomers();
      setCustomers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load ledger.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLedger();
  }, [loadLedger]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Ledger"
        description="Verified credit, repayment, and outstanding balance breakdown per customer."
      />

      {loading && <LoadingState variant="skeleton" label="Loading ledger..." />}
      {!loading && error && <ErrorState message={error} onRetry={loadLedger} />}
      {!loading && !error && customers.length === 0 && (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="Your ledger is empty"
          description="Create a customer or record a voice transaction to see balances here."
        />
      )}
      {!loading && !error && customers.length > 0 && (
        <DataTable
          columns={COLUMNS}
          data={customers}
          rowKey={(c) => c.customer_id}
        />
      )}
    </div>
  );
}
