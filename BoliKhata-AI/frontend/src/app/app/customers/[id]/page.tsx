"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownLeft,
  Phone,
  ReceiptText,
  IndianRupee,
  Bell,
  Check,
  Pencil,
} from "lucide-react";
import {
  PageHeader,
  Button,
  Card,
  CardContent,
  Badge,
  DataTable,
  Modal,
  Input,
  LoadingState,
  ErrorState,
  EmptyState,
  useToast,
  type Column,
} from "@/components/ui";
import { useAsyncData } from "@/hooks/useAsyncData";
import {
  approveReminder,
  confirmTransaction,
  createReminderDraft,
  fetchCustomerLedger,
  fetchReminders,
  previewTransaction,
  updateCustomer,
  type CustomerLedgerResponse,
  type ReminderRecord,
  type TransactionPreviewResponse,
} from "@/services/api";
import { Transaction, TransactionType } from "@/types";

const TX_COLUMNS: Column<Transaction>[] = [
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
    key: "description",
    header: "Description",
    render: (t) => <span className="text-slate-700">{t.description}</span>,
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
        {new Date(t.transaction_date).toLocaleString("en-IN")}
      </span>
    ),
  },
];

export default function CustomerProfilePage() {
  const params = useParams<{ id: string }>();
  const customerId = params.id;
  const { showToast } = useToast();

  const loadFn = useCallback(async () => {
    const [ledger, rem] = await Promise.all([
      fetchCustomerLedger(customerId),
      fetchReminders(customerId),
    ]);
    return { ledger, reminders: rem };
  }, [customerId]);
  const { data, loading, error, reload } = useAsyncData<{
    ledger: CustomerLedgerResponse;
    reminders: ReminderRecord[];
  } | null>(loadFn, null);

  const [draftingReminder, setDraftingReminder] = useState(false);
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const [txModalOpen, setTxModalOpen] = useState(false);
  const [txType, setTxType] = useState<TransactionType>("CREDIT");
  const [amountStr, setAmountStr] = useState("");
  const [description, setDescription] = useState("");
  const [txError, setTxError] = useState<string | null>(null);
  const [previewData, setPreviewData] =
    useState<TransactionPreviewResponse | null>(null);
  const [idempotencyKey, setIdempotencyKey] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const openTxModal = (type: TransactionType) => {
    setTxType(type);
    setAmountStr("");
    setDescription("");
    setTxError(null);
    setPreviewData(null);
    setIdempotencyKey(
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `idem-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    );
    setTxModalOpen(true);
  };

  const handlePreview = async (e: React.FormEvent) => {
    e.preventDefault();
    setTxError(null);
    const amount = Number(amountStr);
    if (!Number.isFinite(amount) || amount <= 0) {
      setTxError("Please enter an amount greater than 0.");
      return;
    }

    setSubmitting(true);
    try {
      const preview = await previewTransaction({
        customer_id: customerId,
        transaction_type: txType,
        amount,
        description:
          description.trim() ||
          (txType === "CREDIT" ? "Credit entry" : "Repayment received"),
      });
      setPreviewData(preview);
    } catch (err) {
      setTxError(err instanceof Error ? err.message : "Validation failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirm = async () => {
    if (!previewData) return;
    setSubmitting(true);
    setTxError(null);
    try {
      const res = await confirmTransaction({
        customer_id: customerId,
        transaction_type: previewData.transaction_type,
        amount: previewData.amount,
        description:
          description.trim() ||
          (previewData.transaction_type === "CREDIT"
            ? "Credit entry"
            : "Repayment received"),
        idempotency_key: idempotencyKey,
      });
      setTxModalOpen(false);
      await reload();
      showToast({
        variant: "success",
        title: "Transaction Saved",
        description: res.spoken_confirmation,
      });
    } catch (err) {
      setTxError(err instanceof Error ? err.message : "Could not save transaction.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && !data) {
    return <LoadingState variant="skeleton" label="Loading customer profile..." />;
  }

  if (error || !data) {
    return (
      <div className="space-y-4">
        <Link href="/app/customers">
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to Customers
          </Button>
        </Link>
        <ErrorState
          message={error || "Customer not found."}
          onRetry={reload}
        />
      </div>
    );
  }

  const { customer, transactions } = data.ledger;
  const reminders = data.reminders;

  const handleSaveCustomerEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    setSavingEdit(true);
    try {
      await updateCustomer(customer.customer_id, {
        name: editName.trim(),
        phone: editPhone.trim(),
      });
      setEditOpen(false);
      await reload();
      showToast({
        variant: "success",
        title: "Customer Updated",
        description: "Customer details saved.",
      });
    } catch (err) {
      showToast({
        variant: "error",
        title: "Update Failed",
        description: err instanceof Error ? err.message : "Could not update customer.",
      });
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDraftReminder = async () => {
    setDraftingReminder(true);
    try {
      await createReminderDraft(customer.customer_id);
      await reload();
      showToast({
        variant: "info",
        title: "Reminder Draft Created",
        description: "Review and approve the draft before marking it sent.",
      });
    } catch (err) {
      showToast({
        variant: "error",
        title: "Draft Failed",
        description: err instanceof Error ? err.message : "Could not draft reminder.",
      });
    } finally {
      setDraftingReminder(false);
    }
  };

  const handleApproveReminder = async (id: string) => {
    setApprovingId(id);
    try {
      await approveReminder(id);
      await reload();
      showToast({
        variant: "success",
        title: "Reminder Approved",
        description: "Merchant approval recorded.",
      });
    } catch (err) {
      showToast({
        variant: "error",
        title: "Approval Failed",
        description: err instanceof Error ? err.message : "Could not approve.",
      });
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link href="/app/customers">
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to Customers
          </Button>
        </Link>
      </div>

      <PageHeader
        title={customer.name}
        description={
          customer.phone ? `Phone: ${customer.phone}` : "Customer Ledger Profile"
        }
        badge={
          <Badge variant={customer.outstanding_balance > 0 ? "primary" : "success"}>
            {customer.outstanding_balance > 0 ? "Balance Due" : "Settled"}
          </Badge>
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Pencil className="h-3.5 w-3.5" />}
              onClick={() => {
                setEditName(customer.name);
                setEditPhone(customer.phone ?? "");
                setEditOpen(true);
              }}
            >
              Edit
            </Button>
            <Button
              size="sm"
              leftIcon={<ArrowUpRight className="h-4 w-4" />}
              onClick={() => openTxModal("CREDIT")}
            >
              Add Credit
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={customer.outstanding_balance <= 0}
              leftIcon={<ArrowDownLeft className="h-4 w-4 text-emerald-600" />}
              onClick={() => openTxModal("REPAYMENT")}
            >
              Record Repayment
            </Button>
          </div>
        }
      />

      {customer.phone && (
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Phone className="h-3.5 w-3.5" />
          <span>{customer.phone}</span>
        </div>
      )}

      {/* Server-Verified Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-medium text-slate-500">Total Credit</p>
            <p className="font-mono text-2xl font-bold text-slate-900 mt-1">
              ₹{customer.total_credit.toLocaleString("en-IN")}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-medium text-slate-500">Total Repaid</p>
            <p className="font-mono text-2xl font-bold text-emerald-700 mt-1">
              ₹{customer.total_repaid.toLocaleString("en-IN")}
            </p>
          </CardContent>
        </Card>
        <Card className="border-blue-200 bg-blue-50/40">
          <CardContent className="p-5">
            <p className="text-xs font-medium text-blue-800">
              Outstanding Balance
            </p>
            <p className="font-mono text-2xl font-bold text-blue-900 mt-1">
              ₹{customer.outstanding_balance.toLocaleString("en-IN")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Optional Payment Reminder Drafts (Requires Merchant Approval) */}
      {(customer.outstanding_balance > 0 || reminders.length > 0) && (
        <Card>
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-blue-600" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Payment Reminder Drafts
                </h2>
              </div>
              {customer.outstanding_balance > 0 && (
                <Button
                  size="sm"
                  variant="outline"
                  loading={draftingReminder}
                  onClick={handleDraftReminder}
                >
                  Create Reminder Draft
                </Button>
              )}
            </div>

            {reminders.length === 0 ? (
              <p className="text-xs text-slate-500">
                No reminder drafts yet. Drafts require your explicit approval
                before being marked approved.
              </p>
            ) : (
              <div className="space-y-2">
                {reminders.map((rem) => (
                  <div
                    key={rem.notification_id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant={rem.approved_by_merchant ? "success" : "warning"}>
                          {rem.approved_by_merchant ? "APPROVED" : "PENDING APPROVAL"}
                        </Badge>
                        <span className="text-slate-400">
                          {new Date(rem.created_at).toLocaleDateString("en-IN")}
                        </span>
                      </div>
                      <p className="text-slate-700">{rem.message}</p>
                    </div>
                    {!rem.approved_by_merchant && (
                      <Button
                        size="sm"
                        loading={approvingId === rem.notification_id}
                        onClick={() => handleApproveReminder(rem.notification_id)}
                        leftIcon={<Check className="h-3.5 w-3.5" />}
                      >
                        Approve
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Chronological Transaction History */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900">
          Transaction History
        </h2>
        {transactions.length === 0 ? (
          <EmptyState
            icon={<ReceiptText className="h-6 w-6" />}
            title="No transactions yet"
            description="Record a credit or repayment entry to start this customer's ledger."
          />
        ) : (
          <DataTable
            columns={TX_COLUMNS}
            data={transactions}
            rowKey={(t) => t.transaction_id}
          />
        )}
      </div>

      {/* Credit / Repayment Modal with Server Preview & Idempotent Confirm */}
      <Modal
        open={txModalOpen}
        onClose={() => setTxModalOpen(false)}
        title={txType === "CREDIT" ? "Add Customer Credit" : "Record Repayment"}
        description={`Customer: ${customer.name} · Current Balance: ₹${customer.outstanding_balance.toLocaleString("en-IN")}`}
      >
        {txError && (
          <div
            role="alert"
            className="mb-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
          >
            {txError}
          </div>
        )}

        {!previewData ? (
          <form onSubmit={handlePreview} className="space-y-4">
            <div className="space-y-2">
              <Input
                label="Amount (₹)"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="e.g. 500"
                value={amountStr}
                onChange={(e) => setAmountStr(e.target.value)}
                leftIcon={<IndianRupee className="h-4 w-4" />}
                required
              />
              {txType === "REPAYMENT" && customer.outstanding_balance > 0 && (
                <button
                  type="button"
                  onClick={() => setAmountStr(String(customer.outstanding_balance))}
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  Fill full outstanding balance (₹{customer.outstanding_balance})
                </button>
              )}
            </div>

            <Input
              label="Note (Optional)"
              placeholder="e.g. Rice & cooking oil"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setTxModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" loading={submitting}>
                Preview Transaction
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-2 text-sm">
              <p className="font-semibold text-slate-900">
                {previewData.confirmation_prompt}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div>
                  <span className="text-slate-500">Current Balance</span>
                  <p className="font-mono font-semibold text-slate-800">
                    ₹{previewData.current_balance.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">New Balance</span>
                  <p className="font-mono font-bold text-blue-700">
                    ₹{previewData.projected_balance.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setPreviewData(null)}
                disabled={submitting}
              >
                Edit
              </Button>
              <Button onClick={handleConfirm} loading={submitting}>
                Confirm &amp; Save
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Customer Modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Customer"
        description="Update customer name or phone number."
      >
        <form onSubmit={handleSaveCustomerEdit} className="space-y-4">
          <Input
            label="Customer Name"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            required
          />
          <Input
            label="Phone Number (Optional)"
            value={editPhone}
            onChange={(e) => setEditPhone(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={savingEdit}>
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
