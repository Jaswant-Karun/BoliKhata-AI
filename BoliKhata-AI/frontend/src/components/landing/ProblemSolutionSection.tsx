import { CheckCircle2, BookX, Calculator, Clock, Sparkles } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";

const PAIN_POINTS = [
  {
    icon: BookX,
    title: "Paper Notebooks Get Lost or Torn",
    detail: "Handwritten udhaar pages smudge during busy shop hours.",
  },
  {
    icon: Calculator,
    title: "Manual Totals Cause Disputes",
    detail: "Adding partial repayments by hand leads to avoidable errors.",
  },
  {
    icon: Clock,
    title: "Typing Slows Down Checkout",
    detail: "Complex accounting apps require forms while customers wait.",
  },
];

const MERCHANT_BENEFITS = [
  "Works in your language — English (India), Tamil/Tanglish, and regional selection",
  "No typing. No complicated accounting forms.",
  "Manage customer credit, repayments, and balances effortlessly.",
  "Works even when your hands are busy at the shop counter.",
];

export function ProblemSolutionSection() {
  return (
    <section className="bg-slate-50/80 border-y border-slate-200/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Merchant Problem Context Card */}
        <div className="lg:col-span-6 space-y-4">
          <Card className="bg-white border-slate-200 shadow-[var(--bk-shadow-md)]">
            <CardContent className="p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <Badge variant="warning">The Daily Shop Challenge</Badge>
                <span className="text-xs font-medium text-slate-400">
                  Paper Khata vs Voice Khata
                </span>
              </div>

              <div className="space-y-3.5">
                {PAIN_POINTS.map(({ icon: Icon, title, detail }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 border border-amber-200">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        {title}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <p className="text-xs sm:text-sm font-medium text-blue-950">
                  BoliKhata AI replaces manual notebooks with spoken entries and
                  verified digital customer balances.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Made for India's Hardworking Merchants */}
        <div className="lg:col-span-6 space-y-6">
          <Badge variant="primary">Built for Shopkeepers</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
            Made for India&apos;s Hardworking Merchants
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Whether you run a kirana store, tea stall, pharmacy, or hardware
            shop, BoliKhata AI keeps every credit and repayment organized without
            interrupting your customers.
          </p>

          <ul className="space-y-3.5">
            {MERCHANT_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base font-medium text-slate-700">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
