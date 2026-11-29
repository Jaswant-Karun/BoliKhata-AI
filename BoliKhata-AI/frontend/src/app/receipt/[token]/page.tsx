"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Printer,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import {
  Badge,
  BrandLogo,
  Button,
  Card,
  CardContent,
  Input,
  LoadingState,
} from "@/components/ui";
import {
  acknowledgePublicReceipt,
  disputePublicReceipt,
  fetchPublicReceipt,
  type PublicReceipt,
} from "@/services/api";

function statusBadge(status: PublicReceipt["status"]) {
  if (status === "ACKNOWLEDGED") {
    return <Badge variant="success">Record Acknowledged</Badge>;
  }
  if (status === "DISPUTED") {
    return <Badge variant="danger">Discrepancy Reported</Badge>;
  }
  if (status === "REVOKED") {
    return <Badge variant="default">Link Revoked</Badge>;
  }
  if (status === "EXPIRED") {
    return <Badge variant="warning">Link Expired</Badge>;
  }
  return <Badge variant="cyan">Awaiting Customer Acknowledgement</Badge>;
}

function PublicReceiptContent() {
  const { token } = useParams<{ token: string }>();
  const [receipt, setReceipt] = useState<PublicReceipt | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [showDisputeForm, setShowDisputeForm] = useState(false);
  const [disputeReason, setDisputeReason] = useState("");
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchPublicReceipt(token)
      .then((data) => {
        if (!cancelled) {
          setReceipt(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Receipt not found.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleAcknowledge = async () => {
    setActionLoading(true);
    setError(null);
    try {
      const updated = await acknowledgePublicReceipt(token);
      setReceipt(updated);
      setActionMessage("Thank you. Customer acknowledged the displayed transaction record.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to acknowledge.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDispute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disputeReason.trim().length < 3) {
      setError("Please describe the discrepancy (at least 3 characters).");
      return;
    }
    setActionLoading(true);
    setError(null);
    try {
      const updated = await disputePublicReceipt(token, disputeReason.trim());
      setReceipt(updated);
      setShowDisputeForm(false);
      setActionMessage("Discrepancy reported. The merchant has been notified for review.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to report discrepancy.");
    } finally {
      setActionLoading(false);
    }
  };

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/receipt/${token}`
      : `/receipt/${token}`;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-lg space-y-5">
        <div className="flex items-center justify-between print:hidden">
          <Link href="/">
            <BrandLogo />
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            leftIcon={<Printer className="h-4 w-4" />}
          >
            Print Receipt
          </Button>
        </div>

        {loading && <LoadingState label="Loading digital receipt..." />}

        {!loading && error && !receipt && (
          <Card className="p-6 text-center space-y-3">
            <XCircle className="h-10 w-10 text-red-500 mx-auto" />
            <h1 className="text-lg font-bold text-[#0B1F3A]">Receipt Unavailable</h1>
            <p className="text-xs sm:text-sm text-slate-600">{error}</p>
            <Link href="/">
              <Button variant="outline" size="sm">
                Back to BoliKhata AI
              </Button>
            </Link>
          </Card>
        )}

        {!loading && receipt && (
          <Card className="border-slate-200 bg-white shadow-[var(--bk-shadow-md)] overflow-hidden">
            <div className="bg-[#0B1F3A] px-6 py-5 text-white flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
                  BoliKhata TrustLoop Receipt
                </p>
                <h1 className="text-lg font-bold mt-0.5">
                  {receipt.merchant_business_name}
                </h1>
              </div>
              <ShieldCheck className="h-7 w-7 text-cyan-300 shrink-0" />
            </div>

            <CardContent className="p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] text-slate-500">Reference</p>
                  <p className="font-mono text-sm font-bold text-[#0B1F3A]">
                    {receipt.transaction_reference}
                  </p>
                </div>
                {statusBadge(receipt.status)}
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {error}
                </div>
              )}

              {actionMessage && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
                  {actionMessage}
                </div>
              )}

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Customer</span>
                  <span className="font-semibold text-[#0B1F3A]">
                    {receipt.customer_name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Transaction Type</span>
                  <Badge
                    variant={receipt.transaction_type === "CREDIT" ? "primary" : "success"}
                  >
                    {receipt.transaction_type}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Amount</span>
                  <span className="font-mono text-lg font-extrabold text-[#0B1F3A]">
                    ₹{receipt.amount.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-xs pt-2 border-t border-slate-200">
                  <span className="text-slate-500">Previous Balance</span>
                  <span className="font-mono font-semibold text-slate-700">
                    ₹{receipt.previous_balance.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Updated Balance</span>
                  <span className="font-mono font-bold text-blue-700">
                    ₹{receipt.updated_balance.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Recorded At</span>
                  <span className="text-slate-700">
                    {new Date(receipt.created_at).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Scannable Verification QR (contains only opaque verification URL) */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">
                <div className="shrink-0 rounded-xl bg-white p-1.5 border border-slate-100">
                  <QRCodeSVG value={shareUrl} size={76} />
                </div>
                <div className="text-xs text-slate-600 space-y-1">
                  <p className="font-semibold text-[#0B1F3A]">
                    Verification QR Code
                  </p>
                  <p>
                    Scan to open this receipt record. Token expires on{" "}
                    {new Date(receipt.expires_at).toLocaleDateString("en-IN")}.
                  </p>
                </div>
              </div>

              {receipt.status === "ACKNOWLEDGED" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      Customer acknowledged the displayed transaction record.
                    </p>
                    {receipt.acknowledged_at && (
                      <p className="text-[11px] text-emerald-700 mt-0.5">
                        Acknowledged on{" "}
                        {new Date(receipt.acknowledged_at).toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {receipt.status === "DISPUTED" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-900">
                  <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Discrepancy Reported</p>
                    <p className="mt-0.5">Reason: {receipt.dispute_reason}</p>
                  </div>
                </div>
              )}

              {(receipt.status === "REVOKED" || receipt.status === "EXPIRED") && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                  <Clock className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    This receipt link is {receipt.status.toLowerCase()} and can no
                    longer be modified.
                  </span>
                </div>
              )}

              {receipt.status === "AWAITING_ACK" && !showDisputeForm && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 print:hidden">
                  <Button
                    onClick={handleAcknowledge}
                    loading={actionLoading}
                    leftIcon={<CheckCircle2 className="h-4 w-4" />}
                    className="w-full"
                  >
                    Acknowledge Record
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowDisputeForm(true)}
                    disabled={actionLoading}
                    leftIcon={<AlertTriangle className="h-4 w-4 text-amber-600" />}
                    className="w-full"
                  >
                    Report Discrepancy
                  </Button>
                </div>
              )}

              {showDisputeForm && receipt.status === "AWAITING_ACK" && (
                <form
                  onSubmit={handleDispute}
                  className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4 print:hidden"
                >
                  <Input
                    label="What looks incorrect?"
                    placeholder="e.g. Amount should be ₹400 instead of ₹500"
                    value={disputeReason}
                    onChange={(e) => setDisputeReason(e.target.value)}
                    required
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowDisputeForm(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="danger"
                      size="sm"
                      loading={actionLoading}
                    >
                      Submit Discrepancy
                    </Button>
                  </div>
                </form>
              )}

              <p className="text-[11px] text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                {receipt.disclaimer}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function PublicReceiptPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <LoadingState label="Loading digital receipt..." />
        </div>
      }
    >
      <PublicReceiptContent />
    </Suspense>
  );
}
