"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mic,
  Square,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Send,
  AlertTriangle,
  CheckCircle2,
  X,
  Pencil,
  HelpCircle,
  Users,
  BookOpen,
  BarChart3,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Dropdown,
  Input,
  useToast,
} from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/hooks/useLanguage";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import { useVoiceEngine } from "@/hooks/useVoiceEngine";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";
import {
  confirmTransaction,
  createCustomer,
  previewTransaction,
  type TransactionPreviewResponse,
} from "@/services/api";
import {
  interpretVoice,
  type VoiceInterpretResponse,
} from "@/services/voice";
import { LanguageCode } from "@/types";

interface HistoryItem {
  id: string;
  userText: string;
  replyText: string;
  intent: string;
  txCard?: {
    customerName: string;
    type: "CREDIT" | "REPAYMENT";
    amount: number;
    balance: number;
  };
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = (sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function getGreetingForLanguage(lang: LanguageCode, merchantName?: string): string {
  const name = merchantName || "Merchant";
  if (lang === "ta-IN") {
    return `Vanakkam ${name}. Tap the microphone and say, for example: Ravi ku 500 kadan add pannu, or How much does Ravi owe?`;
  }
  if (lang === "hi-IN") {
    return `Namaste ${name}. Tap the microphone and say: Ravi ko 500 udhaar likh do, or How much does Ravi owe?`;
  }
  return `Hello ${name}. Tap the microphone and say: Add 500 rupees credit to Ravi, or How much does Ravi owe?`;
}

export function VoiceWorkspaceView({
  title = "Voice Assistant",
  subtitle = "Speak naturally to record credit, repayments, or check customer balances.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const { user } = useAuth();
  const { language, setLanguage } = useLanguage();
  const { showToast } = useToast();

  const activeLanguage: LanguageCode =
    user?.preferred_language ?? language ?? "en-IN";

  const tts = useSpeechSynthesis(activeLanguage);

  const [typedInput, setTypedInput] = useState("");
  const [interpreting, setInterpreting] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const [interpreted, setInterpreted] = useState<VoiceInterpretResponse | null>(
    null
  );
  const [preview, setPreview] = useState<TransactionPreviewResponse | null>(null);
  const [idempotencyKey, setIdempotencyKey] = useState("");
  const [flowError, setFlowError] = useState<string | null>(null);

  // Correction & New Customer state
  const [awaitingCreateCustomer, setAwaitingCreateCustomer] = useState(false);
  const [editingPreview, setEditingPreview] = useState(false);
  const [editCustomerName, setEditCustomerName] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [lastReceiptToken, setLastReceiptToken] = useState<string | null>(null);

  const [history, setHistory] = useState<HistoryItem[]>([]);

  const interpretRef = useRef<((text: string, conf?: number) => Promise<void>) | null>(null);
  const voice = useVoiceEngine(activeLanguage, {
    onTranscriptReady: (text, conf) => {
      interpretRef.current?.(text, conf ?? undefined);
    },
  });

  // Prevent overlapping speech & recording
  const speakSafely = useCallback(
    (text: string) => {
      if (voice.status === "listening") {
        voice.stop();
      }
      tts.speak(text);
    },
    [tts, voice]
  );

  const handleStartMic = () => {
    tts.stopSpeaking();
    setFlowError(null);
    voice.start();
  };

  const handleGreeting = () => {
    const greeting = getGreetingForLanguage(activeLanguage, user?.name);
    speakSafely(greeting);
    setHistory((prev) => [
      {
        id: `greet-${Date.now()}`,
        userText: "Voice Guide",
        replyText: greeting,
        intent: "GUIDE",
      },
      ...prev.slice(0, 9),
    ]);
  };

  const runInterpretation = async (transcriptText: string, conf?: number) => {
    const cleaned = transcriptText.trim();
    if (!cleaned) {
      setFlowError("No speech transcript to interpret. Please speak or type a command.");
      return;
    }

    setInterpreting(true);
    setFlowError(null);
    setPreview(null);
    setEditingPreview(false);

    try {
      const res = await interpretVoice({
        transcript: cleaned,
        language: activeLanguage,
        confidence: conf,
      });
      setInterpreted(res);

      if (res.needs_clarification || res.intent === "UNCLEAR") {
        speakSafely(res.spoken_response);
        setHistory((prev) => [
          {
            id: `${Date.now()}`,
            userText: cleaned,
            replyText: res.spoken_response,
            intent: "UNCLEAR",
          },
          ...prev.slice(0, 9),
        ]);
        return;
      }

      if (
        res.intent === "CHECK_BALANCE" ||
        res.intent === "LIST_PENDING_PAYMENTS" ||
        res.intent === "LIST_CLEARED_CUSTOMERS" ||
        res.intent === "TOTAL_CREDIT_PERIOD" ||
        res.intent === "TOTAL_REPAYMENT_PERIOD" ||
        res.intent === "RECENT_TRANSACTIONS"
      ) {
        speakSafely(res.spoken_response);
        setHistory((prev) => [
          {
            id: `${Date.now()}`,
            userText: cleaned,
            replyText: res.spoken_response,
            intent: res.intent,
          },
          ...prev.slice(0, 9),
        ]);
        return;
      }

      if (
        (res.intent === "ADD_CREDIT" || res.intent === "ADD_REPAYMENT") &&
        res.transaction_type &&
        res.amount &&
        res.customer_name
      ) {
        const prevData = await previewTransaction({
          customer_id: res.customer_id ?? undefined,
          customer_name: res.customer_name,
          transaction_type: res.transaction_type,
          amount: res.amount,
          description: `Voice: "${cleaned}"`,
        });
        setPreview(prevData);
        setEditCustomerName(prevData.customer_name);
        setEditAmount(String(prevData.amount));
        setIdempotencyKey(
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `voice-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
        );
        if (prevData.will_create_customer) {
          setAwaitingCreateCustomer(true);
          speakSafely(
            `${prevData.customer_name} is not in your ledger yet. Should I create customer ${prevData.customer_name}?`
          );
        } else {
          setAwaitingCreateCustomer(false);
          speakSafely(prevData.confirmation_prompt);
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not process command.";
      setFlowError(msg);
      speakSafely(msg);
    } finally {
      setInterpreting(false);
    }
  };

  const handleStopAndInterpret = () => {
    const captured = voice.stop();
    if (captured.trim()) {
      runInterpretation(captured, voice.confidence ?? undefined);
    } else {
      setFlowError("No speech was captured. Please speak clearly or type your command below.");
    }
  };

  useEffect(() => {
    interpretRef.current = runInterpretation;
  });

  const handleApplyCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!preview) return;
    const correctedAmt = Number(editAmount);
    if (!editCustomerName.trim() || !Number.isFinite(correctedAmt) || correctedAmt <= 0) {
      setFlowError("Please enter a valid customer name and positive amount.");
      return;
    }

    setInterpreting(true);
    setFlowError(null);
    try {
      const updatedPreview = await previewTransaction({
        customer_name: editCustomerName.trim(),
        transaction_type: preview.transaction_type,
        amount: correctedAmt,
        description: `Voice corrected: "${editCustomerName.trim()} ${correctedAmt}"`,
      });
      setPreview(updatedPreview);
      setEditingPreview(false);
      setIdempotencyKey(
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `voice-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      );
      speakSafely(updatedPreview.confirmation_prompt);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Validation failed.";
      setFlowError(msg);
      speakSafely(msg);
    } finally {
      setInterpreting(false);
    }
  };

  const handleConfirmSave = async () => {
    if (!preview) return;
    setConfirming(true);
    setFlowError(null);
    try {
      const saved = await confirmTransaction({
        customer_id: preview.customer_id ?? undefined,
        customer_name: preview.customer_name,
        transaction_type: preview.transaction_type,
        amount: preview.amount,
        description: `Voice: "${voice.combinedTranscript || typedInput || preview.customer_name}"`,
        idempotency_key: idempotencyKey,
      });

      // Only announce success AFTER backend confirms
      speakSafely(saved.spoken_confirmation);
      showToast({
        variant: "success",
        title: "Ledger Updated",
        description: saved.spoken_confirmation,
      });

      setHistory((prev) => [
        {
          id: saved.transaction.transaction_id,
          userText: voice.combinedTranscript || typedInput || preview.customer_name,
          replyText: saved.spoken_confirmation,
          intent: preview.transaction_type,
          txCard: {
            customerName: saved.transaction.customer_name,
            type: saved.transaction.transaction_type,
            amount: saved.transaction.amount,
            balance: saved.customer_balance,
          },
        },
        ...prev.slice(0, 9),
      ]);

      setPreview(null);
      setInterpreted(null);
      voice.setFinalTranscript("");
      setTypedInput("");
      setLastReceiptToken(saved.receipt_token ?? null);
      window.dispatchEvent(new Event("bolikhata:ledger-updated"));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to save transaction.";
      setFlowError(msg);
      speakSafely(msg);
    } finally {
      setConfirming(false);
    }
  };

  const handleCreateCustomerAndPreview = async () => {
    if (!preview) return;
    setInterpreting(true);
    setFlowError(null);
    try {
      const created = await createCustomer({ name: preview.customer_name });
      const refreshedPreview = await previewTransaction({
        customer_id: created.customer_id,
        customer_name: created.name,
        transaction_type: preview.transaction_type,
        amount: preview.amount,
        description: `Voice: "${voice.combinedTranscript || typedInput || created.name}"`,
      });
      setPreview(refreshedPreview);
      setAwaitingCreateCustomer(false);
      speakSafely(refreshedPreview.confirmation_prompt);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not create customer.";
      setFlowError(msg);
      speakSafely(msg);
    } finally {
      setInterpreting(false);
    }
  };

  const handleCancelPreview = () => {
    const cancelMsg = "Transaction cancelled. Nothing was saved.";
    setPreview(null);
    setInterpreted(null);
    setAwaitingCreateCustomer(false);
    setEditingPreview(false);
    speakSafely(cancelMsg);
    setHistory((prev) => [
      {
        id: `cancel-${Date.now()}`,
        userText: voice.combinedTranscript || typedInput || "Cancelled entry",
        replyText: cancelMsg,
        intent: "CANCELLED",
      },
      ...prev.slice(0, 9),
    ]);
  };

  const isListening = voice.status === "listening";
  const isPaused = voice.status === "paused";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleGreeting}
            leftIcon={<HelpCircle className="h-4 w-4 text-cyan-600" />}
          >
            Voice Guide
          </Button>
          {tts.isSpeaking && (
            <Button
              variant="ghost"
              size="sm"
              onClick={tts.stopSpeaking}
              leftIcon={<VolumeX className="h-4 w-4 text-red-600" />}
            >
              Mute
            </Button>
          )}
          <div className="w-48">
            <Dropdown
              value={activeLanguage}
              onChange={(val) => setLanguage(val as LanguageCode)}
              options={SUPPORTED_LANGUAGES.map((l) => ({
                value: l.code,
                label: l.name,
                hint: l.priorityTested ? "Priority tested" : "Browser-dependent",
              }))}
            />
          </div>
        </div>
      </div>

      {!voice.speechSupported && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
          <span>
            Browser Web Speech Recognition is unavailable here. Use Chrome/Edge
            for live microphone capture, or use the Typed-Input Fallback below.
          </span>
        </div>
      )}

      {(!tts.ttsSupported || !tts.hasExactVoice || tts.ttsError) && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          {tts.ttsError
            ? tts.ttsError
            : !tts.ttsSupported
              ? "Text-to-speech is not supported in this browser; all assistant responses are shown as text."
              : `No dedicated ${activeLanguage} TTS voice installed on this device; using fallback voice while displaying full text.`}
        </div>
      )}

      {/* Primary Microphone Workspace */}
      <Card className="p-6 sm:p-8 flex flex-col items-center text-center space-y-5 shadow-[var(--bk-shadow-md)]">
        <div className="flex items-center gap-2">
          <Badge
            variant={
              isListening
                ? "danger"
                : isPaused
                  ? "warning"
                  : interpreting
                    ? "cyan"
                    : tts.isSpeaking
                      ? "cyan"
                      : "primary"
            }
          >
            {voice.status === "requesting_permission"
              ? "Requesting Mic Permission..."
              : isListening
                ? `Listening · ${formatDuration(voice.durationSeconds)}`
                : isPaused
                  ? `Paused · ${formatDuration(voice.durationSeconds)}`
                  : interpreting
                    ? "Interpreting..."
                    : tts.isSpeaking
                      ? "Speaking Response..."
                      : "Ready to Listen"}
          </Badge>
        </div>

        <p className="text-xs text-slate-500 max-w-md">
          Say: &ldquo;Add 500 rupees credit to Ravi&rdquo;, &ldquo;Ravi paid 200
          rupees&rdquo;, or &ldquo;How much does Ravi owe?&rdquo;
        </p>

        {/* Central Mic Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={isListening ? handleStopAndInterpret : handleStartMic}
          disabled={interpreting}
          aria-label={isListening ? "Stop and interpret" : "Start recording"}
          className={`flex h-28 w-28 items-center justify-center rounded-full shadow-lg transition-colors ${
            isListening
              ? "bg-red-500 text-white shadow-red-500/30 hover:bg-red-600"
              : "bg-blue-600 text-white shadow-blue-600/30 hover:bg-blue-700"
          }`}
        >
          {isListening ? (
            <Square className="h-9 w-9 fill-current" />
          ) : (
            <Mic className="h-10 w-10" />
          )}
        </motion.button>

        {/* Live Audio-Driven Waveform */}
        <div className="flex items-center gap-1.5 h-8" aria-hidden="true">
          {[0.45, 0.8, 1, 0.65, 0.9, 0.55, 0.75].map((weight, idx) => {
            const dynamicScale = isListening
              ? Math.max(0.25, Math.min(1.1, (0.35 + voice.audioLevel * 0.9) * weight))
              : 0.22;
            return (
              <motion.span
                key={idx}
                animate={{ scaleY: dynamicScale }}
                transition={{ duration: 0.1 }}
                className="w-1.5 h-7 rounded-full bg-cyan-500 origin-center"
              />
            );
          })}
        </div>

        {/* Start / Pause / Resume / Retry Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {isListening && (
            <Button
              variant="outline"
              size="sm"
              onClick={voice.pause}
              leftIcon={<Pause className="h-4 w-4" />}
            >
              Pause
            </Button>
          )}
          {isPaused && (
            <>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  tts.stopSpeaking();
                  voice.resume();
                }}
                leftIcon={<Play className="h-4 w-4" />}
              >
                Resume
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  runInterpretation(
                    voice.combinedTranscript,
                    voice.confidence ?? undefined
                  )
                }
              >
                Interpret Transcript
              </Button>
            </>
          )}
          {(voice.combinedTranscript || voice.status === "error") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                tts.stopSpeaking();
                setPreview(null);
                setInterpreted(null);
                setFlowError(null);
                voice.retry();
              }}
              leftIcon={<RotateCcw className="h-4 w-4" />}
            >
              Retry
            </Button>
          )}
        </div>

        {/* Live & Editable Speech Transcript Box */}
        <div className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Live Speech Transcript
            </span>
            {voice.confidence !== null && (
              <span className="text-[11px] font-medium text-slate-500">
                Confidence: {Math.round(voice.confidence * 100)}%
              </span>
            )}
          </div>
          {isListening ? (
            <p className="text-sm font-medium text-slate-900 min-h-[38px] py-1.5">
              {voice.combinedTranscript || (
                <span className="text-slate-400">
                  Listening... speak your command clearly...
                </span>
              )}
            </p>
          ) : (
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                aria-label="Recognized speech transcript"
                placeholder="Your spoken words will appear here (editable)..."
                value={voice.finalTranscript}
                onChange={(e) => voice.setFinalTranscript(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && voice.finalTranscript.trim()) {
                    runInterpretation(voice.finalTranscript);
                  }
                }}
                className="bg-white"
              />
              {voice.finalTranscript.trim() && (
                <Button
                  size="sm"
                  onClick={() =>
                    runInterpretation(
                      voice.finalTranscript,
                      voice.confidence ?? undefined
                    )
                  }
                  loading={interpreting}
                  leftIcon={<Send className="h-3.5 w-3.5" />}
                  className="min-h-[42px] shrink-0"
                >
                  Run Command
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Error / Noise Recovery Alert */}
      {(voice.errorMessage || flowError) && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-red-800"
        >
          <span>{voice.errorMessage || flowError}</span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              tts.stopSpeaking();
              setFlowError(null);
              voice.retry();
            }}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
          >
            Try Again
          </Button>
        </div>
      )}

