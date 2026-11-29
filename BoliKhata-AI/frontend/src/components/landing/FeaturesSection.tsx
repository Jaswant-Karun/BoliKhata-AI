import {
  Mic,
  Users,
  Bell,
  BarChart3,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";

const FEATURES = [
  {
    icon: Mic,
    iconStyle: "bg-blue-50 text-blue-600 border-blue-200",
    title: "Voice-First Transactions",
    description:
      "Add credit, record repayments, and check customer balances using just your voice with explicit confirmation.",
  },
  {
    icon: Users,
    iconStyle: "bg-emerald-50 text-emerald-600 border-emerald-200",
    title: "Customer Ledger",
    description:
      "Track customer-wise outstanding balances, full credit/repayment history, and quick search in real time.",
  },
  {
    icon: Bell,
    iconStyle: "bg-amber-50 text-amber-600 border-amber-200",
    title: "Payment Reminder Drafts",
    description:
      "Generate optional payment reminder drafts for overdue balances — always reviewed and approved by you first.",
  },
  {
    icon: BarChart3,
    iconStyle: "bg-indigo-50 text-indigo-600 border-indigo-200",
    title: "Daily & Weekly Insights",
    description:
      "View daily and weekly credit vs. repayment summaries and export clean CSV financial reports anytime.",
  },
  {
    icon: Globe,
    iconStyle: "bg-cyan-50 text-cyan-700 border-cyan-200",
    title: "Multi-language Support",
    description:
      "Prioritized for English (India) and Tamil-English (Tanglish), with language selection for Hindi, Telugu, Kannada, and Malayalam.",
  },
  {
    icon: ShieldCheck,
    iconStyle: "bg-teal-50 text-teal-700 border-teal-200",
    title: "Secure & Private",
    description:
      "Authenticated JWT sessions, merchant-isolated MongoDB records, server-side validation, and audit logs.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="primary">Core Capabilities</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            Powerful Features for Every Merchant
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Everything you need to replace paper khatas while keeping every rupee
            accurate and verifiable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(({ icon: Icon, iconStyle, title, description }) => (
            <Card
              key={title}
              className="bg-white border-slate-200/90 shadow-[var(--bk-shadow-sm)] hover:shadow-[var(--bk-shadow-md)] transition-shadow"
            >
              <CardContent className="p-6 space-y-3.5">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border ${iconStyle}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#0B1F3A]">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
