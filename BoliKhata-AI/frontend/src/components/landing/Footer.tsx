"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp, Check, Mic, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui";
import { DemoAccessButton } from "@/components/DemoAccessButton";

const WAVE_BARS = [
  10, 12, 14, 18, 14, 12, 10, 12, 16, 22, 18, 14, 12, 10, 14, 20, 28, 36, 44,
  54, 66, 78, 92, 100, 88, 74, 62, 50, 40, 32, 24, 18, 14, 12, 10, 14, 18, 22,
  16, 12, 10, 12, 14, 16, 12, 10, 12, 10,
];

// Dotted India map silhouette coordinates (0 = empty, 1 = dot, 2 = highlighted merchant hub)
const INDIA_DOT_ROWS = [
  [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 2, 1, 1, 0, 0, 0, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 2, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0],
  [1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1],
  [1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 2, 1, 1, 1, 1, 1, 0, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 2, 1, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0],
];

export function Footer() {
  const [merchantName, setMerchantName] = useState("Your Shop");
  const [shopTag, setShopTag] = useState("Kirana & Retail");
  const [sealed, setSealed] = useState(true);

  const triggerSeal = () => {
    setSealed(false);
    window.setTimeout(() => setSealed(true), 80);
  };

  return (
    <footer className="bg-[#141518] text-white overflow-hidden">
      {/* TOP CONVERSION & HANGING ID CARD SECTION */}
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy & Interactive Pass Preview Inputs */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
              Start Your Digital Khata
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08]">
              Add your{" "}
              <span className="font-serif italic font-normal text-indigo-200">
                voice.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed">
              Free to start. Record customer credit, repayments, and{" "}
              <span className="text-amber-300 font-semibold">
                TrustLoop QR receipts
              </span>{" "}
              in seconds.
            </p>

            {/* Interactive Inputs Updating the Hanging Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl">
              <div className="space-y-1.5">
                <label
                  htmlFor="footer-merchant-name"
                  className="block text-[10px] font-bold uppercase tracking-wider text-slate-400"
                >
                  Merchant Name
                </label>
                <div className="flex items-center rounded-xl border border-slate-700 bg-[#1B1D22] px-3.5 py-2.5 focus-within:border-blue-500">
                  <input
                    id="footer-merchant-name"
                    type="text"
                    value={merchantName}
                    onChange={(e) => setMerchantName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                  <button
                    type="button"
                    onClick={triggerSeal}
                    className="ml-2 inline-flex items-center gap-1 rounded-full border border-slate-600 bg-slate-800 px-2.5 py-1 text-[10px] font-semibold text-indigo-200 hover:bg-slate-700 shrink-0"
                  >
                    <Mic className="h-3 w-3" /> Seal
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="footer-shop-tag"
                  className="block text-[10px] font-bold uppercase tracking-wider text-slate-400"
                >
                  Store Category
                </label>
                <div className="flex items-center rounded-xl border border-slate-700 bg-[#1B1D22] px-3.5 py-2.5 focus-within:border-blue-500">
                  <input
                    id="footer-shop-tag"
                    type="text"
                    value={shopTag}
                    onChange={(e) => setShopTag(e.target.value)}
                    placeholder="e.g. Kirana Store"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/auth?mode=register"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-colors"
              >
                <span>Start for Free</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <DemoAccessButton
                label="Explore Live Demo ↗"
                variant="ghost"
                className="min-h-[48px] rounded-xl px-6 border border-slate-600 !bg-[#1B1D22] !text-white hover:!bg-slate-800 hover:!text-white"
              />
            </div>
          </div>

          {/* Right Hanging Animated Merchant Pass / ID Card */}
          <div className="lg:col-span-5 flex flex-col items-center relative pt-6 lg:pt-0">
            {/* Lanyard Strap Hanging from Top */}
            <div className="hidden lg:flex flex-col items-center -mt-24 mb-1">
              <div className="w-8 h-24 bg-gradient-to-b from-indigo-200 to-indigo-300 flex items-center justify-center shadow-md">
                <span className="[writing-mode:vertical-rl] rotate-180 text-[8px] font-extrabold tracking-[0.2em] text-[#141518]">
                  BOLIKHATA · PASS
                </span>
              </div>
              <div className="h-3.5 w-6 rounded-b-md border-2 border-slate-300 bg-slate-200" />
            </div>

            {/* Swinging ID Card Wrapper */}
            <motion.div
              animate={{ rotate: [-1.2, 1.2, -1.2] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
              style={{ transformOrigin: "top center" }}
              className="relative w-full max-w-[275px]"
            >
              {/* Soft lavender offset back card */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl bg-indigo-200/80"
              />

              {/* Main White ID Card */}
              <div
                onClick={triggerSeal}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") triggerSeal();
                }}
                aria-label="Replay TrustLoop Verified seal animation"
                className="relative cursor-pointer rounded-3xl bg-white text-[#0B1F3A] p-6 shadow-2xl border border-slate-200 space-y-5"
              >
                {/* Card punch slot */}
                <div className="mx-auto h-2.5 w-12 rounded-full bg-slate-200" />

                {/* Dotted India Map Visual */}
                <div
                  aria-hidden="true"
                  className="mx-auto flex flex-col items-center gap-1 py-1"
                >
                  {INDIA_DOT_ROWS.map((row, rIdx) => (
                    <div key={rIdx} className="flex items-center gap-1">
                      {row.map((cell, cIdx) => (
                        <span
                          key={cIdx}
                          className={`h-1.5 w-1.5 rounded-full ${
                            cell === 0
                              ? "opacity-0"
                              : cell === 2
                                ? "bg-amber-500 ring-2 ring-amber-200"
                                : "bg-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                {/* Animated Sealed VERIFIED ✓ Stamp */}
                {sealed && (
                  <motion.div
                    initial={{ scale: 2.1, opacity: 0, rotate: -18 }}
                    whileInView={{ scale: 1, opacity: 1, rotate: -10 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    className="inline-flex items-center gap-1.5 rounded-xl border-2 border-emerald-600 bg-emerald-50/95 px-3 py-1 text-xs font-extrabold tracking-wider text-emerald-700 shadow-sm"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                    VERIFIED
                  </motion.div>
                )}

                <div className="space-y-1">
                  <p className="text-lg font-extrabold tracking-tight text-[#0B1F3A] truncate">
                    {merchantName.trim() || "Your Shop"}
                  </p>
                  <p className="text-xs font-medium text-slate-500 truncate">
                    {shopTag.trim() || "Voice-First Merchant"}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#0B1F3A]">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    BoliKhata AI
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-slate-500">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    TrustLoop
                  </span>
                </div>
              </div>
            </motion.div>

            <p className="mt-6 font-mono text-[10px] tracking-[0.2em] uppercase text-slate-400">
              Voice Ledger · Tap Card to Re-Seal
            </p>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH ANIMATED VOICE WAVEFORM DIVIDER */}
      <div
        aria-hidden="true"
        className="w-full py-6 px-2 flex items-center justify-center gap-1 sm:gap-1.5 overflow-hidden"
      >
        {WAVE_BARS.map((height, idx) => (
          <motion.span
            key={idx}
            animate={{
              scaleY: [0.45, 1.05, 0.5],
              opacity: height > 45 ? [0.75, 1, 0.75] : [0.25, 0.55, 0.25],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
              delay: idx * 0.04,
              ease: "easeInOut",
            }}
            style={{ height: `${Math.round(height * 0.9)}px` }}
            className="w-1 sm:w-1.5 rounded-full bg-gradient-to-t from-indigo-400 via-indigo-200 to-cyan-300 origin-center shrink-0"
          />
        ))}
      </div>

      {/* 4-COLUMN FOOTER LINKS */}
      <div className="mx-auto max-w-7xl px-4 border-t border-white/10 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="inline-block rounded-xl bg-white px-3 py-1.5">
              <BrandLogo />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              BoliKhata AI is a voice-first digital credit and repayment ledger
              for India&apos;s small merchants. Speak naturally and verify every
              record.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/#product" className="hover:text-indigo-200">Home</Link></li>
              <li><Link href="/#features" className="hover:text-indigo-200">Features</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-indigo-200">How It Works</Link></li>
              <li><Link href="/#trustloop" className="hover:text-indigo-200">TrustLoop</Link></li>
              <li><Link href="/#faq" className="hover:text-indigo-200">FAQ</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Workspace
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/auth" className="hover:text-indigo-200">Login</Link></li>
              <li><Link href="/auth?mode=register" className="hover:text-indigo-200">Start for Free</Link></li>
              <li><Link href="/app" className="hover:text-indigo-200">Merchant Workspace</Link></li>
              <li><Link href="/app/trustloop" className="hover:text-indigo-200">TrustLoop Console</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              BoliKhata AI
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Voice-to-ledger recordkeeping with explicit merchant confirmation,
              customer receipts, and Business Pulse insights.
            </p>
            <Link
              href="/about"
              className="inline-block text-xs text-indigo-200 hover:underline"
            >
              About the project ↗
            </Link>
          </div>
        </div>

        {/* Bottom Legal & Attribution Bar */}
        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>BoliKhata AI · Created by Jaswant</span>
          <div className="flex items-center gap-5">
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <a
              href="#product"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
