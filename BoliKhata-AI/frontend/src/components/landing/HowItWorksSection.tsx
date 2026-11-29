import {
  Mic,
  AudioLines,
  BrainCircuit,
  ShieldAlert,
  FileCheck2,
  Database,
} from "lucide-react";
import { Badge } from "@/components/ui";

const SIX_STEPS = [
  {
    num: "01",
    title: "SPEAK",
    icon: Mic,
    tone: "bg-blue-50 text-blue-600 border-blue-200",
    description: "The merchant speaks naturally in English or supported Tanglish.",
  },
  {
    num: "02",
    title: "RECOGNIZE",
    icon: AudioLines,
    tone: "bg-cyan-50 text-cyan-700 border-cyan-200",
    description: "The browser speech engine converts spoken words into text.",
  },
  {
    num: "03",
    title: "UNDERSTAND",
    icon: BrainCircuit,
    tone: "bg-indigo-50 text-indigo-600 border-indigo-200",
    description: "The interpreter extracts intent, customer name, and amount.",
  },
  {
    num: "04",
    title: "VALIDATE",
    icon: ShieldAlert,
    tone: "bg-amber-50 text-amber-600 border-amber-200",
    description: "The backend checks customer records, amounts, and duplicates.",
  },
  {
    num: "05",
    title: "CONFIRM",
    icon: FileCheck2,
    tone: "bg-emerald-50 text-emerald-600 border-emerald-200",
    description: "The merchant reviews the preview and explicitly approves it.",
  },
  {
    num: "06",
    title: "SAVE AND TRACK",
    icon: Database,
    tone: "bg-violet-50 text-violet-600 border-violet-200",
    description: "FastAPI saves the confirmed entry and updates MongoDB balances.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-gradient-to-b from-slate-50/80 to-white border-y border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="cyan">How It Works</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Six Verified Steps From Voice to Ledger
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Designed to keep counter checkout fast while preventing accidental
            financial entries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {SIX_STEPS.map(({ num, title, icon: Icon, tone, description }) => (
            <div
              key={num}
              className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all flex flex-col items-center text-center space-y-3"
            >
              <span className="font-mono text-[11px] font-bold tracking-wider text-blue-600">
                {num}
              </span>
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${tone}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xs font-extrabold tracking-wider text-[#0B1F3A]">
                {title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
