import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, History, CheckCircle2 } from "lucide-react";
import { PublicShell } from "@/components/landing/PublicShell";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Badge, Button, Card, CardContent } from "@/components/ui";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore BoliKhata AI features: voice-first credit & repayment entry, zero-guess confirmation, searchable customer ledger, and spoken balance answers.",
};

export default function FeaturesPage() {
  return (
    <PublicShell>
      <section className="bg-white pt-12 pb-10">
        <div className="mx-auto max-w-6xl px-4 space-y-4">
          <Badge variant="cyan">Product Features</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Every Tool a Small Merchant Needs — Powered by Voice
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            BoliKhata AI pairs browser-native speech recognition with strict
            FastAPI validation and MongoDB persistence.
          </p>
        </div>
      </section>

      <FeaturesSection />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Card>
              <CardContent className="p-5 space-y-2.5">
                <Lock className="h-5 w-5 text-blue-600" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Server-Side Financial Guardrails
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Zero or negative amounts are rejected, and repayments cannot
                  exceed a customer&apos;s outstanding credit balance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 space-y-2.5">
                <History className="h-5 w-5 text-cyan-600" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Audit Trail &amp; Idempotency
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every confirmed transaction records an audit log entry and uses
                  idempotency protection to prevent accidental duplicates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 space-y-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Text Fallback Included
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  If you are in a noisy market or using an unsupported browser,
                  type the same command and get the exact same confirmation flow.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/auth?mode=register">
              <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Start for Free
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button variant="outline" size="lg">
                See How It Works
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
