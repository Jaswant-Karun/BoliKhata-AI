import { Lock, ShieldCheck, UserCheck, FileText } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";

const SECURITY_PRACTICES = [
  {
    icon: ShieldCheck,
    title: "Explicit Confirmation Guardrail",
    description:
      "Voice commands are never saved silently. Every amount and customer name is confirmed by you before updating MongoDB.",
  },
  {
    icon: UserCheck,
    title: "Merchant Account Isolation",
    description:
      "Every customer, transaction, and summary is scoped strictly to your authenticated merchant account.",
  },
  {
    icon: Lock,
    title: "JWT Authentication & Password Hashing",
    description:
      "Protected API routes require valid JWT tokens, and merchant passwords are stored using secure cryptographic hashing.",
  },
  {
    icon: FileText,
    title: "Audit Logs & Reminder Control",
    description:
      "Financial entries create traceable audit records, and optional payment reminder drafts require manual approval.",
  },
];

export function SecuritySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="default">Security &amp; Privacy</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            Built With Financial Safeguards at Every Step
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Your shop&apos;s credit ledger stays private, validated on the
            server, and under your direct approval.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SECURITY_PRACTICES.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="bg-slate-50/70 border-slate-200/90"
            >
              <CardContent className="p-5 space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F3A] text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-[#0B1F3A]">{title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
