"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mic, ArrowRight, CheckCircle2, Volume2 } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { fadeSlideUp } from "@/lib/motion";

export function HeroSection() {
  return (
    <section id="product" className="bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 space-y-6"
        >
          <Badge variant="cyan">Voice-First Merchant Khata</Badge>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
            Your Business Ledger. Just by Speaking.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            BoliKhata AI helps Indian kirana shopkeepers, street vendors, and
            small retail merchants record customer credit and repayments in
            their own language — with instant voice confirmation and verified
            digital balances.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Link href="/auth?mode=register">
              <Button
                size="lg"
                className="w-full sm:w-auto"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Start for Free
              </Button>
            </Link>
            <a href="#voice-demo">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
                leftIcon={<Mic className="h-4 w-4 text-blue-600" />}
              >
                Try Voice Demo
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Realistic Product Visual */}
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6"
        >
          <Card className="border-slate-200 bg-slate-50/70 p-4 sm:p-6 shadow-[var(--bk-shadow-md)] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />
                <span className="text-xs font-semibold text-slate-700">
                  Live Voice Transaction Flow
                </span>
              </div>
              <Badge variant="primary">English (India)</Badge>
            </div>

            {/* Step 1: Merchant Voice Input */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm">
                <Mic className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Merchant Spoke
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  &ldquo;Add 500 rupees credit to Ravi.&rdquo;
                </p>
              </div>
            </div>

            {/* Step 2: Interpreted & Confirmed */}
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-900">
                  Interpreted Transaction
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-cyan-800">
                  <Volume2 className="h-3.5 w-3.5" />
                  Voice Confirmation
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-lg bg-white p-3 border border-blue-100 text-center">
                <div>
                  <p className="text-[11px] text-slate-500">Customer</p>
                  <p className="text-sm font-semibold text-slate-900">Ravi</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Type</p>
                  <p className="text-sm font-semibold text-blue-700">CREDIT</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Amount</p>
                  <p className="text-sm font-mono font-bold text-slate-900">₹500</p>
                </div>
              </div>
            </div>

            {/* Step 3: Digital Ledger Update */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-emerald-950">
                    Ledger Updated
                  </p>
                  <p className="text-[11px] text-emerald-800">
                    Ravi&apos;s outstanding balance is now ₹500
                  </p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-emerald-800">
                ₹500
              </span>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
