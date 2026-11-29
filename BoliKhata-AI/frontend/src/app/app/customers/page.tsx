"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Search, Users, Phone } from "lucide-react";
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
import { createCustomer, fetchCustomers } from "@/services/api";
import { Customer } from "@/types";

export default function AppCustomersPage() {
  const { showToast } = useToast();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [creating, setCreating] = useState(false);

  const loadCustomers = useCallback(async (search?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCustomers(search);
      setCustomers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load customers.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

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

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Manage your shop's customers and inspect their verified balances."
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

      <Input
        placeholder="Search customers by name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        leftIcon={<Search className="h-4 w-4" />}
      />

      {loading && <LoadingState variant="skeleton" label="Loading customers..." />}

      {!loading && error && (
        <ErrorState message={error} onRetry={() => loadCustomers(query)} />
      )}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title={query ? "No matching customers" : "No customers yet"}
          description={
            query
              ? "Try a different search term or add a new customer."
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
            <Card key={cust.customer_id}>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">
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
                  <span className="font-mono text-base font-bold text-slate-900">
                    ₹{cust.outstanding_balance.toLocaleString("en-IN")}
                  </span>
                </div>
              </CardContent>
            </Card>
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
