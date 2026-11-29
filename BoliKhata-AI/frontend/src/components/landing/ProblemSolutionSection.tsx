import { BookX, AlertTriangle, Calculator, Smartphone, Mic, Users, ArrowDownLeft, BarChart3 } from "lucide-react";
import { Card, CardContent, Badge } from "@/components/ui";

const PROBLEMS = [
  {
    icon: BookX,
    title: "Handwritten Udhaar Notebooks",
    description:
      "Paper khatas get torn, smudged, or lost during busy shop hours, making it hard to track who owes what.",
  },
  {
    icon: AlertTriangle,
    title: "Forgotten Payments",
    description:
      "Serving multiple customers at once leads to missed entries and awkward disputes over unpaid balances.",
  },
  {
    icon: Calculator,
    title: "Manual Calculation Errors",
    description:
      "Adding partial repayments and running credit totals by hand causes costly arithmetic mistakes.",
  },
  {
    icon: Smartphone,
    title: "Complex Bookkeeping Apps",
    description:
      "Traditional accounting software requires tedious typing, menus, and financial jargon designed for accountants.",
  },
];

const SOLUTIONS = [
  {
    icon: Mic,
    title: "Multilingual Voice Transactions",
    description:
      "Speak naturally while serving customers. BoliKhata AI extracts customer, type, and amount automatically.",
  },
  {
    icon: Users,
    title: "Customer Credit Management",
    description:
      "Every customer gets a clear, searchable digital ledger with full credit and repayment history.",
  },
  {
    icon: ArrowDownLeft,
    title: "Validated Repayments",
    description:
      "Record partial or full repayments by voice with server-side checks that prevent negative balances.",
  },
  {
    icon: BarChart3,
    title: "Instant Financial Summaries",
    description:
      "Ask 'How much does Ravi owe?' or view total outstanding credit and repayments in seconds.",
  },
];

export function ProblemSolutionSection() {
  return (
    <section className="bg-slate-50/80 border-y border-slate-200/80 py-16">
      <div className="mx-auto max-w-6xl px-4 space-y-16">
        {/* Problem */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <Badge variant="warning">The Daily Challenge</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Why Paper Khatas &amp; Typing Apps Slow Merchants Down
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Small shopkeepers manage dozens of quick credit transactions every
              day with no time to stop and type into complex spreadsheets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROBLEMS.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="bg-white">
                <CardContent className="p-5 space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Solution */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <Badge variant="primary">The BoliKhata AI Solution</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Speak Once. Keep Every Rupee Accurate.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              A voice-first ledger that confirms every entry aloud before
              updating your customer balances.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLUTIONS.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="bg-white border-blue-100">
                <CardContent className="p-5 space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
