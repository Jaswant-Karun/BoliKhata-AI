import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Card, CardContent, Button } from "@/components/ui";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 space-y-6">
        <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
        <Card>
          <CardContent className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              BoliKhata AI is provided as a hackathon prototype for voice-first
              merchant credit and repayment tracking.
            </p>
            <p>
              Merchants are responsible for reviewing and confirming the
              displayed customer name, transaction type, and amount before
              saving any transaction to the ledger.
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
