"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Mic,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { DemoAccessButton } from "@/components/DemoAccessButton";

export function ProblemSolutionSection() {
  return (
    <section className="bg-white py-16 sm:py-24 space-y-24 sm:space-y-28 overflow-hidden">
      {/* BAND 1 — VOICE-FIRST KHATA (Text Left, Curved Image + Floating Dark Card Right) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Voice-First Digital Khata
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1F3A] leading-[1.08] uppercase">
            Your Business Ledger.{" "}
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Just by Speaking.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
            From quick counter udhaar to partial repayments and spoken balance
            checks, BoliKhata AI replaces messy paper notebooks with an
            accurate, voice-first digital ledger.
          </p>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
            {[
              "Record customer credit and repayments without typing",
              "Preview current and projected balances before saving",
              "Search customers and transaction history in seconds",
            ].map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#voice-demo"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-600/20 hover:from-blue-700 hover:to-indigo-700 transition-all"
            >
              <span>Try Voice Demo</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <DemoAccessButton
              label="Launch Workspace ↗"
              variant="outline"
              className="min-h-[46px] rounded-full px-6 bg-white border-slate-200 text-[#0B1F3A]"
            />
          </div>
        </div>

        {/* Right Curved Photo + Floating Dark Telemetry Card */}
        <div className="lg:col-span-6 relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[2.5rem] rounded-tl-[6rem] border border-slate-200 bg-slate-100 shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/merchant-kirana.jpg"
                alt="Indian kirana merchant speaking a credit entry into BoliKhata AI"
                className="w-full h-72 sm:h-88 object-cover"
              />
            </div>

            {/* Top-right floating white pill */}
            <div className="hidden sm:inline-flex items-center gap-2 absolute -top-4 right-4 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-md">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Voice Confirmation: Active
            </div>

            {/* Bottom-left floating white card */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-4 left-4 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-lg">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Mic className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#0B1F3A]">Ravi · ₹500</p>
                <p className="text-[10px] text-emerald-700 font-semibold">
                  Sample Preview Ready
                </p>
              </div>
            </div>

            {/* Bottom-right floating dark glass card */}
            <div className="hidden sm:block absolute -bottom-6 -right-3 rounded-2xl bg-[#0B1222] text-white p-4 shadow-2xl border border-slate-700/80 w-52">
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                ● LIVE LEDGER PREVIEW
              </p>
              <div className="mt-2 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">PREVIOUS</span>
                  <span className="font-mono font-bold text-white">₹750</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">PROJECTED</span>
                  <span className="font-mono font-bold text-cyan-300">₹1,250</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* BAND 2 — TRUSTLOOP RECEIPTS (Curved Image Left, Text Right) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        <div className="lg:col-span-6 order-2 lg:order-1 relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[2.5rem] rounded-tr-[6rem] border border-slate-200 bg-slate-100 shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/merchant-trustloop.jpg"
                alt="Shop owner and customer verifying a TrustLoop digital receipt together"
                className="w-full h-72 sm:h-88 object-cover"
              />
            </div>

            <div className="hidden sm:inline-flex items-center gap-2 absolute -top-4 left-4 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] shadow-md">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
              TrustLoop QR Verification
            </div>

            <div className="hidden sm:block absolute -bottom-6 right-4 rounded-2xl bg-[#0B1222] text-white p-4 shadow-2xl border border-slate-700/80 w-60">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-white">
                  TrustLoop Receipt
                </span>
                <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  ACKNOWLEDGED
                </span>
              </div>
              <p className="text-xs font-mono text-cyan-300 mt-1.5">
                BK-SAMPLE01 · ₹500
              </p>
              <p className="text-[10px] text-slate-400 mt-1">
                Customer acknowledged the displayed record
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Two-Way Transparency
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] leading-tight uppercase">
            Stop Losing Trust Over Forgotten Entries.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every confirmed transaction generates a shareable digital receipt
            with a QR code. Customers can acknowledge the displayed record or
            flag a discrepancy — without ever accessing your private ledger.
          </p>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
            {[
              "Unique verification link and QR code per transaction",
              "One-tap customer acknowledgement (no customer login required)",
              "Discrepancy reporting preserves original audit records",
              "Smart customer-wise reconciliation summary",
            ].map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/#trustloop"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0B1F3A] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-slate-800 transition-colors"
          >
            <span>Explore TrustLoop</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>

      {/* BAND 3 — BUSINESS PULSE & REMINDERS (Text Left, Curved Image + Floating Dark Card Right) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Business Pulse &amp; Follow-Ups
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] leading-tight uppercase">
            Your Daily Cashflow Shouldn&apos;t Be a Mystery.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Review daily credit, repayments, duplicate entry alerts, and polite
            payment reminder drafts — all calculated directly from your shop&apos;s
            confirmed transactions.
          </p>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
            {[
              "Daily & weekly credit vs. repayment summaries",
              "Automatic duplicate transaction warning alerts",
              "Merchant-approved repayment reminder drafts",
              "Clean CSV export for your bookkeeping records",
            ].map((pt) => (
              <li key={pt} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/#insights"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0B1F3A] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-slate-800 transition-colors"
          >
            <span>Explore Business Pulse</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[2.5rem] rounded-bl-[6rem] border border-slate-200 bg-slate-100 shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/merchant-insights.jpg"
                alt="Indian retail store owner reviewing daily financial summaries"
                className="w-full h-72 sm:h-88 object-cover"
              />
            </div>

            <div className="hidden sm:block absolute -bottom-6 -left-3 rounded-2xl bg-[#0B1222] text-white p-4 shadow-2xl border border-slate-700/80 w-60">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                <Activity className="h-3.5 w-3.5" />
                BUSINESS PULSE (SAMPLE)
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-white/10 p-2">
                  <p className="text-[10px] text-slate-400">CREDIT</p>
                  <p className="font-mono font-bold text-white">₹4,200</p>
                </div>
                <div className="rounded-lg bg-white/10 p-2">
                  <p className="text-[10px] text-slate-400">REPAID</p>
                  <p className="font-mono font-bold text-emerald-400">₹2,950</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
