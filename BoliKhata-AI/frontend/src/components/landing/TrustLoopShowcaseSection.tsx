import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  QrCode,
  ReceiptText,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { Badge } from "@/components/ui";

const TRUSTLOOP_FLOW = [
  { step: "1", title: "Merchant creates transaction", sub: "Add credit or repayment" },
  { step: "2", title: "Digital receipt generated", sub: "Unique link & QR code" },
  { step: "3", title: "Customer opens receipt", sub: "No login needed" },
  { step: "4", title: "Acknowledge or dispute", sub: "Two-way transparency" },
  { step: "5", title: "Merchant reconciles", sub: "Track status & resolve" },
];

export function TrustLoopShowcaseSection() {
  return (
    <section
      id="trustloop"
      className="bg-gradient-to-br from-[#071329] via-[#0B1F3A] to-[#122D5B] text-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            BoliKhata TrustLoop
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Every Transaction. Clearly Recorded. Easily Verified.
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Speak. Verify. Remember. Reconcile. Share a verifiable digital
            receipt so merchants and customers always stay on the same page.
          </p>
        </div>

        {/* 5-step Merchant-to-Customer Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TRUSTLOOP_FLOW.map((item, idx) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-white/15 bg-white/5 p-4 flex items-center gap-3"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                {item.step}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white leading-snug">
                  {item.title}
                </p>
                <p className="text-[11px] text-cyan-200">{item.sub}</p>
              </div>
              {idx < TRUSTLOOP_FLOW.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden lg:block h-4 w-4 text-cyan-300/70 shrink-0 ml-auto"
                />
              )}
            </div>
          ))}
        </div>

        {/* Receipt Mockup + Merchant/Customer Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Digital Receipt Mockup */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white text-slate-900 p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-bold text-[#0B1F3A]">BoliKhata AI</p>
                  <p className="text-[11px] text-slate-500">Digital Receipt (Sample)</p>
                </div>
                <ReceiptText className="h-5 w-5 text-blue-600" />
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Merchant</span>
                  <span className="font-semibold text-[#0B1F3A]">Demo Store</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Customer</span>
                  <span className="font-semibold text-[#0B1F3A]">Ravi</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Type</span>
                  <Badge variant="primary">Credit</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount</span>
                  <span className="font-mono text-base font-extrabold text-[#0B1F3A]">
                    ₹500
                  </span>
                </div>
                <div className="flex justify-between text-[11px] pt-1 border-t border-slate-100">
                  <span className="text-slate-500">Reference</span>
                  <span className="font-mono font-semibold text-slate-700">
                    BK-SAMPLE01
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-3 py-2.5">
                <span className="text-[11px] font-medium text-slate-600">
                  Scan QR to verify
                </span>
                <QrCode className="h-8 w-8 text-[#0B1F3A]" />
              </div>
            </div>

            {/* Right Status & Disclaimer Card */}
            <div className="rounded-3xl bg-white text-slate-900 p-5 shadow-xl flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Receipt Status (Sample)
                </p>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Acknowledged by Ravi
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700">
                  &ldquo;Customer acknowledged the displayed transaction record.&rdquo;
                </div>
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-[11px] text-amber-900 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    Acknowledgement confirms receipt of the displayed record and
                    does not independently establish payment or legal liability.
                  </span>
                </div>
              </div>

              <Link
                href="/app/trustloop"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                Open TrustLoop Workspace →
              </Link>
            </div>
          </div>

          {/* Right Editorial Merchant + Customer Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/merchant-trustloop.jpg"
                alt="Indian shopkeeper and customer reviewing a digital receipt together"
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="p-4 bg-[#081428] border-t border-white/10 text-xs text-slate-200 flex items-center justify-between">
                <span>Transparent customer-merchant records</span>
                <span className="text-cyan-300 font-semibold">TrustLoop</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
