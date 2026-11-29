import { Store, ShoppingBag, ShoppingCart, Briefcase, Wrench, Users } from "lucide-react";
import { Badge } from "@/components/ui";

const MERCHANT_SEGMENTS = [
  { icon: Store, label: "Kirana Shop Owners" },
  { icon: ShoppingCart, label: "Small Grocery Stores" },
  { icon: ShoppingBag, label: "Street Vendors" },
  { icon: Briefcase, label: "Independent Retailers" },
  { icon: Wrench, label: "Local Service Providers" },
  { icon: Users, label: "Community Merchants" },
];

const WHO_BENEFITS = [
  {
    audience: "Grocery & Kirana Store",
    useCase: "Customer Udhaar Tracking",
    detail:
      "Log daily household credit entries while packing items at the counter without picking up a pen.",
    tone: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    audience: "Street Vendor",
    useCase: "Quick Credit & Repayments",
    detail:
      "Record ₹50–₹500 regulars by speaking once, even with busy hands during peak hours.",
    tone: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  {
    audience: "Small Retailer",
    useCase: "Customer Balance Management",
    detail:
      "Check how much any regular customer owes in seconds by asking aloud before extending more credit.",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    audience: "Independent Merchant",
    useCase: "Daily Financial Summaries",
    detail:
      "Review daily credit vs. repayment totals and export clean CSV records at closing time.",
    tone: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
];

export function MerchantsShowcaseSection() {
  return (
    <section
      id="merchants"
      className="bg-slate-50/80 border-y border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 space-y-16">
        {/* STEP 13 — DESIGNED FOR INDIA'S MERCHANTS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Badge variant="primary">Designed for India&apos;s Merchants</Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
              Built for Real Counter Workflows Across India
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Small merchants shouldn&apos;t have to stop serving customers to
              type into complex accounting software. Voice-first interactions
              keep your hands free and your ledger accurate.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
              {MERCHANT_SEGMENTS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-[#0B1F3A] shadow-xs"
                >
                  <Icon className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Indian Shop Counter Illustration Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#0B1F3A] via-[#122B4D] to-[#1D4ED8] p-7 sm:p-9 text-white shadow-[var(--bk-shadow-lg)] space-y-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold text-cyan-200">
                  Zero-Typing Counter Flow
                </span>
                <Store className="h-6 w-6 text-cyan-300" />
              </div>
              <blockquote className="text-lg sm:text-xl font-semibold leading-relaxed text-white">
                &ldquo;Speak the customer&apos;s name and rupee amount, verify
                the spoken confirmation, and return to your next customer in
                seconds.&rdquo;
              </blockquote>
              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/15 text-center">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xs font-bold text-cyan-200">Hands-Free</p>
                  <p className="text-[11px] text-slate-200 mt-0.5">Voice input</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xs font-bold text-cyan-200">Verified</p>
                  <p className="text-[11px] text-slate-200 mt-0.5">Confirm step</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xs font-bold text-cyan-200">Organized</p>
                  <p className="text-[11px] text-slate-200 mt-0.5">MongoDB ledger</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 17 — WHO BENEFITS FROM BOLIKHATA AI */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <Badge variant="cyan">Who Benefits</Badge>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Tailored for Every Small Business Model
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHO_BENEFITS.map((item) => (
              <div
                key={item.audience}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
              >
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 text-[11px] font-semibold ${item.tone}`}
                >
                  {item.audience}
                </span>
                <h4 className="text-base font-bold text-[#0B1F3A]">
                  {item.useCase}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
