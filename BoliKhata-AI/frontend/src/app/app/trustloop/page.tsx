"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  Copy,
  ExternalLink,
  Ban,
  ShieldCheck,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  ErrorState,
  Input,
  LoadingState,
  PageHeader,
  useToast,
} from "@/components/ui";
import { useAsyncData } from "@/hooks/useAsyncData";
import {
  fetchTrustLoop,
  resolveTrustLoopDispute,
  revokeTrustLoopReceipt,
  type ReceiptRecord,
  type TrustLoopSummary,
} from "@/services/api";

const FILTERS = [
  { key: "ALL", label: "All" },
  { key: "AWAITING_ACK", label: "Awaiting Ack" },
  { key: "ACKNOWLEDGED", label: "Acknowledged" },
  { key: "DISPUTED", label: "Disputed" },
  { key: "REVOKED", label: "Revoked" },
];

export default function TrustLoopPage() {
  const { showToast } = useToast();
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [resolutionNote, setResolutionNote] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadFn = useCallback(
    () => fetchTrustLoop(statusFilter),
    [statusFilter]
  );

  const { data, loading, error, reload } = useAsyncData<TrustLoopSummary | null>(
    loadFn,
    null
  );

  const copyShareLink = async (token: string) => {
    const url = `${window.location.origin}/receipt/${token}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast({
        variant: "success",
        title: "Receipt Link Copied",
        description: "Share this link with your customer for acknowledgement.",
      });
    } catch {
      showToast({
        variant: "info",
        title: "Receipt Link",
        description: url,
      });
    }
  };

  const handleRevoke = async (receiptId: string) => {
    setBusyId(receiptId);
    try {
      await revokeTrustLoopReceipt(receiptId);
      showToast({ variant: "success", title: "Receipt link revoked." });
      reload();
    } catch (err) {
      showToast({
        variant: "error",
        title: "Failed",
        description: err instanceof Error ? err.message : "Could not revoke.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleResolve = async (e: React.FormEvent, receiptId: string) => {
    e.preventDefault();
    if (resolutionNote.trim().length < 3) return;
    setBusyId(receiptId);
    try {
      await resolveTrustLoopDispute(receiptId, resolutionNote.trim());
      setResolvingId(null);
      setResolutionNote("");
      showToast({
        variant: "success",
        title: "Dispute Resolved",
        description: "Recorded resolution note in audit history.",
      });
      reload();
    } catch (err) {
      showToast({
        variant: "error",
        title: "Failed",
        description: err instanceof Error ? err.message : "Could not resolve.",
      });
    } finally {
      setBusyId(null);
    }
  };

  const badgeForStatus = (st: ReceiptRecord["status"]) => {
    if (st === "ACKNOWLEDGED") return <Badge variant="success">Acknowledged</Badge>;
    if (st === "DISPUTED") return <Badge variant="danger">Disputed</Badge>;
    if (st === "REVOKED") return <Badge variant="default">Revoked</Badge>;
    if (st === "EXPIRED") return <Badge variant="warning">Expired</Badge>;
    return <Badge variant="cyan">Awaiting Ack</Badge>;
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="BoliKhata TrustLoop"
        description="Speak. Verify. Remember. Reconcile. Share verifiable receipts and track customer acknowledgements."
      />

      {loading && <LoadingState variant="skeleton" label="Loading TrustLoop receipts..." />}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && data && (
        <>
          {/* Summary Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-slate-500">Awaiting Ack</p>
                <p className="font-mono text-2xl font-bold text-cyan-700 mt-1">
                  {data.awaiting_count}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-slate-500">Acknowledged</p>
                <p className="font-mono text-2xl font-bold text-emerald-700 mt-1">
                  {data.acknowledged_count}
                </p>
              </CardContent>
            </Card>
            <Card className={data.disputed_count > 0 ? "border-red-200 bg-red-50/40" : ""}>
              <CardContent className="p-4">
                <p className="text-xs text-slate-500">Disputed</p>
                <p className="font-mono text-2xl font-bold text-red-700 mt-1">
                  {data.disputed_count}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-slate-500">Revoked / Expired</p>
                <p className="font-mono text-2xl font-bold text-slate-700 mt-1">
                  {data.revoked_or_expired_count}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setStatusFilter(f.key)}
                className={`min-h-[38px] rounded-full px-4 text-xs font-semibold transition-colors ${
                  statusFilter === f.key
                    ? "bg-[#0B1F3A] text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Receipts List */}
          <div className="space-y-3">
            {data.receipts.length === 0 ? (
              <EmptyState
                icon={<ShieldCheck className="h-6 w-6" />}
                title="No receipts in this view"
                description="Confirm a credit or repayment transaction to automatically generate a TrustLoop receipt."
              />
            ) : (
              data.receipts.map((r) => (
                <Card key={r.receipt_id}>
                  <CardContent className="p-4 sm:p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-[#0B1F3A]">
                            {r.transaction_reference}
                          </span>
                          {badgeForStatus(r.status)}
                          <Badge variant={r.transaction_type === "CREDIT" ? "primary" : "success"}>
                            {r.transaction_type} · ₹{r.amount.toLocaleString("en-IN")}
                          </Badge>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">
                          {r.customer_name} · Updated balance: ₹
                          {r.updated_balance.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyShareLink(r.receipt_token)}
                          leftIcon={<Copy className="h-3.5 w-3.5" />}
                        >
                          Copy Link
                        </Button>
                        <Link href={`/receipt/${r.receipt_token}`} target="_blank">
                          <Button
                            variant="outline"
                            size="sm"
                            leftIcon={<ExternalLink className="h-3.5 w-3.5" />}
                          >
                            Open Receipt
                          </Button>
                        </Link>
                        {r.status === "AWAITING_ACK" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            loading={busyId === r.receipt_id}
                            onClick={() => handleRevoke(r.receipt_id)}
                            leftIcon={<Ban className="h-3.5 w-3.5 text-slate-500" />}
                          >
                            Revoke
                          </Button>
                        )}
                      </div>
                    </div>

                    {r.status === "DISPUTED" && (
                      <div className="rounded-xl border border-red-200 bg-red-50 p-3 space-y-2 text-xs text-red-900">
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-semibold">
                            <AlertTriangle className="h-4 w-4 text-red-600 shrink-0" />
                            Dispute Reason: {r.dispute_reason}
                          </span>
                          {resolvingId !== r.receipt_id && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setResolvingId(r.receipt_id)}
                            >
                              Resolve
                            </Button>
                          )}
                        </div>
                        {resolvingId === r.receipt_id && (
                          <form
                            onSubmit={(e) => handleResolve(e, r.receipt_id)}
                            className="flex flex-col sm:flex-row gap-2 pt-1"
                          >
                            <Input
                              placeholder="Resolution note (original transaction stays preserved)"
                              value={resolutionNote}
                              onChange={(e) => setResolutionNote(e.target.value)}
                              required
                            />
                            <Button
                              type="submit"
                              size="sm"
                              loading={busyId === r.receipt_id}
                            >
                              Save Resolution
                            </Button>
                          </form>
                        )}
                      </div>
                    )}

                    {r.resolution_note && (
                      <p className="text-xs text-emerald-700 inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Resolved: {r.resolution_note}
                      </p>
                    )}

                    {r.status === "AWAITING_ACK" && (
                      <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Expires {new Date(r.expires_at).toLocaleDateString("en-IN")}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Smart Khata Reconciliation */}
          <Card>
            <CardContent className="p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-[#0B1F3A]">
                  Smart Khata Reconciliation
                </h2>
                <p className="text-xs text-slate-500">
                  All valid transactions are included in outstanding balances,
                  while tracking acknowledgement and dispute counts per customer.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-4 font-semibold">Customer</th>
                      <th className="py-2 pr-4 font-semibold">Total Credit</th>
                      <th className="py-2 pr-4 font-semibold">Total Repaid</th>
                      <th className="py-2 pr-4 font-semibold">Outstanding</th>
                      <th className="py-2 pr-4 font-semibold">Ack</th>
                      <th className="py-2 pr-4 font-semibold">Pending</th>
                      <th className="py-2 font-semibold">Disputed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.customer_reconciliation.map((row) => (
                      <tr key={row.customer_id}>
                        <td className="py-2.5 pr-4 font-semibold text-[#0B1F3A]">
                          <Link
                            href={`/app/customers/${row.customer_id}`}
                            className="hover:text-blue-600 hover:underline"
                          >
                            {row.customer_name}
                          </Link>
                        </td>
                        <td className="py-2.5 pr-4 font-mono">
                          ₹{row.total_credit.toLocaleString("en-IN")}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-emerald-700">
                          ₹{row.total_repaid.toLocaleString("en-IN")}
                        </td>
                        <td className="py-2.5 pr-4 font-mono font-bold text-blue-700">
                          ₹{row.outstanding_balance.toLocaleString("en-IN")}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-emerald-700">
                          {row.acknowledged_count}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-cyan-700">
                          {row.pending_ack_count}
                        </td>
                        <td className="py-2.5 font-mono text-red-700">
                          {row.disputed_count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
