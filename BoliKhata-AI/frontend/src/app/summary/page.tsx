"use client";

import { IndianRupee, Users, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";

export default function SummaryPage() {
  const stats = [
    { label: "Total Outstanding Credit", value: "₹0", icon: ArrowUpRight, accent: "text-blue-600" },
    { label: "Total Repayments", value: "₹0", icon: ArrowDownLeft, accent: "text-cyan-600" },
    { label: "Total Customers", value: "0", icon: Users, accent: "text-slate-700" },
    { label: "Recent Transactions", value: "0", icon: IndianRupee, accent: "text-slate-700" },
  ];

  return (
    <AppShell>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Business Summary</h1>
          <p className="text-sm text-slate-500">
            Live totals will populate from MongoDB transactions in Phase 2 &amp; Phase 4.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map(({ label, value, icon: Icon, accent }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 border border-slate-200">
                <Icon className={`h-5 w-5 ${accent}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
