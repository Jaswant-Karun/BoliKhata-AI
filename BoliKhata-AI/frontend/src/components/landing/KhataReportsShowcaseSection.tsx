"use client";

import { useState } from "react";
import {
  Search,
  ArrowUpRight,
  ArrowDownLeft,
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  BarChart3,
} from "lucide-react";
import { Badge } from "@/components/ui";

const SAMPLE_CUSTOMERS = [
  {
    name: "Ravi (Sample)",
    outstanding: "₹1,250",
    totalCredit: "₹1,750",
    totalRepaid: "₹500",
    history: [
      { type: "Credit", note: "Grocery items", amount: "+₹500", date: "Sample · Today", isCredit: true },
      { type: "Repayment", note: "Partial cash", amount: "₹500", date: "Sample · 2d ago", isCredit: false },
      { type: "Credit", note: "Monthly provisions", amount: "+₹1,250", date: "Sample · 5d ago", isCredit: true },
    ],
  },
  {
    name: "Meena (Sample)",
    outstanding: "₹400",
    totalCredit: "₹900",
    totalRepaid: "₹500",
    history: [
      { type: "Repayment", note: "UPI received", amount: "₹500", date: "Sample · Yesterday", isCredit: false },
      { type: "Credit", note: "Household supplies", amount: "+₹900", date: "Sample · 4d ago", isCredit: true },
    ],
  },
  {
    name: "Suresh (Sample)",
    outstanding: "₹0",
    totalCredit: "₹600",
    totalRepaid: "₹600",
    history: [
      { type: "Repayment", note: "Settled in full", amount: "₹600", date: "Sample · Today", isCredit: false },
      { type: "Credit", note: "Dairy & snacks", amount: "+₹600", date: "Sample · 3d ago", isCredit: true },
    ],
  },
];

const WEEKLY_SAMPLE_BARS = [
  { day: "Mon", credit: 62, repay: 40 },
  { day: "Tue", credit: 78, repay: 55 },
  { day: "Wed", credit: 48, repay: 64 },
  { day: "Thu", credit: 85, repay: 50 },
  { day: "Fri", credit: 70, repay: 72 },
  { day: "Sat", credit: 92, repay: 80 },
  { day: "Sun", credit: 54, repay: 46 },
];

