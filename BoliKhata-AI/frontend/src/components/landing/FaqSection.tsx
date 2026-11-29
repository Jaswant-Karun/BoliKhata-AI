"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui";

const FAQS = [
  {
    q: "How does BoliKhata AI ensure transaction accuracy?",
    a: "Every spoken transaction is parsed and read back to you for explicit confirmation before anything is saved. If an amount or customer name is unclear, BoliKhata AI asks you to repeat rather than guessing.",
  },
  {
    q: "Is my shop's ledger data kept private?",
    a: "Yes. Your customer balances and transaction history are stored in your MongoDB database with server-side validation and audit logs. The speech parser never modifies balances directly.",
  },
  {
    q: "Which languages are supported?",
    a: "Language selection is available for English (India), Tamil (India), Hindi (India), Telugu (India), Kannada (India), and Malayalam (India). English and Tamil-English mixed speech are prioritized and tested first.",
  },
  {
    q: "Does it require an internet connection?",
    a: "Browser-based speech recognition typically requires internet connectivity depending on your browser vendor, while the local Docker deployment keeps your FastAPI backend and MongoDB ledger running locally.",
  },
  {
    q: "How much does BoliKhata AI cost?",
    a: "This Round 2 prototype is free to run and uses browser-native speech capabilities with zero paid API key dependencies.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 space-y-8">
        <div className="text-center space-y-2">
          <Badge variant="default">FAQ</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
