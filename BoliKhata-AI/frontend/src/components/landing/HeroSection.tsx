"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mic,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Volume2,
  Users,
  ReceiptText,
  BarChart3,
  Globe,
  Wifi,
  BatteryCharging,
  Check,
  X,
} from "lucide-react";
import { Button } from "@/components/ui";
import { DemoAccessButton } from "@/components/DemoAccessButton";
import { fadeSlideUp } from "@/lib/motion";

const WAVE_BARS = [12, 26, 38, 20, 44, 28, 16, 36, 24, 34, 18, 24];

const LANGUAGE_SCRIPTS = [
  "தமிழ்",
  "हिन्दी",
  "English",
  "తెలుగు",
  "ಕನ್ನಡ",
  "മലയാളം",
];

const CAPABILITY_STRIP = [
  { icon: Mic, label: "Voice-First Bookkeeping" },
  { icon: Users, label: "Customer-Wise Credit" },
  { icon: ReceiptText, label: "Digital Receipts" },
  { icon: ShieldCheck, label: "Repayment Tracking" },
  { icon: BarChart3, label: "Business Insights" },
  { icon: Globe, label: "Multilingual Interactions" },
];

export function HeroSection() {
  return (
    <>
      {/* SECTION 2 — DEEP MIDNIGHT NAVY HERO */}
      <section
        id="product"
        className="relative overflow-hidden bg-gradient-to-br from-[#060E20] via-[#0B1F3A] to-[#0E2954] text-white pt-12 pb-16 sm:pt-16 sm:pb-24"
      >
        {/* Subtle financial grid lines & ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy & CTAs */}
          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
              <Volume2 className="h-3.5 w-3.5" />
              Voice-First Digital Khata for India
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08]">
              Your Business Ledger.{" "}
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                Just by Speaking.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Manage customer credit, repayments and everyday business records
              through simple voice interactions in supported Indian languages.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link href="/auth?mode=register">
                <Button
                  size="lg"
                  className="w-full sm:w-auto min-h-[48px] px-7 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Start for Free
                </Button>
              </Link>
              <DemoAccessButton
                label="Explore Live Demo ↗"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-[48px] px-7 rounded-full border-cyan-400/40 bg-white/10 text-white hover:bg-white/20"
              />
            </div>

            {/* 6 Script Pills */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Supported Language Selection
              </p>
              <div className="flex flex-wrap gap-2">
                {LANGUAGE_SCRIPTS.map((script) => (
                  <span
                    key={script}
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200"
                  >
                    {script}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Dark Fintech Smartphone Mockup */}
          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[365px]">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-cyan-500/25 via-blue-500/20 to-violet-500/20 blur-2xl"
              />

              {/* Floating recent activity pill */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -left-16 bottom-24 z-20 rounded-2xl border border-cyan-300/30 bg-[#0F2444]/95 backdrop-blur px-3.5 py-2.5 shadow-xl text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold">Ravi · Sample Balance</p>
                  <p className="text-[10px] text-cyan-200">
                    Current ₹750 → ₹1,250
                  </p>
                </div>
              </div>

              {/* Phone Frame */}
              <div className="relative rounded-[2.6rem] border-[6px] border-slate-700/90 bg-[#081428] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65)] overflow-hidden">
                {/* Status bar */}
                <div className="flex items-center justify-between px-6 pt-3 pb-1.5 text-[10px] font-semibold text-slate-300">
                  <span>9:41</span>
                  <div className="h-4 w-20 rounded-full bg-black/70" />
                  <div className="flex items-center gap-1">
                    <Wifi className="h-3 w-3" />
                    <BatteryCharging className="h-3.5 w-3.5" />
                  </div>
                </div>

                {/* App Header */}
                <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-white">BoliKhata AI</p>
                    <p className="text-[10px] text-cyan-300">
                      Demo Preview · Voice Assistant
                    </p>
                  </div>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-200">
                    English (IN)
                  </span>
                </div>

                {/* Listening Stage */}
                <div className="p-4 space-y-3.5">
                  <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-b from-blue-950/90 to-slate-900/90 p-4 text-center space-y-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                      Listening...
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <div className="flex items-center gap-0.5" aria-hidden="true">
                        {WAVE_BARS.slice(0, 6).map((h, i) => (
                          <motion.span
                            key={`hl-${i}`}
                            animate={{ scaleY: [0.6, 1.2, 0.7] }}
                            transition={{
                              repeat: Infinity,
                              duration: 1.3,
                              delay: i * 0.1,
                            }}
                            style={{ height: `${Math.round(h * 0.55)}px` }}
                            className="w-1 origin-center rounded-full bg-cyan-400"
                          />
                        ))}
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-500/40 ring-4 ring-cyan-400/20">
                        <Mic className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-0.5" aria-hidden="true">
                        {WAVE_BARS.slice(6).map((h, i) => (
                          <motion.span
                            key={`hr-${i}`}
                            animate={{ scaleY: [0.7, 1.2, 0.6] }}
                            transition={{
                              repeat: Infinity,
                              duration: 1.3,
                              delay: i * 0.1,
                            }}
                            style={{ height: `${Math.round(h * 0.55)}px` }}
                            className="w-1 origin-center rounded-full bg-blue-400"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-white">
                      &ldquo;Add 500 rupees credit to Ravi&rdquo;
                    </p>
                  </div>

                  {/* White Transaction Preview Card inside Phone */}
                  <div className="rounded-2xl bg-white p-3.5 text-slate-900 space-y-2.5 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                          R
                        </span>
                        <div>
                          <p className="text-xs font-bold text-[#0B1F3A]">Ravi</p>
                          <p className="text-[10px] text-slate-500">New Credit</p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-extrabold text-emerald-700">
                        +₹500
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
                      <span className="text-slate-600">Outstanding Balance</span>
                      <span className="font-mono font-bold text-[#0B1F3A]">
                        ₹1,250 (Sample)
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-0.5">
                      <span className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5 text-[11px] font-semibold text-slate-600">
                        <X className="h-3 w-3" /> Cancel
                      </span>
                      <span className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 py-1.5 text-[11px] font-semibold text-white">
                        <Check className="h-3 w-3" /> Confirm
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — PRODUCT CAPABILITY STRIP */}
      <section className="bg-white border-b border-slate-200/80 py-6">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CAPABILITY_STRIP.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 hover:border-blue-200 hover:bg-blue-50/40 transition-colors"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-xs font-semibold text-[#0B1F3A] leading-tight">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
