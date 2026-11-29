import { Mic, BrainCircuit, FileCheck2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui";

const STEPS = [
  {
    step: "1",
    title: "Speak",
    icon: Mic,
    iconBg: "bg-blue-50 text-blue-600 border-blue-200",
    description:
      "Tell BoliKhata AI what you want to record in your language, like 'Add 500 rupees credit to Ravi'.",
  },
  {
    step: "2",
    title: "Understand",
    icon: BrainCircuit,
    iconBg: "bg-emerald-50 text-emerald-600 border-emerald-200",
    description:
      "The interpreter extracts the customer name, transaction type (credit or repayment), and exact amount.",
  },
  {
    step: "3",
    title: "Confirm",
    icon: FileCheck2,
    iconBg: "bg-amber-50 text-amber-600 border-amber-200",
    description:
      "Review the parsed details read back by voice and text. Nothing is saved until you confirm.",
  },
  {
    step: "4",
    title: "Save & Track",
    icon: ShieldCheck,
    iconBg: "bg-indigo-50 text-indigo-600 border-indigo-200",
    description:
      "FastAPI validates the entry and updates the customer's MongoDB ledger balance immediately.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="cyan">How It Works</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            How BoliKhata AI Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Four simple steps. One reliable voice-first ledger.
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {/* Desktop dotted connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[14%] right-[14%] border-t-2 border-dashed border-slate-200"
          />

          {STEPS.map(({ step, title, icon: Icon, iconBg, description }) => (
            <div
              key={step}
              className="relative flex flex-col items-center text-center space-y-3.5 px-2"
            >
              <div
                className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 shadow-sm ${iconBg}`}
              >
                <Icon className="h-8 w-8" />
                <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#0B1F3A] text-[11px] font-bold text-white shadow">
                  {step}
                </span>
              </div>
              <h3 className="text-base font-bold text-[#0B1F3A]">
                {step}. {title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-[240px]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
