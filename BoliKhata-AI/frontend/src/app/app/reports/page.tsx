"use client";

import { useCallback } from "react";
import { ArrowUpRight, ArrowDownLeft, Users, ReceiptText } from "lucide-react";
import {
  PageHeader,
  Card,
  CardContent,
  LoadingState,
  ErrorState,
} from "@/components/ui";
import { useAsyncData } from "@/hooks/useAsyncData";
import { fetchCustomers, fetchTransactions } from "@/services/api";
import { Customer, Transaction } from "@/types";

export default function AppReportsPage() {
  const loadFn = useCallback(async () => {
    const [customers, transactions] = await Promise.all([
      fetchCustomers(),
      fetchTransactions(),
    ]);
    return { customers, transactions };
  }, []);

  const { data, loading, error, reload } = useAsyncData<{
    customers: Customer[];
    transactions: Transaction[];
  }>(loadFn, { customers: [], transactions: [] });

  const totalOutstanding = data.customers.reduce(
    (sum, c) => sum + c.outstanding_balance,
    0
  );
  const totalRepaid = data.customers.reduce((sum, c) => sum + c.total_repaid, 0);

  const stats = [
    {
      label: "Total Outstanding Credit",
      value: `₹${totalOutstanding.toLocaleString("en-IN")}`,
      icon: ArrowUpRight,
      accent: "text-blue-600",
    },
    {
      label: "Total Repayments",
      value: `₹${totalRepaid.toLocaleString("en-IN")}`,
      icon: ArrowDownLeft,
      accent: "text-emerald-600",
    },
    {
      label: "Active Customers",
      value: `${data.customers.length}`,
      icon: Users,
      accent: "text-slate-700",
    },
    {
      label: "Confirmed Transactions",
      value: `${data.transactions.length}`,
      icon: ReceiptText,
      accent: "text-cyan-600",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Business Reports"
        description="Live financial summary calculated from your verified MongoDB records."
      />

      {loading && <LoadingState variant="skeleton" label="Calculating summary..." />}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map(({ label, value, icon: Icon, accent }) => (
            <Card key={label}>
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">{label}</p>
                  <p className="font-mono text-2xl font-bold text-slate-900 mt-1">
                    {value}
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 border border-slate-200">
                  <Icon className={`h-5 w-5 ${accent}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
