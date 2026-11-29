"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Mic,
  MicOff,
  Volume2,
  AlertTriangle,
  Send,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Badge, Button, Dropdown, Input } from "@/components/ui";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";
import { LanguageCode } from "@/types";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

function subscribeNoop() {
  return () => {};
}

interface DemoParsedResult {
  intent: "CREDIT" | "REPAYMENT" | "BALANCE_INQUIRY" | "CLARIFY";
  customer: string | null;
  amount: string | null;
  summary: string;
  spoken: string;
  requiresConfirmation: boolean;
}

function extractCustomer(text: string): string | null {
  const toMatch = text.match(/\b(?:to|for|from|ku)\s+([a-zA-Z]+)/i);
  if (toMatch?.[1]) {
    const name = toMatch[1];
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  }
  const leadingMatch = text.match(/^([a-zA-Z]+)\s+(?:paid|owes?|ku)\b/i);
  if (leadingMatch?.[1]) {
    const name = leadingMatch[1];
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  }
  return null;
}

function parseDemoPreview(text: string): DemoParsedResult {
  const lower = text.toLowerCase();
  const amountMatch = lower.match(/(\d+(?:\.\d{1,2})?)/);
  const amount = amountMatch ? amountMatch[1] : null;
  const customer = extractCustomer(text) || "Ravi";

  if (lower.includes("owe") || lower.includes("balance") || lower.includes("evlo")) {
    return {
      intent: "BALANCE_INQUIRY",
      customer,
      amount: null,
      summary: `Balance inquiry detected for ${customer}. Sign in to the Voice Workspace to query live MongoDB balances.`,
      spoken: `Balance inquiry detected for ${customer}. Sign in to query your live shop ledger.`,
      requiresConfirmation: false,
    };
  }

  if (
    amount &&
    (lower.includes("repay") ||
      lower.includes("paid") ||
      lower.includes("received") ||
      lower.includes("koduthan"))
  ) {
    return {
      intent: "REPAYMENT",
      customer,
      amount,
      summary: `${customer}'s account will be updated with a ₹${amount} repayment. Should I save this transaction?`,
      spoken: `${customer}'s account will be updated with ${amount} rupees repayment. Should I save this transaction?`,
      requiresConfirmation: true,
    };
  }

  if (
    amount &&
    (lower.includes("credit") ||
      lower.includes("add") ||
      lower.includes("kadan") ||
      lower.includes("udhaar"))
  ) {
    return {
      intent: "CREDIT",
      customer,
      amount,
      summary: `${customer}'s account will be updated with ₹${amount} credit. Should I save this transaction?`,
      spoken: `${customer}'s account will be updated with ${amount} rupees credit. Should I save this transaction?`,
      requiresConfirmation: true,
    };
  }

  return {
    intent: "CLARIFY",
    customer: null,
    amount: null,
    summary:
      "Input unclear. BoliKhata AI never guesses an amount — please repeat with a customer name and rupee amount.",
    spoken: "Sorry, that was unclear. Please repeat the customer name and amount.",
    requiresConfirmation: false,
  };
}

const SAMPLE_PHRASES = [
  "Add 500 rupees credit to Ravi",
  "Ravi paid 300 rupees",
  "How much does Ravi owe?",
  "Ravi ku 500 ruba kadan podu",
];

