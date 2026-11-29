"use client";

import { useState, useSyncExternalStore } from "react";
import { Mic, MicOff, Volume2, AlertTriangle, Send } from "lucide-react";
import { Badge, Button, Card, CardContent, Dropdown, Input } from "@/components/ui";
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

function parseDemoPreview(text: string): {
  summary: string;
  spoken: string;
} {
  const lower = text.toLowerCase();
  const amountMatch = lower.match(/(\d+(?:\.\d{1,2})?)/);
  const amount = amountMatch ? amountMatch[1] : null;

  if (lower.includes("owe") || lower.includes("balance") || lower.includes("evlo")) {
    return {
      summary: "Balance Inquiry Detected (Demo Preview — connect backend in Phase 4 for live MongoDB lookup)",
      spoken: "Balance inquiry detected. Sign in to the Voice Workspace to query your live MongoDB ledger.",
    };
  }

  if (amount && (lower.includes("repay") || lower.includes("paid") || lower.includes("received"))) {
    return {
      summary: `Parsed Preview: REPAYMENT of ₹${amount}. Confirmation required before saving.`,
      spoken: `I heard a repayment of ${amount} rupees. Please confirm to save.`,
    };
  }

  if (amount && (lower.includes("credit") || lower.includes("add") || lower.includes("kadan"))) {
    return {
      summary: `Parsed Preview: CREDIT of ₹${amount}. Confirmation required before saving.`,
      spoken: `I heard a credit of ${amount} rupees. Should I save this transaction?`,
    };
  }

  return {
    summary: "Input unclear. BoliKhata AI will never guess an amount — please repeat with an amount and customer name.",
    spoken: "Sorry, that was unclear. Please repeat the customer name and amount.",
  };
}

export function InteractiveDemoSection() {
  const speechSupported = useSyncExternalStore(
    subscribeNoop,
    () => Boolean(getSpeechCtor()),
    () => false
  );

  const [language, setLanguage] = useState<LanguageCode>("en-IN");
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [manualText, setManualText] = useState("");
  const [demoResult, setDemoResult] = useState<{ summary: string; spoken: string } | null>(null);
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
    setTranscript(cleaned);
    const result = parseDemoPreview(cleaned);
    setDemoResult(result);
    speakText(result.spoken);
  };

  const startVoiceDemo = () => {
    setErrorMsg(null);
    const Ctor = getSpeechCtor();
    if (!Ctor) {
      setErrorMsg(
        "Your current browser does not support Web Speech Recognition. Please use Chrome/Edge or test using the text box below."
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
        setErrorMsg("Microphone permission was denied. Please allow mic access or use text input.");
      } else {
        setErrorMsg(`Speech recognition error (${event.error}). Try again or use text input.`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <section id="voice-demo" className="bg-slate-50/80 border-y border-slate-200/80 py-16">
      <div className="mx-auto max-w-4xl px-4 space-y-6">
        <div className="text-center space-y-2">
          <Badge variant="primary">Interactive Browser Demo</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Try the Voice Interpreter Right Now
          </h2>
          <p className="text-sm text-slate-600">
            Uses your browser&apos;s built-in Web Speech API without external paid APIs.
          </p>
        </div>

        <Card className="bg-white p-6 space-y-5 shadow-[var(--bk-shadow-md)]">
          <CardContent className="p-0 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <Dropdown
                label="Select Demo Language"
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
                    : "Browser support varies by OS/device",
                }))}
              />

              <Button
                size="md"
                variant={isListening ? "danger" : "primary"}
                onClick={startVoiceDemo}
                disabled={isListening}
                leftIcon={isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              >
                {isListening ? "Listening..." : "Speak Sample Command"}
              </Button>
            </div>

            {!speechSupported && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                <span>
                  Web Speech Recognition is unavailable in this browser. You can
                  still test the interpreter using the text fallback below.
                </span>
              </div>
            )}

            {selectedLangObj && !selectedLangObj.priorityTested && (
              <p className="text-xs text-slate-500">
                Note: {selectedLangObj.name} recognition depends on your browser
                and OS speech pack availability. English (India) and Tamil
                (India) are prioritized for this prototype.
              </p>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <div className="flex gap-2">
              <Input
                placeholder='Try typing or saying: "Add 500 rupees credit to Ravi"'
                value={manualText}
                onChange={(e) => setManualText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleInterpret(manualText);
                }}
              />
              <Button
                variant="outline"
                onClick={() => handleInterpret(manualText)}
                leftIcon={<Send className="h-4 w-4" />}
              >
                Test
              </Button>
            </div>

            {(transcript || demoResult) && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-sm">
                {transcript && (
                  <p className="text-slate-700">
                    <span className="font-semibold text-slate-900">Transcript:</span>{" "}
                    &ldquo;{transcript}&rdquo;
                  </p>
                )}
                {demoResult && (
                  <div className="flex items-start justify-between gap-3 pt-1">
                    <p className="text-xs font-medium text-blue-800">
                      {demoResult.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakText(demoResult.spoken)}
                      aria-label="Replay voice response"
                      className="shrink-0 rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
