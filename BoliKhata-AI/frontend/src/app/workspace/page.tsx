"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mic, MicOff, MessageSquare } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useLanguage } from "@/hooks/useLanguage";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

export default function WorkspacePage() {
  const { language } = useLanguage();
  const [isListening, setIsListening] = useState(false);

  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === language);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Voice Workspace</h1>
            <p className="text-sm text-slate-500">
              Active language: <span className="font-medium text-blue-700">{currentLang?.name}</span>
            </p>
          </div>
          <span className="rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-xs font-medium text-cyan-800">
            Phase 1 UI Shell
          </span>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm flex flex-col items-center text-center space-y-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-600">
              {isListening ? "Listening for your transaction..." : "Tap the microphone to speak"}
            </p>
            <p className="text-xs text-slate-400">
              Example: &ldquo;Add 500 rupees credit to Ravi&rdquo; or &ldquo;How much does Ravi owe?&rdquo;
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsListening((prev) => !prev)}
            aria-label={isListening ? "Stop recording" : "Start recording"}
            className={`relative flex h-28 w-28 items-center justify-center rounded-full shadow-lg transition-colors ${
              isListening
                ? "bg-red-500 text-white shadow-red-500/30"
                : "bg-blue-600 text-white shadow-blue-600/30 hover:bg-blue-700"
            }`}
          >
            {isListening ? <MicOff className="h-10 w-10" /> : <Mic className="h-10 w-10" />}
          </motion.button>

          <div className="flex items-center gap-1.5 h-8">
            {[0.4, 0.8, 1, 0.6, 0.9, 0.5, 0.7].map((height, idx) => (
              <motion.span
                key={idx}
                animate={
                  isListening
                    ? { scaleY: [0.3, height, 0.3] }
                    : { scaleY: 0.25 }
                }
                transition={{
                  repeat: isListening ? Infinity : 0,
                  duration: 0.8,
                  delay: idx * 0.08,
                }}
                className="w-1.5 h-7 rounded-full bg-cyan-500 origin-center"
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <MessageSquare className="h-4 w-4 text-blue-600" />
            Live Transcript & Confirmation
          </div>
          <p className="text-sm text-slate-500">
            Voice recognition and backend confirmation will be wired in Phases 3 &amp; 4.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
