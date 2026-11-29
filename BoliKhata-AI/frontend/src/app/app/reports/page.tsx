"use client";

import { useCallback, useState } from "react";
import {
  ArrowUpRight,
  ArrowDownLeft,
  Users,
  ReceiptText,
  Download,
} from "lucide-react";
import {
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
  fetchBusinessSummary,
  type BusinessSummaryResponse,
} from "@/services/api";

export default function AppReportsPage() {
  const { showToast } = useToast();
  const [exporting, setExporting] = useState(false);

  const loadFn = useCallback(() => fetchBusinessSummary(), []);
  const { data, loading, error, reload } =
    useAsyncData<BusinessSummaryResponse | null>(loadFn, null);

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
