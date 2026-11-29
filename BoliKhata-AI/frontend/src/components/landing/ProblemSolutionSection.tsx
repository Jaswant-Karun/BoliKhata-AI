import {
  BookX,
  AlertTriangle,
  Calculator,
  Clock,
  Languages,
  FolderSearch,
  BarChart2,
  ArrowRight,
  Mic,
  Cpu,
  ShieldCheck,
  Database,
  Volume2,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui";

const PROBLEMS = [
  {
    num: "01",
    icon: BookX,
    title: "Manual Udhaar Notebooks",
    description: "Paper pages smudge, tear, or get misplaced during busy counter hours.",
  },
  {
    num: "02",
    icon: AlertTriangle,
    title: "Forgotten Repayments",
    description: "Verbal promises and missed entries lead to awkward customer follow-ups.",
  },
  {
    num: "03",
    icon: Calculator,
    title: "Hard-to-Calculate Balances",
    description: "Summing partial repayments and running credit by hand causes arithmetic errors.",
  },
  {
    num: "04",
    icon: Clock,
    title: "Time-Consuming Entries",
    description: "Stopping to type into spreadsheets or forms slows down customer service.",
  },
  {
    num: "05",
    icon: Languages,
    title: "Language Barriers",
    description: "Traditional accounting apps rely on English financial jargon.",
  },
  {
    num: "06",
    icon: FolderSearch,
    title: "No Organized History",
    description: "Finding a specific customer's past credit and repayment dates takes minutes.",
  },
  {
    num: "07",
    icon: BarChart2,
    title: "Hard to Review Daily Activity",
    description: "End-of-day credit vs. repayment totals require manual tallying.",
  },
];

const PIPELINE_STEPS = [
  { label: "Merchant Voice", sub: "Spoken command", icon: Mic, tone: "bg-blue-50 text-blue-700 border-blue-200" },
  { label: "Speech Recognition", sub: "Browser Web Speech", icon: Volume2, tone: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  { label: "Language Understanding", sub: "Intent detection", icon: Languages, tone: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { label: "Transaction Extraction", sub: "Customer & amount", icon: Cpu, tone: "bg-violet-50 text-violet-700 border-violet-200" },
  { label: "Validation", sub: "Rules & balance check", icon: ShieldCheck, tone: "bg-amber-50 text-amber-700 border-amber-200" },
  { label: "Merchant Confirmation", sub: "Explicit approval", icon: CheckCircle2, tone: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { label: "FastAPI Backend", sub: "Authenticated API", icon: Cpu, tone: "bg-slate-100 text-slate-800 border-slate-300" },
  { label: "MongoDB Ledger", sub: "Persistent record", icon: Database, tone: "bg-blue-50 text-blue-700 border-blue-200" },
  { label: "Spoken Response", sub: "Voice confirmation", icon: Volume2, tone: "bg-cyan-50 text-cyan-700 border-cyan-200" },
];

export function ProblemSolutionSection() {
  return (
    <section className="bg-slate-50/80 border-b border-slate-200/80 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 space-y-20">
        {/* STEP 5 — THE PROBLEM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <Badge variant="warning">The Daily Reality</Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
              Business Moves Fast. Your Bookkeeping Should Too.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Small shopkeepers handle dozens of quick credit and repayment
              interactions while serving customers in person. Paper khatas and
              typing-heavy apps were never built for the pace of an Indian shop
              counter.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PROBLEMS.map(({ num, icon: Icon, title, description }) => (
              <div
                key={num}
                className="rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs flex items-start gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold text-amber-700">
                    {num}
                  </span>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">{title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* STEP 6 — INTRODUCING BOLIKHATA AI & ARCHITECTURE PIPELINE */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-[var(--bk-shadow-md)] space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <Badge variant="primary">Introducing BoliKhata AI</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Meet a Smarter Way to Manage Your Business.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                BoliKhata AI turns natural spoken instructions into structured
                digital customer ledgers, credit and repayment records,
                multilingual interactions, and daily summaries. Every financial
                entry is validated and saved by the FastAPI backend to MongoDB{" "}
                <strong className="text-[#0B1F3A]">
                  only after your explicit confirmation
                </strong>
                .
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 text-xs">
              {[
                "Voice-first bookkeeping",
                "Digital customer ledger",
                "Credit & repayment tracking",
                "Multilingual interactions",
                "Daily & weekly summaries",
                "Mobile PWA accessibility",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2.5 font-medium text-[#0B1F3A]"
                >
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 9-Stage Product Architecture Illustration */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                End-to-End Voice-to-Ledger Architecture
              </p>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-0.5">
                Backend saves only after Merchant Confirmation
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-2.5 items-stretch">
              {PIPELINE_STEPS.map(({ label, sub, icon: Icon, tone }, idx) => (
                <div key={label} className="relative flex items-center">
                  <div className="w-full h-full rounded-2xl border border-slate-200 bg-slate-50/60 p-3 text-center flex flex-col items-center justify-center gap-1.5">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border ${tone}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="text-[11px] font-bold text-[#0B1F3A] leading-tight">
                      {label}
                    </p>
                    <p className="text-[10px] text-slate-500 leading-tight">
                      {sub}
                    </p>
                  </div>
                  {idx < PIPELINE_STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden lg:block h-3.5 w-3.5 text-slate-400 shrink-0 -mx-1 z-10"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
