"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "1. What is BoliKhata AI and how does voice bookkeeping work?",
    a: "BoliKhata AI is a voice-first digital credit and repayment ledger for Indian small merchants. Tap the microphone, speak a command like 'Add 500 rupees credit to Ravi', review the extracted details, and confirm to save it to MongoDB.",
  },
  {
    q: "2. Which languages are supported?",
    a: "English (India) and Tamil-English (Tanglish) are prioritized and tested first. Language selection is also available for Hindi, Telugu, Kannada, and Malayalam, though live speech recognition depends on your browser and device.",
  },
  {
    q: "3. How does BoliKhata AI prevent incorrect or accidental transactions?",
    a: "Nothing is saved immediately after speaking. Every entry is shown in a confirmation preview with the customer, type, amount, and projected balance, and unclear speech prompts you to repeat rather than guessing.",
  },
  {
    q: "4. Can I use BoliKhata AI on my Android phone like an app?",
    a: "Yes. It is mobile-first and includes Progressive Web App (PWA) support, so you can install it directly to your home screen from Chrome or Edge without needing an app store.",
  },
  {
    q: "5. Is my shop's customer and ledger data kept private?",
    a: "Yes. Every merchant account is protected with JWT authentication, password hashing, and strict merchant-level data isolation so no other merchant can view or modify your records.",
  },
];

export function FaqSection() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQS[0].q);

  return (
    <section
      id="faq"
      className="bg-slate-50/80 border-t border-slate-200/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 space-y-8">
        <div className="text-center space-y-2.5">
          <Badge variant="default">FAQ</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Quick answers to the most important questions about BoliKhata AI.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item) => {
            const isOpen = openQuestion === item.q;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                  className="flex w-full min-h-[54px] items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
