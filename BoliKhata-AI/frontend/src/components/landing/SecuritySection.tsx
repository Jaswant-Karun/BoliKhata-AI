import { CheckCircle2, Lock, ShieldCheck, UserCheck, FileText } from "lucide-react";
import { Badge } from "@/components/ui";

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
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Copy & Checklist */}
        <div className="lg:col-span-5 space-y-5">
          <Badge variant="default">Security &amp; Privacy</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] leading-tight">
            Safeguards Made Simple
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Your shop&apos;s credit ledger stays private, validated on the
            server, and always under your direct approval.
          </p>
          <ul className="space-y-3 pt-1">
            {[
              "No silent voice saves — explicit confirmation required",
              "Merchant-isolated MongoDB queries on every endpoint",
              "Traceable audit log entries for financial operations",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Layered Safeguards Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#F4F8FF] via-white to-[#F5F3FF] p-5 sm:p-7 shadow-[var(--bk-shadow-md)] grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SECURITY_PRACTICES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-2.5 shadow-xs"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F3A] text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-[#0B1F3A]">{title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