export function KhataReportsShowcaseSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = SAMPLE_CUSTOMERS.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const activeCustomer = SAMPLE_CUSTOMERS[selectedIdx] ?? SAMPLE_CUSTOMERS[0];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 space-y-20">
        {/* STEP 10 — DIGITAL KHATA SHOWCASE */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Badge variant="primary">Digital Khata Showcase</Badge>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                Replace Scattered Notebooks With Customer-Wise Clarity
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Inspect any customer&apos;s outstanding balance, total credit,
                total repayments, and complete timeline in one place.
              </p>
            </div>
            <Badge variant="warning">Sample Demonstration Data</Badge>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-4 sm:p-6 shadow-[var(--bk-shadow-md)] grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Customer Search & List */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  aria-label="Search sample customers"
                  placeholder="Search sample customer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-2">
                {filteredCustomers.map((cust) => {
                  const origIdx = SAMPLE_CUSTOMERS.findIndex((c) => c.name === cust.name);
                  const isActive = origIdx === selectedIdx;
                  return (
                    <button
                      key={cust.name}
                      type="button"
                      onClick={() => setSelectedIdx(origIdx)}
                      className={`w-full rounded-xl border p-3 text-left flex items-center justify-between transition-colors ${
                        isActive
                          ? "border-blue-500 bg-blue-50/70"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#0B1F3A]">
                          {cust.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Credit: {cust.totalCredit} · Repaid: {cust.totalRepaid}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#0B1F3A]">
                        {cust.outstanding}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Customer Detail */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold text-slate-600">
                    Customer Profile (Sample Preview)
                  </p>
                  <h3 className="text-lg font-bold text-[#0B1F3A]">
                    {activeCustomer.name}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-600">Outstanding Balance</p>
                  <p className="font-mono text-2xl font-extrabold text-blue-700">
                    {activeCustomer.outstanding}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-3">
                  <p className="text-[11px] text-slate-600">Total Credit</p>
                  <p className="font-mono text-base font-bold text-[#0B1F3A]">
                    {activeCustomer.totalCredit}
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-3">
                  <p className="text-[11px] text-slate-600">Total Repayments</p>
                  <p className="font-mono text-base font-bold text-emerald-700">
                    {activeCustomer.totalRepaid}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  Recent Transaction History
                </p>
                {activeCustomer.history.map((tx, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full ${
                          tx.isCredit
                            ? "bg-blue-50 text-blue-600"
                            : "bg-emerald-50 text-emerald-600"
                        }`}
                      >
                        {tx.isCredit ? (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowDownLeft className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <div>
                        <p className="font-semibold text-[#0B1F3A]">
                          {tx.type} · {tx.note}
                        </p>
                        <p className="text-[10px] text-slate-400">{tx.date}</p>
                      </div>
                    </div>
                    <span
                      className={`font-mono font-bold ${
                        tx.isCredit ? "text-blue-700" : "text-emerald-700"
                      }`}
                    >
                      {tx.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* STEP 11 & STEP 12 — FINANCIAL INTELLIGENCE + SMART REMINDERS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Financial Intelligence & Reports */}
          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-gradient-to-br from-[#F4F8FF] to-white p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <Badge variant="cyan">Financial Intelligence</Badge>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                  Understand Your Business at a Glance.
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-white border border-slate-200 rounded-full px-3 py-1">
                <BarChart3 className="h-3.5 w-3.5 text-blue-600" />
                Sample Report Illustration
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                <p className="text-[11px] text-slate-500">Today&apos;s Credit</p>
                <p className="font-mono text-lg font-bold text-[#0B1F3A]">
                  ₹4,200
                </p>
                <p className="text-[10px] text-slate-400">Sample figure</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                <p className="text-[11px] text-slate-500">Today&apos;s Repaid</p>
                <p className="font-mono text-lg font-bold text-emerald-700">
                  ₹2,950
                </p>
                <p className="text-[10px] text-slate-400">Sample figure</p>
              </div>
              <div className="rounded-2xl bg-[#0B1F3A] p-3.5 text-white">
                <p className="text-[11px] text-cyan-200">Outstanding</p>
                <p className="font-mono text-lg font-bold">₹14,650</p>
                <p className="text-[10px] text-slate-300">Sample figure</p>
              </div>
            </div>

            {/* Weekly Trend Bars */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0B1F3A]">
                  Weekly Credit vs. Repayment Trend (Sample)
                </span>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" /> Credit
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /> Repaid
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
                {WEEKLY_SAMPLE_BARS.map((b) => (
                  <div key={b.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <div className="flex items-end gap-1 h-20">
                      <span
                        style={{ height: `${b.credit}%` }}
                        className="w-2.5 rounded-t bg-blue-600"
                      />
                      <span
                        style={{ height: `${b.repay}%` }}
                        className="w-2.5 rounded-t bg-emerald-500"
                      />
                    </div>
                    <span className="text-[10px] font-medium text-slate-500">
                      {b.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Inside the authenticated app (`/app/reports`), all summaries,
              daily/weekly totals, and CSV exports are computed directly from your
              real MongoDB records.
            </p>
          </div>

          {/* Smart Reminders */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <Badge variant="warning">Smart Reminders</Badge>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                Never Lose Track of a Follow-Up.
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Prepare polite payment reminder drafts for customers with
                outstanding balances, organize due dates, and track reminder
                history. Nothing is sent externally without your explicit
                approval.
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A]">
                    <Bell className="h-4 w-4 text-amber-600" />
                    Ravi · ₹1,250 Due (Sample)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800">
                    <Clock className="h-3 w-3" />
                    Draft · Needs Approval
                  </span>
                </div>
                <p className="text-xs text-slate-600 bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                  &ldquo;Namaste Ravi, gentle reminder regarding your pending
                  shop balance of ₹1,250.&rdquo;
                </p>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> Due-date organized
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Merchant review required
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
