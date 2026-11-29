import { Mic, Sparkles, CheckSquare, Database } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";

const STEPS = [
  {
    step: "01",
    title: "Speak",
    icon: Mic,
    description:
      "Tap the microphone and speak naturally, such as 'Add 500 rupees credit to Ravi'.",
  },
  {
    step: "02",
    title: "Understand",
    icon: Sparkles,
    description:
      "The interpreter extracts the customer name, transaction type (Credit or Repayment), and amount.",
  },
  {
    step: "03",
    title: "Confirm",
    icon: CheckSquare,
    description:
      "BoliKhata AI reads the details back by voice and text. Nothing is saved until you confirm.",
  },
  {
    step: "04",
    title: "Save",
    icon: Database,
    description:
      "FastAPI validates the amount and updates the customer's verified MongoDB balance immediately.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="cyan">How It Works</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Four Simple Steps From Voice to Verified Ledger
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Designed to prevent accidental entries while keeping checkout fast.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map(({ step, title, icon: Icon, description }) => (
            <Card key={step} className="relative bg-white">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-cyan-700">
                    STEP {step}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-900">{title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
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