export function InteractiveDemoSection() {
  const speechSupported = useSyncExternalStore(
    subscribeNoop,
    () => Boolean(getSpeechCtor()),
    () => false
  );

  const [language, setLanguage] = useState<LanguageCode>("en-IN");
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("Add 500 rupees credit to Ravi");
  const [manualText, setManualText] = useState("");
  const [demoResult, setDemoResult] = useState<DemoParsedResult>(() =>
    parseDemoPreview("Add 500 rupees credit to Ravi")
  );
  const [demoConfirmed, setDemoConfirmed] = useState<"confirmed" | "cancelled" | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === language);

  const speakText = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    window.speechSynthesis.speak(utterance);
  };

  const handleInterpret = (input: string) => {
    const cleaned = input.trim();
    if (!cleaned) return;
    setErrorMsg(null);
    setDemoConfirmed(null);
    setTranscript(cleaned);
    const result = parseDemoPreview(cleaned);
    setDemoResult(result);
    speakText(result.spoken);
  };

  const startVoiceDemo = () => {
    setErrorMsg(null);
    setDemoConfirmed(null);
    const Ctor = getSpeechCtor();
    if (!Ctor) {
      setErrorMsg(
        "Your current browser does not support Web Speech Recognition. Please use Chrome/Edge or test with the sample chips or text box below."
      );
      return;
    }

    const recognition = new Ctor();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListening(true);

    recognition.onresult = (event) => {
      const spokenText = event.results[0]?.[0]?.transcript || "";
      setIsListening(false);
      handleInterpret(spokenText);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === "language-not-supported") {
        setErrorMsg(
          `Your browser speech engine reported that ${selectedLangObj?.name} is not supported on this device.`
        );
      } else if (event.error === "not-allowed") {
        setErrorMsg(
          "Microphone permission was denied. Allow mic access or use the text input below."
        );
      } else {
        setErrorMsg(
          `Speech recognition error (${event.error}). Try again or use the text input.`
        );
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <section id="voice-demo" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <Badge variant="primary">Demonstration Mode</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            See BoliKhata AI in Action
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Try our interactive browser voice demonstration using your
            browser&apos;s built-in Web Speech API. Demo actions do not write to a
            live database.
          </p>
        </div>

        {/* Dark Navy Showcase Stage */}
        <div className="rounded-3xl bg-[#0B1F3A] p-5 sm:p-8 shadow-[0_24px_60px_-15px_rgba(11,31,58,0.35)] border border-slate-800 space-y-6 text-white">
          {/* Controls Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Interactive Voice Demo · No Live DB Writes
              </span>
            </div>

            <div className="w-full sm:w-64 text-slate-900">
              <Dropdown
                label=""
                value={language}
                onChange={(val) => {
                  setLanguage(val as LanguageCode);
                  setErrorMsg(null);
                }}
                options={SUPPORTED_LANGUAGES.map((l) => ({
                  value: l.code,
                  label: `${l.name} (${l.nativeName})`,
                  hint: l.priorityTested
                    ? "Priority tested"
                    : "Browser support varies",
                }))}
              />
            </div>
          </div>

          {/* 3-Column Visual Stage: You say -> Mic -> BoliKhata AI */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* You Say */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">You say</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  {selectedLangObj?.name}
                </span>
              </div>
              <p className="text-base sm:text-lg font-semibold text-white min-h-[3.25rem]">
                &ldquo;{transcript}&rdquo;
              </p>
              <div className="flex items-center gap-1 pt-1" aria-hidden="true">
                {[10, 18, 28, 16, 24, 32, 14, 26, 20, 14, 22, 12].map((h, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${h}px` }}
                    className={`w-1 rounded-full ${
                      isListening ? "bg-cyan-400 animate-pulse" : "bg-blue-500/70"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Center Mic Trigger */}
            <div className="lg:col-span-2 flex flex-col items-center justify-center gap-2.5 py-2">
              <button
                type="button"
                onClick={startVoiceDemo}
                disabled={isListening}
                aria-label={isListening ? "Listening for speech" : "Tap to speak demo command"}
                className={`flex h-20 w-20 items-center justify-center rounded-full text-white transition-all shadow-lg ring-8 ${
                  isListening
                    ? "bg-red-600 ring-red-500/30 scale-105"
                    : "bg-blue-600 hover:bg-blue-500 ring-blue-500/25"
                }`}
              >
                {isListening ? (
                  <MicOff className="h-8 w-8" />
                ) : (
                  <Mic className="h-8 w-8" />
                )}
              </button>
              <span className="text-xs font-medium text-slate-300">
                {isListening ? "Listening..." : "Tap to Speak"}
              </span>
            </div>

            {/* BoliKhata AI Response */}
            <div className="lg:col-span-5 rounded-2xl border border-blue-500/30 bg-slate-900/90 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-cyan-300">
                  BoliKhata AI
                </span>
                <button
                  type="button"
                  onClick={() => speakText(demoResult.spoken)}
                  aria-label="Replay spoken response"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700"
                >
                  <Volume2 className="h-3.5 w-3.5 text-cyan-400" />
                  Speak
                </button>
              </div>

              <p className="text-sm text-slate-100 leading-relaxed min-h-[3.25rem]">
                {demoResult.summary}
              </p>

              {demoResult.requiresConfirmation && demoConfirmed === null && (
                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setDemoConfirmed("confirmed")}
                    className="flex-1 min-h-[40px] rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    Confirm (Demo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoConfirmed("cancelled")}
                    className="flex-1 min-h-[40px] rounded-xl border border-slate-600 bg-slate-800 hover:bg-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {demoConfirmed === "confirmed" && (
                <div className="flex items-center justify-between gap-2 rounded-xl bg-emerald-950/70 border border-emerald-700/60 px-3 py-2 text-xs text-emerald-200">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    Demo confirmed! Sign up to save real ledger entries.
                  </span>
                  <Link
                    href="/auth?mode=register"
                    className="font-semibold text-cyan-300 underline shrink-0"
                  >
                    Start Free
                  </Link>
                </div>
              )}

              {demoConfirmed === "cancelled" && (
                <div className="flex items-center gap-1.5 rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-slate-300">
                  <XCircle className="h-4 w-4 text-slate-400 shrink-0" />
                  Cancelled — nothing was saved.
                </div>
              )}
            </div>
          </div>

          {/* Sample Phrase Chips + Text Fallback */}
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-400">
                Try a sample:
              </span>
              {SAMPLE_PHRASES.map((phrase) => (
                <button
                  key={phrase}
                  type="button"
                  onClick={() => handleInterpret(phrase)}
                  className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400 hover:text-white transition-colors"
                >
                  &ldquo;{phrase}&rdquo;
                </button>
              ))}
            </div>

            {!speechSupported && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-950/50 p-3 text-xs text-amber-200">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
                <span>
                  Web Speech Recognition is unavailable in this browser. Use the
                  sample buttons above or the text input below.
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-red-500/40 bg-red-950/60 p-3 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 text-slate-900">
              <Input
                placeholder='Or type a command: "Add 500 rupees credit to Ravi"'
                value={manualText}
                onChange={(e) => setManualText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleInterpret(manualText);
                }}
                className="bg-white"
              />
              <Button
                variant="primary"
                onClick={() => handleInterpret(manualText)}
                leftIcon={<Send className="h-4 w-4" />}
                className="min-h-[44px] shrink-0"
              >
                Test Command
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
