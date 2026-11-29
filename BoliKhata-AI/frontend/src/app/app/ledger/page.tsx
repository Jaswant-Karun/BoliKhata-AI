"use client";

import { useCallback } from "react";
import Link from "next/link";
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
import { useAsyncData } from "@/hooks/useAsyncData";
import { fetchCustomers } from "@/services/api";
import { Customer } from "@/types";

const COLUMNS: Column<Customer>[] = [
  {
    key: "name",
    header: "Customer",
    render: (c) => (
      <Link
        href={`/app/customers/${c.customer_id}`}
        className="font-semibold text-blue-700 hover:underline"
      >
        {c.name}
      </Link>
    ),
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
  const loadFn = useCallback(() => fetchCustomers(), []);
  const { data: customers, loading, error, reload } = useAsyncData<Customer[]>(
    loadFn,
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Ledger"
        description="Verified credit, repayment, and outstanding balance breakdown per customer."
      />

      {loading && <LoadingState variant="skeleton" label="Loading ledger..." />}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}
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
