import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Card, CardContent, Button } from "@/components/ui";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <Card>
          <CardContent className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              BoliKhata AI processes speech transcripts strictly to interpret
              merchant ledger commands (credit, repayment, and balance
              inquiries).
            </p>
            <p>
              Customer names, amounts, and transaction histories are stored in
              your configured MongoDB database. No financial transaction is
              committed without explicit merchant confirmation.
            </p>
            <p>
              Speech recognition in this prototype uses browser-native Web
              Speech APIs without third-party paid AI keys.
            </p>
          </CardContent>
        </Card>
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
