import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/landing/PublicShell";
import { Badge, Button, Card, CardContent } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "About BoliKhata AI — a voice-first financial ledger prototype built for Indian kirana stores and small merchants.",
};

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 space-y-8">
          <div className="space-y-3">
            <Badge variant="cyan">About BoliKhata AI</Badge>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Built for India&apos;s Kirana Stores, Street Vendors &amp; Small Merchants
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              BoliKhata AI is a Scalar Hackathon Round 2 prototype designed to
              replace error-prone paper udhaar notebooks with a fast,
              voice-first digital ledger.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-5 space-y-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  Our Design Principle
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Voice should remain the primary interaction — not buried
                  inside complex accounting menus. Every action is confirmed
                  aloud before touching the database.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5 space-y-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  Open Architecture
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Powered by Next.js, TypeScript, Tailwind CSS, Python FastAPI,
                  and MongoDB — containerized with Docker Compose and runnable
                  without paid API keys.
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
            <Link href="/workspace">
              <Button variant="outline" size="lg">
                Open Voice Workspace
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
