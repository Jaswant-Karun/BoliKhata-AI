import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/landing/PublicShell";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { Badge, Button, Card, CardContent } from "@/components/ui";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how BoliKhata AI converts spoken merchant commands into confirmed, verified MongoDB ledger transactions.",
};

const EXAMPLES = [
  {
    spoken: "Add 500 rupees credit to Ravi.",
    intent: "CREDIT",
    outcome:
      "Displays Ravi · CREDIT · ₹500, asks for spoken & visual confirmation, then updates Ravi's balance to ₹500.",
  },
  {
    spoken: "Ravi paid 200 rupees.",
    intent: "REPAYMENT",
    outcome:
      "Validates ₹200 <= Ravi's ₹500 balance, asks for confirmation, then updates Ravi's balance to ₹300.",
  },
  {
    spoken: "How much does Ravi owe?",
    intent: "BALANCE_INQUIRY",
    outcome:
      "Queries MongoDB directly and responds by voice and text: 'Ravi currently owes 300 rupees.'",
  },
];

export default function HowItWorksPage() {
  return (
    <PublicShell>
      <section className="bg-slate-50/70 border-b border-slate-200/80 pt-12 pb-10">
        <div className="mx-auto max-w-6xl px-4 space-y-3">
          <Badge variant="primary">Voice Workflow</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            How Voice Transactions Work End-to-End
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            Speech never writes directly to the database. Every transaction
            passes through interpretation, preview, merchant confirmation, and
            server validation.
          </p>
        </div>
      </section>

      <HowItWorksSection />

      <section className="bg-slate-50/70 border-t border-slate-200/80 py-14">
        <div className="mx-auto max-w-6xl px-4 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Real Command Examples
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EXAMPLES.map((ex) => (
              <Card key={ex.spoken} className="bg-white">
                <CardContent className="p-5 space-y-3">
                  <Badge variant="cyan">{ex.intent}</Badge>
                  <p className="text-sm font-semibold text-slate-900">
                    &ldquo;{ex.spoken}&rdquo;
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {ex.outcome}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="pt-2">
            <Link href="/#voice-demo">
              <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Try the Interactive Voice Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
