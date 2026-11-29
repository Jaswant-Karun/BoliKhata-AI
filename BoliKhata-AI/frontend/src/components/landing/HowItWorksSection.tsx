import {
  Mic,
  BrainCircuit,
  Eye,
  CheckSquare,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui";

const STEPS = [
  {
    num: "01",
    title: "Speak or Type",
    icon: Mic,
    tone: "bg-blue-50 text-blue-600 border-blue-200",
    desc: "Speak naturally in your preferred language or type a quick command.",
  },
  {
    num: "02",
    title: "Understand",
    icon: BrainCircuit,
    tone: "bg-cyan-50 text-cyan-700 border-cyan-200",
    desc: "Extracts the customer name, transaction type, and rupee amount.",
  },
  {
    num: "03",
    title: "Review",
    icon: Eye,
    tone: "bg-indigo-50 text-indigo-600 border-indigo-200",
    desc: "Checks current balance and shows the projected balance preview.",
  },
  {
    num: "04",
    title: "Confirm",
    icon: CheckSquare,
    tone: "bg-amber-50 text-amber-600 border-amber-200",
    desc: "Nothing is saved until you explicitly approve the transaction.",
  },
  {
    num: "05",
    title: "Save",
    icon: ShieldCheck,
    tone: "bg-emerald-50 text-emerald-600 border-emerald-200",
    desc: "Records the entry securely and generates a TrustLoop receipt.",
  },
  {
    num: "06",
    title: "Track",
    icon: TrendingUp,
    tone: "bg-violet-50 text-violet-600 border-violet-200",
    desc: "Follow balances, acknowledgements, and daily business summaries.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-slate-50/80 border-y border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="cyan">How It Works</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            From Spoken Words to Verified Records
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Six clear steps keep checkout fast while preventing accidental entries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {STEPS.map(({ num, title, icon: Icon, tone, desc }, idx) => (
            <div key={num} className="relative flex items-stretch">
              <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all flex flex-col items-center text-center space-y-3">
                <span className="font-mono text-[11px] font-bold text-blue-600">
                  {num}
                </span>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${tone}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-[#0B1F3A]">{title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
              {idx < STEPS.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden lg:block h-4 w-4 text-slate-400 shrink-0 self-center -mx-1.5 z-10"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
