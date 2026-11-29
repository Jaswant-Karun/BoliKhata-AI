import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/landing/PublicShell";
import { Card, CardContent, Button, Badge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of use for the BoliKhata AI Round 2 hackathon prototype.",
};

export default function TermsPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-3xl px-4 py-12 space-y-6">
        <div className="space-y-2">
          <Badge variant="default">Prototype Terms</Badge>
          <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
        </div>
        <Card>
          <CardContent className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              <strong className="text-slate-900">Prototype Use Only:</strong>{" "}
              BoliKhata AI is provided as-is for demonstration and evaluation
              purposes during Scalar Hackathon Round 2.
            </p>
            <p>
              <strong className="text-slate-900">Merchant Verification:</strong>{" "}
              While the backend validates amounts and prevents over-repayment,
              you are responsible for reviewing the displayed customer name,
              transaction type, and amount before confirming any entry.
            </p>
            <p>
              <strong className="text-slate-900">No Warranty:</strong>{" "}
              Speech recognition accuracy depends on browser support, ambient
              noise, and selected language availability.
            </p>
          </CardContent>
        </Card>
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
      </section>
    </PublicShell>
  );
}
