import Link from "next/link";
import { Mic } from "lucide-react";
import { BrandLogo } from "@/components/ui";
import { DemoAccessButton } from "@/components/DemoAccessButton";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      {/* SECTION 16 — FINAL CONVERSION SECTION */}
      <div className="bg-gradient-to-r from-[#071329] via-[#0B1F3A] to-[#1D4ED8] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Make Every Transaction Easier.
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Bring your business records, customer credit and repayments into
              one simple voice-first workspace.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <Link
              href="/auth?mode=register"
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-base font-bold text-[#0B1F3A] shadow-sm transition-colors hover:bg-blue-50"
            >
              <Mic className="h-4 w-4 text-blue-600 shrink-0" />
              <span>Start for Free</span>
            </Link>
            <DemoAccessButton
              label="Explore Live Demo"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto min-h-[48px] rounded-full px-7 border-white/60 bg-slate-900/40 text-white hover:bg-white/15"
            />
          </div>
        </div>
      </div>

      {/* SECTION 17 — PROFESSIONAL FOOTER */}
      <div className="bg-[#060E20] text-slate-300 py-12">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="inline-block rounded-xl bg-white px-3 py-1.5">
              <BrandLogo />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Voice-first credit, repayment, and TrustLoop receipt ledger for
              India&apos;s small merchants.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/#product" className="hover:text-cyan-300">Home</Link></li>
              <li><Link href="/#features" className="hover:text-cyan-300">Features</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-cyan-300">How It Works</Link></li>
              <li><Link href="/#trustloop" className="hover:text-cyan-300">TrustLoop</Link></li>
              <li><Link href="/#faq" className="hover:text-cyan-300">FAQ</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Workspace
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/auth" className="hover:text-cyan-300">Login</Link></li>
              <li><Link href="/auth?mode=register" className="hover:text-cyan-300">Start for Free</Link></li>
              <li><Link href="/app" className="hover:text-cyan-300">Merchant Workspace</Link></li>
              <li><Link href="/app/trustloop" className="hover:text-cyan-300">TrustLoop Console</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Legal &amp; Attribution
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/privacy" className="hover:text-cyan-300">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-cyan-300">Terms</Link></li>
              <li><Link href="/about" className="hover:text-cyan-300">About</Link></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>BoliKhata AI — Your Business Ledger. Just by Speaking.</span>
          <span>Created by Jaswant</span>
        </div>
      </div>
    </footer>
  );
}
