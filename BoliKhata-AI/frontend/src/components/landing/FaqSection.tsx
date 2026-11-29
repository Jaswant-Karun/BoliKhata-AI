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
    a: "Yes. Customer balances and transaction history are stored in MongoDB, scoped to your authenticated merchant account, and protected with JWT authentication and server-side validation.",
  },
  {
    q: "Which languages are supported?",
    a: "Language selection is available for English (India), Tamil (India), Hindi (India), Telugu (India), Kannada (India), and Malayalam (India). English (India) and Tamil-English (Tanglish) are prioritized and tested first; browser speech recognition for other languages depends on your device and OS.",
  },
  {
    q: "Can I use BoliKhata AI on my Android phone?",
    a: "Yes. The web app is mobile-first and can be installed directly to your home screen as a Progressive Web App (PWA) from Chrome or Edge without needing an app store.",
  },
  {
    q: "Does BoliKhata AI send payment reminders automatically?",
    a: "No. Optional payment reminder drafts are generated for customers with outstanding balances, and always require your explicit review and approval.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-slate-50/80 border-t border-slate-200/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 space-y-8">
        <div className="text-center space-y-2.5">
          <Badge variant="default">FAQ</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[var(--bk-shadow-xs)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full min-h-[52px] items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition-colors"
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
