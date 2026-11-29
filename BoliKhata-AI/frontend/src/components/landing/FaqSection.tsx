"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui";

type FaqCategory = "all" | "voice" | "ledger" | "mobile";

interface FaqItem {
  q: string;
  a: string;
  category: Exclude<FaqCategory, "all">;
}

const FAQS: FaqItem[] = [
  {
    category: "voice",
    q: "1. What is BoliKhata AI?",
    a: "BoliKhata AI is a voice-first digital credit and repayment ledger built for Indian small merchants, backed by a FastAPI server and MongoDB database.",
  },
  {
    category: "ledger",
    q: "2. Who can use BoliKhata AI?",
    a: "Kirana store owners, small grocery shops, street vendors, independent retailers, and local service providers who track customer udhaar and repayments.",
  },
  {
    category: "voice",
    q: "3. How does voice-based bookkeeping work?",
    a: "You tap the microphone and speak a command. Your browser converts speech to text, the interpreter extracts the intent, customer name, and amount, and the app asks for your confirmation before saving to MongoDB.",
  },
  {
    category: "voice",
    q: "4. Do I need to type transactions manually?",
    a: "No, voice input is the primary workflow. However, a typed text input and manual customer/transaction forms are always available if you are in a noisy environment or prefer typing.",
  },
  {
    category: "voice",
    q: "5. Which languages are supported?",
    a: "Language selection is available for English (India), Tamil (India), Hindi (India), Telugu (India), Kannada (India), and Malayalam (India). English (India) and Tamil-English (Tanglish) are prioritized and tested first; other languages depend on browser and OS speech recognition support.",
  },
  {
    category: "voice",
    q: "6. Can I speak in Tamil?",
    a: "Yes. Tamil (India) and Tamil-English (Tanglish) commands such as 'Ravi ku 500 ruba kadan podu' are prioritized in the prototype, subject to browser speech engine availability.",
  },
  {
    category: "voice",
    q: "7. Does BoliKhata AI support code-mixed language?",
    a: "Yes, English and Tanglish (Tamil + English) code-mixed phrases are supported in the interpreter. Other regional code-mixed combinations are not guaranteed without further training and browser speech support.",
  },
  {
    category: "ledger",
    q: "8. How do I add credit to a customer's account?",
    a: "In the Voice Workspace, tap the microphone and say something like 'Add 500 rupees credit to Ravi', review the confirmation preview, and click Confirm. You can also add credit from the customer ledger screen.",
  },
  {
    category: "ledger",
    q: "9. How can I record a repayment?",
    a: "Speak a repayment command such as 'Ravi paid 300 rupees' and confirm, or record a repayment directly inside the customer's profile. The backend validates that repayments do not create an invalid negative balance.",
  },
  {
    category: "ledger",
    q: "10. Can I view how much a customer owes?",
    a: "Yes. Ask by voice ('How much does Ravi owe?') to hear and see the live balance from MongoDB, or open the Customer Ledger to view every customer's outstanding balance.",
  },
  {
    category: "ledger",
    q: "11. Can I view previous transactions?",
    a: "Yes. Every customer profile displays their chronological credit and repayment history, and the Transactions view lets you search and filter past entries by date and type.",
  },
  {
    category: "ledger",
    q: "12. How does BoliKhata AI prevent incorrect transactions?",
    a: "If an amount or customer name is unclear, BoliKhata AI asks you to repeat rather than guessing. Every valid entry is shown in a confirmation preview before it is saved, and duplicate protection prevents accidental double-saves.",
  },
  {
    category: "ledger",
    q: "13. Does a transaction get saved immediately after speaking?",
    a: "No. Speaking only creates a preview. Nothing is written to MongoDB until you explicitly confirm the transaction.",
  },
  {
    category: "ledger",
    q: "14. Can I edit or correct a transaction?",
    a: "Customer profiles can be edited, and transactions are recorded as immutable ledger entries with audit history. If you make a mistake during voice entry, you can cancel before confirming or log a counter-entry (credit or repayment) to adjust the balance.",
  },
  {
    category: "mobile",
    q: "15. Can I use BoliKhata AI on my Android phone?",
    a: "Yes. The interface is designed mobile-first for Android smartphones with large touch targets and a bottom navigation bar.",
  },
  {
    category: "mobile",
    q: "16. Does it work on desktop computers?",
    a: "Yes. BoliKhata AI works on desktop and laptop browsers as well as tablets and mobile phones.",
  },
  {
    category: "mobile",
    q: "17. Can I install BoliKhata AI like a mobile application?",
    a: "Yes. BoliKhata AI includes a Progressive Web App (PWA) manifest and service worker, so supported browsers like Chrome and Edge let you install it to your home screen via 'Add to Home Screen'.",
  },
  {
    category: "mobile",
    q: "18. Does voice recognition require an internet connection?",
    a: "In most browsers (such as Chrome and Edge), Web Speech Recognition requires an active internet connection to process audio through the browser vendor's speech service.",
  },
  {
    category: "voice",
    q: "19. What happens if microphone permission is denied?",
    a: "BoliKhata AI detects the denied permission cleanly, explains how to re-enable mic access, and lets you continue using the typed command input and manual ledger forms without blocking your work.",
  },
  {
    category: "ledger",
    q: "20. Is my business information private?",
    a: "Yes. Your shop's customers, transactions, and summaries are stored in MongoDB behind authenticated JWT-protected API routes.",
  },
  {
    category: "ledger",
    q: "21. Can another merchant see my customer records?",
    a: "No. Every database query filters strictly by the authenticated merchant's user ID, ensuring strict account isolation.",
  },
  {
    category: "ledger",
    q: "22. Can I manage multiple customers?",
    a: "Yes. You can create, search, and manage as many customers as your shop serves, each with their own balance and transaction history.",
  },
  {
    category: "ledger",
    q: "23. Can I see daily business summaries?",
    a: "Yes. The Reports and Home views show daily and weekly totals for credit given, repayments received, and overall outstanding balances.",
  },
  {
    category: "ledger",
    q: "24. Can I export my transaction records?",
    a: "Yes. Financial summaries and transaction records can be exported in CSV format from the Reports section.",
  },
  {
    category: "mobile",
    q: "25. Is BoliKhata AI free to use?",
    a: "Yes, the current application runs without paid AI API key dependencies and lets merchants create an account and use the ledger free of charge.",
  },
  {
    category: "mobile",
    q: "26. How do I create an account?",
    a: "Click 'Start for Free', enter your merchant name, email address, and password, and complete the quick shop onboarding step.",
  },
  {
    category: "mobile",
    q: "27. What happens if I lose my internet connection?",
    a: "The PWA displays a clear offline fallback page if you navigate while disconnected. Full offline transaction queueing and automatic background sync are not currently enabled, so an active connection is needed to save records to MongoDB.",
  },
  {
    category: "mobile",
    q: "28. How can I contact support or report an issue?",
    a: "A live support ticketing portal is not configured in this deployment. For project feedback or bug reports, please use the repository's issue tracker or contact the project maintainer directly.",
  },
];

const CATEGORIES: { key: FaqCategory; label: string }[] = [
  { key: "all", label: "All Questions (28)" },
  { key: "voice", label: "Voice & Languages" },
  { key: "ledger", label: "Ledger & Safety" },
  { key: "mobile", label: "Mobile & Account" },
];

export function FaqSection() {
  const [category, setCategory] = useState<FaqCategory>("all");
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQS[0].q);

  const visibleFaqs =
    category === "all" ? FAQS : FAQS.filter((item) => item.category === category);

  return (
    <section
      id="faq"
      className="bg-slate-50/80 border-t border-slate-200/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 space-y-8">
        <div className="text-center space-y-2.5">
          <Badge variant="default">Comprehensive FAQ</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Clear, honest answers about voice recognition, ledger safety,
            languages, mobile PWA usage, and data privacy.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="flex flex-wrap justify-center gap-2"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={category === cat.key}
              onClick={() => setCategory(cat.key)}
              className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors ${
                category === cat.key
                  ? "bg-[#0B1F3A] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {visibleFaqs.map((item) => {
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
