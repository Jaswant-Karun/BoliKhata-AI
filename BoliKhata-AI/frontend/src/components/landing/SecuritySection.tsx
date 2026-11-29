import {
  Lock,
  ShieldCheck,
  UserCheck,
  FileText,
  KeyRound,
  CopyCheck,
} from "lucide-react";
import { Badge } from "@/components/ui";

const SECURITY_CONTROLS = [
  {
    icon: UserCheck,
    title: "Private Merchant Workspaces",
    description: "Every shopkeeper signs in to an isolated workspace with their own ledger.",
  },
  {
    icon: Lock,
    title: "Customer Data Separation",
    description: "Customers and transactions are strictly separated by merchant account.",
  },
  {
    icon: ShieldCheck,
    title: "Explicit Transaction Confirmation",
    description: "Voice commands are always previewed and never saved until you confirm.",
  },
  {
    icon: FileText,
    title: "Financial Record History",
    description: "Transactions are preserved with audit trails instead of silent edits.",
  },
  {
    icon: KeyRound,
    title: "Secure Access Controls",
    description: "Protected routes require authenticated sessions and hashed passwords.",
  },
  {
    icon: CopyCheck,
    title: "Receipt Privacy",
    description: "Public receipt links use random tokens and never expose other customer records.",
  },
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="bg-slate-50/80 border-y border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="default">Security &amp; Trust</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Your Business Records Deserve Protection.
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Practical safeguards built directly into the ledger, voice
            workflow, and TrustLoop receipt system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECURITY_CONTROLS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 shadow-xs"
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
    </section>
  );
}
