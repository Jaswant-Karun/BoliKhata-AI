import Link from "next/link";
import {
  Mic,
  Users,
  ArrowDownLeft,
  Globe,
  BarChart3,
  Bell,
  ShieldCheck,
  Smartphone,
  Search,
  Download,
  UserPlus,
  Accessibility,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";

const ADDITIONAL_FEATURES = [
  {
    code: "D",
    icon: Globe,
    tone: "bg-cyan-50 text-cyan-700 border-cyan-200",
    title: "Multilingual Intelligence",
    points: [
      "English (India) & Tamil/Tanglish priority",
      "Language selection for Hindi, Telugu, Kannada, Malayalam",
      "Clarification prompts for uncertain speech",
    ],
  },
  {
    code: "E",
    icon: BarChart3,
    tone: "bg-indigo-50 text-indigo-700 border-indigo-200",
    title: "Business Insights",
    points: [
      "Daily & weekly credit and repayment totals",
      "Outstanding customer balance aggregation",
      "Customer-level summaries & history",
    ],
  },
  {
    code: "F",
    icon: Bell,
    tone: "bg-amber-50 text-amber-700 border-amber-200",
    title: "Smart Reminders",
    points: [
      "Prepare repayment reminder drafts",
      "Track reminder status in MongoDB",
      "Requires explicit merchant approval",
    ],
  },
  {
    code: "G",
    icon: ShieldCheck,
    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Transaction Safety",
    points: [
      "Explicit confirmation before saving",
      "Duplicate transaction protection",
      "Audit logs & merchant data isolation",
    ],
  },
  {
    code: "H",
    icon: Smartphone,
    tone: "bg-blue-50 text-blue-700 border-blue-200",
    title: "Mobile-First Access",
    points: [
      "Responsive layout for Android phones",
      "Installable PWA via browser",
      "Touch-friendly voice-first workflows",
    ],
  },
  {
    code: "I",
    icon: Search,
    tone: "bg-slate-100 text-slate-700 border-slate-300",
    title: "Search and History",
    points: [
      "Search customers by name or phone",
      "Filter by date & transaction type",
      "Review complete customer timelines",
    ],
  },
  {
    code: "J",
    icon: Download,
    tone: "bg-teal-50 text-teal-700 border-teal-200",
    title: "Export and Records",
    points: [
      "Export financial summaries in CSV",
      "Download organized transaction records",
      "Keep clean bookkeeping backups",
    ],
  },
  {
    code: "K",
    icon: UserPlus,
    tone: "bg-violet-50 text-violet-700 border-violet-200",
    title: "Merchant Onboarding",
    points: [
      "Fast merchant account registration",
      "Shop profile & category setup",
      "Preferred voice language configuration",
    ],
  },
  {
    code: "L",
    icon: Accessibility,
    tone: "bg-sky-50 text-sky-700 border-sky-200",
    title: "Accessibility",
    points: [
      "Simple navigation & readable typography",
      "44px+ touch targets for one-hand use",
      "Typed text fallback when mic is unavailable",
    ],
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 space-y-14">
        {/* Spotlight Header */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-r from-[#ECFEFF] via-[#F5F8FF] to-[#F3F0FF] px-6 py-10 sm:px-12 text-center shadow-[var(--bk-shadow-sm)]">
          <div className="mx-auto max-w-2xl space-y-3.5">
            <Badge variant="primary">Complete Feature Ecosystem</Badge>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              What Can You{" "}
              <span className="inline-block rounded-full border-2 border-cyan-500 bg-white/85 px-3.5 py-0.5 text-blue-700">
                Manage
              </span>{" "}
              With BoliKhata AI?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Every capability below is connected to the live FastAPI + MongoDB
              ledger inside your authenticated workspace.
            </p>
          </div>
        </div>

        {/* Distinct Featured Split Cards for A, B, C */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* A. Voice-First Transactions */}
          <div className="rounded-3xl border border-blue-200/80 bg-gradient-to-b from-blue-50/50 to-white p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
                <Mic className="h-5 w-5" />
              </div>
              <Badge variant="primary">A · Voice Engine</Badge>
            </div>
            <h3 className="text-lg font-bold text-[#0B1F3A]">
              Voice-First Transactions
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Record credit and repayments naturally, extract customer names and
              amounts, preview the entry, and confirm before saving.
            </p>
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Extracted Name</span>
                <span className="font-semibold text-[#0B1F3A]">Ravi</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Preview</span>
                <span className="font-mono font-bold text-blue-700">
                  CREDIT · ₹500
                </span>
              </div>
            </div>
          </div>

          {/* B. Smart Customer Ledger */}
          <div className="rounded-3xl border border-emerald-200/80 bg-gradient-to-b from-emerald-50/50 to-white p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                <Users className="h-5 w-5" />
              </div>
              <Badge variant="success">B · Customer Profiles</Badge>
            </div>
            <h3 className="text-lg font-bold text-[#0B1F3A]">
              Smart Customer Ledger
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Dedicated customer profiles with live outstanding balances, credit
              history, repayment history, and chronological timelines.
            </p>
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 flex items-center justify-between text-xs">
              <div>
                <p className="font-semibold text-[#0B1F3A]">Ravi (Sample)</p>
                <p className="text-[11px] text-slate-500">3 entries logged</p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono font-bold text-rose-600">
                <ArrowUpRight className="h-3.5 w-3.5" /> ₹1,250
              </span>
            </div>
          </div>

          {/* C. Repayment Management */}
          <div className="rounded-3xl border border-cyan-200/80 bg-gradient-to-b from-cyan-50/50 to-white p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-600 text-white shadow-sm">
                <ArrowDownLeft className="h-5 w-5" />
              </div>
              <Badge variant="cyan">C · Repayments</Badge>
            </div>
            <h3 className="text-lg font-bold text-[#0B1F3A]">
              Repayment Management
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Record full or partial repayments, calculate remaining balances
              automatically, and prevent invalid overpayment amounts.
            </p>
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 flex items-center justify-between text-xs">
              <span className="text-slate-600">Server-side validation</span>
              <span className="font-semibold text-emerald-700">
                Prevents negative balance
              </span>
            </div>
          </div>
        </div>

        {/* D–L Structured Bento Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADDITIONAL_FEATURES.map(({ code, icon: Icon, tone, title, points }) => (
            <div
              key={code}
              className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-5 space-y-3 hover:bg-white hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tone}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold text-slate-400">
                    CAPABILITY {code}
                  </span>
                  <h4 className="text-sm font-bold text-[#0B1F3A]">{title}</h4>
                </div>
              </div>
              <ul className="space-y-1.5 pt-1">
                {points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs text-slate-600"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/auth?mode=register">
            <Button size="lg" className="rounded-full px-8 shadow-sm">
              Start Using BoliKhata AI Free
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
