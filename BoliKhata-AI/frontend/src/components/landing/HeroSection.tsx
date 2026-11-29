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
  CheckCircle2,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { fadeSlideUp } from "@/lib/motion";

const SAMPLE_WAVE_HEIGHTS = [14, 26, 36, 20, 40, 28, 16, 32, 22, 34, 18, 24];

const SAMPLE_TRANSACTIONS = [
  {
    name: "Ravi",
    type: "Credit added",
    amount: "+₹500",
    time: "Sample · Today",
    isCredit: true,
  },
  {
    name: "Suresh",
    type: "Payment received",
    amount: "₹300",
    time: "Sample · Today",
    isCredit: false,
  },
  {
    name: "Meena",
    type: "Credit added",
    amount: "+₹250",
    time: "Sample · Yesterday",
    isCredit: true,
  },
];

export function HeroSection() {
  return (
    <section
      id="product"
      className="relative overflow-hidden bg-gradient-to-br from-[#EFF7FF] via-[#F7FAFF] to-[#F3F1FF] pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-200/70"
    >
      {/* Soft pastel fintech ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/3 h-64 w-64 rounded-full bg-violet-100/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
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

          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#0B1F3A] leading-[1.12]">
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
            BoliKhata AI is a multilingual voice-first platform that helps Indian
            merchants record customer credit, repayments, and daily balances
            effortlessly — with spoken confirmation before saving.
          </p>

          <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <Link href="/auth?mode=register">
              <Button
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-7 rounded-full shadow-md shadow-blue-600/25"
                leftIcon={<Mic className="h-4 w-4" />}
              >
                Start for Free
              </Button>
            </Link>
            <a href="#voice-demo">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-7 rounded-full bg-white/90 hover:bg-white"
              >
                Try Voice Demo
              </Button>
            </a>

            {/* Playful curved arrow accent on desktop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 48"
              fill="none"
              className="hidden xl:block h-10 w-16 text-slate-400/80 ml-1"
            >
              <path
                d="M4 38C22 38 36 16 68 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="4 4"
              />
              <path
                d="M61 6L70 12L62 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Honest capability pills */}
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
              Voice-First Workflow
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100/80 text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
              Confirm Before Saving
            </span>
          </div>
        </motion.div>

        {/* Right Smartphone Product Preview with floating SaaS micro-card */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[350px]">
            {/* Outer ambient glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-blue-500/20 via-cyan-400/20 to-violet-400/20 blur-2xl"
            />

            {/* Floating confirmation pill on desktop */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -left-14 top-20 z-20 rounded-2xl border border-emerald-200 bg-white/95 backdrop-blur px-3.5 py-2.5 shadow-lg">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-[#0B1F3A]">
                  Voice Confirmed
                </p>
                <p className="text-[10px] text-slate-500">Ravi · +₹500 (Sample)</p>
              </div>
            </div>

            {/* Phone Bezel */}
            <div className="relative rounded-[2.6rem] border-[7px] border-[#0F172A] bg-white shadow-[0_24px_60px_-15px_rgba(11,31,58,0.28)] overflow-hidden">
              {/* Notch & Status Bar */}
              <div className="flex items-center justify-between px-6 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-700 bg-white">
                <span>9:41</span>
                <div className="h-4 w-20 rounded-full bg-[#0F172A]" />
                <div className="flex items-center gap-1 text-slate-600">
                  <Wifi className="h-3 w-3" />
                  <BatteryCharging className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* App Header */}
              <div className="px-4 pt-2 pb-3 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#0B1F3A]">BoliKhata AI</p>
                  <p className="text-[10px] text-slate-500">Demo Preview · Voice Khata</p>
                </div>
                <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-800">
                  EN / தமிழ்
                </span>
              </div>

              {/* Phone Body */}
              <div className="p-4 space-y-3.5 bg-gradient-to-b from-white to-slate-50/80">
                {/* Mic Prompt Card */}
                <div className="rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50/80 to-white p-3.5 text-center space-y-2.5">
                  <div className="flex items-center justify-center gap-2">
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {SAMPLE_WAVE_HEIGHTS.slice(0, 6).map((h, i) => (
                        <span
                          key={`l-${i}`}
                          style={{ height: `${Math.round(h * 0.55)}px` }}
                          className="w-1 rounded-full bg-cyan-400/80"
                        />
                      ))}
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-600/30 ring-4 ring-blue-100">
                      <Mic className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {SAMPLE_WAVE_HEIGHTS.slice(6).map((h, i) => (
                        <span
                          key={`r-${i}`}
                          style={{ height: `${Math.round(h * 0.55)}px` }}
                          className="w-1 rounded-full bg-blue-400/80"
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-800">
                      Tap and speak
                    </p>
                    <p className="text-[11px] text-blue-700 font-medium">
                      &ldquo;Add 500 rupees credit to Ravi&rdquo;
                    </p>
                  </div>
                </div>

                {/* Today's Summary (Sample) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold text-slate-700">
                      Today&apos;s Summary
                    </p>
                    <span className="text-[9px] font-medium uppercase tracking-wider text-slate-400">
                      Sample Data
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    <div className="rounded-xl border border-slate-200 bg-white p-2 text-center">
                      <p className="font-mono text-xs font-bold text-slate-900">
                        ₹12,500
                      </p>
                      <p className="text-[9px] text-slate-500">Credit Given</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-2 text-center">
                      <p className="font-mono text-xs font-bold text-emerald-700">
                        ₹8,400
                      </p>
                      <p className="text-[9px] text-slate-500">Repayments</p>
                    </div>
                    <div className="rounded-xl bg-[#0B1F3A] p-2 text-center text-white">
                      <p className="font-mono text-xs font-bold">₹4,100</p>
                      <p className="text-[9px] text-cyan-200">Outstanding</p>
                    </div>
                  </div>
                </div>

                {/* Recent Transactions (Sample) */}
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-700">
                    Recent Transactions
                  </p>
                  <div className="space-y-1.5">
                    {SAMPLE_TRANSACTIONS.map((tx) => (
                      <div
                        key={tx.name}
                        className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-2.5 py-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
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
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold text-slate-900 truncate">
                              {tx.name}
                            </p>
                            <p className="text-[9px] text-slate-500 truncate">
                              {tx.type}
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p
                            className={`font-mono text-[11px] font-bold ${
                              tx.isCredit ? "text-blue-700" : "text-emerald-700"
                            }`}
                          >
                            {tx.amount}
                          </p>
                          <p className="text-[9px] text-slate-400">{tx.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