      {/* TrustLoop Digital Receipt Ready Banner */}
      {lastReceiptToken && (
        <Card className="border-emerald-200 bg-emerald-50/70">
          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-emerald-950 space-y-0.5">
              <p className="font-bold">TrustLoop Digital Receipt Generated</p>
              <p className="text-emerald-800">
                Share the verification link or QR code with your customer for acknowledgement.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link href={`/receipt/${lastReceiptToken}`} target="_blank">
                <Button size="sm" variant="primary">
                  Open Receipt
                </Button>
              </Link>
              <Link href="/app/trustloop">
                <Button size="sm" variant="outline" className="bg-white">
                  TrustLoop
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* New Customer Confirmation Prompt (STEP 9) */}
      {preview && awaitingCreateCustomer && (
        <Card className="border-amber-300 bg-amber-50/60 shadow-[var(--bk-shadow-md)]">
          <CardContent className="p-5 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">
              Create New Customer &ldquo;{preview.customer_name}&rdquo;?
            </h2>
            <p className="text-sm text-slate-700">
              {preview.customer_name} does not exist in your ledger yet. Create{" "}
              <span className="font-semibold">{preview.customer_name}</span> and
              preview the ₹{preview.amount.toLocaleString("en-IN")}{" "}
              {preview.transaction_type.toLowerCase()}?
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={handleCancelPreview} disabled={interpreting}>
                Cancel
              </Button>
              <Button onClick={handleCreateCustomerAndPreview} loading={interpreting}>
                Create {preview.customer_name} &amp; Preview
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Server-Validated Transaction Confirmation & Correction Card */}
      {preview && !awaitingCreateCustomer && (
        <Card className="border-blue-300 bg-blue-50/50 shadow-[var(--bk-shadow-md)]">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-blue-600" />
                <h2 className="text-base font-semibold text-slate-900">
                  Confirm Transaction
                </h2>
              </div>
              <button
                type="button"
                onClick={() => speakSafely(preview.confirmation_prompt)}
                aria-label="Repeat confirmation prompt"
                className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Repeat
              </button>
            </div>

            {!editingPreview ? (
              <>
                <p className="text-sm text-slate-700">
                  {preview.confirmation_prompt}
                </p>

                {preview.duplicate_warning && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-medium text-amber-900">
                    <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{preview.duplicate_warning}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 rounded-xl bg-white p-3.5 border border-blue-100">
                  <div>
                    <p className="text-[11px] text-slate-500">Customer</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {preview.customer_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">Transaction Type</p>
                    <Badge
                      variant={
                        preview.transaction_type === "CREDIT" ? "primary" : "success"
                      }
                    >
                      {preview.transaction_type}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">Amount</p>
                    <p className="font-mono text-sm font-bold text-slate-900">
                      ₹{preview.amount.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">Current Balance</p>
                    <p className="font-mono text-sm font-semibold text-slate-700">
                      ₹{preview.current_balance.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500">New Balance</p>
                    <p className="font-mono text-sm font-bold text-blue-700">
                      ₹{preview.projected_balance.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={handleCancelPreview}
                    disabled={confirming}
                    leftIcon={<X className="h-4 w-4" />}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setEditingPreview(true)}
                    disabled={confirming}
                    leftIcon={<Pencil className="h-4 w-4" />}
                  >
                    Edit
                  </Button>
                  <Button onClick={handleConfirmSave} loading={confirming}>
                    Confirm &amp; Save
                  </Button>
                </div>
              </>
            ) : (
              <form onSubmit={handleApplyCorrection} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Input
                    label="Customer Name"
                    value={editCustomerName}
                    onChange={(e) => setEditCustomerName(e.target.value)}
                    required
                  />
                  <Input
                    label="Amount (₹)"
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={editAmount}
                    onChange={(e) => setEditAmount(e.target.value)}
                    required
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setEditingPreview(false)}
                  >
                    Back
                  </Button>
                  <Button type="submit" loading={interpreting}>
                    Update Preview
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      )}

      {/* Clarification / Balance & BI Query Visual Response */}
      {interpreted && !preview && (
        <Card className="border-cyan-200 bg-cyan-50/40">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <Badge variant={interpreted.needs_clarification ? "warning" : "cyan"}>
                  {interpreted.intent}
                </Badge>
                <p className="text-sm font-medium text-slate-900">
                  {interpreted.spoken_response}
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakSafely(interpreted.spoken_response)}
                aria-label="Repeat spoken response"
                className="inline-flex items-center gap-1 rounded-lg border border-cyan-200 bg-white px-2.5 py-1.5 text-xs font-medium text-cyan-800 hover:bg-cyan-50 shrink-0"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Repeat
              </button>
            </div>

            {interpreted.query_result && (
              <div className="rounded-xl border border-cyan-200/80 bg-white p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">
                    {interpreted.query_result.title}
                  </span>
                  {typeof interpreted.query_result.total_amount === "number" && (
                    <span className="font-mono font-bold text-blue-700">
                      ₹{interpreted.query_result.total_amount.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                {interpreted.query_result.kind === "customer_balance" && (
                  <div className="grid grid-cols-3 gap-2 text-center pt-1">
                    <div className="rounded-lg bg-slate-50 p-2">
                      <p className="text-slate-500">Credit</p>
                      <p className="font-mono font-semibold text-slate-900">
                        ₹{(interpreted.query_result.total_credit ?? 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-2">
                      <p className="text-slate-500">Repaid</p>
                      <p className="font-mono font-semibold text-emerald-700">
                        ₹{(interpreted.query_result.total_repaid ?? 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="rounded-lg bg-blue-50 p-2">
                      <p className="text-blue-700">Due</p>
                      <p className="font-mono font-bold text-blue-900">
                        ₹{(interpreted.query_result.outstanding_balance ?? 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                )}

                {interpreted.query_result.customers &&
                  interpreted.query_result.customers.length > 0 && (
                    <div className="space-y-1.5">
                      {interpreted.query_result.customers.map((c) => (
                        <div
                          key={c.name}
                          className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5"
                        >
                          <span className="font-medium text-slate-800">{c.name}</span>
                          <span className="font-mono font-semibold text-slate-900">
                            ₹{c.balance.toLocaleString("en-IN")}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                {interpreted.query_result.transactions &&
                  interpreted.query_result.transactions.length > 0 && (
                    <div className="space-y-1.5">
                      {interpreted.query_result.transactions.map((t) => (
                        <div
                          key={t.transaction_id}
                          className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5"
                        >
                          <span className="font-medium text-slate-800">
                            {t.customer_name} · {t.transaction_type}
                          </span>
                          <span className="font-mono font-semibold text-slate-900">
                            ₹{t.amount.toLocaleString("en-IN")}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Voice BI Query Chips */}
      <div className="flex flex-wrap gap-2">
        {[
          "Who has pending payments?",
          "How much credit did I give today?",
          "How much repayment did I receive today?",
          "Show my recent transactions.",
          "Which customers have cleared their balances?",
        ].map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => runInterpretation(q, 1.0)}
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Clearly Labelled Typed-Input Fallback */}
      <Card>
        <CardContent className="p-5 space-y-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Typed-Input Fallback
          </span>
          <div className="flex gap-2">
            <Input
              placeholder='Type a command: "Add 500 rupees credit to Ravi"'
              value={typedInput}
              onChange={(e) => setTypedInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") runInterpretation(typedInput, 1.0);
              }}
            />
            <Button
              variant="outline"
              loading={interpreting}
              onClick={() => runInterpretation(typedInput, 1.0)}
              leftIcon={<Send className="h-4 w-4" />}
            >
              Send
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Voice Conversation History */}
      {history.length > 0 && (
        <Card>
          <CardContent className="p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Conversation History
            </h2>
            <div className="space-y-2.5">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <p className="text-slate-500">
                        You: &ldquo;{item.userText}&rdquo;
                      </p>
                      <p className="font-medium text-slate-900">
                        {item.replyText}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakSafely(item.replyText)}
                      aria-label="Repeat response"
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 shrink-0"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {item.txCard && (
                    <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200">
                      <span className="font-semibold text-slate-900">
                        {item.txCard.customerName} · {item.txCard.type} ₹
                        {item.txCard.amount.toLocaleString("en-IN")}
                      </span>
                      <span className="font-mono font-bold text-blue-700">
                        Bal: ₹{item.txCard.balance.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link href="/app/customers">
          <Button
            variant="outline"
            className="w-full justify-start"
            leftIcon={<Users className="h-4 w-4 text-blue-600" />}
          >
            Manage Customers
          </Button>
        </Link>
        <Link href="/app/ledger">
          <Button
            variant="outline"
            className="w-full justify-start"
            leftIcon={<BookOpen className="h-4 w-4 text-cyan-600" />}
          >
            View Ledger
          </Button>
        </Link>
        <Link href="/app/reports">
          <Button
            variant="outline"
            className="w-full justify-start"
            leftIcon={<BarChart3 className="h-4 w-4 text-slate-700" />}
          >
            Business Reports
          </Button>
        </Link>
      </div>
    </div>
  );
}
