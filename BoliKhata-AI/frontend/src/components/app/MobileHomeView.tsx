"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, Mic, PlusCircle, ArrowDownLeft, Users, Sparkles, X } from "lucide-react";
import {
  Badge,
  Button,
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
  const [guideOpen, setGuideOpen] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return window.sessionStorage.getItem("bolikhata_demo_guide_dismissed") !== "1";
  });

  useEffect(() => {
    const onOpenGuide = () => {
      window.sessionStorage.removeItem("bolikhata_demo_guide_dismissed");
      setGuideOpen(true);
    };
    window.addEventListener("bolikhata:open-demo-guide", onOpenGuide);
    return () => window.removeEventListener("bolikhata:open-demo-guide", onOpenGuide);
  }, []);

  const dismissGuide = () => {
    setGuideOpen(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("bolikhata_demo_guide_dismissed", "1");
    }
  };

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
        <Badge variant="cyan">{user?.is_demo ? "Demo Store" : "Live Ledger"}</Badge>
      </div>

      {/* Guided Judge Onboarding Card (shown in Demo Mode) */}
      {user?.is_demo && guideOpen && (
        <Card className="border-blue-200 bg-gradient-to-br from-blue-50/80 via-white to-cyan-50/70 shadow-sm">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Guided Judge Walkthrough
                </span>
                <h2 className="text-lg font-bold text-[#0B1F3A]">
                  Welcome to BoliKhata AI
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Experience how a merchant can manage customer credit and
                  repayments simply by speaking.
                </p>
              </div>
              <button
                type="button"
                onClick={dismissGuide}
                aria-label="Dismiss guided walkthrough"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              {[
                { step: "1", text: 'Try a voice transaction ("Add 500 rupees credit to Ravi")' },
                { step: "2", text: "Confirm and save it to MongoDB" },
                { step: "3", text: "Explore the customer ledger (Ravi, Kumar, Priya...)" },
                { step: "4", text: "Record a repayment (₹200) and view updated balance" },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-blue-100 bg-white p-3 flex items-start gap-2.5"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                    {item.step}
                  </span>
                  <span className="text-slate-700 font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link href="/app/voice">
                <Button size="sm" leftIcon={<Mic className="h-4 w-4" />}>
                  Start Guided Demo
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={dismissGuide}>
                Explore Workspace
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Action Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <Link href="/app/voice">
          <Button
            size="md"
            className="w-full"
            leftIcon={<Mic className="h-4 w-4" />}
          >
            Speak to BoliKhata
          </Button>
        </Link>
        <Link href="/app/ledger">
          <Button
            variant="outline"
            size="md"
            className="w-full bg-white"
            leftIcon={<PlusCircle className="h-4 w-4 text-blue-600" />}
          >
            Add Credit
          </Button>
        </Link>
        <Link href="/app/ledger">
          <Button
            variant="outline"
            size="md"
            className="w-full bg-white"
            leftIcon={<ArrowDownLeft className="h-4 w-4 text-emerald-600" />}
          >
            Record Repayment
          </Button>
        </Link>
        <Link href="/app/customers">
          <Button
            variant="outline"
            size="md"
            className="w-full bg-white"
            leftIcon={<Users className="h-4 w-4 text-slate-700" />}
          >
            View Customers
          </Button>
        </Link>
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
