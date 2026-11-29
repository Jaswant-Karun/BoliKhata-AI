import Link from "next/link";
import {
  Smartphone,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Wifi,
  BatteryCharging,
  CheckCircle2,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";

const MOBILE_HIGHLIGHTS = [
  "Designed for one-handed operation on Android smartphones",
  "Installable Progressive Web App (PWA) directly from Chrome or Edge",
  "Fast-loading interface built for low- and mid-range devices",
];

const SAMPLE_HISTORY = [
  { date: "Sample · 20 May", label: "Credit added", amount: "₹500", isCredit: true },
  { date: "Sample · 18 May", label: "Payment received", amount: "₹200", isCredit: false },
  { date: "Sample · 15 May", label: "Credit added", amount: "₹1,000", isCredit: true },
];

export function MobileShowcaseSection() {
  return (
    <section className="bg-slate-50/80 border-y border-slate-200/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Copy & PWA Install Guidance (No fake Play Store / App Store badges) */}
        <div className="lg:col-span-6 space-y-6">
          <Badge variant="cyan">Mobile-First PWA</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Manage Your Business On the Go
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Use BoliKhata AI comfortably on any Android phone or tablet. Install
            it straight to your home screen as a lightweight Progressive Web App
            — no app store download required.
          </p>

          <ul className="space-y-3">
            {MOBILE_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="/auth?mode=register">
              <Button
                size="lg"
                className="min-h-[48px]"
                leftIcon={<Smartphone className="h-4 w-4" />}
              >
                Launch Mobile Web App
              </Button>
            </Link>
            <span className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600">
              Install via Browser &ldquo;Add to Home Screen&rdquo;
            </span>
          </div>
        </div>

        {/* Right Smartphone Customer Ledger Mockup */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[320px]">
            <div className="rounded-[2.4rem] border-[7px] border-[#0F172A] bg-white shadow-[0_24px_60px_-15px_rgba(11,31,58,0.22)] overflow-hidden">
              {/* Status Bar */}
              <div className="flex items-center justify-between px-6 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-700">
                <span>9:41</span>
                <div className="h-3.5 w-16 rounded-full bg-[#0F172A]" />
                <div className="flex items-center gap-1 text-slate-600">
                  <Wifi className="h-3 w-3" />
                  <BatteryCharging className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Header */}
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B1F3A]">
                  Customer Ledger
                </span>
                <span className="text-[10px] font-medium text-slate-400">
                  Sample Preview
                </span>
              </div>

              {/* Customer Summary */}
              <div className="p-4 space-y-3.5 bg-slate-50/70">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center space-y-1.5">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                    R
                  </div>
                  <p className="text-sm font-bold text-[#0B1F3A]">
                    Ravi (Sample)
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Outstanding Balance
                  </p>
                  <p className="font-mono text-2xl font-extrabold text-rose-600">
                    ₹1,250
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-700">
                    Transaction History
                  </p>
                  {SAMPLE_HISTORY.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3 py-2"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full ${
                            item.isCredit
                              ? "bg-blue-50 text-blue-600"
                              : "bg-emerald-50 text-emerald-600"
                          }`}
                        >
                          {item.isCredit ? (
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowDownLeft className="h-3.5 w-3.5" />
                          )}
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold text-slate-800">
                            {item.label}
                          </p>
                          <p className="text-[9px] text-slate-400">{item.date}</p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-xs font-bold ${
                          item.isCredit ? "text-blue-700" : "text-emerald-700"
                        }`}
                      >
                        {item.amount}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-blue-600 py-2.5 text-center text-xs font-semibold text-white flex items-center justify-center gap-1.5 shadow-sm">
                  <Plus className="h-3.5 w-3.5" />
                  Add Transaction by Voice
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
