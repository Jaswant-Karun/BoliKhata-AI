import Link from "next/link";
import { ArrowRight, Mic } from "lucide-react";
import { BrandLogo, Button } from "@/components/ui";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      {/* STEP 19 — FINAL CONVERSION SECTION */}
      <div className="bg-gradient-to-r from-[#0B1F3A] via-[#0F2A4D] to-[#1D4ED8] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Spend Less Time Writing. Spend More Time Growing.
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Bring your customer ledger, credit records and repayments together
              with a voice-first business companion.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <Link href="/auth?mode=register" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto min-h-[48px] rounded-full px-7 bg-white text-[#0B1F3A] hover:bg-slate-100 font-bold"
                leftIcon={<Mic className="h-4 w-4 text-blue-600" />}
              >
                Start for Free
              </Button>
            </Link>
            <Link href="/#features" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-[48px] rounded-full px-7 border-white/30 bg-transparent text-white hover:bg-white/10"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore BoliKhata AI
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* STEP 20 — FOOTER */}
      <div className="bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <BrandLogo showTagline />
            <p className="text-xs text-slate-500 leading-relaxed">
              Voice-first credit and repayment ledger built for India&apos;s
              small merchants.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
              Product
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/#product" className="hover:text-blue-600">Product</Link></li>
              <li><Link href="/#features" className="hover:text-blue-600">Features</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-blue-600">How It Works</Link></li>
              <li><Link href="/#languages" className="hover:text-blue-600">Languages</Link></li>
              <li><Link href="/#faq" className="hover:text-blue-600">FAQ</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
              Account &amp; Workspace
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/auth" className="hover:text-blue-600">Login</Link></li>
              <li><Link href="/auth?mode=register" className="hover:text-blue-600">Registration</Link></li>
              <li><Link href="/app" className="hover:text-blue-600">Voice Workspace</Link></li>
              <li><Link href="/app/customers" className="hover:text-blue-600">Customer Ledger</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
              Legal &amp; Info
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/privacy" className="hover:text-blue-600">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-600">Terms of Service</Link></li>
              <li><Link href="/about" className="hover:text-blue-600">About</Link></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>BoliKhata AI — Voice-First Business Ledger</span>
          <span>Your Business Ledger. Just by Speaking.</span>
        </div>
      </div>
    </footer>
  );
}
