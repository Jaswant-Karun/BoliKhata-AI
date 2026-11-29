"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge, Button } from "@/components/ui";

const FAQS = [
  {
    q: "1. What is BoliKhata AI?",
    a: "BoliKhata AI is a voice-first digital credit and repayment ledger built for Indian small merchants, featuring TrustLoop digital receipts and Business Pulse insights.",
  },
  {
    q: "2. Who can use it?",
    a: "Kirana store owners, small grocery shops, street vendors, independent retailers, and local service providers who track customer udhaar and repayments.",
  },
  {
    q: "3. How does voice bookkeeping work?",
    a: "Tap the microphone, speak a command like 'Add 500 rupees credit to Ravi', review the extracted transaction preview, and confirm to save it.",
  },
  {
    q: "4. Which languages are supported?",
    a: "English (India) and Tamil-English (Tanglish) are prioritized and tested first. Language selection is also available for Hindi, Telugu, Kannada, and Malayalam, subject to browser and device speech support.",
  },
  {
    q: "5. Can I type instead of speaking?",
    a: "Yes. A typed command input and manual ledger forms are always available whenever speech recognition is unavailable or inconvenient.",
  },
  {
    q: "6. How do I add customer credit?",
    a: "Speak a credit command in Voice Assistant or use the Add Credit form in the Ledger screen, then confirm the preview.",
  },
  {
    q: "7. How do I record repayments?",
    a: "Speak a repayment command like 'Ravi paid 200 rupees today' or record it in the Ledger. Repayments exceeding the outstanding balance are blocked.",
  },
  {
    q: "8. How is the outstanding balance calculated?",
    a: "Every customer's outstanding balance is calculated from their confirmed credit entries minus their confirmed repayment entries.",
  },
  {
    q: "9. What is TrustLoop?",
    a: "TrustLoop generates a shareable digital receipt with a verification QR code for confirmed transactions so customers can acknowledge or report a discrepancy.",
  },
  {
    q: "10. Can customers acknowledge receipts?",
    a: "Yes. Customers open their unique receipt link (without needing an account) and click Acknowledge Record to confirm receipt of the displayed record.",
  },
  {
    q: "11. What happens if a customer disputes a record?",
    a: "The discrepancy reason is recorded and highlighted in your TrustLoop dashboard. The original transaction is never silently deleted, and you can review and resolve it.",
  },
  {
    q: "12. Can I view transaction history?",
    a: "Yes. View all entries in the History page or open any customer's profile to see their complete chronological credit and repayment timeline.",
  },
  {
    q: "13. Can I generate digital receipts?",
    a: "Yes. Receipts are generated automatically when transactions are confirmed and can be shared by link, scanned via QR code, or printed.",
  },
  {
    q: "14. Can I access the application on mobile?",
    a: "Yes. The interface is mobile-first and supports browser installation to your home screen on Android.",
  },
  {
    q: "15. What happens if microphone permission is denied?",
    a: "BoliKhata AI displays a clear notice and lets you continue immediately with typed commands and manual forms.",
  },
  {
    q: "16. Can I use the application without speech recognition?",
    a: "Yes. Every transaction, customer lookup, and report works through typed input and touch controls.",
  },
  {
    q: "17. How is my business data separated?",
    a: "Every merchant signs in to a private workspace where all customer, transaction, receipt, and insight queries are isolated to that merchant account.",
  },
  {
    q: "18. Can I export financial records?",
    a: "Yes. You can download your ledger summary in CSV format from the Reports screen.",
  },
  {
    q: "19. Is there a demonstration account?",
    a: "Yes. Click 'Explore Live Demo' on the landing page or login screen to enter an isolated demonstration store with sample customers.",
  },
  {
    q: "20. Can I edit a transaction or fix a mistake?",
    a: "Before confirming, you can edit the customer or amount in the preview. After saving, transactions stay preserved for audit clarity and can be adjusted with a counter-entry or reversal.",
  },
  {
    q: "21. How do I contact support?",
    a: "You can reach out through the project repository or contact details provided by the creator (Jaswant).",
  },
];

export function FaqSection() {
  const [showAll, setShowAll] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQS[0].q);

  const visibleFaqs = showAll ? FAQS : FAQS.slice(0, 5);

  return (
    <section
      id="faq"
      className="bg-white border-t border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 space-y-8">
        <div className="text-center space-y-2.5">
          <Badge variant="default">FAQ</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Clear answers about voice bookkeeping, TrustLoop receipts, and
            merchant privacy.
          </p>
        </div>

        <div className="space-y-3">
          {visibleFaqs.map((item) => {
            const isOpen = openQuestion === item.q;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                  className="flex w-full min-h-[54px] items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0B1F3A] hover:bg-slate-100/70 transition-colors"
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
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-full px-5"
          >
            {showAll ? "Show Top 5 Questions" : `View All ${FAQS.length} Questions`}
          </Button>
        </div>
      </div>
    </section>
  );
}
