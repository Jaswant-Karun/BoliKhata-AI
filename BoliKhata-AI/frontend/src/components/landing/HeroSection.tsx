"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mic,
  ArrowRight,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  Sparkles,
  Volume2,
  Wifi,
  BatteryCharging,
  TrendingUp,
  Send,
  ShieldCheck,
} from "lucide-react";
import { DemoAccessButton } from "@/components/DemoAccessButton";

const CAPABILITIES = [
  "Voice-First Bookkeeping",
  "Customer-Wise Udhaar",
  "TrustLoop QR Receipts",
  "Business Pulse Insights",
];

const SAMPLE_RECENT = [
  { name: "Suresh", type: "Repayment received", amount: "₹300", isCredit: false },
  { name: "Meena", type: "Credit recorded", amount: "+₹250", isCredit: true },
];

export function HeroSection() {
  return (
    <section
      id="product"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFF] via-white to-[#F2F0FF] pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-slate-200/70"
    >
      {/* Subtle radial pastel glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[30rem] w-[30rem] rounded-full bg-indigo-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-cyan-200/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left Copy, CTAs & Animated Directional Arrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6 relative"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            Voice-First Digital Khata for India
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#0B1F3A] leading-[1.08]">
            <span className="text-sky-600">Speak</span> Without{" "}
            <span className="text-sky-600">Stress.</span>
            <br />
            Manage With{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Clarity.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            Record customer credit, track repayments, verify entries with
            TrustLoop receipts, and understand your daily ledger — all by
            speaking in your preferred Indian language.
          </p>

          {/* 2x2 Blue Checkmark Capability Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-lg">
            {CAPABILITIES.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B1F3A]"
              >
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Pill CTA Bar + Animated Curved Arrow */}
          <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <Link
              href="/auth?mode=register"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-sm sm:text-base font-bold text-white shadow-lg shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 transition-all"
            >
              <span>Start for Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <DemoAccessButton
              label="Explore Live Demo ↗"
              variant="outline"
              size="lg"
              className="min-h-[50px] rounded-full px-7 bg-white border-slate-300 text-[#0B1F3A] hover:bg-slate-50 shadow-xs"
            />
          </div>

          {/* Quick Sample Voice Command Strip + Animated Arrow */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Try saying:
            </span>
            {[
              '"Add 500 rupees credit to Ravi"',
              '"Ravi paid 200 rupees"',
              '"How much does Ravi owe?"',
            ].map((cmd) => (
              <a
                key={cmd}
                href="#voice-demo"
                className="rounded-full border border-indigo-100 bg-white/90 px-3 py-1 text-[11px] font-medium text-[#0B1F3A] hover:border-blue-400 hover:text-blue-700 transition-colors shadow-2xs"
              >
                {cmd}
              </a>
            ))}
          </div>

          <p className="text-xs text-slate-600 flex items-center gap-1.5">
            <Volume2 className="h-3.5 w-3.5 text-blue-600 shrink-0" />
            Supports English (India), தமிழ் / Tanglish, and 4 more selectable languages.
          </p>

          {/* Animated Directional Arrow Connector (visible on desktop) */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 140 70"
            fill="none"
            animate={{ x: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
            className="hidden xl:block absolute -right-12 top-36 w-28 h-16 text-indigo-400/70 pointer-events-none"
          >
            <path
              d="M6 52C42 52 72 16 126 16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="5 5"
            />
            <path
              d="M118 9L130 16L119 24"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>

        {/* Right Lengthier Angled Smartphone Mockup + Non-Overlapping Floating Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[335px] sm:max-w-[360px] lg:mr-4">
            {/* Decorative Growth Arrow Behind Top-Right of Phone */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              fill="none"
              animate={{ y: [0, -6, 0], x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="hidden sm:block absolute -top-10 -right-10 w-24 h-24 text-indigo-500/35 pointer-events-none z-0"
            >
              <path
                d="M18 98L96 20M96 20H52M96 20V64"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* Floating Top-Left Pill (Clear of phone text) */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="hidden md:flex items-center gap-2.5 absolute -left-36 top-10 z-20 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur px-3.5 py-2.5 shadow-lg w-48"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Mic className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-[#0B1F3A]">
                  Voice-First Khata
                </p>
                <p className="text-[10px] text-slate-600">
                  Confirm before saving
                </p>
              </div>
            </motion.div>

            {/* Floating Dark Glass Card (Left Bottom, outside phone edge) */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="hidden md:block absolute -left-40 bottom-36 z-20 rounded-2xl bg-[#0B1222] text-white p-3.5 shadow-2xl border border-slate-700/80 w-44"
            >
              <div className="flex items-center justify-between text-[10px] text-slate-300">
                <span>Sample Ledger</span>
                <TrendingUp className="h-3.5 w-3.5 text-cyan-400" />
              </div>
              <p className="font-mono text-lg font-extrabold text-emerald-400 mt-1">
                +₹500
              </p>
              <p className="text-[10px] text-slate-300">
                Ravi · Credit Preview
              </p>
            </motion.div>

            {/* Floating Right TrustLoop Pill (outside phone edge) */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="hidden md:flex items-center gap-2 absolute -right-12 top-52 z-20 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur px-3.5 py-2.5 shadow-lg"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <div>
                <p className="text-[11px] font-bold text-[#0B1F3A]">
                  TrustLoop Receipt
                </p>
                <p className="text-[10px] font-semibold text-emerald-700">
                  QR Ready
                </p>
              </div>
            </motion.div>

            {/* Lengthier Angled Phone Bezel */}
            <div className="relative z-10 lg:rotate-2 rounded-[2.6rem] border-[7px] border-[#0F172A] bg-white shadow-[0_28px_70px_-15px_rgba(11,31,58,0.28)] overflow-hidden">
              {/* Status Bar */}
              <div className="flex items-center justify-between px-6 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-700 bg-white">
                <span>9:41</span>
                <div className="h-4 w-20 rounded-full bg-[#0F172A]" />
                <div className="flex items-center gap-1 text-slate-600">
                  <Wifi className="h-3 w-3" />
                  <BatteryCharging className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Assistant Header */}
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between bg-white">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                    <Mic className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#0B1F3A]">BoliKhata AI</p>
                    <p className="text-[10px] text-emerald-700 font-medium">
                      ● Demo Preview
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700">
                  EN / தமிழ்
                </span>
              </div>

              {/* Taller Rich Phone Screen Content */}
              <div className="p-4 space-y-3 bg-slate-50/70">
                <div className="rounded-2xl rounded-tl-sm bg-white border border-slate-200 p-3 text-xs text-slate-700 shadow-xs">
                  Namaste! Speak to add credit, record a repayment, or check any
                  customer&apos;s balance.
                </div>

                {/* Live Voice Waveform Bubble */}
                <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-xs font-medium text-white shadow-sm space-y-1.5">
                  <div className="flex items-center gap-1 opacity-85" aria-hidden="true">
                    {[8, 16, 12, 20, 14, 18, 10, 16, 12].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={{ scaleY: [0.6, 1.25, 0.7] }}
                        transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.1 }}
                        style={{ height: `${h}px` }}
                        className="w-1 rounded-full bg-cyan-200 origin-center"
                      />
                    ))}
                  </div>
                  <p>&ldquo;Add 500 rupees credit to Ravi.&rdquo;</p>
                </div>

                {/* Confirmation Card */}
                <div className="rounded-2xl rounded-tl-sm bg-white border border-blue-200 p-3 text-xs text-slate-800 space-y-2 shadow-xs">
                  <p className="font-semibold text-[#0B1F3A]">
                    Preview: Add ₹500 credit to Ravi?
                  </p>
                  <div className="flex justify-between text-[11px] bg-slate-50 rounded-lg px-2.5 py-1.5">
                    <span className="text-slate-600">Projected Balance</span>
                    <span className="font-mono font-bold text-blue-700">
                      ₹1,250 (Sample)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                    <span className="rounded-lg bg-emerald-600 py-1.5 text-center text-[11px] font-semibold text-white">
                      Confirm
                    </span>
                    <span className="rounded-lg border border-slate-200 py-1.5 text-center text-[11px] font-semibold text-slate-600">
                      Cancel
                    </span>
                  </div>
                </div>

                {/* Today Summary Strip inside Taller Phone */}
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="rounded-xl border border-slate-200 bg-white p-2">
                    <p className="font-mono text-[11px] font-bold text-[#0B1F3A]">₹12,450</p>
                    <p className="text-[9px] text-slate-500">Credit (Sample)</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-2">
                    <p className="font-mono text-[11px] font-bold text-emerald-700">₹7,230</p>
                    <p className="text-[9px] text-slate-500">Repaid (Sample)</p>
                  </div>
                  <div className="rounded-xl bg-[#0B1F3A] p-2 text-white">
                    <p className="font-mono text-[11px] font-bold">₹5,220</p>
                    <p className="text-[9px] text-cyan-200">Due (Sample)</p>
                  </div>
                </div>

                {/* Recent Entries inside Taller Phone */}
                <div className="space-y-1.5">
                  {SAMPLE_RECENT.map((tx) => (
                    <div
                      key={tx.name}
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-2.5 py-1.5 text-[11px]"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full ${
                            tx.isCredit
                              ? "bg-blue-50 text-blue-600"
                              : "bg-emerald-50 text-emerald-600"
                          }`}
                        >
                          {tx.isCredit ? (
                            <ArrowUpRight className="h-3 w-3" />
                          ) : (
                            <ArrowDownLeft className="h-3 w-3" />
                          )}
                        </span>
                        <span className="font-semibold text-[#0B1F3A]">{tx.name}</span>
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

                {/* Bottom Input Bar */}
                <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[11px] text-slate-500">
                  <span>Speak or type command...</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                    <Send className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
