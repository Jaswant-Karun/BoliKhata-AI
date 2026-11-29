"use client";

import { useCallback } from "react";
import { ReceiptText } from "lucide-react";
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
import { fetchTransactions } from "@/services/api";
import { Transaction } from "@/types";

const COLUMNS: Column<Transaction>[] = [
  {
    key: "customer",
    header: "Customer",
    render: (t) => (
      <div>
        <p className="font-semibold text-slate-900">{t.customer_name}</p>
        <p className="text-xs text-slate-500">{t.description}</p>
      </div>
    ),
  },
  {
    key: "type",
    header: "Type",
    render: (t) => (
      <Badge variant={t.transaction_type === "CREDIT" ? "primary" : "success"}>
        {t.transaction_type}
      </Badge>
    ),
  },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    render: (t) => (
      <span className="font-mono font-semibold text-slate-900">
        ₹{t.amount.toLocaleString("en-IN")}
      </span>
    ),
  },
  {
    key: "date",
    header: "Date",
    align: "right",
    render: (t) => (
      <span className="text-xs text-slate-500">
        {new Date(t.created_at).toLocaleDateString("en-IN")}
      </span>
    ),
  },
];

export default function AppTransactionsPage() {
  const loadFn = useCallback(() => fetchTransactions(), []);
  const {
    data: transactions,
    loading,
    error,
    reload,
  } = useAsyncData<Transaction[]>(loadFn, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="Chronological log of all confirmed credit and repayment entries."
      />

      {loading && (
        <LoadingState variant="skeleton" label="Loading transactions..." />
      )}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && transactions.length === 0 && (
        <EmptyState
          icon={<ReceiptText className="h-6 w-6" />}
          title="No transactions recorded"
          description="Confirmed credit and repayment entries will appear here."
        />
      )}
      {!loading && !error && transactions.length > 0 && (
        <DataTable
          columns={COLUMNS}
          data={transactions}
          rowKey={(t) => t.transaction_id}
        />
      )}
    </div>
  );
}
