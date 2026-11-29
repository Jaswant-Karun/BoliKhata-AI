"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mic,
  ArrowUpRight,
  ArrowDownLeft,
  ShieldCheck,
  Volume2,
  Sparkles,
  Wifi,
  BatteryCharging,
  Clock,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { DemoAccessButton } from "@/components/DemoAccessButton";
import { fadeSlideUp } from "@/lib/motion";

const WAVE_BARS = [12, 24, 34, 18, 38, 26, 16, 30, 22, 32, 18, 22];

const RECENT_SAMPLE_ENTRIES = [
  { name: "Suresh", label: "Repayment received", amount: "₹300", isCredit: false },
  { name: "Meena", label: "Credit recorded", amount: "+₹250", isCredit: true },
];

export function HeroSection() {
  return (
    <section
      id="product"
      className="relative overflow-hidden bg-gradient-to-br from-[#EFF7FF] via-[#F7FAFF] to-[#F3F1FF] pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-200/70"
    >
      {/* Subtle pastel ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[26rem] w-[26rem] rounded-full bg-cyan-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Copy & CTAs */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 space-y-6"
        >
          <Badge variant="cyan" className="px-3.5 py-1 text-xs font-semibold shadow-xs">
            Voice-First Digital Khata for Indian Merchants
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[#0B1F3A] leading-[1.1]">
            Your Business Ledger. Just by{" "}
            <span className="relative inline-block text-blue-600">
              Speaking.
              <svg
                aria-hidden="true"
                viewBox="0 0 220 18"
                fill="none"
                className="absolute -bottom-2 left-0 w-full h-3 text-cyan-500"
              >
                <path
                  d="M3 13C58 4 156 3 217 11"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            Say goodbye to complicated bookkeeping. BoliKhata AI helps small
            merchants manage udhaar, customer balances and repayments using
            simple voice interactions in supported Indian languages.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <Link href="/auth?mode=register">
              <Button
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-7 rounded-full shadow-md shadow-blue-600/25"
                leftIcon={<Mic className="h-4 w-4" />}
              >
                Start for Free
              </Button>
            </Link>
            <DemoAccessButton
              label="Explore Live Demo"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto min-h-[48px] px-7 rounded-full bg-white/95 hover:bg-white border-blue-200 text-[#0B1F3A]"
            />
          </div>

          <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-slate-600">
            <span className="inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100/80 text-blue-600">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              Made for India
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-100/80 text-cyan-700">
                <Volume2 className="h-3.5 w-3.5" />
              </span>
              Spoken Feedback
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100/80 text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
              Confirm Before Saving
            </span>
          </div>
        </motion.div>

        {/* Right Smartphone Product Preview */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[336px] sm:max-w-[360px]">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-blue-500/20 via-cyan-400/20 to-violet-400/20 blur-2xl"
            />

            {/* Floating balance preview badge */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -left-16 bottom-24 z-20 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur px-3.5 py-2.5 shadow-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-700 font-bold text-xs">
                R
              </span>
              <div>
                <p className="text-[11px] font-bold text-[#0B1F3A]">
                  Ravi · Sample Balance
                </p>
                <p className="text-[10px] text-slate-500">
                  Current: ₹750 → Projected: ₹1,250
                </p>
              </div>
            </div>

            {/* Phone Bezel */}
            <div className="relative rounded-[2.6rem] border-[7px] border-[#0F172A] bg-white shadow-[0_24px_60px_-15px_rgba(11,31,58,0.28)] overflow-hidden">
              {/* Status Bar */}
              <div className="flex items-center justify-between px-6 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-700 bg-white">
                <span>9:41</span>
                <div className="h-4 w-20 rounded-full bg-[#0F172A]" />
                <div className="flex items-center gap-1 text-slate-600">
                  <Wifi className="h-3 w-3" />
                  <BatteryCharging className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Header */}
              <div className="px-4 pt-2 pb-2.5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#0B1F3A]">BoliKhata AI</p>
                  <p className="text-[10px] text-slate-500">
                    Demo Preview · Never Saved
                  </p>
                </div>
                <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-800">
                  EN / தமிழ்
                </span>
              </div>

              {/* Phone Body */}
              <div className="p-4 space-y-3 bg-gradient-to-b from-white to-slate-50/80">
                {/* Voice Input + Animated Waveform */}
                <div className="rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50/80 to-white p-3 text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {WAVE_BARS.slice(0, 6).map((h, i) => (
                        <motion.span
                          key={`wl-${i}`}
                          animate={{ scaleY: [0.65, 1.15, 0.7] }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.4,
                            delay: i * 0.12,
                          }}
                          style={{ height: `${Math.round(h * 0.55)}px` }}
                          className="w-1 origin-center rounded-full bg-cyan-500"
                        />
                      ))}
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-4 ring-blue-100">
                      <Mic className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {WAVE_BARS.slice(6).map((h, i) => (
                        <motion.span
                          key={`wr-${i}`}
                          animate={{ scaleY: [0.7, 1.15, 0.65] }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.4,
                            delay: i * 0.12,
                          }}
                          style={{ height: `${Math.round(h * 0.55)}px` }}
                          className="w-1 origin-center rounded-full bg-blue-500"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-blue-800">
                    &ldquo;Add 500 rupees credit to Ravi.&rdquo;
                  </p>
                </div>

                {/* Transaction Preview Card (Awaiting confirmation) */}
                <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      Transaction Preview
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-semibold text-amber-800">
                      <Clock className="h-2.5 w-2.5" />
                      Awaiting confirmation
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-white p-2 border border-slate-200/80 text-center">
                    <div>
                      <p className="text-[10px] font-medium text-slate-600">Customer</p>
                      <p className="text-xs font-bold text-[#0B1F3A]">Ravi</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-medium text-slate-600">Transaction</p>
                      <p className="text-xs font-bold text-blue-700">Credit</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-medium text-slate-600">Amount</p>
                      <p className="font-mono text-xs font-bold text-[#0B1F3A]">₹500</p>
                    </div>
                  </div>
                </div>

                {/* Recent Sample Transactions */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold text-slate-700">
                      Recent Ledger (Sample)
                    </p>
                    <span className="text-[10px] font-medium text-slate-500">Demo only</span>
                  </div>
                  {RECENT_SAMPLE_ENTRIES.map((tx) => (
                    <div
                      key={tx.name}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-2.5 py-2"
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
                          <p className="text-[11px] font-semibold text-slate-900">
                            {tx.name}
                          </p>
                          <p className="text-[9px] text-slate-500">{tx.label}</p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[11px] font-bold ${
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
        </motion.div>
      </div>
    </section>
  );
}
