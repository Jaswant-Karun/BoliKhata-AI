import Link from "next/link";
import { ArrowRight, Mic } from "lucide-react";
import { BrandLogo, Button } from "@/components/ui";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      {/* Final CTA Banner */}
      <div className="bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Your Business Ledger. Just by Speaking.
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Create your merchant account in seconds and start recording
              credit, repayments, and customer balances by voice.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link href="/auth?mode=register" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto min-h-[48px] bg-blue-600 hover:bg-blue-500 text-white"
                leftIcon={<Mic className="h-4 w-4" />}
              >
                Start for Free
              </Button>
            </Link>
            <Link href="/auth" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-[48px] border-slate-600 bg-transparent text-white hover:bg-slate-800"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Merchant Login
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="bg-slate-50 py-12">
        <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
              <li><Link href="/#features" className="hover:text-blue-600">Features</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-blue-600">How It Works</Link></li>
              <li><Link href="/#languages" className="hover:text-blue-600">Languages</Link></li>
              <li><Link href="/#voice-demo" className="hover:text-blue-600">Voice Demo</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
              Application
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/app" className="hover:text-blue-600">Voice Workspace</Link></li>
              <li><Link href="/app/customers" className="hover:text-blue-600">Customer Ledger</Link></li>
              <li><Link href="/auth" className="hover:text-blue-600">Merchant Login</Link></li>
              <li><Link href="/auth?mode=register" className="hover:text-blue-600">Create Account</Link></li>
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

        <div className="mx-auto max-w-6xl px-4 mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>BoliKhata AI — Voice-First Digital Khata</span>
          <span>Your Business Ledger. Just by Speaking.</span>
        </div>
      </div>
    </footer>
  );
}
