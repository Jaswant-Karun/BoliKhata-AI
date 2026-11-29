import Link from "next/link";
import { BrandLogo } from "@/components/ui";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <BrandLogo showTagline />
          <p className="text-xs text-slate-500 leading-relaxed">
            Voice-first credit and repayment ledger built for India&apos;s
            small merchants.
          </p>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            Product
          </h3>
          <ul className="space-y-2 text-xs text-slate-600">
            <li><Link href="/features" className="hover:text-slate-900">Features</Link></li>
            <li><Link href="/how-it-works" className="hover:text-slate-900">How It Works</Link></li>
            <li><Link href="/languages" className="hover:text-slate-900">Languages</Link></li>
            <li><Link href="/about" className="hover:text-slate-900">About</Link></li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            App &amp; Documentation
          </h3>
          <ul className="space-y-2 text-xs text-slate-600">
            <li><Link href="/workspace" className="hover:text-slate-900">Voice Workspace</Link></li>
            <li><Link href="/customers" className="hover:text-slate-900">Customer Ledger</Link></li>
            <li><Link href="/design-system" className="hover:text-slate-900">Design System</Link></li>
            <li><Link href="/auth" className="hover:text-slate-900">Merchant Login</Link></li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
            Legal &amp; Contact
          </h3>
          <ul className="space-y-2 text-xs text-slate-600">
            <li><Link href="/privacy" className="hover:text-slate-900">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-slate-900">Terms of Service</Link></li>
            <li className="text-slate-500">Contact: support@bolikhata.local (placeholder)</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <span>BoliKhata AI — Scalar Hackathon Round 2 Prototype</span>
        <span>Your Business Ledger. Just by Speaking.</span>
      </div>
    </footer>
  );
}
