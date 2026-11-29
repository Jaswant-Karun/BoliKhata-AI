import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/landing/PublicShell";
import { Card, CardContent, Button, Badge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BoliKhata AI handles voice transcripts, microphone access, and merchant ledger data in this prototype.",
};

export default function PrivacyPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-3xl px-4 py-12 space-y-6">
        <div className="space-y-2">
          <Badge variant="default">Prototype Privacy Notice</Badge>
          <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        </div>
        <Card>
          <CardContent className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              <strong className="text-slate-900">Prototype Status:</strong>{" "}
              BoliKhata AI is an educational hackathon prototype. It does not
              claim formal regulatory, banking, or data-protection
              certifications.
            </p>
            <p>
              <strong className="text-slate-900">Voice &amp; Microphone Data:</strong>{" "}
              Speech recognition runs through your browser&apos;s built-in Web
              Speech API. Microphone access is requested only when you tap the
              record button. Only the resulting text transcript is sent to the
              FastAPI backend for transaction parsing; raw audio is not saved on
              our servers.
            </p>
            <p>
              <strong className="text-slate-900">Ledger Storage:</strong>{" "}
              Customer names, transaction amounts, and audit logs are stored in
              your configured MongoDB instance. Do not enter sensitive
              production financial or personal identity data beyond prototype
              testing.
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
