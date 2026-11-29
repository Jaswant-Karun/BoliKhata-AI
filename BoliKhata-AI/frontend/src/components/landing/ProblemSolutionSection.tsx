import {
  BookX,
  AlertTriangle,
  Calculator,
  Search,
  Languages,
  TrendingUp,
  Mic,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui";

const PROBLEMS = [
  {
    icon: BookX,
    title: "Paper-Based Ledgers",
    description: "Handwritten notebooks tear, smudge, or get lost during rush hours.",
  },
  {
    icon: AlertTriangle,
    title: "Forgotten Repayment Entries",
    description: "Verbal promises go unrecorded, causing awkward follow-ups.",
  },
  {
    icon: Calculator,
    title: "Manual Calculation Errors",
    description: "Adding partial repayments by hand leads to avoidable balance disputes.",
  },
  {
    icon: Search,
    title: "Time-Consuming Customer Searches",
    description: "Flipping through dozens of pages slows down counter checkout.",
  },
  {
    icon: Languages,
    title: "Language & Typing Barriers",
    description: "Traditional accounting apps force complex English forms.",
  },
  {
    icon: TrendingUp,
    title: "Hard to Track Outstanding Credit",
    description: "Seeing total pending udhaar at day's end takes manual tallying.",
  },
];

const WORKSPACE_SAMPLE_TX = [
  { name: "Ravi", type: "Credit Added", amount: "+₹500", time: "Sample · 10:30 AM", isCredit: true },
  { name: "Priya", type: "Payment Received", amount: "₹250", time: "Sample · 11:15 AM", isCredit: false },
  { name: "Suresh", type: "Credit Added", amount: "+₹1,000", time: "Sample · 12:05 PM", isCredit: true },
  { name: "Meena", type: "Payment Received", amount: "₹300", time: "Sample · 01:20 PM", isCredit: false },
];

export function ProblemSolutionSection() {
  return (
    <section className="bg-slate-50/80 border-b border-slate-200/80 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 space-y-20">
        {/* SECTION 4 — THE PROBLEM WITH MERCHANT PHOTO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <Badge variant="warning">Why Switch From Paper</Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
              Small Business Bookkeeping Shouldn&apos;t Be Complicated.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Indian shopkeepers serve dozens of customers every hour. Stopping
              to write in a notebook or type into complex forms slows down your
              business.
            </p>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/merchant-kirana.jpg"
                alt="Indian kirana shopkeeper using BoliKhata AI voice ledger on a smartphone at the shop counter"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0B1F3A]">
                  Built for busy retail counters
                </span>
                <span className="text-blue-700 font-medium">
                  Speak once, keep every rupee clear
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROBLEMS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-2.5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-[#0B1F3A]">{title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5 — THE SOLUTION (LAYERED WORKSPACE MOCKUP) */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <Badge variant="primary">One Connected Workspace</Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
              Meet Your Smarter Digital Khata.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Voice entry, customer records, explicit confirmation, digital
              ledger, and repayment history — unified in one clear workspace.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_-15px_rgba(11,31,58,0.14)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sidebar Preview */}
            <div className="lg:col-span-3 bg-[#0B1F3A] text-white p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">BoliKhata AI</span>
                <span className="rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-200">
                  Sample
                </span>
              </div>
              <div className="space-y-1.5 text-xs">
                {[
                  "Dashboard",
                  "Voice Assistant",
                  "Customers",
                  "Transactions",
                  "TrustLoop",
                  "Reports",
                ].map((nav, i) => (
                  <div
                    key={nav}
                    className={`rounded-xl px-3 py-2 font-medium ${
                      i === 0
                        ? "bg-blue-600 text-white"
                        : "text-slate-300"
                    }`}
                  >
                    {nav}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Main Workspace Preview */}
            <div className="lg:col-span-9 p-5 sm:p-7 bg-slate-50/60 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0B1F3A]">
                    Good Morning, Merchant!
                  </h3>
                  <p className="text-xs text-slate-500">
                    Illustrative workspace preview (sample figures)
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white">
                  <Mic className="h-3.5 w-3.5" /> Speak to BoliKhata
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <p className="text-[11px] text-slate-500">Total Credit</p>
                  <p className="font-mono text-lg font-bold text-[#0B1F3A]">₹12,450</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <p className="text-[11px] text-slate-500">Total Repayments</p>
                  <p className="font-mono text-lg font-bold text-emerald-700">₹7,230</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <p className="text-[11px] text-slate-500">Outstanding</p>
                  <p className="font-mono text-lg font-bold text-rose-600">₹25,680</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <p className="text-[11px] text-slate-500">Transactions</p>
                  <p className="font-mono text-lg font-bold text-blue-700">24</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Recent Transactions */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <p className="text-xs font-bold text-[#0B1F3A]">
                    Recent Transactions (Sample)
                  </p>
                  {WORKSPACE_SAMPLE_TX.map((tx) => (
                    <div
                      key={tx.name}
                      className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full ${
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
                          <p className="font-semibold text-[#0B1F3A]">{tx.name}</p>
                          <p className="text-[10px] text-slate-500">{tx.type}</p>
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

                {/* Confirmation Guardrail Preview */}
                <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Explicit Confirmation Guardrail
                    </span>
                    <p className="text-xs text-slate-700">
                      Every voice command is previewed with current and projected
                      customer balance before saving.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2.5 py-1.5 text-[#0B1F3A]">
                      <Users className="h-3.5 w-3.5 text-blue-600" /> Customer Ledger
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-white">
                      Confirm &amp; Save →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
