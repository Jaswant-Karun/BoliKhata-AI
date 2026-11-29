"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const FAQS = [
  {
    num: "01",
    q: "What is BoliKhata AI and how does voice bookkeeping work?",
    a: "BoliKhata AI is a voice-first digital credit and repayment ledger for Indian small merchants. Tap the microphone, speak a command like 'Add 500 rupees credit to Ravi', review the extracted preview, and confirm to save it.",
  },
  {
    num: "02",
    q: "Which languages are supported?",
    a: "English (India) and Tamil-English (Tanglish) are prioritized and tested first. Language selection is also available for Hindi, Telugu, Kannada, and Malayalam, subject to your browser and device speech support — with a typed command fallback always ready.",
  },
  {
    num: "03",
    q: "How does BoliKhata AI prevent incorrect transactions?",
    a: "Nothing is saved immediately after speaking. Every entry shows a clear preview with customer name, type, amount, and projected balance — plus duplicate warnings if a similar entry was just recorded — and waits for your explicit confirmation.",
  },
  {
    num: "04",
    q: "What is TrustLoop and how do digital receipts work?",
    a: "Every confirmed transaction generates a shareable TrustLoop digital receipt with a QR code. Customers can open the link without logging in to acknowledge the displayed record or report a discrepancy while keeping your private ledger protected.",
  },
  {
    num: "05",
    q: "Is my shop's ledger data private and usable on mobile?",
    a: "Yes. Every merchant workspace is strictly isolated with secure login, and the web app is designed mobile-first so you can use it comfortably on Android smartphones or install it to your home screen.",
  },
];

export function FaqSection() {
  const [openNum, setOpenNum] = useState<string | null>("01");

  return (
    <section
      id="faq"
      className="bg-[#FAFBFD] border-t border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 space-y-10">
        {/* Centered Editorial Header */}
        <div className="text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1F3A]">
            A few answers,{" "}
            <span className="font-serif italic font-normal text-blue-700">
              before
            </span>{" "}
            you ask.
          </h2>
        </div>

        {/* Numbered Neo-Fintech Accordion Cards */}
        <div className="space-y-3.5">
          {FAQS.map((item) => {
            const isOpen = openNum === item.num;
            return (
              <div
                key={item.num}
                className={`rounded-2xl bg-white transition-all duration-200 ${
                  isOpen
                    ? "border-2 border-[#0B1F3A] shadow-[4px_5px_0px_#0B1F3A]"
                    : "border border-slate-200/90 hover:border-slate-300 shadow-2xs"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenNum(isOpen ? null : item.num)}
                  className="flex w-full min-h-[64px] items-center justify-between gap-4 px-5 sm:px-7 py-4 text-left"
                >
                  <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                    <span className="font-mono text-xs font-bold text-slate-400 shrink-0">
                      {item.num}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#0B1F3A]">
                      {item.q}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#0B1F3A] bg-indigo-100 text-[#0B1F3A]"
                        : "border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-5 pl-12 sm:pl-16 text-xs sm:text-sm text-slate-600 leading-relaxed">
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
