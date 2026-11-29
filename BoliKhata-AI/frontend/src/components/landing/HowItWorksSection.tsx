"use client";

import { motion } from "framer-motion";
import {
  Mic,
  BrainCircuit,
  Eye,
  CheckSquare,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const STEPS = [
  {
    num: "STEP 01",
    title: "Speak or Type",
    icon: Mic,
    iconBg: "bg-blue-50 text-blue-600",
    tag: "Voice Input",
    tagTone: "bg-blue-50 text-blue-700",
    desc: "Speak naturally in your language or type a command.",
    active: false,
  },
  {
    num: "STEP 02",
    title: "Understand",
    icon: BrainCircuit,
    iconBg: "bg-indigo-50 text-indigo-600",
    tag: "Intent Parse",
    tagTone: "bg-indigo-50 text-indigo-700",
    desc: "Extracts customer name, credit/repayment type, and amount.",
    active: false,
  },
  {
    num: "STEP 03",
    title: "Review Preview",
    icon: Eye,
    iconBg: "bg-blue-600 text-white",
    tag: "Live Balance Check",
    tagTone: "bg-blue-50 text-blue-700",
    desc: "Checks current balance & duplicate alerts before saving.",
    active: true,
  },
  {
    num: "STEP 04",
    title: "Confirm",
    icon: CheckSquare,
    iconBg: "bg-violet-50 text-violet-600",
    tag: "Merchant Approval",
    tagTone: "bg-violet-50 text-violet-700",
    desc: "Nothing is saved until you tap Confirm & Save.",
    active: false,
  },
  {
    num: "STEP 05",
    title: "Save & Receipt",
    icon: ShieldCheck,
    iconBg: "bg-cyan-50 text-cyan-700",
    tag: "TrustLoop Ready",
    tagTone: "bg-cyan-50 text-cyan-800",
    desc: "Updates ledger balance and creates a QR digital receipt.",
    active: false,
  },
  {
    num: "STEP 06",
    title: "Track & Pulse",
    icon: TrendingUp,
    iconBg: "bg-emerald-50 text-emerald-700",
    tag: "Live Insights",
    tagTone: "bg-emerald-50 text-emerald-800",
    desc: "Follow acknowledgements, repayments, and daily totals.",
    active: false,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-slate-50/70 border-y border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A] uppercase">
            Voice Makes It Effortless.
            <br />
            <span className="text-blue-600">Confirmation Keeps It Safe.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            BoliKhata AI connects spoken commands, customer balances, digital
            receipts, and daily insights in six clear steps.
          </p>
        </div>

        {/* 6-Card Horizontal Pipeline with Active Center Glow */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-stretch">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 bg-gradient-to-r from-blue-200 via-blue-500 to-emerald-300 -translate-y-1/2 z-0"
          />

          {STEPS.map(({ num, title, icon: Icon, iconBg, tag, tagTone, desc, active }, idx) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`relative z-10 rounded-2xl bg-white p-5 flex flex-col items-center text-center justify-between gap-4 transition-all hover:-translate-y-1 ${
                active
                  ? "border-2 border-blue-500 shadow-[0_12px_35px_-8px_rgba(37,99,235,0.28)]"
                  : "border border-slate-200 shadow-xs hover:shadow-md"
              }`}
            >
              <div className="space-y-3 flex flex-col items-center">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] font-bold tracking-wider text-slate-500">
                  {num}
                </span>
                <h3 className="text-sm font-bold text-[#0B1F3A] leading-snug">
                  {title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>

              <span
                className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold ${tagTone}`}
              >
                {tag}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom 3 Trust Pills */}
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {[
            "Zero Typing Required",
            "Complete Transaction Audit Trail",
            "Merchant-Isolated Records",
          ].map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] shadow-xs"
            >
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
