import { Globe } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

export function LanguagesSection() {
  return (
    <section
      id="languages"
      className="bg-slate-50/80 border-y border-slate-200/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="cyan">Multilingual Support</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            Speak Naturally in Your Preferred Language
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            English (India) and Tamil-English (Tanglish) are priority tested,
            with language selection ready for Hindi, Telugu, Kannada, and
            Malayalam.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <Card
              key={lang.code}
              className="bg-white border-slate-200/90 shadow-[var(--bk-shadow-xs)]"
            >
              <CardContent className="p-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0B1F3A] truncate">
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
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
