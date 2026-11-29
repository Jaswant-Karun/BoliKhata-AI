"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Mic,
  PlusCircle,
  ArrowDownLeft,
  Users,
  Sparkles,
  X,
  RefreshCw,
  ArrowUpRight,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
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
  fetchBusinessPulse,
  fetchBusinessSummary,
  fetchCustomers,
  type BusinessPulse,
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
    const [summary, customers, pulse] = await Promise.all([
      fetchBusinessSummary(),
      fetchCustomers(),
      fetchBusinessPulse(),
    ]);
    return { summary, customers, pulse };
  }, []);

  const { data, loading, error, reload } = useAsyncData<{
    summary: BusinessSummaryResponse;
    customers: Customer[];
    pulse: BusinessPulse;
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
      .slice(0, 6) ?? [];

  return (
    <div className="space-y-5">
      {/* Operational Overview Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3A] truncate">
            Operational Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 truncate">
            Namaste, {user?.name || "Merchant"} ·{" "}
            {user?.business_name || "Your Voice Ledger"}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={reload}
            className="bg-white"
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            Refresh
          </Button>
          <Link href="/app/ledger">
            <Button size="sm" leftIcon={<PlusCircle className="h-3.5 w-3.5" />}>
              New Entry
            </Button>
          </Link>
        </div>
      </div>

      {/* Guided Judge Onboarding Card (shown in Demo Mode) */}
      {user?.is_demo && guideOpen && (
        <Card className="border-indigo-200 bg-gradient-to-r from-indigo-50/70 via-white to-blue-50/70 shadow-xs">
          <CardContent className="p-4 sm:p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Guided Judge Walkthrough
                </span>
                <h2 className="text-base font-bold text-[#0B1F3A]">
                  Welcome to BoliKhata AI
                </h2>
                <p className="text-xs text-slate-600">
                  Experience how a merchant manages credit, repayments, and
                  TrustLoop receipts simply by speaking.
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
              {[
                { step: "1", text: 'Speak or type: "Add 500 rupees credit to Ravi"' },
                { step: "2", text: "Confirm preview & open TrustLoop receipt" },
                { step: "3", text: "Explore customer balances & ledger history" },
                { step: "4", text: "Record ₹200 repayment & check Business Pulse" },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-indigo-100 bg-white p-2.5 flex items-start gap-2"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                    {item.step}
                  </span>
                  <span className="text-slate-700 font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <Link href="/app/voice">
                <Button size="sm" leftIcon={<Mic className="h-3.5 w-3.5" />}>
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

      {/* Dense 4-Column Operational KPI Grid */}
      {loading && <LoadingState variant="skeleton" label="Loading operational overview..." />}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && data && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Card className="bg-white border-slate-200/90">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Today Credit
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="font-mono text-2xl font-extrabold text-[#0B1F3A]">
                ₹{data.summary.daily_summary.credit_total.toLocaleString("en-IN")}
              </p>
              <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700">
                {data.summary.daily_summary.transaction_count} today entries
              </span>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200/90">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Today Repaid
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <ArrowDownLeft className="h-4 w-4" />
                </span>
              </div>
              <p className="font-mono text-2xl font-extrabold text-emerald-700">
                ₹{data.summary.daily_summary.repayment_total.toLocaleString("en-IN")}
              </p>
              <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                Collected today
              </span>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200/90">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Total Outstanding
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                  <Users className="h-4 w-4" />
                </span>
              </div>
              <p className="font-mono text-2xl font-extrabold text-[#0B1F3A]">
                ₹{data.summary.total_outstanding_credit.toLocaleString("en-IN")}
              </p>
              <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800">
                {data.pulse.pending_customers_count} pending customer(s)
              </span>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200/90">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  TrustLoop Status
                </span>
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                    data.pulse.disputed_receipts_count > 0
                      ? "bg-red-50 text-red-600"
                      : "bg-cyan-50 text-cyan-700"
                  }`}
                >
                  {data.pulse.disputed_receipts_count > 0 ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                </span>
              </div>
              <p className="font-mono text-2xl font-extrabold text-[#0B1F3A]">
                {data.pulse.pending_ack_count}
              </p>
              <Link href="/app/trustloop">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                    data.pulse.disputed_receipts_count > 0
                      ? "bg-red-50 text-red-700"
                      : "bg-cyan-50 text-cyan-800"
                  }`}
                >
                  {data.pulse.disputed_receipts_count > 0
                    ? `${data.pulse.disputed_receipts_count} disputed · Review →`
                    : "Awaiting customer ack →"}
                </span>
              </Link>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Balanced 2-Column Workspace (Zero Blank Space) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7">
          <VoiceWorkspaceView
            title="Speak to BoliKhata"
            subtitle="Tap the microphone to record credit, repayments, or check customer balances."
          />
        </div>

        <div className="xl:col-span-5 space-y-4">
          {/* Quick Actions */}
          <Card>
            <CardContent className="p-4 space-y-3">
              <h2 className="text-sm font-bold text-[#0B1F3A]">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/app/ledger">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-white"
                    leftIcon={<PlusCircle className="h-4 w-4 text-blue-600" />}
                  >
                    Add Credit
                  </Button>
                </Link>
                <Link href="/app/ledger">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-white"
                    leftIcon={<ArrowDownLeft className="h-4 w-4 text-emerald-600" />}
                  >
                    Record Repayment
                  </Button>
                </Link>
                <Link href="/app/trustloop">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-white"
                    leftIcon={<ShieldCheck className="h-4 w-4 text-cyan-700" />}
                  >
                    TrustLoop
                  </Button>
                </Link>
                <Link href="/app/reports">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full bg-white"
                    leftIcon={<Users className="h-4 w-4 text-indigo-600" />}
                  >
                    Business Pulse
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Customer Balances Directory */}
          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#0B1F3A]">
                  Customer Balances
                </h2>
                <Link
                  href="/app/customers"
                  className="text-xs font-semibold text-blue-600 hover:underline"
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
              <div className="space-y-1.5">
                {matchingCustomers.length === 0 ? (
                  <p className="text-xs text-slate-500 py-3 text-center">
                    No matching customers found.
                  </p>
                ) : (
                  matchingCustomers.map((c) => (
                    <Link
                      key={c.customer_id}
                      href={`/app/customers/${c.customer_id}`}
                      className="min-h-[44px] flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs hover:bg-blue-50/60 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#0B1F3A] truncate">
                          {c.name}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          Credit: ₹{c.total_credit.toLocaleString("en-IN")} ·
                          Repaid: ₹{c.total_repaid.toLocaleString("en-IN")}
                        </p>
                      </div>
                      <span className="font-mono font-bold text-[#0B1F3A] inline-flex items-center gap-1 shrink-0">
                        {c.outstanding_balance > 0 ? (
                          <Badge variant="primary">
                            ₹{c.outstanding_balance.toLocaleString("en-IN")}
                          </Badge>
                        ) : (
                          <Badge variant="success">Settled</Badge>
                        )}
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      </span>
                    </Link>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
