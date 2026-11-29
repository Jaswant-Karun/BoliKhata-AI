"use client";

import { useCallback, useState } from "react";
import {
  ArrowUpRight,
  ArrowDownLeft,
  Users,
  ReceiptText,
  Download,
  Activity,
  AlertTriangle,
} from "lucide-react";
import {
  Badge,
  PageHeader,
  Button,
  Card,
  CardContent,
  LoadingState,
  ErrorState,
  useToast,
} from "@/components/ui";
import { useAsyncData } from "@/hooks/useAsyncData";
import {
  downloadLedgerCsv,
  fetchBusinessPulse,
  fetchBusinessSummary,
  type BusinessPulse,
  type BusinessSummaryResponse,
} from "@/services/api";

export default function AppReportsPage() {
  const { showToast } = useToast();
  const [exporting, setExporting] = useState(false);

  const loadFn = useCallback(async () => {
    const [summary, pulse] = await Promise.all([
      fetchBusinessSummary(),
      fetchBusinessPulse(),
    ]);
    return { summary, pulse };
  }, []);
  const { data: bundle, loading, error, reload } = useAsyncData<{
    summary: BusinessSummaryResponse;
    pulse: BusinessPulse;
  } | null>(loadFn, null);
  const data = bundle?.summary ?? null;
  const pulse = bundle?.pulse ?? null;

  const handleExport = async () => {
    setExporting(true);
    try {
      await downloadLedgerCsv();
      showToast({
        variant: "success",
        title: "CSV Exported",
        description: "Downloaded bolikhata-ledger.csv.",
      });
    } catch (err) {
      showToast({
        variant: "error",
        title: "Export Failed",
        description: err instanceof Error ? err.message : "Could not export CSV.",
      });
    } finally {
      setExporting(false);
    }
  };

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
        description="Daily, weekly, and overall financial summaries from MongoDB."
        actions={
          <Button
            size="sm"
            variant="outline"
            loading={exporting}
            onClick={handleExport}
            leftIcon={<Download className="h-4 w-4" />}
          >
            Export CSV
          </Button>
        }
      />

      {loading && <LoadingState variant="skeleton" label="Calculating summary..." />}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && data && (
        <div className="space-y-6">
          {/* BoliKhata Business Pulse — Explainable Insights */}
          {pulse && (
            <Card className="border-blue-200/80 bg-gradient-to-br from-blue-50/40 via-white to-cyan-50/40">
              <CardContent className="p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-600" />
                    <h2 className="text-base font-bold text-[#0B1F3A]">
                      BoliKhata Business Pulse
                    </h2>
                  </div>
                  <Badge variant="cyan">MongoDB-Backed Insights</Badge>
                </div>

                {pulse.insights.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    Record credit or repayment transactions to generate
                    transaction-backed insights.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {pulse.insights.map((ins) => (
                      <div
                        key={ins.id}
                        className={`rounded-xl border p-3.5 bg-white space-y-1 ${
                          ins.severity === "warning"
                            ? "border-amber-200"
                            : ins.severity === "positive"
                              ? "border-emerald-200"
                              : "border-slate-200"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#0B1F3A]">
                            {ins.title}
                          </span>
                          <Badge
                            variant={
                              ins.severity === "warning"
                                ? "warning"
                                : ins.severity === "positive"
                                  ? "success"
                                  : "primary"
                            }
                          >
                            {ins.supporting_metric}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-600">{ins.explanation}</p>
                      </div>
                    ))}
                  </div>
                )}

                {pulse.duplicate_candidates.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      Possible duplicate entries detected:{" "}
                      {pulse.duplicate_candidates
                        .map(
                          (d) =>
                            `${d.customer_name} (₹${d.amount} ${d.transaction_type.toLowerCase()}, ${d.minutes_apart}m apart)`
                        )
                        .join("; ")}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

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

          {/* Daily & Weekly Summaries */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-5 space-y-3">
                <h2 className="text-sm font-semibold text-slate-900">
                  Today&apos;s Summary
                </h2>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <p className="text-slate-500">Credit</p>
                    <p className="font-mono font-bold text-slate-900">
                      ₹{data.daily_summary.credit_total.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Repaid</p>
                    <p className="font-mono font-bold text-emerald-700">
                      ₹{data.daily_summary.repayment_total.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Entries</p>
                    <p className="font-mono font-bold text-slate-900">
                      {data.daily_summary.transaction_count}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 space-y-3">
                <h2 className="text-sm font-semibold text-slate-900">
                  Last 7 Days Summary
                </h2>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <p className="text-slate-500">Credit</p>
                    <p className="font-mono font-bold text-slate-900">
                      ₹{data.weekly_summary.credit_total.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Repaid</p>
                    <p className="font-mono font-bold text-emerald-700">
                      ₹{data.weekly_summary.repayment_total.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Entries</p>
                    <p className="font-mono font-bold text-slate-900">
                      {data.weekly_summary.transaction_count}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
