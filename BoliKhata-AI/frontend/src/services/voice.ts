import { authFetch } from "@/services/auth";
import { LanguageCode, TransactionType } from "@/types";

export type VoiceIntent =
  | "ADD_CREDIT"
  | "ADD_REPAYMENT"
  | "CHECK_BALANCE"
  | "LIST_PENDING_PAYMENTS"
  | "LIST_CLEARED_CUSTOMERS"
  | "TOTAL_CREDIT_PERIOD"
  | "TOTAL_REPAYMENT_PERIOD"
  | "RECENT_TRANSACTIONS"
  | "UNCLEAR";

export interface VoiceQueryResult {
  kind:
    | "customer_list"
    | "period_total"
    | "recent_transactions"
    | "customer_balance";
  title: string;
  total_amount?: number;
  count?: number;
  total_credit?: number;
  total_repaid?: number;
  outstanding_balance?: number;
  customers?: Array<{ name: string; balance: number }>;
  transactions?: Array<{
    transaction_id: string;
    customer_name: string;
    transaction_type: TransactionType;
    amount: number;
  }>;
}

export interface VoiceInterpretResponse {
  intent: VoiceIntent;
  transcript: string;
  normalized_transcript: string;
  language: string;
  customer_id: string | null;
  customer_name: string | null;
  transaction_type: TransactionType | null;
  amount: number | null;
  outstanding_balance: number | null;
  date_hint: string | null;
  query_result: VoiceQueryResult | null;
  needs_clarification: boolean;
  clarification_reason: string | null;
  confirmation_prompt: string | null;
  spoken_response: string;
}

export async function interpretVoice(payload: {
  transcript: string;
  language: LanguageCode;
  confidence?: number;
}): Promise<VoiceInterpretResponse> {
  const res = await authFetch("/api/v1/voice/interpret", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(
      body?.error?.message || body?.detail || "Voice interpretation failed."
    );
  }
  return res.json();
}

export function speakText(text: string, language: LanguageCode): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const exactVoice = voices.find((v) => v.lang.toLowerCase() === language.toLowerCase());
    const langPrefix = language.split("-")[0].toLowerCase();
    const fallbackVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(langPrefix)
    );
    if (exactVoice || fallbackVoice) {
      utterance.voice = exactVoice || fallbackVoice || null;
    }
    utterance.lang = language;
    utterance.rate = 0.98;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore TTS failures on restricted environments
  }
}
