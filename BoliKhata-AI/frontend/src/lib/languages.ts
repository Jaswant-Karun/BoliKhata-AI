import { LanguageOption } from "@/types";

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en-IN", name: "English (India)", nativeName: "English", priorityTested: true },
  { code: "ta-IN", name: "Tamil (India)", nativeName: "தமிழ் / Tanglish", priorityTested: true },
  { code: "hi-IN", name: "Hindi (India)", nativeName: "हिन्दी", priorityTested: false },
  { code: "te-IN", name: "Telugu (India)", nativeName: "తెలుగు", priorityTested: false },
  { code: "kn-IN", name: "Kannada (India)", nativeName: "ಕನ್ನಡ", priorityTested: false },
  { code: "ml-IN", name: "Malayalam (India)", nativeName: "മലയാളം", priorityTested: false },
];

export const DEFAULT_LANGUAGE = "en-IN" as const;
