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

export function useVoiceEngine(language: LanguageCode) {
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
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const pausedRef = useRef(false);

  const cleanupAudioAndTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      cleanupAudioAndTimer();
    };
  }, [cleanupAudioAndTimer]);

  const startAnalyser = useCallback((stream: MediaStream) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        setAudioLevel(Math.min(1, avg / 90));
        rafRef.current = window.requestAnimationFrame(tick);
      };
      rafRef.current = window.requestAnimationFrame(tick);
    } catch {
      // Fallback animation works even if Web Audio AnalyserNode is blocked
    }
  }, []);

  const beginRecognition = useCallback(
    async (preserveTranscript: boolean) => {
      setErrorMessage(null);
      pausedRef.current = false;

      const Ctor = getSpeechCtor();
      if (!Ctor) {
        setStatus("error");
        setErrorMessage(
          "Web Speech Recognition is not supported in this browser. Please use Chrome/Edge or the typed-input fallback below."
        );
        return;
      }

      if (!preserveTranscript) {
        setFinalTranscript("");
        setInterimTranscript("");
        setConfidence(null);
        setDurationSeconds(0);
      }

      // Request microphone permission explicitly when mediaDevices is available
      if (navigator.mediaDevices?.getUserMedia) {
        setStatus("requesting_permission");
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          streamRef.current = stream;
          startAnalyser(stream);
        } catch (err) {
          setStatus("error");
          const name = err instanceof Error ? err.name : "";
          if (name === "NotAllowedError" || name === "PermissionDeniedError") {
            setErrorMessage(
              "Microphone permission denied. Allow microphone access in your browser settings or use the typed fallback."
            );
          } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
            setErrorMessage(
              "No microphone device was found. Connect a microphone or use the typed fallback."
            );
          } else {
            setErrorMessage(
              "Unable to access your microphone. Please check your device settings."
            );
          }
          return;
        }
      }

      const recognition = new Ctor();
      recognition.lang = language;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      setStatus("listening");
      timerRef.current = window.setInterval(() => {
        setDurationSeconds((prev) => prev + 1);
      }, 1000);

      recognition.onresult = (event) => {
        let interim = "";
        let finalized = "";
        let latestConf: number | null = null;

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
          setFinalTranscript((prev) => `${prev} ${finalized}`.trim());
        }
        setInterimTranscript(interim.trim());
        if (latestConf !== null) {
          setConfidence(latestConf);
        }
      };

      recognition.onerror = (event) => {
        cleanupAudioAndTimer();
        setStatus("error");
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setErrorMessage(
            "Microphone permission was denied. Enable mic access or use the typed fallback."
          );
        } else if (event.error === "audio-capture") {
          setErrorMessage(
            "No microphone was detected or it is in use by another app."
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
            "No speech detected (background noise or silence). Tap Retry and speak clearly near the mic."
          );
        } else {
          setErrorMessage(
            `Speech recognition error (${event.error}). Tap Retry or use the typed fallback.`
          );
        }
      };

      recognition.onend = () => {
        cleanupAudioAndTimer();
        setInterimTranscript("");
        if (!pausedRef.current) {
          setStatus((curr) => (curr === "error" ? "error" : "idle"));
        }
      };

      try {
        recognition.start();
      } catch {
        cleanupAudioAndTimer();
        setStatus("error");
        setErrorMessage("Could not start speech recognition. Please tap Retry.");
      }
    },
    [cleanupAudioAndTimer, language, startAnalyser]
  );

  const start = useCallback(() => {
    beginRecognition(false);
  }, [beginRecognition]);

  const pause = useCallback(() => {
    pausedRef.current = true;
    recognitionRef.current?.stop();
    cleanupAudioAndTimer();
    setStatus("paused");
  }, [cleanupAudioAndTimer]);

  const resume = useCallback(() => {
    beginRecognition(true);
  }, [beginRecognition]);

  const stop = useCallback(() => {
    pausedRef.current = false;
    recognitionRef.current?.stop();
    cleanupAudioAndTimer();
    setStatus("idle");
  }, [cleanupAudioAndTimer]);

  const retry = useCallback(() => {
    recognitionRef.current?.stop();
    cleanupAudioAndTimer();
    beginRecognition(false);
  }, [beginRecognition, cleanupAudioAndTimer]);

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
    setFinalTranscript,
    setErrorMessage,
    start,
    pause,
    resume,
    stop,
    retry,
  };
}
