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
import { fetchBusinessSummary, type BusinessSummaryResponse } from "@/services/api";

export default function AppReportsPage() {
  const loadFn = useCallback(() => fetchBusinessSummary(), []);

  const { data, loading, error, reload } =
    useAsyncData<BusinessSummaryResponse | null>(loadFn, null);

  const stats = data
    ? [
        {
          label: "Total Outstanding Credit",
          value: `₹${data.total_outstanding_credit.toLocaleString("en-IN")}`,
          icon: ArrowUpRight,
          accent: "text-blue-600",
        },
        {
          label: "Total Repayments",
          value: `₹${data.total_repaid.toLocaleString("en-IN")}`,
          icon: ArrowDownLeft,
          accent: "text-emerald-600",
        },
        {
          label: "Active Customers",
          value: `${data.customer_count}`,
          icon: Users,
          accent: "text-slate-700",
        },
        {
          label: "Confirmed Transactions",
          value: `${data.transaction_count}`,
          icon: ReceiptText,
          accent: "text-cyan-600",
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Business Reports"
        description="Live financial summary calculated on the server from your verified MongoDB records."
      />

      {loading && <LoadingState variant="skeleton" label="Calculating summary..." />}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && data && (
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
