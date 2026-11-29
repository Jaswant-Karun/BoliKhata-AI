"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LanguageCode } from "@/types";

export type VoiceStatus =
  | "idle"
  | "requesting_permission"
  | "listening"
  | "paused"
  | "error";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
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

export interface UseVoiceEngineOptions {
  onTranscriptReady?: (transcript: string, confidence: number | null) => void;
}

export function useVoiceEngine(
  language: LanguageCode,
  options?: UseVoiceEngineOptions
) {
  const speechSupported = useSyncExternalStore(
    subscribeNoop,
    () => Boolean(getSpeechCtor()),
    () => false
  );

  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [finalTranscript, setFinalTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [confidence, setConfidence] = useState<number | null>(null);
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const timerRef = useRef<number | null>(null);
  const waveTimerRef = useRef<number | null>(null);
  const silenceSubmitTimerRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const manualStopRef = useRef(false);
  const erroredRef = useRef(false);

  const finalRef = useRef("");
  const interimRef = useRef("");
  const confidenceRef = useRef<number | null>(null);
  const onTranscriptReadyRef = useRef(options?.onTranscriptReady);

  useEffect(() => {
    onTranscriptReadyRef.current = options?.onTranscriptReady;
  }, [options?.onTranscriptReady]);

  const stopTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (waveTimerRef.current !== null) {
      window.clearInterval(waveTimerRef.current);
      waveTimerRef.current = null;
    }
    if (silenceSubmitTimerRef.current !== null) {
      window.clearTimeout(silenceSubmitTimerRef.current);
      silenceSubmitTimerRef.current = null;
    }
    setAudioLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort?.();
      } catch {
        // ignore cleanup abort error
      }
      stopTimers();
    };
  }, [stopTimers]);

  const beginRecognition = useCallback(
    (preserveTranscript: boolean) => {
      setErrorMessage(null);
      pausedRef.current = false;
      manualStopRef.current = false;
      erroredRef.current = false;

      const Ctor = getSpeechCtor();
      if (!Ctor) {
        setStatus("error");
        setErrorMessage(
          "Web Speech Recognition is not supported in this browser. Please use Chrome or Edge, or use the typed command input below."
        );
        return;
      }

      if (!preserveTranscript) {
        finalRef.current = "";
        interimRef.current = "";
        confidenceRef.current = null;
        setFinalTranscript("");
        setInterimTranscript("");
        setConfidence(null);
        setDurationSeconds(0);
      }

      // Stop any lingering instance before starting a new one
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort?.();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }

      const recognition = new Ctor();
      recognition.lang = language;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      setStatus("requesting_permission");

      recognition.onstart = () => {
        setStatus("listening");
        stopTimers();
        timerRef.current = window.setInterval(() => {
          setDurationSeconds((prev) => prev + 1);
        }, 1000);
        waveTimerRef.current = window.setInterval(() => {
          setAudioLevel((prev) => {
            const next = 0.25 + Math.random() * 0.65;
            return Math.abs(next - prev) < 0.1 ? 0.55 : next;
          });
        }, 140);
      };

      recognition.onresult = (event) => {
        let interim = "";
        let finalized = "";
        let latestConf: number | null = confidenceRef.current;

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? "";
          if (result.isFinal) {
            finalized += `${text} `;
            if (typeof result[0]?.confidence === "number" && result[0].confidence > 0) {
              latestConf = result[0].confidence;
            }
          } else {
            interim += text;
          }
        }

        if (finalized.trim()) {
          const nextFinal = `${finalRef.current} ${finalized}`.trim();
          finalRef.current = nextFinal;
          setFinalTranscript(nextFinal);
        }

        const nextInterim = interim.trim();
        interimRef.current = nextInterim;
        setInterimTranscript(nextInterim);

        if (latestConf !== null) {
          confidenceRef.current = latestConf;
          setConfidence(latestConf);
        }

        // Auto-finalize 2.2s after the last recognized speech activity
        if (silenceSubmitTimerRef.current !== null) {
          window.clearTimeout(silenceSubmitTimerRef.current);
        }
        if (finalRef.current.trim() || interimRef.current.trim()) {
          silenceSubmitTimerRef.current = window.setTimeout(() => {
            try {
              recognitionRef.current?.stop();
            } catch {
              // ignore
            }
          }, 2200);
        }
      };

      recognition.onerror = (event) => {
        erroredRef.current = true;
        stopTimers();
        setStatus("error");

        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setErrorMessage(
            "Microphone permission was denied. Allow mic access in your browser settings or use the typed fallback below."
          );
        } else if (event.error === "audio-capture") {
          setErrorMessage(
            "No microphone was detected or it is already in use by another application."
          );
        } else if (event.error === "language-not-supported") {
          setErrorMessage(
            `Your browser speech engine does not support ${language} on this device.`
          );
        } else if (event.error === "network") {
          setErrorMessage(
            "Network error during speech recognition. Browser speech engines require an active internet connection."
          );
        } else if (event.error === "no-speech") {
          setErrorMessage(
            "No speech was detected by your browser. Check that your Windows/browser microphone is unmuted (or select Chrome), or type your command in the box above."
          );
        } else if (event.error === "aborted") {
          if (manualStopRef.current || pausedRef.current) {
            erroredRef.current = false;
            setStatus(pausedRef.current ? "paused" : "idle");
            return;
          }
          setErrorMessage("Speech recognition was aborted. Please tap Retry.");
        } else {
          setErrorMessage(
            `Speech recognition error (${event.error}). Tap Retry or use the typed fallback.`
          );
        }
      };

      recognition.onend = () => {
        stopTimers();

        // Promote any remaining interim transcript so recognized words are NEVER lost
        if (interimRef.current) {
          const promoted = `${finalRef.current} ${interimRef.current}`.trim();
          finalRef.current = promoted;
          interimRef.current = "";
          setFinalTranscript(promoted);
          setInterimTranscript("");
        }

        if (pausedRef.current) {
          setStatus("paused");
          return;
        }

        if (erroredRef.current) {
          setStatus("error");
          return;
        }

        setStatus("idle");

        const captured = finalRef.current.trim();
        if (captured && !manualStopRef.current && onTranscriptReadyRef.current) {
          onTranscriptReadyRef.current(captured, confidenceRef.current);
        }
      };

      try {
        recognition.start();
      } catch {
        erroredRef.current = true;
        stopTimers();
        setStatus("error");
        setErrorMessage("Could not start speech recognition. Please tap Retry.");
      }
    },
    [language, stopTimers]
  );

  const start = useCallback(() => {
    beginRecognition(false);
  }, [beginRecognition]);

  const pause = useCallback(() => {
    pausedRef.current = true;
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    stopTimers();
    setStatus("paused");
  }, [stopTimers]);

  const resume = useCallback(() => {
    beginRecognition(true);
  }, [beginRecognition]);

  const stop = useCallback((): string => {
    pausedRef.current = false;
    manualStopRef.current = true;
    const captured = `${finalRef.current} ${interimRef.current}`.trim();
    if (captured) {
      finalRef.current = captured;
      interimRef.current = "";
      setFinalTranscript(captured);
      setInterimTranscript("");
    }
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    stopTimers();
    setStatus("idle");
    return captured;
  }, [stopTimers]);

  const retry = useCallback(() => {
    manualStopRef.current = true;
    try {
      recognitionRef.current?.abort?.();
    } catch {
      // ignore
    }
    stopTimers();
    beginRecognition(false);
  }, [beginRecognition, stopTimers]);

  const updateFinalTranscript = useCallback((value: string) => {
    finalRef.current = value;
    setFinalTranscript(value);
  }, []);

  return {
    speechSupported,
    status,
    finalTranscript,
    interimTranscript,
    combinedTranscript: `${finalTranscript} ${interimTranscript}`.trim(),
    confidence,
    durationSeconds,
    audioLevel,
    errorMessage,
    setFinalTranscript: updateFinalTranscript,
    setErrorMessage,
    start,
    pause,
    resume,
    stop,
    retry,
  };
}
