"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mic,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Volume2,
  Wifi,
  BatteryCharging,
  TrendingUp,
  Send,
} from "lucide-react";
import { DemoAccessButton } from "@/components/DemoAccessButton";

const CAPABILITIES = [
  "Voice-First Bookkeeping",
  "Customer-Wise Udhaar",
  "TrustLoop QR Receipts",
  "Business Pulse Insights",
];

export function HeroSection() {
  return (
    <section
      id="product"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFF] via-white to-[#F2F0FF] pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-slate-200/70"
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

      <div className="relative mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Copy & Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            Voice-First Digital Khata for India
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#0B1F3A] leading-[1.1]">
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

          {/* Pill CTA Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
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

          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <Volume2 className="h-3.5 w-3.5 text-blue-600" />
            Supports English (India), தமிழ் / Tanglish, and 4 more selectable languages.
          </p>
        </motion.div>

        {/* Right Angled Smartphone Mockup + Floating Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
            {/* Floating Top Pill */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-2.5 absolute -left-14 top-8 z-20 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur px-4 py-2.5 shadow-lg"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Mic className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-[#0B1F3A]">
                  Voice-First Khata
                </p>
                <p className="text-[10px] text-slate-500">
                  Explicit confirmation before saving
                </p>
              </div>
            </motion.div>

            {/* Floating Dark Glass Card (Left Bottom) */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="hidden sm:block absolute -left-16 bottom-24 z-20 rounded-2xl bg-[#0B1222] text-white p-3.5 shadow-2xl border border-slate-700/80 w-44"
            >
              <div className="flex items-center justify-between text-[10px] text-slate-400">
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

            {/* Floating Right White Card */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="hidden sm:block absolute -right-8 top-44 z-20 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur px-3.5 py-2.5 shadow-lg text-center"
            >
              <p className="text-[11px] font-bold text-[#0B1F3A]">
                TrustLoop Receipt
              </p>
              <p className="text-[10px] font-semibold text-emerald-700">
                QR Verification Ready
              </p>
            </motion.div>

            {/* Angled Phone Bezel */}
            <div className="relative lg:rotate-2 rounded-[2.6rem] border-[7px] border-[#0F172A] bg-white shadow-[0_28px_70px_-15px_rgba(11,31,58,0.28)] overflow-hidden">
              {/* Status Bar */}
              <div className="flex items-center justify-between px-6 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-700 bg-white">
                <span>9:41</span>
                <div className="h-4 w-20 rounded-full bg-[#0F172A]" />
                <div className="flex items-center gap-1 text-slate-600">
                  <Wifi className="h-3 w-3" />
                  <BatteryCharging className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Chat/Voice Assistant Header */}
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between bg-white">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                    <Mic className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#0B1F3A]">BoliKhata AI</p>
                    <p className="text-[10px] text-emerald-600 font-medium">
                      ● Demo Preview
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                  EN / தமிழ்
                </span>
              </div>

              {/* Conversational Voice Flow inside Phone */}
              <div className="p-4 space-y-3 bg-slate-50/70">
                <div className="rounded-2xl rounded-tl-sm bg-white border border-slate-200 p-3 text-xs text-slate-700 shadow-xs">
                  Namaste! Tap the mic or speak to add credit, record a
                  repayment, or check any customer&apos;s balance.
                </div>

                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-xs font-medium text-white shadow-sm">
                  &ldquo;Add 500 rupees credit to Ravi.&rdquo;
                </div>

                <div className="rounded-2xl rounded-tl-sm bg-white border border-blue-200 p-3 text-xs text-slate-800 space-y-2 shadow-xs">
                  <p className="font-semibold text-[#0B1F3A]">
                    Preview: Add ₹500 credit to Ravi?
                  </p>
                  <div className="flex justify-between text-[11px] bg-slate-50 rounded-lg px-2.5 py-1.5">
                    <span className="text-slate-500">Projected Balance</span>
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

                {/* Bottom Input Bar */}
                <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[11px] text-slate-400">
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
