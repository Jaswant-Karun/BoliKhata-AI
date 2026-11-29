"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { Plus, Search, Users, Phone, ArrowRight } from "lucide-react";
import {
  PageHeader,
  Button,
  Input,
  Card,
  CardContent,
  Badge,
  Modal,
  LoadingState,
  ErrorState,
  EmptyState,
  useToast,
} from "@/components/ui";
import { useAsyncData } from "@/hooks/useAsyncData";
import { createCustomer, fetchCustomers } from "@/services/api";
import { Customer } from "@/types";

type StatusFilter = "ALL" | "DUE" | "SETTLED";

export default function AppCustomersPage() {
  const { showToast } = useToast();
  const loadFn = useCallback(() => fetchCustomers(), []);
  const {
    data: customers,
    setData: setCustomers,
    loading,
    error,
    reload,
  } = useAsyncData<Customer[]>(loadFn, []);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const created = await createCustomer({
        name: newName.trim(),
        phone: newPhone.trim() || undefined,
      });
      setCustomers((prev) => [created, ...prev]);
      setModalOpen(false);
      setNewName("");
      setNewPhone("");
      showToast({
        variant: "success",
        title: "Customer Added",
        description: `${created.name} is now in your ledger.`,
      });
    } catch (err) {
      showToast({
        variant: "error",
        title: "Could Not Add Customer",
        description: err instanceof Error ? err.message : "Unknown error",
      });
    } finally {
      setCreating(false);
    }
  };

  const filtered = customers.filter((c) => {
    const matchesSearch = c.name
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "DUE" && c.outstanding_balance > 0) ||
      (statusFilter === "SETTLED" && c.outstanding_balance === 0);
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Manage your shop's customers and open any profile to record credit or repayments."
        badge={<Badge variant="primary">{customers.length} total</Badge>}
        actions={
          <Button
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setModalOpen(true)}
          >
            Add Customer
          </Button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            placeholder="Search customers by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>
        <div className="flex items-center gap-1.5">
          {(["ALL", "DUE", "SETTLED"] as StatusFilter[]).map((tab) => (
            <Button
              key={tab}
              size="sm"
              variant={statusFilter === tab ? "primary" : "outline"}
              onClick={() => setStatusFilter(tab)}
            >
              {tab === "ALL" ? "All" : tab === "DUE" ? "Due" : "Settled"}
            </Button>
          ))}
        </div>
      </div>

      {loading && <LoadingState variant="skeleton" label="Loading customers..." />}

      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title={query || statusFilter !== "ALL" ? "No matching customers" : "No customers yet"}
          description={
            query || statusFilter !== "ALL"
              ? "Try a different search term or filter."
              : "Add your first customer or speak a credit transaction to begin."
          }
          action={
            <Button
              size="sm"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => setModalOpen(true)}
            >
              Add Customer
            </Button>
          }
        />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((cust) => (
            <Link
              key={cust.customer_id}
              href={`/app/customers/${cust.customer_id}`}
              className="group block rounded-2xl"
            >
              <Card className="h-full transition-shadow group-hover:shadow-[var(--bk-shadow-md)]">
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {cust.name}
                      </h2>
                      {cust.phone && (
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <Phone className="h-3 w-3" />
                          {cust.phone}
                        </p>
                      )}
                    </div>
                    <Badge variant={cust.outstanding_balance > 0 ? "primary" : "success"}>
                      {cust.outstanding_balance > 0 ? "Due" : "Settled"}
                    </Badge>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Outstanding</span>
                    <span className="font-mono text-base font-bold text-slate-900 inline-flex items-center gap-1.5">
                      ₹{cust.outstanding_balance.toLocaleString("en-IN")}
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add New Customer"
        description="Create a customer account in your MongoDB ledger."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Customer Name"
            placeholder="e.g. Ravi"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
          <Input
            label="Phone Number (Optional)"
            placeholder="e.g. 9876543210"
            value={newPhone}
            onChange={(e) => setNewPhone(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={creating}>
              Save Customer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
