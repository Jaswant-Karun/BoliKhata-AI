"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Smartphone,
  Mic,
  Users,
  FileCheck2,
  BarChart3,
  Home,
  Wifi,
  BatteryCharging,
  CheckCircle2,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";

type ScreenKey = "home" | "voice" | "ledger" | "confirm" | "summary";

const SCREENS: { key: ScreenKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "voice", label: "Voice" },
  { key: "ledger", label: "Ledger" },
  { key: "confirm", label: "Confirm" },
  { key: "summary", label: "Summary" },
];

export function MobileShowcaseSection() {
  const [activeScreen, setActiveScreen] = useState<ScreenKey>("home");

  return (
    <section id="mobile-showcase" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy & PWA Details (No fake Play Store / App Store badges) */}
        <div className="lg:col-span-6 space-y-6">
          <Badge variant="cyan">Mobile Experience</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Your Business. In Your Pocket.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Built mobile-first for shopkeepers on Android smartphones. Switch
            between screens below to preview the mobile home, voice entry,
            customer ledger, confirmation, and summary views.
          </p>

          <ul className="space-y-3 text-sm text-slate-700">
            {[
              "Mobile-responsive experience tuned for low- and mid-range phones",
              "Installable Progressive Web App (PWA) via browser Add to Home Screen",
              "Simple bottom navigation with large 44px+ touch-friendly controls",
              "Voice-first workflow with typed fallback whenever needed",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Screen Switcher */}
          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Preview Mobile Screens (Sample)
            </p>
            <div className="flex flex-wrap gap-2">
              {SCREENS.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setActiveScreen(s.key)}
                  className={`min-h-[38px] rounded-full px-4 text-xs font-semibold transition-colors ${
                    activeScreen === s.key
                      ? "bg-[#0B1F3A] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="/auth?mode=register">
              <Button
                size="lg"
                className="min-h-[48px] rounded-full px-7"
                leftIcon={<Smartphone className="h-4 w-4" />}
              >
                Open Mobile Web App
              </Button>
            </Link>
            <span className="text-xs font-medium text-slate-500">
              Installable directly from Chrome or Edge (no app store required)
            </span>
          </div>
        </div>

        {/* Right Smartphone Mockup */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[330px]">
            <div className="rounded-[2.5rem] border-[7px] border-[#0F172A] bg-white shadow-[0_24px_60px_-15px_rgba(11,31,58,0.24)] overflow-hidden">
              {/* Status Bar */}
              <div className="flex items-center justify-between px-6 pt-2.5 pb-1.5 text-[10px] font-semibold text-slate-700">
                <span>9:41</span>
                <div className="h-3.5 w-16 rounded-full bg-[#0F172A]" />
                <div className="flex items-center gap-1 text-slate-600">
                  <Wifi className="h-3 w-3" />
                  <BatteryCharging className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Screen Header */}
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B1F3A]">
                  BoliKhata AI · {SCREENS.find((s) => s.key === activeScreen)?.label}
                </span>
                <span className="text-[10px] font-semibold text-slate-600">Sample</span>
              </div>

              {/* Dynamic Screen Body */}
              <div className="p-4 min-h-[290px] bg-slate-50/70 flex flex-col justify-between gap-3">
                {activeScreen === "home" && (
                  <div className="space-y-3">
                    <div className="rounded-2xl bg-[#0B1F3A] p-4 text-white space-y-1">
                      <p className="text-[10px] text-cyan-200">Today&apos;s Outstanding (Sample)</p>
                      <p className="font-mono text-2xl font-bold">₹4,100</p>
                    </div>
                    <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-center space-y-2">
                      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white">
                        <Mic className="h-5 w-5" />
                      </div>
                      <p className="text-xs font-bold text-[#0B1F3A]">Tap to Record by Voice</p>
                    </div>
                  </div>
                )}

                {activeScreen === "voice" && (
                  <div className="space-y-3 text-center pt-4">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white ring-8 ring-blue-100">
                      <Mic className="h-7 w-7" />
                    </div>
                    <p className="text-xs font-semibold text-slate-500">Recognized Speech</p>
                    <p className="rounded-xl border border-slate-200 bg-white p-3 text-xs font-bold text-[#0B1F3A]">
                      &ldquo;Add 500 rupees credit to Ravi&rdquo;
                    </p>
                  </div>
                )}

                {activeScreen === "ledger" && (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-slate-200 bg-white p-3 flex justify-between items-center">
                      <div>
                        <p className="text-xs font-bold text-[#0B1F3A]">Ravi (Sample)</p>
                        <p className="text-[10px] text-slate-500">Credit: ₹1,750 · Repaid: ₹500</p>
                      </div>
                      <span className="font-mono text-sm font-bold text-rose-600">₹1,250</span>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-3 flex justify-between items-center">
                      <div>
                        <p className="text-xs font-bold text-[#0B1F3A]">Meena (Sample)</p>
                        <p className="text-[10px] text-slate-500">Credit: ₹900 · Repaid: ₹500</p>
                      </div>
                      <span className="font-mono text-sm font-bold text-blue-700">₹400</span>
                    </div>
                  </div>
                )}

                {activeScreen === "confirm" && (
                  <div className="rounded-2xl border border-amber-200 bg-white p-4 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F3A]">
                      <FileCheck2 className="h-4 w-4 text-amber-600" />
                      Confirm Transaction (Sample)
                    </div>
                    <div className="text-xs space-y-1 text-slate-600">
                      <p>Customer: <strong className="text-[#0B1F3A]">Ravi</strong></p>
                      <p>Type: <strong className="text-blue-700">CREDIT</strong></p>
                      <p>Amount: <strong className="font-mono text-[#0B1F3A]">₹500</strong></p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span className="rounded-lg bg-emerald-600 py-1.5 text-center text-[11px] font-bold text-white">Confirm</span>
                      <span className="rounded-lg border border-slate-300 py-1.5 text-center text-[11px] font-semibold text-slate-600">Cancel</span>
                    </div>
                  </div>
                )}

                {activeScreen === "summary" && (
                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-slate-200 bg-white p-3">
                      <p className="text-[10px] text-slate-500">Today&apos;s Credit (Sample)</p>
                      <p className="font-mono text-base font-bold text-blue-700">₹4,200</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-3">
                      <p className="text-[10px] text-slate-500">Today&apos;s Repayments (Sample)</p>
                      <p className="font-mono text-base font-bold text-emerald-700">₹2,950</p>
                    </div>
                  </div>
                )}

                {/* Bottom Navigation Preview */}
                <div className="grid grid-cols-4 border-t border-slate-200 bg-white pt-2 pb-1 text-center text-[9px] font-medium text-slate-500 rounded-xl">
                  <span className="flex flex-col items-center gap-0.5 text-blue-600">
                    <Home className="h-3.5 w-3.5" /> Home
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Mic className="h-3.5 w-3.5" /> Voice
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <Users className="h-3.5 w-3.5" /> Ledger
                  </span>
                  <span className="flex flex-col items-center gap-0.5">
                    <BarChart3 className="h-3.5 w-3.5" /> Reports
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
