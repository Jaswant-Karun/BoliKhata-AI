import Link from "next/link";
import {
  Mic,
  Globe,
  Users,
  ArrowUpRight,
  ArrowDownLeft,
  ShieldCheck,
  ReceiptText,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Bell,
  History,
  BarChart3,
  CopyCheck,
  FileCheck2,
  Smartphone,
} from "lucide-react";
import { Badge } from "@/components/ui";

const FEATURES = [
  {
    icon: Mic,
    tone: "bg-blue-50 text-blue-600 border-blue-200",
    title: "Voice Transactions",
    desc: "Record credit and repayments naturally with instant confirmation previews.",
    href: "/#voice-demo",
  },
  {
    icon: Globe,
    tone: "bg-cyan-50 text-cyan-700 border-cyan-200",
    title: "Multilingual Voice Assistant",
    desc: "Prioritized for English (India) & Tanglish, with six Indian language options.",
    href: "/#languages",
  },
  {
    icon: Users,
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Smart Customer Ledger",
    desc: "Dedicated customer profiles with credit, repayments, and live balances.",
    href: "/app/customers",
  },
  {
    icon: ArrowUpRight,
    tone: "bg-indigo-50 text-indigo-700 border-indigo-200",
    title: "Credit Management",
    desc: "Log udhaar entries cleanly by voice or manual form with audit trails.",
    href: "/app/ledger",
  },
  {
    icon: ArrowDownLeft,
    tone: "bg-teal-50 text-teal-700 border-teal-200",
    title: "Repayment Management",
    desc: "Record partial or full repayments while preventing invalid overpayments.",
    href: "/app/ledger",
  },
  {
    icon: ShieldCheck,
    tone: "bg-blue-600 text-white border-blue-600",
    title: "TrustLoop",
    desc: "Two-way digital acknowledgement connecting merchants and customers.",
    href: "/#trustloop",
  },
  {
    icon: ReceiptText,
    tone: "bg-violet-50 text-violet-700 border-violet-200",
    title: "Digital Receipts",
    desc: "Shareable, printable receipt cards with scannable verification QR codes.",
    href: "/#trustloop",
  },
  {
    icon: CheckCircle2,
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Customer Acknowledgement",
    desc: "Customers confirm the displayed transaction record with one tap.",
    href: "/#trustloop",
  },
  {
    icon: AlertTriangle,
    tone: "bg-amber-50 text-amber-700 border-amber-200",
    title: "Dispute Resolution",
    desc: "Customers can flag discrepancies while preserving the original entry.",
    href: "/app/trustloop",
  },
  {
    icon: Activity,
    tone: "bg-cyan-50 text-cyan-700 border-cyan-200",
    title: "Business Pulse",
    desc: "Explainable insights backed directly by your confirmed ledger records.",
    href: "/#insights",
  },
  {
    icon: Bell,
    tone: "bg-amber-50 text-amber-700 border-amber-200",
    title: "Smart Follow-Up Reminders",
    desc: "Prepare polite payment reminder drafts with merchant review before sharing.",
    href: "/app/customers",
  },
  {
    icon: History,
    tone: "bg-slate-100 text-slate-700 border-slate-300",
    title: "Transaction History",
    desc: "Search and filter past entries by customer, transaction type, and date.",
    href: "/app/transactions",
  },
  {
    icon: BarChart3,
    tone: "bg-indigo-50 text-indigo-700 border-indigo-200",
    title: "Financial Reports",
    desc: "Daily and weekly credit vs. repayment summaries with CSV export.",
    href: "/app/reports",
  },
  {
    icon: CopyCheck,
    tone: "bg-rose-50 text-rose-700 border-rose-200",
    title: "Duplicate Transaction Alerts",
    desc: "Warns you when a similar amount and customer entry was logged recently.",
    href: "/app/reports",
  },
  {
    icon: FileCheck2,
    tone: "bg-teal-50 text-teal-700 border-teal-200",
    title: "Customer Reconciliation",
    desc: "See acknowledged, pending, and disputed receipt counts per customer.",
    href: "/app/trustloop",
  },
  {
    icon: Smartphone,
    tone: "bg-sky-50 text-sky-700 border-sky-200",
    title: "Mobile-First Experience",
    desc: "Thumb-friendly Android layout with installable web app support.",
    href: "/#mobile-showcase",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="primary">Complete Feature Ecosystem</Badge>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
            Powerful Features for Every Merchant
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Sixteen integrated capabilities built to make daily credit,
            repayments, receipts, and reconciliation effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map(({ icon: Icon, tone, title, desc, href }) => (
            <Link
              key={title}
              href={href}
              className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border ${tone}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-[#0B1F3A] group-hover:text-blue-700 transition-colors">
                  {title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
              <span className="text-[11px] font-semibold text-blue-600 inline-flex items-center gap-1">
                Explore <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
