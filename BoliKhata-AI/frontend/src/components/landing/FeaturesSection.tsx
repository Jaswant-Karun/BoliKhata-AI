import { ShieldCheck, MessageSquare, Search, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";

export function FeaturesSection() {
  return (
    <section id="features" className="bg-slate-50/70 border-y border-slate-200/80 py-16">
      <div className="mx-auto max-w-6xl px-4 space-y-10">
        <div className="max-w-2xl space-y-2">
          <Badge variant="primary">Core Capabilities</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Built for Real Shop Operations
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Every workflow pairs natural voice interaction with strict financial
            validation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Feature 1: Voice Confirmation Guardrail */}
          <Card className="bg-white">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  Zero-Guess Confirmation
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Unclear amounts or unrecognized names trigger a polite repeat
                prompt — never a guessed transaction.
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Customer</span>
                  <span className="font-semibold text-slate-900">Ravi</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Action</span>
                  <Badge variant="primary">CREDIT · ₹500</Badge>
                </div>
                <div className="pt-1 flex gap-2">
                  <span className="flex-1 rounded-lg bg-blue-600 py-1.5 text-center font-semibold text-white">
                    Confirm
                  </span>
                  <span className="flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center font-medium text-slate-700">
                    Cancel
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature 2: Instant Customer Ledger */}
          <Card className="bg-white">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                  <Search className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  Searchable Customer Ledger
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                View each customer&apos;s total credit, repayments, and exact
                outstanding balance with full audit history.
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-white p-2.5 border border-slate-200">
                  <div>
                    <p className="font-semibold text-slate-900">Ravi</p>
                    <p className="text-[11px] text-slate-500">Updated just now</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold text-slate-900">₹500</p>
                    <span className="inline-flex items-center text-[10px] text-blue-700">
                      <ArrowUpRight className="h-3 w-3" /> Credit
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white p-2.5 border border-slate-200">
                  <div>
                    <p className="font-semibold text-slate-900">Meena</p>
                    <p className="text-[11px] text-slate-500">Repayment logged</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold text-emerald-700">₹0</p>
                    <span className="inline-flex items-center text-[10px] text-emerald-700">
                      <ArrowDownLeft className="h-3 w-3" /> Settled
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature 3: Voice Balance Inquiry */}
          <Card className="bg-white">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">
                  Spoken Balance Answers
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Ask for any customer&apos;s balance by voice and receive an
                accurate spoken and text answer straight from MongoDB.
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
                <div className="rounded-lg bg-white p-2.5 border border-slate-200">
                  <p className="text-[10px] font-medium text-slate-400">You asked</p>
                  <p className="font-medium text-slate-900">
                    &ldquo;How much does Ravi owe?&rdquo;
                  </p>
                </div>
                <div className="rounded-lg bg-blue-600 p-2.5 text-white">
                  <p className="text-[10px] opacity-80">BoliKhata AI</p>
                  <p className="font-medium">
                    &ldquo;Ravi currently owes 500 rupees.&rdquo;
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
