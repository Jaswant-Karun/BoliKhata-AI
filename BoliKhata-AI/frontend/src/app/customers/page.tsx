"use client";

import { useState } from "react";
import { Search, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export default function CustomersPage() {
  const [query, setQuery] = useState("");

  return (
    <AppShell>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Customer Ledger</h1>
          <p className="text-sm text-slate-500">
            Search customers and review verified credit &amp; repayment balances.
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customer by name..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
          <Users className="mx-auto h-8 w-8 text-slate-400" />
          <p className="text-sm font-medium text-slate-700">
            No customers loaded yet
          </p>
          <p className="text-xs text-slate-500">
            MongoDB customer ledger integration will be connected in Phase 2 &amp; Phase 4.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
