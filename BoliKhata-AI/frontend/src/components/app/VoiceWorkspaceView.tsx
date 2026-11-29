"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mic, MicOff, Users, BookOpen, BarChart3, MessageSquare } from "lucide-react";
import { Badge, Card, CardContent, Button } from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";

export function VoiceWorkspaceView({
  title = "Voice Assistant",
  subtitle = "Tap the microphone and speak naturally to record credit, repayments, or check balances.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const { user } = useAuth();
  const [isListening, setIsListening] = useState(false);

  const activeLang = SUPPORTED_LANGUAGES.find(
    (l) => l.code === user?.preferred_language
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
        {activeLang && <Badge variant="cyan">{activeLang.name}</Badge>}
      </div>

      {/* Central Microphone Card */}
      <Card className="p-8 flex flex-col items-center text-center space-y-6 shadow-[var(--bk-shadow-md)]">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-800">
            {isListening ? "Listening for your transaction..." : "Tap the microphone to speak"}
          </p>
          <p className="text-xs text-slate-500">
            Try: &ldquo;Add 500 rupees credit to Ravi&rdquo; or &ldquo;How much does Ravi owe?&rdquo;
          </p>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsListening((prev) => !prev)}
          aria-label={isListening ? "Stop recording" : "Start recording"}
          className={`flex h-28 w-28 items-center justify-center rounded-full shadow-lg transition-colors ${
            isListening
              ? "bg-red-500 text-white shadow-red-500/30"
              : "bg-blue-600 text-white shadow-blue-600/30 hover:bg-blue-700"
          }`}
        >
          {isListening ? <MicOff className="h-10 w-10" /> : <Mic className="h-10 w-10" />}
        </motion.button>

        <div className="flex items-center gap-1.5 h-8" aria-hidden="true">
          {[0.4, 0.85, 1, 0.6, 0.9, 0.5, 0.7].map((height, idx) => (
            <motion.span
              key={idx}
              animate={isListening ? { scaleY: [0.3, height, 0.3] } : { scaleY: 0.25 }}
              transition={{
                repeat: isListening ? Infinity : 0,
                duration: 0.75,
                delay: idx * 0.08,
              }}
              className="w-1.5 h-7 rounded-full bg-cyan-500 origin-center"
            />
          ))}
        </div>
      </Card>

      <Card>
        <CardContent className="p-5 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <MessageSquare className="h-4 w-4 text-blue-600" />
            Transcript &amp; Confirmation
          </div>
          <p className="text-xs text-slate-500">
            Speech interpretation and MongoDB transaction confirmation will connect here in the Voice Engine phase.
          </p>
        </CardContent>
      </Card>

      {/* Quick Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link href="/app/customers">
          <Button variant="outline" className="w-full justify-start" leftIcon={<Users className="h-4 w-4 text-blue-600" />}>
            Manage Customers
          </Button>
        </Link>
        <Link href="/app/ledger">
          <Button variant="outline" className="w-full justify-start" leftIcon={<BookOpen className="h-4 w-4 text-cyan-600" />}>
            View Ledger
          </Button>
        </Link>
        <Link href="/app/reports">
          <Button variant="outline" className="w-full justify-start" leftIcon={<BarChart3 className="h-4 w-4 text-slate-700" />}>
            Business Reports
          </Button>
        </Link>
      </div>
    </div>
  );
}
