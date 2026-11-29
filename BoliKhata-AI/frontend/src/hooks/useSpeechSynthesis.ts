"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { LanguageCode } from "@/types";

function subscribeNoop() {
  return () => {};
}

export function useSpeechSynthesis(language: LanguageCode) {
  const ttsSupported = useSyncExternalStore(
    subscribeNoop,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false
  );

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hasExactVoice, setHasExactVoice] = useState(true);
  const [ttsError, setTtsError] = useState<string | null>(null);

  useEffect(() => {
    if (!ttsSupported) return;
    const checkVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return;
      const prefix = language.split("-")[0].toLowerCase();
      const matched = voices.some(
        (v) =>
          v.lang.toLowerCase() === language.toLowerCase() ||
          v.lang.toLowerCase().startsWith(prefix)
      );
      setHasExactVoice(matched);
    };
    checkVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", checkVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", checkVoices);
    };
  }, [language, ttsSupported]);

  const stopSpeaking = useCallback(() => {
    if (!ttsSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [ttsSupported]);

  const speak = useCallback(
    (text: string) => {
      if (!ttsSupported || !text.trim()) return;
      setTtsError(null);
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();
        const exact = voices.find(
          (v) => v.lang.toLowerCase() === language.toLowerCase()
        );
        const prefix = language.split("-")[0].toLowerCase();
        const fallback = voices.find((v) =>
          v.lang.toLowerCase().startsWith(prefix)
        );
        if (exact || fallback) {
          utterance.voice = exact || fallback || null;
          setHasExactVoice(true);
        } else {
          setHasExactVoice(voices.length === 0);
        }
        utterance.lang = language;
        utterance.rate = 0.98;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => {
          setIsSpeaking(false);
          setTtsError(
            "Voice playback encountered an error. The full response is displayed as text."
          );
        };

        window.speechSynthesis.speak(utterance);
      } catch {
        setIsSpeaking(false);
        setTtsError("Unable to play voice response on this browser.");
      }
    },
    [language, ttsSupported]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    ttsSupported,
    isSpeaking,
    hasExactVoice,
    ttsError,
    speak,
    stopSpeaking,
  };
}
