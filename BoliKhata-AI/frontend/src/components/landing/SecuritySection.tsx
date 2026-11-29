import {
  Lock,
  ShieldCheck,
  UserCheck,
  FileText,
  KeyRound,
  Server,
  CopyCheck,
  GlobeLock,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui";

const SECURITY_CONTROLS = [
  {
    icon: KeyRound,
    title: "Secure Authentication",
    description: "JWT access & refresh tokens protect every merchant session.",
  },
  {
    icon: UserCheck,
    title: "Merchant-Specific Data Access",
    description: "Every MongoDB query is strictly scoped to the signed-in merchant.",
  },
  {
    icon: Lock,
    title: "Password Hashing",
    description: "Merchant passwords are hashed before storage — never stored in plain text.",
  },
  {
    icon: Server,
    title: "Protected Backend APIs",
    description: "All ledger, customer, report, and voice endpoints enforce auth dependencies.",
  },
  {
    icon: ShieldCheck,
    title: "Server-Side Validation",
    description: "FastAPI validates positive amounts and prevents invalid overpayment balances.",
  },
  {
    icon: CheckCircle2,
    title: "Transaction Confirmation",
    description: "Spoken entries are previewed and never saved without explicit approval.",
  },
  {
    icon: CopyCheck,
    title: "Duplicate Protection",
    description: "Idempotency / duplicate safeguards protect against accidental double-saves.",
  },
  {
    icon: FileText,
    title: "Audit Records",
    description: "Financial actions are recorded in an audit log collection in MongoDB.",
  },
  {
    icon: GlobeLock,
    title: "Secure Communication",
    description: "Configured for HTTPS and explicit CORS origins in production deployments.",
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
            Implemented safeguards keep every shopkeeper&apos;s ledger private,
            validated on the server, and confirmed before saving.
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
