"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  Input,
  LoadingState,
  ErrorState,
} from "@/components/ui";
import { VoiceWorkspaceView } from "@/components/app/VoiceWorkspaceView";
import { useAuth } from "@/hooks/useAuth";
import { useAsyncData } from "@/hooks/useAsyncData";
import {
  fetchBusinessSummary,
  fetchCustomers,
  type BusinessSummaryResponse,
} from "@/services/api";
import { Customer } from "@/types";

export function MobileHomeView() {
  const { user } = useAuth();
  const [custQuery, setCustQuery] = useState("");

  const loadFn = useCallback(async () => {
    const [summary, customers] = await Promise.all([
      fetchBusinessSummary(),
      fetchCustomers(),
    ]);
    return { summary, customers };
  }, []);

  const { data, loading, error, reload } = useAsyncData<{
    summary: BusinessSummaryResponse;
    customers: Customer[];
  } | null>(loadFn, null);

  useEffect(() => {
    const onUpdated = () => {
      reload();
    };
    window.addEventListener("bolikhata:ledger-updated", onUpdated);
    return () => window.removeEventListener("bolikhata:ledger-updated", onUpdated);
  }, [reload]);

  const matchingCustomers =
    data?.customers
      .filter((c) =>
        custQuery.trim()
          ? c.name.toLowerCase().includes(custQuery.trim().toLowerCase())
          : true
      )
      .slice(0, 4) ?? [];

  return (
    <div className="space-y-5">
      {/* 1. Greeting & Merchant Name */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">
            Namaste, {user?.name || "Merchant"}
          </p>
          <h1 className="text-lg sm:text-2xl font-bold text-slate-900 truncate">
            {user?.business_name || "Your Voice Ledger"}
          </h1>
        </div>
        <Badge variant="cyan">Live Ledger</Badge>
      </div>

      {/* 2, 3, 4. Today's Credit, Today's Repayments, Total Outstanding */}
      {loading && <LoadingState variant="skeleton" label="Loading summary..." />}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && data && (
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <Card>
            <CardContent className="p-3 sm:p-4">
              <p className="text-[11px] font-medium text-slate-500 truncate">
                Today Credit
              </p>
              <p className="font-mono text-sm sm:text-xl font-bold text-slate-900 mt-0.5 truncate">
                ₹{data.summary.daily_summary.credit_total.toLocaleString("en-IN")}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4">
              <p className="text-[11px] font-medium text-slate-500 truncate">
                Today Repaid
              </p>
              <p className="font-mono text-sm sm:text-xl font-bold text-emerald-700 mt-0.5 truncate">
                ₹{data.summary.daily_summary.repayment_total.toLocaleString("en-IN")}
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50/40">
            <CardContent className="p-3 sm:p-4">
              <p className="text-[11px] font-medium text-blue-800 truncate">
                Total Due
              </p>
              <p className="font-mono text-sm sm:text-xl font-bold text-blue-900 mt-0.5 truncate">
                ₹{data.summary.total_outstanding_credit.toLocaleString("en-IN")}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 5. Main Voice Transaction Action */}
      <VoiceWorkspaceView
        title="Speak to Record"
        subtitle="Tap the microphone to add credit, record repayments, or check balances."
      />

      {/* 6. Quick Customer Search */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Quick Customer Search
            </h2>
            <Link
              href="/app/customers"
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              View all
            </Link>
          </div>
          <Input
            placeholder="Search customer name..."
            value={custQuery}
            onChange={(e) => setCustQuery(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
          {matchingCustomers.length > 0 && (
            <div className="space-y-1.5">
              {matchingCustomers.map((c) => (
                <Link
                  key={c.customer_id}
                  href={`/app/customers/${c.customer_id}`}
                  className="min-h-[44px] flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs hover:bg-blue-50/50 transition-colors"
                >
                  <span className="font-semibold text-slate-900">{c.name}</span>
                  <span className="font-mono font-bold text-slate-900 inline-flex items-center gap-1">
                    ₹{c.outstanding_balance.toLocaleString("en-IN")}
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 7. Recent Transactions */}
      {data && data.summary.recent_transactions.length > 0 && (
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                Recent Transactions
              </h2>
              <Link
                href="/app/transactions"
                className="text-xs font-medium text-blue-600 hover:underline"
              >
                All history
              </Link>
            </div>
            <div className="space-y-2">
              {data.summary.recent_transactions.slice(0, 4).map((t) => (
                <div
                  key={t.transaction_id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs"
                >
                  <div className="min-w-0 pr-2">
                    <p className="font-semibold text-slate-900 truncate">
                      {t.customer_name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {t.transaction_type} ·{" "}
                      {new Date(t.transaction_date).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <span className="font-mono font-bold text-slate-900 shrink-0">
                    ₹{t.amount.toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
