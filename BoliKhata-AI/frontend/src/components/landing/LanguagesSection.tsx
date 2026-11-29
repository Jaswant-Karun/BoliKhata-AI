import { Globe } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

export function LanguagesSection() {
  return (
    <section id="languages" className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <Badge variant="cyan">Multilingual Vision</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Designed for India&apos;s Regional Languages
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            English (India) and Tamil-English (Tanglish) are prioritized for the
            Round 2 demonstration, with language selection ready for Hindi,
            Telugu, Kannada, and Malayalam.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <Card key={lang.code} className="bg-white">
              <CardContent className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {lang.name}
                    </p>
                    <p className="text-xs text-slate-500">{lang.nativeName}</p>
                  </div>
                </div>
                {lang.priorityTested ? (
                  <Badge variant="cyan">Priority Demo</Badge>
                ) : (
                  <Badge variant="default">Language Selectable</Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
