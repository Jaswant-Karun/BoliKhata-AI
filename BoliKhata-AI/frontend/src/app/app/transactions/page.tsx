"use client";

import { useCallback, useState } from "react";
import { ReceiptText, RotateCcw, Search } from "lucide-react";
import {
  PageHeader,
  DataTable,
  Badge,
  Button,
  Input,
  Dropdown,
  Modal,
  LoadingState,
  ErrorState,
  EmptyState,
  useToast,
  type Column,
} from "@/components/ui";
import { useAsyncData } from "@/hooks/useAsyncData";
import {
  fetchCustomers,
  fetchTransactions,
  reverseTransaction,
} from "@/services/api";
import { Customer, Transaction, TransactionType } from "@/types";

export default function AppTransactionsPage() {
  const { showToast } = useToast();
  const [searchText, setSearchText] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [txType, setTxType] = useState<TransactionType | "">("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [reverseTarget, setReverseTarget] = useState<Transaction | null>(null);
  const [reverseReason, setReverseReason] = useState("");
  const [reversing, setReversing] = useState(false);

  const loadCustomersFn = useCallback(() => fetchCustomers(), []);
  const { data: customers } = useAsyncData<Customer[]>(loadCustomersFn, []);

  const loadTxFn = useCallback(
    () =>
      fetchTransactions({
        customerId: customerId || undefined,
        transactionType: txType || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        q: searchText || undefined,
      }),
    [customerId, txType, startDate, endDate, searchText]
  );
  const {
    data: transactions,
    loading,
    error,
    reload,
  } = useAsyncData<Transaction[]>(loadTxFn, []);

  const handleReverse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reverseTarget || reverseReason.trim().length < 3) return;
    setReversing(true);
    try {
      const res = await reverseTransaction(reverseTarget.transaction_id, {
        reason: reverseReason.trim(),
        idempotency_key: `rev-${reverseTarget.transaction_id}-${Date.now()}`,
      });
      setReverseTarget(null);
      setReverseReason("");
      await reload();
      showToast({
        variant: "success",
        title: "Transaction Reversed",
        description: res.spoken_confirmation,
      });
    } catch (err) {
      showToast({
        variant: "error",
        title: "Reversal Failed",
        description: err instanceof Error ? err.message : "Could not reverse.",
      });
    } finally {
      setReversing(false);
    }
  };

  const columns: Column<Transaction>[] = [
    {
      key: "customer",
      header: "Customer",
      render: (t) => (
        <div>
          <p className="font-semibold text-slate-900">{t.customer_name}</p>
          <p className="text-xs text-slate-500">{t.description}</p>
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      render: (t) => (
        <div className="flex items-center gap-1.5">
          <Badge variant={t.transaction_type === "CREDIT" ? "primary" : "success"}>
            {t.transaction_type}
          </Badge>
          {t.is_reversal && <Badge variant="warning">Reversal</Badge>}
          {t.reversed_by_transaction_id && <Badge variant="default">Reversed</Badge>}
        </div>
      ),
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
          {new Date(t.transaction_date).toLocaleDateString("en-IN")}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Action",
      align: "right",
      render: (t) =>
        !t.is_reversal && !t.reversed_by_transaction_id ? (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={() => {
              setReverseReason("");
              setReverseTarget(t);
            }}
          >
            Reverse
          </Button>
        ) : (
          <span className="text-xs text-slate-400">—</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="Immutable chronological ledger with filtering and safe reversal."
      />

      <Input
        placeholder="Search by customer name or note..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        leftIcon={<Search className="h-4 w-4" />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Dropdown
          label="Customer"
          value={customerId}
          onChange={setCustomerId}
          options={[
            { value: "", label: "All Customers" },
            ...customers.map((c) => ({ value: c.customer_id, label: c.name })),
          ]}
        />
        <Dropdown
          label="Type"
          value={txType}
          onChange={(v) => setTxType(v as TransactionType | "")}
          options={[
            { value: "", label: "All Types" },
            { value: "CREDIT", label: "CREDIT" },
            { value: "REPAYMENT", label: "REPAYMENT" },
          ]}
        />
        <Input
          label="From Date"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <Input
          label="To Date"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      {loading && (
        <LoadingState variant="skeleton" label="Loading transactions..." />
      )}
      {!loading && error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && transactions.length === 0 && (
        <EmptyState
          icon={<ReceiptText className="h-6 w-6" />}
          title="No transactions found"
          description="Adjust your filters or record a credit/repayment entry."
        />
      )}
      {!loading && !error && transactions.length > 0 && (
        <DataTable
          columns={columns}
          data={transactions}
          rowKey={(t) => t.transaction_id}
        />
      )}

      <Modal
        open={Boolean(reverseTarget)}
        onClose={() => setReverseTarget(null)}
        title="Reverse Transaction"
        description={
          reverseTarget
            ? `Creates an immutable offsetting entry for ₹${reverseTarget.amount} (${reverseTarget.transaction_type}) for ${reverseTarget.customer_name}.`
            : undefined
        }
      >
        <form onSubmit={handleReverse} className="space-y-4">
          <Input
            label="Reason for Reversal"
            placeholder="e.g. Wrong amount entered"
            value={reverseReason}
            onChange={(e) => setReverseReason(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setReverseTarget(null)}>
              Cancel
            </Button>
            <Button type="submit" variant="danger" loading={reversing}>
              Confirm Reversal
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
