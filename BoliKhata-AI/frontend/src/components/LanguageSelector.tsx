"use client";

import { SUPPORTED_LANGUAGES } from "@/lib/languages";
import { LanguageCode } from "@/types";
import { Globe } from "lucide-react";

interface LanguageSelectorProps {
  value: LanguageCode;
  onChange: (lang: LanguageCode) => void;
}

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {SUPPORTED_LANGUAGES.map((lang) => {
        const selected = lang.code === value;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => onChange(lang.code)}
            className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all ${
              selected
                ? "border-blue-600 bg-blue-50/70 shadow-sm ring-2 ring-blue-600/20"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  selected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                <Globe className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{lang.name}</p>
                <p className="text-xs text-slate-500">{lang.nativeName}</p>
              </div>
            </div>
            {lang.priorityTested && (
              <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-[11px] font-medium text-cyan-700 border border-cyan-200">
                Priority
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
