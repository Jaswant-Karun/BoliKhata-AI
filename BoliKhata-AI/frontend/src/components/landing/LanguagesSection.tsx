import { Globe, Info, MessageCircle } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

const SAMPLE_EXAMPLES: Record<string, string> = {
  "en-IN": '"Add 500 rupees credit to Ravi"',
  "ta-IN": '"Ravi ku 500 ruba kadan podu"',
  "hi-IN": "Language selectable (browser/OS dependent)",
  "te-IN": "Language selectable (browser/OS dependent)",
  "kn-IN": "Language selectable (browser/OS dependent)",
  "ml-IN": "Language selectable (browser/OS dependent)",
};

export function LanguagesSection() {
  return (
    <section
      id="languages"
      className="bg-slate-50/80 border-y border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="cyan">Multilingual Experience</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Your Language. Your Business. Your Voice.
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Shopkeepers often mix English numbers and terms with regional
            words. BoliKhata AI prioritizes English (India) and Tamil-English
            (Tanglish) while offering language selection across six Indian
            languages.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <Card
              key={lang.code}
              className="bg-white border-slate-200/90 shadow-xs"
            >
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0B1F3A] truncate">
                        {lang.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {lang.nativeName}
                      </p>
                    </div>
                  </div>
                  {lang.priorityTested ? (
                    <Badge variant="cyan">Priority Tested</Badge>
                  ) : (
                    <Badge variant="default">Selectable</Badge>
                  )}
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2 text-xs text-slate-700 flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                  <span className="truncate">{SAMPLE_EXAMPLES[lang.code]}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Code-mixed & honest support note */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5 space-y-1.5">
            <h3 className="text-sm font-bold text-[#0B1F3A]">
              Code-Mixed Speech Support (Tanglish &amp; English)
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              Natural shop phrases like &ldquo;Ravi ku 500 ruba kadan
              podu&rdquo; or &ldquo;Meena paid 200 rupees&rdquo; are parsed into
              structured credit, repayment, or balance-check intents.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-3">
            <Info className="h-5 w-5 text-slate-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#0B1F3A]">
                Browser &amp; Device Availability Notice
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Speech recognition relies on your browser&apos;s Web Speech API
                and OS language packs. Accuracy varies by accent, microphone,
                and browser; a typed command fallback is always available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
