import type { Metadata } from "next";
import { Mic, ShieldAlert, Volume2 } from "lucide-react";
import { PublicShell } from "@/components/landing/PublicShell";
import { LanguagesSection } from "@/components/landing/LanguagesSection";
import { Badge, Card, CardContent } from "@/components/ui";

export const metadata: Metadata = {
  title: "Languages & Microphone Permissions",
  description:
    "Supported Indian languages, browser microphone permission handling, and speech data privacy in BoliKhata AI.",
};

export default function LanguagesPage() {
  return (
    <PublicShell>
      <section className="bg-slate-50/70 border-b border-slate-200/80 pt-12 pb-10">
        <div className="mx-auto max-w-6xl px-4 space-y-3">
          <Badge variant="cyan">Languages &amp; Browser Speech</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Language Support, Microphone Permissions &amp; Fallbacks
          </h1>
          <p className="text-base text-slate-600 max-w-2xl">
            BoliKhata AI uses your browser&apos;s built-in Web Speech API and
            SpeechSynthesis API so you can run the full prototype without paid
            third-party API keys.
          </p>
        </div>
      </section>

      <LanguagesSection />

      <section className="bg-slate-50/70 border-t border-slate-200/80 py-14">
        <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card className="bg-white">
            <CardContent className="p-5 space-y-2.5">
              <Mic className="h-5 w-5 text-blue-600" />
              <h2 className="text-sm font-semibold text-slate-900">
                Microphone Permissions
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Your browser prompts for microphone access only when you tap the
                mic button. If permission is denied, BoliKhata AI displays clear
                instructions and keeps the text-command input available.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-5 space-y-2.5">
              <ShieldAlert className="h-5 w-5 text-amber-600" />
              <h2 className="text-sm font-semibold text-slate-900">
                Regional Language Honesty
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                English (India) and Tamil-English (Tanglish) are prioritized and
                tested first. Recognition quality for Hindi, Telugu, Kannada,
                and Malayalam depends on your browser and OS speech support.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-5 space-y-2.5">
              <Volume2 className="h-5 w-5 text-cyan-600" />
              <h2 className="text-sm font-semibold text-slate-900">
                Data Handling
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Only the transcribed text is sent to the FastAPI interpreter.
                Raw audio is not stored on the server, and no ledger balance is
                modified until you confirm.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </PublicShell>
  );
}
