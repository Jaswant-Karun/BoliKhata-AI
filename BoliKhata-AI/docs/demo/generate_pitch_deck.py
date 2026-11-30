"""Generate the comprehensive 30-page BoliKhata AI Hackathon Submission PDF.

Every page is densely filled from top accent bar to footer with no blank gaps.
"""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

OUT_PATH = Path(__file__).resolve().parent / "BoliKhata_AI_Pitch_Deck.pdf"

NAVY = colors.HexColor("#0B1F3A")
BLUE = colors.HexColor("#2563EB")
INDIGO = colors.HexColor("#4F46E5")
CYAN = colors.HexColor("#0891B2")
EMERALD = colors.HexColor("#059669")
SLATE = colors.HexColor("#475569")
BODY = colors.HexColor("#1E293B")
LIGHT_BG = colors.HexColor("#F8FAFC")
BLUE_BG = colors.HexColor("#EFF6FF")
BORDER = colors.HexColor("#CBD5E1")

VERCEL_URL = "https://boli-khata-ai.vercel.app/"
GITHUB_URL = "https://github.com/Jaswant-Karun/BoliKhata-AI.git"
RENDER_READY_URL = "https://bolikhata-ai.onrender.com/ready"

PAGES = [
    {
        "kicker": "01 · EXECUTIVE SUMMARY & SUBMISSION OVERVIEW",
        "title": "BoliKhata AI — Voice-First Digital Khata & TrustLoop",
        "intro": (
            "BoliKhata AI is a multilingual, voice-first financial record-management and digital khata platform "
            "built for India's small merchants, kirana shopkeepers, street vendors, and independent retailers. "
            "It replaces error-prone paper udhaar notebooks with natural spoken commands, deterministic backend "
            "validation, explainable business insights, and two-way TrustLoop digital receipt verification."
        ),
        "sections": [
            ("Submission Identity & Live Links", [
                f"Author & Creator: Jaswant Karun S A — sole developer, designer, and architect of the entire BoliKhata AI ecosystem.",
                f"Live Web Application (Vercel): {VERCEL_URL} — fully deployed Next.js 16 frontend with 30 production routes, zero TypeScript errors.",
                f"Public Source Repository (GitHub): {GITHUB_URL} — complete open-source codebase including backend, frontend, tests, Docker, and documentation.",
                f"Live Backend Readiness Endpoint (Render): {RENDER_READY_URL} — FastAPI backend deployed on Render with Docker, connected to MongoDB Atlas.",
                "Tagline: Your Business Ledger. Just by Speaking — capturing the core value proposition of voice-first bookkeeping for Indian merchants.",
                "Project Category: Voice-First Fintech / Retail Digitization / Inclusive Financial Infrastructure for India's MSME Ecosystem.",
            ]),
            ("Core Value Proposition", [
                "Hands-Free Counter Operation: Merchants speak credit, repayment, and balance queries while serving customers — no need to put down goods, wash hands, or switch apps.",
                "Explicit Confirmation Guardrail: Every parsed entry displays Customer, Type, Amount, Current Balance, and New Balance before saving — the AI never silently writes to the database.",
                "Signature Innovation (TrustLoop): Every confirmed transaction generates a cryptographically random QR receipt for customer acknowledgement or discrepancy reporting — closing the trust gap.",
                "Zero Paid AI API Keys: Runs using browser-native Web Speech APIs, deterministic multilingual NLU, FastAPI, and MongoDB — no OpenAI, Google Cloud Speech, or AWS Transcribe bills.",
                "Verified Engineering Quality: 24/24 backend pytest tests passing, 30/30 Next.js routes built, and 0 TypeScript or ESLint errors — production-grade from day one.",
                "Complete Financial Stack: Credit entry, repayment tracking, reversal auditing, CSV exports, daily/weekly reports, and Business Pulse intelligence — all in one voice-driven interface.",
            ]),
            ("Technical Highlights at a Glance", [
                "Backend: Python 3.13, FastAPI, Motor (async MongoDB), Pydantic v2 strict validation, bcrypt password hashing, JWT access/refresh tokens, 9 API routers, 7 service classes.",
                "Frontend: Next.js 16.4.6 (App Router, Turbopack), React 19.3.0, TypeScript 5, Tailwind CSS v4, Framer Motion, Lucide icons, QR code generation, responsive PWA with offline fallback.",
                "Database: MongoDB with strict JSON Schema validators, compound unique indexes, TTL session cleanup, atomic $inc/$gte balance updates, and tenant-isolated queries across 8 collections.",
                "Infrastructure: Docker Compose (3-service local), Vercel (frontend CDN), Render (backend Docker), MongoDB Atlas (managed cloud cluster), CI-ready test suite with pytest.",
            ]),
        ],
        "takeaway": "BoliKhata AI combines voice convenience with deterministic financial accuracy and two-way merchant-customer trust.",
    },
    {
        "kicker": "02 · PROBLEM STATEMENT",
        "title": "The Informal Bookkeeping Crisis for Small Merchants",
        "intro": (
            "Across India, millions of neighborhood kirana stores, vegetable vendors, tea stalls, and small retailers "
            "extend daily informal credit (udhaar) to regular customers. Because counter transactions happen rapidly "
            "while merchants handle physical goods and cash, traditional notebooks and typing-heavy apps fail them."
        ),
        "sections": [
            ("Seven Critical Pain Points Observed in Field Research", [
                "1. Manual Udhaar Notebooks: Paper registers get torn, smudged by groceries, water, or rain, misplaced during busy hours, or filled up without clear indexing — merchants lose track of who owes what.",
                "2. Forgotten Repayments: Serving 3-5 customers simultaneously at a busy counter causes verbal payment promises, partial repayments of ₹50 or ₹100, and 'I'll pay tomorrow' commitments to go unrecorded.",
                "3. Calculation Errors: Manually summing dozens of small ₹50-₹500 credit entries and partial repayments across weeks of handwritten columns creates arithmetic mistakes that compound over time.",
                "4. Slow Customer Lookup: Flipping through 50-200 unindexed, chronologically mixed notebook pages to answer 'How much do I owe?' delays checkout by 2-5 minutes during peak hours.",
                "5. Language & Typing Barriers: Conventional accounting software uses English accounting jargon (debit/credit/ledger), multi-field forms, and tiny keyboards — unsuitable for merchants comfortable with spoken Tamil, Hindi, or Telugu.",
                "6. Unorganized Financial History: Without date-stamped digital records, merchants have no way to track patterns like 'Ravi always delays payment in monsoon months' or 'Tuesday collections are highest'.",
                "7. Memory & Reconciliation Disputes: When merchants and customers remember different amounts after 2-4 weeks, the resulting verbal arguments erode the neighborhood trust that sustains repeat business.",
            ]),
            ("Why Existing Digital Solutions Fall Short", [
                "Desktop Accounting Suites (Tally, Busy): Require dedicated operators, Windows PCs, keyboard entry, GST configuration, and accounting knowledge — completely unsuitable for a solo kirana counter.",
                "Standard Digital Ledger Apps (OkCredit, Khatabook): Still require manual tapping, customer selection from dropdown lists, numeric keypad entry for every ₹20-₹500 entry — too slow during rush hours.",
                "Generic Voice Assistants (Siri, Google Assistant): Not designed for financial record-keeping; cannot parse 'Ravi ku 500 ruba kadan podu' into a structured credit entry with balance validation.",
                "Raw LLM/ChatGPT Wrappers: Hallucinate amounts, lack persistent financial databases, have no confirmation step, offer no receipt verification, and charge per-API-call fees that eat into thin margins.",
                "WhatsApp Business: Good for messaging but provides no structured ledger, no balance tracking, no receipt verification, and no financial reporting or export capabilities.",
                "UPI/Digital Payment Apps (PhonePe, GPay): Handle only digital payments — useless for the 60-70% of kirana transactions that remain cash-based informal credit in Tier 2/3 towns.",
            ]),
        ],
        "takeaway": "Merchants need a zero-typing, voice-first ledger that works in their language, prevents disputes at the source, and costs nothing to operate.",
    },
    {
        "kicker": "03 · TARGET USERS & PERSONAS",
        "title": "Built for India's Everyday Entrepreneurs",
        "intro": (
            "BoliKhata AI is engineered specifically for high-frequency, low-friction retail environments where "
            "merchants operate with one hand occupied and rely on repeat local customer relationships. These are "
            "India's 63 million+ MSMEs who form the backbone of the economy but remain underserved by existing fintech."
        ),
        "sections": [
            ("Primary Merchant Personas — Who Uses BoliKhata AI Daily", [
                "Kirana & Provision Store Owners: Manage 30-150 regular neighborhood credit accounts with daily groceries, monthly settlements, and partial payments — the single largest user segment in Indian retail.",
                "Street Vendors & Market Stall Owners: Fruit, vegetable, dairy, flower, and snack sellers who operate from pushcarts or small stalls with both hands occupied — cannot stop to type on small screens.",
                "Small Independent Retailers: Pharmacies, hardware shops, stationery stores, mobile accessory shops, and electrical goods dealers tracking customer-wise partial payments and running tabs.",
                "Local Service Providers: Tailors, laundry shops (dhobi), mobile repair technicians, tiffin delivery services, and milk delivery operators managing recurring customer balances and weekly settlements.",
                "Tea Stall & Canteen Operators: High-frequency, low-value daily credit (₹10-₹50 per chai/meal) with 20-80 regular customers settling weekly — too many tiny entries for any form-based app.",
                "Wholesale Distributors: Small-town FMCG distributors extending credit to downstream retailers with 15-30 day payment cycles, tracking outstanding amounts across dozens of shop accounts.",
            ]),
            ("Secondary Stakeholder: The End Customer (Buyer)", [
                "Neighborhood Buyers: Receive a simple QR verification link (/receipt/<token>) without needing to download an app, create an account, or share any personal data beyond viewing the receipt.",
                "Transparent Verification: Customers can acknowledge a displayed credit/repayment record or flag an amount discrepancy immediately — building trust that strengthens repeat business relationships.",
                "Zero Friction: Public receipts open in any mobile browser (Chrome, Safari, Samsung Internet) with no login, no app install, and no registration — just scan or tap the shared link.",
                "Privacy Protected: Customers see only their own single transaction details — never the merchant's total revenue, other customers' data, or internal business records.",
            ]),
            ("User Environment & Behavioral Insights", [
                "Device: 85% Android smartphones (₹7,000-₹15,000 range), Chrome browser, 4G/5G connectivity, screen sizes 5.5-6.7 inches.",
                "Usage Pattern: 15-40 voice entries per day during morning rush (7-10 AM) and evening peak (5-8 PM), with balance queries during lull hours.",
                "Language: Natural code-mixed speech — 'Ravi ku 500 ruba kadan podu' (Tamil-English), 'Ravi ko 500 udhaar likh do' (Hindi-English) — rarely pure textbook English.",
                "Counter Reality: One hand holds goods/change, the other operates the phone — large 44px+ touch targets and voice-first input are essential, not optional.",
            ]),
        ],
        "takeaway": "Every UI target (44px+ touch buttons), voice prompt, and public receipt is designed for low-friction everyday use at real shop counters.",
    },
    {
        "kicker": "04 · ADDRESSABLE MARKET (TAM / SAM / SOM)",
        "title": "Market Opportunity in Indian Retail Digitization",
        "intro": (
            "India's retail economy is anchored by tens of millions of micro, small, and medium enterprises (MSMEs) "
            "and neighborhood kirana stores where informal customer credit drives daily repeat footfall. Below is a "
            "transparent, bottom-up market sizing framework (clearly labelled as market estimates, not product usage)."
        ),
        "sections": [
            ("Market Sizing Framework (Illustrative Industry Estimates)", [
                "TAM (Total Addressable Market): ~63 million+ MSMEs and ~12-13 million+ kirana/unorganized retail outlets across India managing informal credit and daily cashflow — representing the world's largest small-merchant economy.",
                "SAM (Serviceable Addressable Market): ~18-25 million smartphone-enabled urban and semi-urban retail merchants with 4G/5G connectivity in Tier 1, Tier 2, and Tier 3 cities who could adopt a voice-first digital ledger today.",
                "SOM (Serviceable Obtainable Market — Initial 12-24 Months): 50,000-150,000 English and Tamil/Tanglish-speaking kirana and retail merchants in South India metro clusters (Chennai, Coimbatore, Madurai, Bangalore).",
                "Revenue Potential: At ₹99-₹299/month premium tier pricing, even 50,000 paying merchants represent ₹5.9-17.9 Cr annual recurring revenue — a sustainable foundation for regional expansion.",
            ]),
            ("Structural Tailwinds Driving Adoption", [
                "Smartphone Penetration: India has 750M+ smartphone users with affordable Android devices (₹7,000-₹15,000) and low-cost mobile data (₹149-₹299/month unlimited 4G plans from Jio, Airtel, Vi).",
                "Voice-First Comfort: Indian users send 15 billion+ WhatsApp voice notes per day — comfort with speaking into phones is universal, far higher than comfort with English form typing.",
                "Growing Merchant Demand: Post-demonetization and post-COVID, small merchants increasingly want digital records to reduce udhaar leakage, enable customer dispute resolution, and qualify for formal credit.",
                "Government Digital Push: Digital India, UPI adoption (12B+ monthly transactions), ONDC, and Open Credit Enablement Network (OCEN) create infrastructure rails that voice-first tools can ride.",
                "Underpenetrated Voice-First Fintech: While UPI and digital payments are mainstream, voice-first bookkeeping for informal credit remains a greenfield opportunity — no dominant player exists.",
                "Demographic Dividend: India's median age is 28.4 years; younger merchants are tech-comfortable but still operate in traditional informal credit environments inherited from family businesses.",
            ]),
            ("Competitive Landscape & BoliKhata AI Differentiation", [
                "OkCredit / Khatabook: Typing-first, no voice input, no receipt verification, no business intelligence — focused on simple digital ledger replacement, not voice-first workflow.",
                "Tally / Busy / Zoho Books: Enterprise-grade accounting software with steep learning curves, English-only interfaces, and subscription costs — designed for accountants, not solo shopkeepers.",
                "Generic Voice Assistants: No financial persistence, no ledger, no receipt system, no business intelligence — cannot serve as a bookkeeping tool regardless of voice quality.",
                "BoliKhata AI Moat: Voice-first entry + deterministic financial validation + TrustLoop receipt verification + zero-API-cost architecture — a unique combination no competitor offers today.",
            ]),
        ],
        "takeaway": "Capturing even a small fraction of India's smartphone-enabled kirana base represents a massive underserved fintech wedge worth billions of rupees.",
    },
    {
        "kicker": "05 · SOLUTION OVERVIEW",
        "title": "BoliKhata AI: Speak. Verify. Remember. Reconcile.",
        "intro": (
            "BoliKhata AI transforms spoken instructions into structured, server-validated financial records. "
            "Unlike generic note-taking apps or raw LLM wrappers, an AI parser never directly mutates a financial balance; "
            "deterministic backend rules and explicit merchant confirmation govern every rupee."
        ),
        "sections": [
            ("Core Solution Pillars", [
                "Voice-First Bookkeeping: Capture merchant speech via browser Web Speech API, transcribe live with interim results, and parse intent (credit/repayment/query), customer name, and amount using deterministic multilingual NLU.",
                "Deterministic Transaction Engine: FastAPI validates positive amounts via Pydantic, prevents over-repayments with $gte guards, and executes atomic MongoDB balance updates — no AI guesses touch the database.",
                "TrustLoop Two-Way Receipts: Automatically issues a unique cryptographic QR digital receipt per confirmed transaction for customer acknowledgement or dispute — transforming private ledgers into transparent records.",
                "BoliKhata Business Pulse: Generates explainable daily/weekly insights, duplicate-entry warnings, repayment momentum tracking, and disputed receipt alerts — all backed by real database records, never fabricated.",
                "Multi-Channel Access: Responsive web app accessible from any browser + installable PWA for Android smartphones with home-screen icon, offline fallback page, and bottom navigation bar.",
                "Typed Fallback Everywhere: If voice recognition fails (noisy market, unsupported browser, mic issues), every voice input box accepts typed text with identical backend processing.",
            ]),
            ("Public vs. Authenticated Separation", [
                "Public Experience (/): Product storytelling with premium hero section, alternating photo editorial bands, 16-feature grid, 6-step pipeline, TrustLoop showcase, Business Pulse preview, interactive voice demo, Neo-fintech FAQ accordion, and animated ID card footer.",
                "Authenticated Workspace (/app/*): JWT-protected merchant dashboard with operational overview (4 KPI cards), voice assistant, customer directory, transaction ledger, transaction history with filters, TrustLoop dashboard, Business Pulse reports, CSV export, reminder drafts, and account settings.",
                "Receipt Verification (/receipt/[token]): Unauthenticated public route for customer receipt acknowledgement/dispute — zero login required, mobile-optimized, privacy-scoped to single transaction.",
                "Auth Flow (/auth/*): Clean login/register forms with validation, demo access button, password visibility toggle, and descriptive error messages for network/server failures.",
            ]),
            ("Design Philosophy & Engineering Principles", [
                "Financial Safety First: Every rupee passes through preview → confirmation → atomic write pipeline. No silent writes, no auto-saves, no background mutations.",
                "Transparency Over Intelligence: Business Pulse insights cite exact supporting metrics ('Ravi's balance increased by ₹500') rather than opaque scores or predictions.",
                "Zero Vendor Lock-In: No paid speech APIs, no proprietary AI models, no cloud-specific SDKs — the entire stack runs on open-source technologies and free-tier infrastructure.",
                "Inclusive by Default: Multilingual NLU handles code-mixed speech; large touch targets serve older merchants; typed fallback ensures universal access regardless of device or environment.",
            ]),
        ],
        "takeaway": "BoliKhata AI unites voice speed at the counter with institutional-grade ledger integrity and transparent merchant-customer trust.",
    },
    {
        "kicker": "06 · END-TO-END VOICE-TO-LEDGER WORKFLOW",
        "title": "Six Verified Steps From Spoken Command to Ledger",
        "intro": (
            "Every voice transaction follows a strict six-step pipeline designed to eliminate silent errors while "
            "keeping counter interactions under ten seconds. This pipeline has been verified with real API calls "
            "and MongoDB persistence in both local Docker and live cloud deployments."
        ),
        "sections": [
            ("Step-by-Step Pipeline Execution", [
                "01 — SPEAK OR TYPE: Merchant taps the large central microphone button (44px+ touch target) and speaks naturally: 'Add 500 rupees credit to Ravi' or types in the editable transcript fallback box below.",
                "02 — RECOGNIZE: Client-side Web Speech API (recognition.continuous = true) streams live interim transcription with green visual feedback; a 2.2-second silence timer auto-finalizes the result without premature cutoff.",
                "03 — UNDERSTAND: POST /api/v1/voice/interpret sends the final transcript to the deterministic multilingual NLU engine which normalizes text, extracts Intent (ADD_CREDIT/ADD_REPAYMENT/QUERY_BALANCE), Customer name (Ravi), and Amount (500) in under 20ms.",
                "04 — VALIDATE & PREVIEW: POST /api/v1/transactions/preview checks customer existence (creates or prompts), calculates Current Balance vs. Projected Balance, validates positive amount and no over-repayment, and scans the last 10 minutes for duplicate candidate warnings.",
                "05 — CONFIRM: The UI displays a Transaction Preview card with all computed values and reads the confirmation prompt aloud via SpeechSynthesis; nothing is saved to MongoDB until the merchant explicitly clicks Confirm & Save.",
                "06 — SAVE, SPEAK & RECEIPT: POST /api/v1/transactions/confirm atomically updates the customer's balance in MongoDB via $inc, writes an immutable audit_log entry, generates a TrustLoop QR receipt with 24-byte cryptographic token, and speaks confirmation aloud.",
            ]),
            ("New Customer & Error Recovery Flows", [
                "Unknown Customer Detection: If the spoken customer name does not match any existing customer (normalized, case-insensitive), BoliKhata AI prompts 'Create new customer & Preview?' instead of silently creating duplicates.",
                "Low Confidence Rejection: If speech recognition confidence is below 0.45 or the NLU parser cannot extract all required fields, the system returns UNCLEAR intent and prompts the merchant to repeat, edit, or type the command.",
                "Network Failure Handling: If the backend is unreachable (Render cold start, network drop), the safeFetch wrapper displays a descriptive error message ('Unable to reach BoliKhata AI backend') instead of a generic 'Failed to fetch'.",
                "Editable Transcript Recovery: After speech recognition, the transcript appears in an editable text box — merchants can correct misheard words before clicking Parse & Preview, ensuring accuracy in noisy environments.",
                "Duplicate Warning (Non-Blocking): If a transaction with identical customer, type, and amount was confirmed within the last 10 minutes, the preview displays an amber warning but does not block confirmation — respecting that identical transactions can be legitimate.",
                "Over-Repayment Rejection: If a repayment amount exceeds the customer's outstanding balance, the backend returns a clear validation error and the UI displays exactly how much the customer owes — preventing impossible negative balances.",
            ]),
        ],
        "takeaway": "Explicit human confirmation sits between natural-language AI parsing and database writes — the AI suggests, the merchant decides.",
    },
    {
        "kicker": "07 · MULTILINGUAL & CODE-MIXED NLU ENGINE",
        "title": "Handling Natural Indian Speech & Tanglish/Hinglish",
        "intro": (
            "Indian shopkeepers rarely speak textbook English; they naturally mix regional grammar with English numbers "
            "and words like 'credit', 'rupees', 'kadan', or 'udhaar'. BoliKhata AI's deterministic NLU parser is built "
            "specifically for these real-world code-mixed patterns that generic speech models struggle with."
        ),
        "sections": [
            ("Language Coverage & Honest Verification Status", [
                "English (en-IN) — Priority Tested & Unit-Verified: Handles 'Add 500 rupees credit to Ravi', 'Ravi paid 200 rupees', 'How much does Ravi owe?', 'Show my recent transactions', 'Who owes me money?'.",
                "Tamil / Tanglish (ta-IN) — Priority Tested & Unit-Verified: Handles 'Ravi ku 500 ruba kadan podu', 'Ravi 200 thiruppi koduthan', 'Ravi balance evlo?', 'Yaar kitta aathi nila iruku?'.",
                "Hindi / Hinglish (hi-IN) — NLU Patterns Implemented & Selectable: Supports 'Ravi ko 500 udhaar likh do', 'Ravi ne 200 jama kiya', 'Ravi ka hisab kitna hai?', 'Kisne sabse zyada udhaar liya?'.",
                "Telugu (te-IN) — Selectable in Settings: Voice workspace language selector available; live browser recognition depends on Chrome Telugu speech pack availability on the user's Android/Windows device.",
                "Kannada (kn-IN) — Selectable in Settings: Same browser-dependent speech pack model; NLU extends naturally for Kannada-English code-mixed patterns when speech pack produces accurate transcription.",
                "Malayalam (ml-IN) — Selectable in Settings: Available in the language dropdown; production quality depends on device-level Malayalam speech recognition support and local accent coverage.",
            ]),
            ("NLU Normalizer & Confidence Guards", [
                "Word-to-Number Normalization: Converts spoken numbers ('five hundred', 'paanch sau', 'anju nooru') and mixed formats ('5 hundred', '500 rs') into clean integer amounts for validation.",
                "Currency & Postposition Extraction: Strips and normalizes currency markers (rupees, ruba, rs, ₹) and grammatical postpositions (ku, kitta, ko, se, to, from, for, ne) to isolate customer names cleanly.",
                "Intent Classification: Maps 15+ trigger phrases per language to three core intents — ADD_CREDIT (credit, kadan, udhaar), ADD_REPAYMENT (paid, repaid, thiruppi, jama), and QUERY_BALANCE (balance, owe, evlo, kitna).",
                "Confidence Threshold Check: If parser confidence falls below 0.45 (ambiguous input, partial transcript, background noise), returns UNCLEAR intent with a specific clarification prompt rather than guessing.",
                "Missing-Amount Guard: If the NLU extracts customer name and intent but no numeric amount, the system asks 'How much?' rather than defaulting to zero or any assumed value.",
                "Missing-Customer Guard: If the NLU extracts amount and intent but no customer name, the system asks 'Which customer?' rather than creating an unnamed orphan record.",
            ]),
            ("Technical Implementation Details", [
                "Deterministic Parsing (Zero LLM Calls): The entire NLU pipeline uses regex patterns, word-to-number maps, and rule-based intent classifiers — no external LLM API calls, no token costs, no latency variance.",
                "Sub-20ms Processing: Intent extraction completes in under 20 milliseconds on Render's free tier — faster than any cloud speech-to-text API round-trip, enabling real-time counter interactions.",
                "Extensible Pattern Registry: Adding a new language or slang variant requires only adding regex patterns and word maps to the normalizer — no model retraining, no dataset collection, no fine-tuning costs.",
                "Five Unit Tests Covering Edge Cases: test_voice_nlu.py validates English credit/repayment/query, Tamil credit, and Hindi credit patterns with exact assertion of extracted intent, customer, and amount.",
            ]),
        ],
        "takeaway": "Deterministic multilingual parsing gives predictable, zero-cost, sub-20ms intent extraction without paid LLM latency or hallucination risks.",
    },
    {
        "kicker": "08 · SPOKEN FINANCIAL QUERIES (VOICE BI)",
        "title": "Conversational Ledger Lookup Straight From MongoDB",
        "intro": (
            "Beyond recording transactions, merchants can ask natural spoken questions at any time and receive "
            "accurate text and spoken answers retrieved directly from their persisted MongoDB records. This Voice "
            "Business Intelligence layer transforms raw ledger data into instant counter-ready answers."
        ),
        "sections": [
            ("Supported Voice Business Intelligence Queries", [
                "Customer Balance Inquiry: 'How much does Ravi owe?' / 'Ravi balance evlo?' → Returns exact outstanding balance, total credit given, and total amount repaid — all computed from live MongoDB aggregation.",
                "Pending Payments List: 'Who owes me money?' / 'Who has pending payments?' → Lists all customers with outstanding_balance > 0, sorted by amount descending, showing each customer's exact outstanding rupees.",
                "Highest Balance Query: 'Who has the highest outstanding balance?' / 'Who owes me the most?' → Sorts all pending customers descending by outstanding_balance and highlights the top debtor with exact amount.",
                "Cleared Accounts: 'Which customers have cleared their balances?' / 'Who has paid up?' → Lists all customers where outstanding_balance = 0, confirming settled accounts for the merchant's peace of mind.",
                "Period Totals: 'How much credit did I give today?' / 'How much repayment did I receive today?' → Aggregates today's confirmed transactions by type, returning total credit extended and total repayment collected.",
                "Recent Activity: 'Show my recent transactions' / 'What happened today?' → Summarizes the latest 5-10 confirmed ledger entries with customer names, amounts, types, and timestamps in natural language.",
            ]),
            ("Voice BI Architecture & Data Flow", [
                "Query Detection: The NLU engine identifies QUERY_BALANCE, QUERY_PENDING, QUERY_HIGHEST, QUERY_CLEARED, QUERY_PERIOD, and QUERY_RECENT intents from spoken or typed input.",
                "MongoDB Aggregation: Each query type maps to a specific MongoDB aggregation pipeline scoped by merchant_id — no cross-tenant data leakage, no cached stale results, real-time accuracy.",
                "Natural Language Response: Query results are formatted into plain-language sentences ('Ravi owes you ₹800. Total credit: ₹1,000. Total repaid: ₹200.') and spoken aloud via SpeechSynthesis.",
                "Visual Display: Alongside the spoken answer, the UI renders a formatted response card with structured data, customer links, and action buttons (Add Credit, Record Repayment) for immediate follow-up.",
                "Zero External API Costs: All queries execute locally against the merchant's MongoDB collection — no paid analytics service, no data warehouse, no BI tool subscription required.",
                "Latency: Query responses return in 50-200ms (MongoDB Atlas) or 10-50ms (local MongoDB), ensuring conversational-speed counter interactions even during busy hours.",
            ]),
            ("Real-World Usage Scenarios", [
                "Morning Inventory Check: 'Who owes me the most?' before opening shop helps the merchant mentally prioritize which customers to gently follow up with during the day.",
                "End-of-Day Reconciliation: 'How much credit did I give today?' and 'How much repayment did I receive today?' gives the merchant a clear daily summary without manual notebook counting.",
                "Customer Dispute Resolution: When a buyer asks 'How much do I owe?', the merchant speaks the query and shows the customer the exact balance with full transaction history — instant trust.",
                "Weekly Business Review: 'Show my recent transactions' gives an overview of the week's activity, helping merchants spot patterns, identify frequent customers, and plan inventory.",
            ]),
        ],
        "takeaway": "Voice BI turns raw transaction logs into instant spoken answers at the shop counter — no dashboards, no spreadsheets, just ask.",
    },
    {
        "kicker": "09 · SIGNATURE INNOVATION: BOLIKHATA TRUSTLOOP",
        "title": "Two-Way Digital Transaction Acknowledgement",
        "intro": (
            "Informal credit relies on mutual memory. When a shopkeeper writes ₹500 in a register and a buyer remembers "
            "₹400 weeks later, relationships suffer. BoliKhata TrustLoop closes this trust gap by giving every confirmed "
            "transaction a verifiable, token-scoped digital receipt that both parties can reference."
        ),
        "sections": [
            ("The TrustLoop Lifecycle — Five Verified Steps", [
                "1. Automatic Receipt Creation: Upon transaction confirmation via POST /api/v1/transactions/confirm, TransactionService creates a receipt_records document with a unique reference (e.g., BK-XXXX) and all transaction metadata.",
                "2. Cryptographic Tokenization: Generates a 24-byte URL-safe cryptographic token using Python's secrets.token_urlsafe(24) with a 14-day configurable expiry window — tokens are opaque, non-sequential, and unpredictable.",
                "3. Scannable QR & Share Link: The confirmation UI renders a scannable SVG QR code (using qrcode.react library) and a copyable /receipt/<token> URL that the merchant can share via WhatsApp, SMS, or in-person scan.",
                "4. Customer Action: Customer opens the public receipt page on any phone browser (no app install, no login required) and chooses 'Acknowledge Record' (confirms accuracy) or 'Report Discrepancy' (flags a mismatch with reason text).",
                "5. Merchant Reconciliation: Merchant tracks all receipt statuses — Awaiting Acknowledgement, Acknowledged, Disputed, and Revoked/Expired — in the dedicated /app/trustloop dashboard with per-customer filtering and sorting.",
            ]),
            ("Why TrustLoop Is a Breakthrough Innovation", [
                "Closes the Trust Gap: Unlike one-sided merchant ledgers (paper or digital), TrustLoop creates a bilateral verification record that both merchant and customer can reference during disputes.",
                "Zero Customer Friction: Customers don't need to download an app, create an account, share personal data, or even own a smartphone — any browser on any device can open the receipt URL.",
                "Prevents Relationship Damage: Instead of verbal arguments about 'I paid' vs. 'you didn't', both parties have a timestamped, amount-specific, digitally acknowledged record to reference.",
                "Scales Merchant Credibility: A shopkeeper with 90% acknowledged receipts builds visible trust capital — useful for future formal credit applications, partnerships, or franchise opportunities.",
                "Differentiates from Competitors: No existing Indian informal credit app (OkCredit, Khatabook, or generic ledger) offers two-way cryptographic receipt verification with customer dispute handling.",
                "Legal-Grade Audit Trail: Every acknowledgement and dispute creates an immutable audit_log entry with timestamps, IP context, and action type — supporting potential future legal or regulatory compliance.",
            ]),
            ("Important Financial & Legal Distinction", [
                "The public receipt explicitly states: 'Customer acknowledgement confirms receipt of the displayed transaction record and does not independently establish payment or legal liability.' — BoliKhata AI is a record-keeping tool, not a payment processor.",
                "Receipt tokens expire after 14 days by default; merchants can revoke active receipt links at any time from the /app/trustloop dashboard. Revoked or expired receipts return HTTP 410 Gone and display clear inactive notices.",
                "Dispute submissions are limited to reason text entry — no file uploads, no counter-claims, no payment modifications. The merchant retains full control over resolution via the reconciliation dashboard.",
                "All receipt data is scoped by the merchant's tenant (merchant_id) — the public endpoint exposes only the minimum necessary fields for the specific receipt token, never internal IDs or other customers' data.",
            ]),
        ],
        "takeaway": "TrustLoop transforms a private merchant ledger into a transparent, mutually verifiable record — a category-defining innovation in informal credit management.",
    },
    {
        "kicker": "10 · TRUSTLOOP PUBLIC RECEIPTS & PRIVACY",
        "title": "Zero-Leak Tokenized Customer Receipt Architecture",
        "intro": (
            "Public receipt links must be effortless for customers to open without creating an account, while strictly "
            "isolating all private merchant financials and internal database identifiers. BoliKhata AI achieves this "
            "through careful endpoint scoping, data minimization, and lifecycle controls."
        ),
        "sections": [
            ("Public Endpoint & Data Minimization (/receipt/[token])", [
                "Route Architecture: GET /api/v1/trustloop/public/{receipt_token} is an unauthenticated endpoint scoped strictly to the single receipt token — no JWT required, no login needed, no session cookies.",
                "Exposed Fields (Minimum Necessary): merchant_business_name, customer_name, transaction_reference (BK-XXXX), transaction_type (CREDIT/REPAYMENT), amount (₹), previous_balance, updated_balance, status, created_at, and disclaimer text.",
                "Strictly Excluded (Never Exposed): merchant_id, customer_id, internal MongoDB _id, JWT tokens, merchant phone/email, other customers' records, total merchant revenue, aggregate business data, or any internal system identifiers.",
                "QR Privacy: The QR code encodes only the opaque verification URL (/receipt/<token>), never embedding raw financial payloads, customer PII, or internal database references in the QR data itself.",
                "Token Opacity: Receipt tokens are generated using secrets.token_urlsafe(24) — 24 bytes of cryptographic randomness encoded as URL-safe base64, making tokens unguessable, non-sequential, and resistant to enumeration attacks.",
                "HTTPS Enforcement: All receipt URLs use HTTPS (Vercel's automatic SSL), ensuring token transmission is encrypted in transit between the customer's browser and the Vercel CDN.",
            ]),
            ("Lifecycle Controls: Expiry & Revocation", [
                "Automatic 14-Day Expiry: Receipts have a configurable TTL (default 14 days); after expiry, acknowledgement/dispute actions return HTTP 410 Gone and the receipt displays a clear 'This receipt has expired' notice.",
                "Manual Revocation: Merchants can revoke any active receipt link from /app/trustloop via POST /api/v1/trustloop/receipts/{receipt_id}/revoke — immediately invalidating the customer's access to that specific receipt.",
                "Revocation Audit Trail: Every revocation writes an immutable TRUSTLOOP_RECEIPT_REVOKED entry to audit_logs with the merchant_id, receipt_id, and timestamp for full traceability.",
                "Status Display: Revoked receipts render a clear 'This receipt has been revoked by the merchant' message instead of financial data — the customer sees the status but cannot interact further.",
                "Idempotent Revocation: Revoking an already-revoked receipt returns a clean success response without creating duplicate audit entries or state conflicts.",
                "Acknowledged-Receipt Persistence: Once a receipt is acknowledged by the customer, the acknowledgement status is permanent — even if the merchant later revokes the receipt link, the acknowledgement audit trail is preserved.",
            ]),
            ("Customer-Side Receipt Experience", [
                "Mobile-Optimized Layout: The public receipt page is designed for mobile-first viewing — large text, clear amount display, prominent action buttons, and responsive layout for 320px-430px screens.",
                "Single-Action Simplicity: Customers see exactly two options: a green 'Acknowledge Record' button and a yellow 'Report Discrepancy' button — no complex forms, no multi-step workflows.",
                "Instant Feedback: After acknowledging or disputing, the customer receives immediate visual confirmation with a status badge update and a thank-you message.",
                "No Account Required: The entire receipt verification flow works without any registration, login, email, phone number, or personal data collection from the customer side.",
            ]),
        ],
        "takeaway": "Customers get frictionless transparency while merchant privacy remains 100% protected — a carefully engineered balance of openness and security.",
    },
    {
        "kicker": "11 · TRUSTLOOP DISPUTE HANDLING",
        "title": "Auditable Discrepancy Reporting Without Silent Edits",
        "intro": (
            "If a customer spots a mismatch on their receipt, BoliKhata AI ensures the concern is captured cleanly "
            "without ever allowing silent tampering, deletion, or modification of original financial records. The "
            "dispute process is structured, auditable, and fully within the merchant's control to resolve."
        ),
        "sections": [
            ("Immutable Dispute & Resolution Flow — Five Steps", [
                "1. Customer Reports Discrepancy: From the public receipt page, the customer clicks 'Report Discrepancy' and submits a reason text (e.g., 'I thought the amount was ₹400, not ₹500') via POST /api/v1/trustloop/public/{token}/dispute.",
                "2. Dual Persistence: The receipt_records document status updates to DISPUTED, and a dedicated disputes collection document is inserted referencing the transaction_id, receipt_id, reason text, and timestamp.",
                "3. Original Transaction Preserved: The underlying transaction document in MongoDB is never modified, deleted, or amount-adjusted — the original confirmed amount and balance update remain immutable for audit purposes.",
                "4. Merchant Alerting: Disputed counts surface immediately in four locations — the Operational Overview KPI card (red highlight), Business Pulse disputed receipt alerts, the /app/trustloop dashboard filter, and the customer's profile page.",
                "5. Auditable Resolution: The merchant reviews the discrepancy reason, investigates the original transaction, and records a resolution_note via POST /api/v1/trustloop/receipts/{receipt_id}/resolve, creating a TRUSTLOOP_DISPUTE_RESOLVED audit log entry.",
            ]),
            ("Dispute Architecture — Technical Implementation", [
                "Disputes Collection Schema: Each document stores dispute_id, receipt_id, transaction_id, merchant_id, customer_name, reason, submitted_at, resolved_at, resolution_note, and status (OPEN/RESOLVED).",
                "MongoDB Indexes: Compound index on (merchant_id, status) enables fast filtering of open vs. resolved disputes; unique index on dispute_id prevents duplicate submissions from rapid customer taps.",
                "Rate Limiting: Dispute submissions are rate-limited per receipt token to prevent abuse — a single receipt can have at most one active dispute at any time.",
                "Immutable Audit Chain: The complete lifecycle (receipt created → disputed → resolved) produces three separate audit_log entries with distinct action types, creating a tamper-evident chronological trail.",
                "Resolution Does Not Edit Amounts: Resolving a dispute records the merchant's explanation/note but does not alter the original transaction amount, customer balance, or receipt data — corrections require a separate reversal transaction.",
                "API Access Control: Only the merchant who owns the receipt (merchant_id match) can view dispute details and submit resolutions — no other merchant or unauthenticated user can access dispute records.",
            ]),
            ("Real-World Dispute Scenarios", [
                "Amount Mismatch: Customer remembers paying ₹200 but the receipt shows ₹150 repayment — the merchant checks the voice transcript, confirms the recorded amount, and resolves with 'Voice recording confirms ₹150 repayment on Nov 25'.",
                "Wrong Customer: Receipt was accidentally attributed to 'Ravi' instead of 'Raju' — the merchant resolves the dispute, reverses the original transaction, and re-records it under the correct customer name.",
                "Duplicate Entry: Customer received two receipts for the same purchase — the merchant confirms the duplicate, reverses one transaction, and revokes the duplicate receipt link.",
                "Date Confusion: Customer disputes a receipt date — the merchant shows the audit log timestamp proving the exact moment of voice confirmation and database persistence.",
            ]),
        ],
        "takeaway": "Disputes become structured, auditable conversations rather than verbal arguments — protecting both merchant reputation and customer trust.",
    },
    {
        "kicker": "12 · SMART KHATA RECONCILIATION",
        "title": "Customer-Wise Balance & Acknowledgement Accountability",
        "intro": (
            "Inside /app/trustloop, the Smart Khata Reconciliation table gives merchants a complete per-customer "
            "breakdown combining financial totals with TrustLoop verification counts. This unified view answers "
            "both 'How much does each customer owe?' and 'Have they verified their records?'"
        ),
        "sections": [
            ("Per-Customer Reconciliation Metrics", [
                "Total Credit: Sum of all confirmed credit transactions for the customer across the entire merchant relationship history — no time filtering, complete lifetime total.",
                "Total Repaid: Sum of all confirmed repayments recorded for the customer — including partial repayments of ₹50, ₹100, etc. that add up over time.",
                "Outstanding Balance: Authoritative balance (Total Credit - Total Repaid) computed from stored MongoDB records with atomic consistency — this is the single source of truth for 'How much does X owe?'.",
                "Acknowledged Count: Number of TrustLoop receipts confirmed as accurate by the customer — a high count indicates strong bilateral trust and reduces dispute risk.",
                "Pending Acknowledgement Count: Active receipts sent to the customer but not yet reviewed — high pending counts suggest the merchant should follow up or remind the customer to verify.",
                "Disputed Count: Receipts flagged by the customer with a discrepancy — requiring merchant attention and resolution via the dispute handling workflow described on Page 11.",
            ]),
            ("Reconciliation Dashboard UI Features", [
                "Sortable Columns: Click any column header (Outstanding Balance, Acknowledged, Disputed) to sort customers by that metric — quickly find highest debtors or most-disputed accounts.",
                "Customer Quick Links: Each row links directly to the customer's full profile (/app/customers/[id]) for detailed transaction history and direct credit/repayment actions.",
                "Status Badge Indicators: Color-coded badges (green for Acknowledged, amber for Pending, red for Disputed) provide at-a-glance reconciliation health across all customers.",
                "Empty State Guidance: If no customers have TrustLoop receipts yet, the dashboard displays helpful guidance on how the first confirmed transaction automatically generates a receipt.",
                "Real-Time Updates: The reconciliation table refreshes after every transaction confirmation, receipt acknowledgement, or dispute submission — merchants always see current data.",
                "Export-Ready Data: Reconciliation metrics contribute to the CSV export (/api/v1/reports/export.csv) for external accounting or backup purposes.",
            ]),
            ("Accounting Accuracy Rules & Invariants", [
                "Balance Independence: Valid confirmed transactions are NEVER excluded from a customer's outstanding balance merely because a receipt is still awaiting acknowledgement — financial accuracy is decoupled from verification status.",
                "Reversal Transparency: Reversed transactions reduce the customer's total credit or total repaid accordingly, and the reversed receipt is marked as revoked — the reversal itself appears in the audit trail.",
                "Zero-Balance Persistence: Customers who have fully repaid (outstanding_balance = 0) remain in the reconciliation table with their historical totals and acknowledgement counts — settled accounts are not deleted.",
                "Multi-Transaction Receipts: Each confirmed transaction generates exactly one receipt — there is no batching or combining of multiple transactions into a single receipt, ensuring per-entry verification granularity.",
            ]),
        ],
        "takeaway": "Merchants see both exact rupee balances and verification health for every customer in one unified reconciliation table.",
    },
    {
        "kicker": "13 · BOLIKHATA BUSINESS PULSE",
        "title": "Explainable Financial Intelligence Backed by Real Data",
        "intro": (
            "Small shopkeepers do not need complex BI dashboards, pivot tables, or speculative AI credit scores. "
            "BoliKhata Business Pulse computes deterministic, plain-language insights directly from confirmed "
            "MongoDB transactions — every insight card cites its exact supporting metric."
        ),
        "sections": [
            ("Deterministic Insight Engine (GET /api/v1/reports/pulse)", [
                "Pending Receivables Summary: Reports total outstanding rupees across all pending customers, identifies the highest-balance customer by name and amount, and counts total customers with pending balances — giving a complete receivables snapshot.",
                "Today's Net Balance Movement: Surfaces insights such as 'Ravi's outstanding balance increased by ₹500 today' from today's confirmed net delta (credit minus repayment per customer) — highlighting which accounts grew or shrank.",
                "Repayment Momentum: Compares today's total collected repayments against yesterday's total repayments and highlights positive trends ('Collections up 25% vs. yesterday') or warnings ('No repayments collected today').",
                "Duplicate Candidate Detection: Scans recent non-reversed transactions and flags pairs with matching customer name, transaction type, and amount within 15 minutes — preventing accidental double-entries that cause balance inflation.",
                "Disputed Receipt Alerts: Highlights open TrustLoop disputes needing merchant review, displaying customer name, disputed amount, and dispute reason — ensuring disputes are resolved promptly before they damage relationships.",
                "Weekly Summary Trends: Compares this week's total credit, total repayment, and transaction count against last week — providing simple trend direction (up/down/flat) without complex charts or jargon.",
            ]),
            ("Strict Anti-Hallucination Policy", [
                "Every Business Pulse card includes its supporting_metric field (e.g., 'total_outstanding_rupees: 2550') and explanation field derived from actual MongoDB aggregation results — zero fabricated predictions or unvalidated AI scores.",
                "No Speculative Credit Scoring: BoliKhata AI does not compute or display customer 'credit scores', 'risk ratings', or 'payment probability' — only factual historical data is presented.",
                "No External Data Blending: Insights are computed exclusively from the merchant's own transaction records — no third-party data, no industry benchmarks, no comparative analytics that could mislead.",
                "Transparent Source Attribution: Every insight card can be verified by the merchant by cross-referencing with the transaction history (/app/transactions) and customer profiles (/app/customers) — full auditability.",
            ]),
            ("Business Pulse UI & Interaction Design", [
                "Card-Based Layout: Each insight renders as a distinct card with an icon, title, primary metric, explanation, and optional action button — merchants scan insights in 10-15 seconds during morning shop opening.",
                "Priority Ordering: Critical insights (high outstanding balances, disputes) appear first; informational insights (repayment trends, weekly comparisons) follow — attention is directed to what needs action.",
                "Refresh on Visit: Business Pulse fetches fresh data via GET /api/v1/reports/pulse every time the merchant visits /app/reports — no stale cached data, no manual refresh needed.",
                "Empty State Handling: New merchants with zero transactions see encouraging guidance ('Record your first transaction to unlock Business Pulse insights') instead of empty cards or error states.",
                "Mobile-Optimized Cards: Insight cards stack vertically on mobile with 16px padding and readable 14px body text — designed for quick scanning on 5.5-6.7 inch Android screens.",
                "Action Integration: 'View Customer' and 'Resolve Dispute' buttons on relevant cards link directly to the appropriate dashboard section — insights lead to immediate action, not dead-end reports.",
            ]),
        ],
        "takeaway": "Every Business Pulse insight is transparent, auditable, and 100% grounded in stored transactions — zero hallucination, zero speculation.",
    },
    {
        "kicker": "14 · INTELLIGENT TRANSACTION SAFETY",
        "title": "Deterministic Guardrails & Concurrent Atomicity",
        "intro": (
            "Voice interfaces introduce real-world risks such as double-taps, background noise, repeated phrases, "
            "and concurrent multi-device access. BoliKhata AI protects ledger accuracy at both the preview and "
            "persistence layers through ten verified safety mechanisms."
        ),
        "sections": [
            ("Ten-Point Financial Safety Layer", [
                "1. Explicit Confirmation: Speech recognition and NLU parsing never trigger a database write on their own — the merchant must review and click Confirm & Save after inspecting the preview card.",
                "2. Idempotency Keys: Every confirm request carries a unique UUID idempotency_key indexed uniquely per merchant — if a network retry or double-click re-sends the same request, MongoDB's unique index rejects the duplicate silently.",
                "3. Duplicate Preview Warning: The preview endpoint checks the last 10 minutes of transactions for identical customer/type/amount combinations and displays an amber warning — but does not block legitimate repeated transactions.",
                "4. Positive Amount Enforcement: Pydantic v2 validators and MongoDB $jsonSchema reject zero or negative amounts at both API and database layers — it is impossible to record ₹0 or ₹-500 through any code path.",
                "5. Atomic Credit & Repayment Updates: Customer balance fields (total_credit, total_repaid, outstanding_balance) update atomically via MongoDB $inc with $gte guards — concurrent requests cannot create race conditions or negative balances.",
                "6. Concurrency Safety: Verified under concurrent repayment tests where multiple simultaneous repayments against the same customer's balance are executed — final balance is always mathematically consistent, never negative.",
                "7. Unknown Customer Guard: Repayments for unknown customer names are rejected with a clear error ('Customer not found'); new credit entries prompt 'Create customer first?' — no orphan transactions against nonexistent accounts.",
                "8. Immutable Audit Logs: Every registration, login, transaction, reversal, receipt creation, acknowledgement, dispute, and resolution writes to the audit_logs collection — complete tamper-evident event history.",
                "9. Over-Repayment Prevention: If a repayment amount exceeds the customer's current outstanding_balance, the backend returns a 400 error with the exact outstanding amount — the merchant sees how much can actually be repaid.",
                "10. Reversal-Not-Deletion: Incorrect transactions are corrected via offsetting reversal transactions (POST /api/v1/transactions/{id}/reverse) rather than deletion — the original entry and reversal both appear in the audit trail.",
            ]),
            ("Database-Level Integrity Enforcement", [
                "MongoDB $jsonSchema Validators: Collections enforce required fields, type constraints, and enum values at the database engine level — even raw pymongo inserts that bypass the API layer cannot violate schema rules.",
                "Compound Unique Indexes: (merchant_id, normalized_name) on customers, (merchant_id, idempotency_key) on transactions, unique receipt_token on receipts — all prevent data duplication at the storage layer.",
                "TTL Indexes: Session documents have a TTL index on expires_at — expired JWT refresh tokens are automatically cleaned up by MongoDB's background TTL monitor without application-level cron jobs.",
                "Atomic $inc with $gte: Repayment updates use db.customers.update_one({outstanding_balance: {$gte: amount}}, {$inc: {outstanding_balance: -amount}}) — the update fails atomically if the balance would go negative.",
                "Tenant Isolation: Every query in every repository method includes merchant_id = current_user.user_id as a mandatory filter — there is no code path that returns data across merchant boundaries.",
                "Atlas Compatibility: The startup script gracefully catches OperationFailure for collMod commands that Atlas readWrite users cannot execute — schema validation is enforced on collection creation instead.",
            ]),
        ],
        "takeaway": "Financial invariants are enforced by FastAPI validation, MongoDB atomic operations, and database schema rules — never left to client state or AI guesses.",
    },
    {
        "kicker": "15 · CUSTOMER MANAGEMENT & LEDGER PROFILES",
        "title": "Complete Digital Khata Per Customer",
        "intro": (
            "Every customer in BoliKhata AI has a dedicated profile and ledger view accessible from the Operational "
            "Overview, Customer Directory (/app/customers), or Voice Assistant. Customer management is designed "
            "for fast counter operations with minimal taps and maximum clarity."
        ),
        "sections": [
            ("Implemented Customer Capabilities", [
                "Create & Edit Customers: Add customers with name and optional phone number via clean modal forms; edit details (rename, update phone) without affecting transaction history or outstanding balances.",
                "Normalized Case-Insensitive Matching: normalized_name index (lowercased, whitespace-trimmed) enables instant search and voice name matching — 'ravi', 'Ravi', 'RAVI' all match the same customer record.",
                "Customer Profile (/app/customers/[id]): Displays Total Credit, Total Repaid, Outstanding Balance (the definitive 'How much do they owe?' answer), and full chronological transaction history with timestamps.",
                "Quick Credit & Repayment Actions: Log credit or repayment directly from the customer's profile page with server-side preview validation — fewer navigation steps than returning to the voice assistant.",
                "Integrated Reminder Drafts: Prepare and review payment reminder drafts directly for customers with pending balances — the draft uses the customer's actual outstanding amount, not a template placeholder.",
                "Voice-Created Customers: When a voice command references a new customer name, the system prompts 'Create new customer Ravi & Preview?' — customer creation flows naturally from voice transactions.",
            ]),
            ("Customer Directory (/app/customers) — UI Features", [
                "Searchable Customer List: Type to search across all customer names with instant filtering — useful for merchants with 50-150+ customer accounts who cannot scroll through the full list.",
                "Balance-Sorted View: Sort customers by outstanding balance (highest first) to quickly identify accounts needing follow-up or large pending receivables.",
                "Status Indicators: Visual badges show 'Outstanding' (amber, has pending balance), 'Settled' (green, zero balance), and 'New' (blue, recently created) statuses at a glance.",
                "Mobile-Optimized Cards: Each customer displays as a card with name, outstanding balance, and quick-action buttons — designed for thumb-reach interaction on 5.5-6.7 inch screens.",
                "Empty State Guidance: New merchants see a helpful prompt ('Add your first customer by voice or tap the + button') with a direct link to the voice assistant — encouraging voice-first workflow adoption.",
                "Pagination & Performance: Customer lists load with efficient MongoDB queries using skip/limit and indexed sorting — responsive even with 500+ customer records per merchant.",
            ]),
            ("Data Architecture & Tenant Security", [
                "Customer Collection Schema: Each document stores customer_id, merchant_id, name, normalized_name, phone (optional), total_credit, total_repaid, outstanding_balance, created_at, and updated_at fields.",
                "Merchant Isolation: Customers are strictly scoped by merchant_id — Merchant A's customer 'Ravi' is a completely separate document from Merchant B's customer 'Ravi', with independent balances and histories.",
                "Balance Consistency: Customer balance fields are updated only via atomic $inc operations during transaction confirmation — there is no separate 'recalculate balance' endpoint or batch job that could drift out of sync.",
                "Soft Operations: Customer deletion is not currently implemented by design — all historical transactions and receipts reference the customer, so removal would create orphaned financial records.",
            ]),
        ],
        "takeaway": "All customer records are strictly scoped by merchant_id, enabling complete tenant isolation with fast voice-driven and manual management workflows.",
    },
    {
        "kicker": "16 · CREDIT, REPAYMENT & REVERSAL WORKFLOWS",
        "title": "Accurate Accounting & Auditable Corrections",
        "intro": (
            "BoliKhata AI supports both voice-driven and manual form-driven credit and repayment workflows through "
            "the unified /app/ledger and /api/v1/transactions endpoints. Every financial operation follows the "
            "preview-confirm-audit pipeline ensuring accuracy and traceability."
        ),
        "sections": [
            ("Credit Entry Workflow", [
                "Voice Path: 'Add 500 rupees credit to Ravi' → NLU extracts intent (ADD_CREDIT), customer (Ravi), amount (500) → Preview shows Ravi's current balance + ₹500 projected → Merchant confirms → MongoDB atomic $inc updates.",
                "Manual Path: Navigate to /app/ledger or customer profile → Select customer from dropdown → Enter amount → Click Preview → Review projected balance → Click Confirm & Save — identical backend validation.",
                "New Customer Auto-Prompt: If the customer name doesn't exist, the system prompts 'Create new customer Ravi?' → On acceptance, creates the customer document and continues with the credit preview — seamless onboarding.",
                "Balance Update: Atomically increments total_credit and outstanding_balance using MongoDB $inc — both fields update in a single database operation, eliminating intermediate inconsistent states.",
                "Audit Trail: Creates a TRANSACTION_CONFIRMED audit_log entry with merchant_id, customer_id, transaction_id, type (CREDIT), amount, previous_balance, and updated_balance — full financial traceability.",
                "Receipt Generation: TrustLoop automatically creates a receipt_records document with a cryptographic token for the confirmed credit entry — ready for QR sharing with the customer.",
            ]),
            ("Repayment Entry Workflow", [
                "Voice Path: 'Ravi paid 200 rupees' → NLU extracts ADD_REPAYMENT, Ravi, 200 → Preview shows ₹800 outstanding - ₹200 = ₹600 projected → Merchant confirms → MongoDB atomic update with $gte guard.",
                "Over-Repayment Guard: If repayment amount (₹300) exceeds outstanding_balance (₹200), the backend returns HTTP 400 with message 'Repayment exceeds outstanding balance of ₹200' — no negative balances possible.",
                "Partial Repayment Support: Customers often pay ₹50 or ₹100 at a time against larger outstanding balances — BoliKhata AI handles unlimited partial repayments with correct cumulative tracking.",
                "Zero-Balance Transition: When a repayment exactly clears the outstanding balance (outstanding_balance reaches ₹0), the customer status transitions to 'Settled' — visible in both the customer list and reconciliation table.",
                "Repayment Audit: Creates a TRANSACTION_CONFIRMED audit entry identical in structure to credit entries but with type REPAYMENT — enabling filtered reporting by transaction type.",
                "Receipt for Repayments: TrustLoop generates receipts for repayments too — the customer can verify 'Yes, I paid ₹200 on November 25' just as easily as verifying credit entries.",
            ]),
            ("Transaction Reversal Workflow", [
                "Reversal Instead of Deletion: Incorrect transactions are corrected via POST /api/v1/transactions/{id}/reverse — creating an offsetting reversal transaction rather than deleting the original entry from the database.",
                "Reversal Validation: The API verifies the transaction belongs to the requesting merchant, has not already been reversed, and is a valid confirmed transaction before creating the reversal.",
                "Balance Restoration: The reversal atomically decrements total_credit and outstanding_balance (for reversed credits) or decrements total_repaid and increments outstanding_balance (for reversed repayments).",
                "Idempotency Protection: Reversal requests carry idempotency keys — if a network retry re-sends the same reversal, the duplicate is rejected cleanly without double-reversing the amount.",
                "Audit Chain: Both the original transaction and the reversal appear in the audit trail with linked transaction IDs — creating a complete, verifiable correction history.",
                "Receipt Revocation: When a transaction is reversed, its associated TrustLoop receipt is automatically marked as revoked — the customer's receipt link shows 'This receipt has been revoked' instead of the original data.",
            ]),
        ],
        "takeaway": "Immutable entries and offsetting reversals mirror real-world accounting best practices — no data is ever silently deleted or modified.",
    },
    {
        "kicker": "17 · SEARCH, FILTERS & CSV EXPORTS",
        "title": "Organizing & Exporting Shop Financial Records",
        "intro": (
            "Merchants can inspect historical activity across any time window and export clean tabular records "
            "for external accounting, tax preparation, personal backup, or sharing with business advisors. "
            "Every filtering and export operation is scoped strictly to the authenticated merchant's data."
        ),
        "sections": [
            ("Search, Filter & Reporting Tools", [
                "Transaction History (/app/transactions): Filter transactions by customer name, transaction type (CREDIT/REPAYMENT/REVERSAL), and start/end date range — with instant results from indexed MongoDB queries.",
                "Daily Summaries (/app/reports): Computes today's total credit given, total repayment received, net balance movement, and transaction count — from live MongoDB aggregation, not cached snapshots.",
                "Weekly Summaries (/app/reports): Computes trailing 7-day credit totals, repayment totals, transaction counts, and week-over-week comparison trends — giving merchants a quick business health check.",
                "One-Click CSV Export (GET /api/v1/reports/export.csv): Downloads a formatted bolikhata-ledger.csv file with columns: customer_name, transaction_type, amount, description, date, and timestamp — ready for Excel/Google Sheets.",
                "Clear Empty & Error States: Every list and report provides actionable retry buttons and clean empty-state guidance ('No transactions found for this date range — try adjusting your filters').",
                "Date Range Picker: Mobile-friendly date inputs with calendar popups for selecting custom reporting periods — from 'today' to 'last 90 days' to custom start/end dates.",
            ]),
            ("CSV Export — Technical Details", [
                "Endpoint: GET /api/v1/reports/export.csv with JWT authentication — only the authenticated merchant's transactions are included in the export.",
                "File Format: Standard UTF-8 CSV with header row, comma-separated values, and ISO 8601 timestamps — compatible with Excel, Google Sheets, LibreOffice, and any data analysis tool.",
                "Complete History: The export includes all confirmed transactions (credits, repayments, reversals) with no date filtering by default — the merchant gets their complete lifetime financial history.",
                "Content-Disposition: The API returns Content-Disposition: attachment; filename=bolikhata-ledger.csv — triggering automatic download in mobile and desktop browsers.",
                "No Sensitive Internal Data: The CSV contains only customer-facing fields (name, type, amount, description, date) — no internal IDs, merchant emails, receipt tokens, or database identifiers are exported.",
                "Size Efficiency: Even with 10,000+ transactions, the CSV file remains under 1 MB — well within email attachment limits and mobile download capabilities.",
            ]),
            ("Reporting UI Design", [
                "Dashboard Layout: Reports page (/app/reports) displays summary cards (Today's Credit, Today's Repayment, Weekly Trend) above the Business Pulse insight cards — a unified financial intelligence view.",
                "Responsive Tables: Transaction history renders as a responsive table on desktop and stacked cards on mobile — each entry shows customer, type, amount, date, and a link to the full transaction detail.",
                "Filter Persistence: Applied filters (customer, type, date range) persist during the session — merchants don't lose their filter selections when navigating between tabs.",
                "Loading States: All data-fetching operations display skeleton loaders (animated placeholder cards) rather than blank screens — providing visual feedback during Render backend cold-start latency.",
                "Error Recovery: If the backend is unreachable, the reports page displays a descriptive error with a 'Retry' button — not a cryptic 'Failed to fetch' message.",
                "Export Button Placement: The 'Download CSV' button is prominently placed at the top of the reports page with an icon — merchants don't need to search through menus or settings to find the export function.",
            ]),
        ],
        "takeaway": "Shopkeepers retain full ownership and portability of their financial history via searchable filtered views and one-click CSV export.",
    },
    {
        "kicker": "18 · SMART PAYMENT FOLLOW-UP ASSISTANT",
        "title": "Merchant-Approved Repayment Reminders",
        "intro": (
            "Following up on overdue udhaar is sensitive in neighborhood commerce where merchant-customer relationships "
            "span years or even generations. BoliKhata AI assists merchants by drafting polite, fact-based reminders "
            "from real balances while keeping all communication strictly under merchant control."
        ),
        "sections": [
            ("Reminder Workflow & Honest Channel Controls", [
                "Draft Generation (POST /api/v1/reminders/draft): Creates a polite, professional reminder message using the customer's actual outstanding balance from MongoDB — not a template placeholder, the real ₹ amount.",
                "Personalized Content: Each draft addresses the customer by name, references the specific outstanding amount, and uses respectful Indian business language — 'Dear Ravi, this is a friendly reminder that your outstanding balance is ₹800.'",
                "Explicit Merchant Approval (POST /api/v1/reminders/{id}/approve): Reminders remain in PENDING status until the merchant reviews, optionally edits, and approves — no automated sending without human authorization.",
                "Reminder History: Every draft, approval, and delivery attempt is persisted in the notification_records collection per customer and merchant — providing full traceability of follow-up activities.",
                "Honest Delivery Guarantee: BoliKhata AI never claims automatic WhatsApp/SMS delivery when external messaging provider credentials are not configured — the merchant is told to copy and send manually.",
                "Manual Copy-Send Workflow: After approving a reminder, the merchant can copy the message text and paste it into WhatsApp, SMS, or any messaging app — BoliKhata AI doesn't pretend to have integrations it doesn't have.",
            ]),
            ("Reminder Design Philosophy", [
                "Respect Over Automation: In Indian neighborhood commerce, an aggressive automated reminder can damage a 10-year customer relationship — BoliKhata AI drafts suggestions, never sends autonomously.",
                "Fact-Based Messaging: Reminders cite exact outstanding amounts from the database, not vague 'you owe us money' messages — specificity builds credibility and reduces defensive reactions.",
                "Cultural Sensitivity: Draft language uses respectful forms ('humble reminder', 'at your convenience', 'kindly') appropriate for Indian business communication norms.",
                "Timing Control: The merchant decides when to send — during appropriate business hours, not at midnight or during festivals when a payment reminder would be culturally inappropriate.",
                "Frequency Awareness: Reminder history shows when the last reminder was sent for each customer — merchants avoid annoying repeat reminders for small amounts.",
                "Integration Readiness: The reminder architecture is designed to plug in WhatsApp Business API, Twilio SMS, or other messaging providers when the merchant configures credentials — zero code changes needed.",
            ]),
            ("Technical Implementation", [
                "Notification Records Schema: Each document stores reminder_id, merchant_id, customer_id, customer_name, outstanding_amount, message_text, status (DRAFT/PENDING/APPROVED/SENT), created_at, and approved_at.",
                "MongoDB Indexes: Compound index on (merchant_id, customer_id, status) enables fast lookup of pending reminders per customer — merchants see reminder status alongside customer balances.",
                "Audit Integration: Reminder approvals write to audit_logs with action type REMINDER_APPROVED — maintaining the complete activity trail alongside financial transactions.",
                "API Rate Limiting: Reminder draft generation is rate-limited to prevent abuse — merchants cannot generate hundreds of reminder drafts in rapid succession.",
            ]),
        ],
        "takeaway": "Automation prepares the fact-based draft; the merchant always decides when, how, and whether to follow up — respecting neighborhood relationships.",
    },
    {
        "kicker": "19 · AUTHENTICATION & MERCHANT ISOLATION",
        "title": "JWT Security, Password Hashing & Tenant Boundaries",
        "intro": (
            "Every merchant account operates inside a strictly isolated workspace backed by industry-standard "
            "authentication and database-level ownership filtering. Security is not an afterthought — it is "
            "embedded in every query, every endpoint, and every database operation."
        ),
        "sections": [
            ("Implemented Security Controls", [
                "Registration & Onboarding: Validates name (required), email (unique, validated format), password (min 8 chars), optional business_name, and preferred_language; hashes passwords with bcrypt (12 rounds) before storage.",
                "JWT Access & Refresh Tokens: Short-lived access tokens (30-minute expiry) paired with hashed refresh tokens (7-day expiry) stored in the sessions collection — balancing security with user convenience.",
                "Session Revocation: Logout (POST /api/v1/auth/logout) revokes the active refresh token in MongoDB; expired tokens are rejected automatically on validation — no dangling sessions.",
                "Strict Tenant Isolation: Every customer, transaction, receipt, dispute, reminder, and report query filters by merchant_id = current_user.user_id — there is zero possibility of cross-tenant data access.",
                "Production Hardening: Swagger/OpenAPI docs disabled when APP_ENV=production; CORS origins normalized (trailing slashes stripped) and enforced; rate limiting on auth endpoints.",
                "Password Security: bcrypt with 12 salt rounds ensures passwords cannot be reversed even if the database is compromised — industry standard for financial applications.",
            ]),
            ("Authentication Flow — Technical Implementation", [
                "Registration (POST /api/v1/auth/register): Validates input → checks email uniqueness → hashes password with bcrypt → creates user document → creates session with refresh token → returns JWT access token.",
                "Login (POST /api/v1/auth/login): Validates email/password → bcrypt.checkpw() comparison → creates new session → returns JWT access token and hashed refresh token — previous sessions remain valid until expiry.",
                "Token Refresh (POST /api/v1/auth/refresh): Validates refresh token → checks session existence and expiry in MongoDB → issues new access token without requiring re-login — seamless background token renewal.",
                "Demo Login (POST /api/v1/auth/demo): Rate-limited (30 req/min/IP) → creates or reuses demo merchant account → seeds 5 demo customers with realistic balances → returns JWT access token with is_demo=true flag.",
                "Middleware: FastAPI dependency injection extracts JWT from Authorization header → validates signature and expiry → resolves merchant_id → injects current_user into every protected route handler.",
                "Error Responses: Authentication failures return specific error messages ('Invalid email or password', 'Session expired — please log in again', 'Account not found') — not generic 401 responses.",
            ]),
            ("Security Architecture Diagram (Textual)", [
                "Client Browser → HTTPS (Vercel SSL) → Vercel CDN → Next.js Frontend → authFetch() with JWT Bearer → HTTPS → Render Backend → FastAPI JWT Middleware → MongoDB (merchant_id filter) → Response.",
                "Refresh Flow: Access token expired → authFetch interceptor → POST /auth/refresh with hashed refresh token → New access token → Retry original request — transparent to the user.",
                "Demo Isolation: Demo merchant (is_demo=true) has completely separate customer and transaction records — demo actions never touch real merchant data, and demo reset only affects demo tenant.",
                "CORS Policy: Only VERCEL_URL origin is allowed in production CORS configuration — direct API access from unauthorized origins is blocked at the HTTP middleware layer.",
            ]),
        ],
        "takeaway": "No merchant can ever view, modify, or infer another shopkeeper's customers, transactions, or balances — tenant isolation is enforced at every layer.",
    },
    {
        "kicker": "20 · JUDGE DEMO ACCESS & GUIDED WALKTHROUGH",
        "title": "Zero-Friction Hackathon Evaluation in One Click",
        "intro": (
            "Hackathon judges should be able to evaluate the live voice-to-MongoDB workflow in seconds without "
            "completing a lengthy signup form, while never touching real merchant accounts. BoliKhata AI provides "
            "a dedicated, realistic, and safely isolated demo environment."
        ),
        "sections": [
            ("Dedicated Demo Architecture (POST /api/v1/auth/demo)", [
                "One-Click Entry: 'Explore Live Demo' buttons prominently placed on the Landing Page hero, Navbar, Footer, and Login/Signup screen — judges don't need to search for the demo access point.",
                "Realistic MongoDB Seed: Idempotently seeds 5 demo customers with realistic kirana credit scenarios — Ravi (₹1,000 credit - ₹200 repaid = ₹800 due), Kumar (₹650), Priya (₹300), Suresh (₹0 settled), Meena (₹350).",
                "Persistent DEMO MODE Banner: A clearly visible banner labels the workspace as 'Demo Mode — Sample Data' across every authenticated route — judges always know they are in the demo environment.",
                "4-Step Guided Judge Walkthrough: A dismissible welcome card guides judges through the core workflow — Step 1: Voice Credit, Step 2: Confirm & Receipt, Step 3: Check Ledger, Step 4: Record Repayment.",
                "Safe Reset Demo Data (POST /api/v1/auth/demo/reset): Restricted strictly to is_demo == true sessions (403 Forbidden for real merchants); resets only demo tenant records after confirmation — real merchant data is untouched.",
                "Rate Limiting: Demo login is rate-limited to 30 requests per minute per IP address — preventing abuse while allowing multiple judges to access simultaneously.",
            ]),
            ("Judge Evaluation Guide — What to Test", [
                "Voice-to-Ledger Pipeline: Speak 'Add 500 rupees credit to Ravi' → verify preview shows ₹800 → ₹1,300 → confirm → check the transaction appears in the ledger with correct timestamp and amount.",
                "TrustLoop Verification: After confirming a transaction, copy the QR receipt link → open in a new tab → verify the public receipt shows correct details → click 'Acknowledge Record' → return to /app/trustloop and see status change.",
                "Voice Queries: Ask 'How much does Ravi owe?' → verify the spoken and displayed answer matches the actual MongoDB balance → try 'Who owes me the most?' → verify highest balance customer is highlighted.",
                "Business Pulse: Visit /app/reports → verify insights reflect actual transaction data → check that duplicate warnings appear if you record two identical transactions within 10 minutes.",
                "Customer Management: Visit /app/customers → search for 'Ravi' → open profile → verify balance matches → record a repayment from the profile page → verify balance updates atomically.",
                "CSV Export: Click 'Download CSV' on the reports page → open the downloaded file → verify all demo transactions appear with correct customer names, amounts, types, and dates.",
            ]),
            ("Demo Data & Scenario Details", [
                "Ravi: Total credit ₹1,000, total repaid ₹200, outstanding ₹800 — represents a typical regular customer with partial repayment history. Test: Add more credit, record repayment, check balance.",
                "Kumar: Total credit ₹650, total repaid ₹0, outstanding ₹650 — represents a customer with no repayments yet. Test: Record first repayment, verify balance decreases, check TrustLoop receipt.",
                "Priya: Total credit ₹300, total repaid ₹0, outstanding ₹300 — represents a moderate-balance customer. Test: Try over-repayment (₹500), verify rejection with clear error message.",
                "Suresh: Total credit ₹500, total repaid ₹500, outstanding ₹0 — represents a fully settled customer. Test: Verify 'Settled' status badge, try adding new credit, verify balance starts fresh.",
                "Meena: Total credit ₹350, total repaid ₹0, outstanding ₹350 — represents a standard pending account. Test: Use voice query 'Who owes me money?' and verify Meena appears in the pending list.",
            ]),
        ],
        "takeaway": "Judges test real FastAPI + MongoDB persistence in one click with zero risk to real accounts — a complete evaluation experience in under 3 minutes.",
    },
    {
        "kicker": "21 · FRONTEND ARCHITECTURE & DESIGN SYSTEM",
        "title": "Next.js 16 App Router & Cohesive Fintech UI",
        "intro": (
            "The frontend is built as a fast, modular TypeScript application with a unified design system across "
            "both the public product website and the authenticated merchant workspace. Every component, color, "
            "spacing, and animation follows a consistent design language."
        ),
        "sections": [
            ("Frontend Architecture Highlights", [
                "Framework: Next.js 16.4.6 (App Router with Turbopack), React 19.3.0, TypeScript 5 (strict mode), Tailwind CSS v4 — latest stable versions of every dependency for performance and developer experience.",
                "Motion & Iconography: Framer Motion for all entrance animations, hover effects, and page transitions (respecting prefers-reduced-motion preferences); Lucide React for consistent, pixel-perfect icons across 30+ routes.",
                "Reusable UI Primitives: Button (5 variants), Badge (4 styles), Card, DataTable (sortable, filterable), Dropdown, Input (with validation), Modal, PageHeader, Toast (success/error/info), LoadingState, EmptyState, ErrorState.",
                "Public Website (/): Crisp white/indigo hero with angled smartphone mockup, 3 alternating editorial photo bands, 16-feature grid, 6-step pipeline, TrustLoop showcase, Business Pulse preview, interactive voice demo, Neo-fintech FAQ, animated footer.",
                "Auth & Workspace (/auth, /onboarding, /app/*, /receipt/[token]): 30 built routes with unified API client (authFetch) and automatic token refresh — seamless session management across all workspace pages.",
                "Component Architecture: Atomic design methodology — atoms (Button, Badge, Input), molecules (FormField, KPICard, TransactionRow), organisms (VoiceAssistant, CustomerList, TrustLoopDashboard), templates (WorkspaceShell, PublicLayout).",
            ]),
            ("Design System — Visual Language", [
                "Color Palette: Navy (#0B1F3A) for headings, Indigo (#4F46E5) for accents, Blue (#2563EB) for links/CTAs, Emerald (#059669) for success states, Amber (#D97706) for warnings, Red (#DC2626) for errors.",
                "Typography: System font stack (Inter, -apple-system, Segoe UI) with 7 size/weight combinations — 48px bold hero, 24px semibold section heads, 16px regular body, 14px medium labels, 12px light captions.",
                "Spacing: 8px grid system with consistent padding (16px mobile, 24px tablet, 32px desktop) and 16px component gaps — no arbitrary spacing values, everything aligns to the grid.",
                "Border Radius: 8px for cards and inputs, 12px for modals and large cards, 24px for buttons and badges, full-round for avatars and status dots — consistent rounding language across all elements.",
                "Shadows: Three elevation levels — sm (subtle card lift), md (dropdown/modal), lg (floating action button) — using consistent rgba(0,0,0,0.1) with varying spread.",
                "Dark Mode Readiness: Color tokens are defined as CSS custom properties — dark mode palette can be added by overriding variables without touching component code.",
            ]),
            ("Performance & Accessibility", [
                "Turbopack Build: Next.js 16's Turbopack compiles 30 routes in under 30 seconds — fast development iteration and production builds.",
                "Code Splitting: App Router automatically code-splits per route — the landing page doesn't load workspace JavaScript, and vice versa, keeping initial bundles small.",
                "Image Optimization: Next.js Image component with automatic WebP conversion, lazy loading, and responsive srcset — optimized for mobile data connections.",
                "Keyboard Navigation: All interactive elements (buttons, links, inputs, accordion items) are keyboard-accessible with visible focus rings — supporting merchants who use physical keyboards.",
                "Screen Reader Labels: ARIA labels on icon buttons, form fields, and status indicators — basic screen reader compatibility for assistive technology users.",
                "Reduced Motion: Framer Motion animations check prefers-reduced-motion and fall back to instant transitions — respecting system accessibility preferences.",
            ]),
        ],
        "takeaway": "Clean separation between public marketing/demo routes and the authenticated merchant workspace, with a cohesive design system ensuring consistency.",
    },
    {
        "kicker": "22 · MOBILE-FIRST EXPERIENCE & PWA",
        "title": "Designed for One-Handed Use on Android Smartphones",
        "intro": (
            "Most Indian small merchants manage their business from mid-range Android smartphones (₹7,000-₹15,000) "
            "rather than laptops or desktops. Every authenticated screen is optimized for mobile viewports "
            "(320px to 430px) and fast thumb-reach touch interaction."
        ),
        "sections": [
            ("Mobile & Progressive Web App Capabilities", [
                "Installable PWA: Configured with manifest.webmanifest, 192px and 512px icons, theme color (#0B1F3A), background color (#FFFFFF), and service worker (public/sw.js) — enables 'Add to Home Screen' installation in Chrome/Edge.",
                "Mobile Bottom Navigation: 5-tab bottom bar (Home, Customers, Ledger, History, More drawer) with safe-area padding for iPhone notches and Android gesture bars — primary navigation always within thumb reach.",
                "44px+ Touch Targets: Large central microphone button (56px), accessible form inputs (48px height), action buttons (44px minimum), and generous tap spacing — exceeding WCAG 2.5.5 recommendations.",
                "Offline Fallback Page (/offline): Displays a clear notice ('You appear to be offline. BoliKhata AI requires internet for voice recognition and data sync.') instead of a broken browser error page.",
                "Editable Transcript & Typed Fallback: After speech recognition, the full transcript appears in an editable text area — merchants can correct misheard words or type entire commands in noisy market environments.",
                "Viewport Optimization: Meta viewport with width=device-width, initial-scale=1, maximum-scale=5 — allows zoom for readability while preventing accidental zoom during voice button taps.",
            ]),
            ("Mobile UI Optimization Details", [
                "Responsive Breakpoints: 320px (small phones), 375px (iPhone SE/13 mini), 390px (iPhone 14), 412px (Pixel/Samsung), 768px (tablet), 1024px (desktop) — every layout tested across common Indian device widths.",
                "No Horizontal Overflow: Every screen is verified to have zero horizontal scrolling on mobile — tables wrap to cards, long text truncates with ellipsis, and images scale proportionally.",
                "Bottom Sheet Modals: Transaction preview, customer creation, and confirmation dialogs render as bottom sheets on mobile (sliding up from the bottom) — matching native Android interaction patterns.",
                "Pull-to-Refresh: Transaction history and customer lists support pull-to-refresh gesture — a familiar mobile pattern that lets merchants quickly check for updated data.",
                "Toast Notifications: Success/error toasts appear at the top of the screen with auto-dismiss (3 seconds for success, 5 seconds for errors) — non-blocking feedback that doesn't cover the voice button.",
                "Safe Area Insets: CSS env(safe-area-inset-bottom) ensures the bottom navigation bar doesn't overlap with Android gesture bars or iPhone home indicators.",
            ]),
            ("PWA Service Worker & Caching Strategy", [
                "Cache-First for Static Assets: CSS, JavaScript bundles, fonts, and images are cached on first visit — subsequent loads are instant even on slow 3G connections.",
                "Network-First for API Calls: All backend API requests (transactions, customers, reports) always fetch fresh data from the network — no stale cached financial data is ever displayed.",
                "Offline Detection: The service worker intercepts failed network requests and returns the offline fallback page — the merchant sees a clear message instead of a browser error.",
                "Background Sync Readiness: The service worker architecture supports future addition of background sync for offline transaction queueing — planned for post-hackathon release.",
                "Update Notification: When a new version of the PWA is available, the service worker notifies the user with a 'New version available — refresh to update' banner — ensuring merchants always run the latest code.",
                "Storage Quota: PWA cache uses less than 5 MB of device storage — negligible on even entry-level Android devices with 32 GB storage.",
            ]),
        ],
        "takeaway": "Merchants get an app-like mobile experience directly from the browser without app store friction, with optimized touch targets and offline resilience.",
    },
    {
        "kicker": "23 · BACKEND ARCHITECTURE (FASTAPI)",
        "title": "Layered Router-Service-Repository Design",
        "intro": (
            "The Python 3.13 FastAPI backend enforces strict separation of concerns so speech parsing, business "
            "validation, financial math, and MongoDB persistence remain clean, testable, and independently "
            "maintainable. The architecture follows enterprise-grade patterns scaled down for startup agility."
        ),
        "sections": [
            ("Modular Backend Structure (/api/v1/*)", [
                "API Routers (9 modules): auth.py (register, login, logout, refresh, demo), customers.py (CRUD, search), transactions.py (preview, confirm, reverse), ledger.py (filtered history), voice.py (interpret), reports.py (pulse, summaries, CSV export), reminders.py (draft, approve), trustloop.py (receipts, public, dispute, resolve), health.py (liveness, readiness).",
                "Service Layer (7 classes): auth_service.py (JWT, bcrypt, sessions), demo_service.py (seed data, reset), transaction_service.py (preview, confirm, reverse, duplicate check), voice_service.py (NLU parsing), trustloop_service.py (receipts, acknowledgement, disputes), pulse_service.py (Business Pulse insights), report_service.py (summaries, CSV).",
                "Repository Layer (3 modules): customer_repo.py (create, find, update, search, balance operations), transaction_repo.py (insert, query, filter, aggregate), audit_repo.py (write audit logs) — all encapsulating PyMongo Motor async queries.",
                "Health & Readiness Probes: GET /health (process liveness check, returns 200 immediately) and GET /ready (live MongoDB ping verification, returns 200 only when database connection is active).",
                "Structured Logging & Exception Handlers: Request-ID middleware assigns a unique ID to every request; global exception handlers return standardized JSON error responses with error codes and human-readable messages.",
                "CORS Configuration: Dynamic CORS middleware reads allowed origins from CORS_ORIGINS env var, normalizes trailing slashes, and enforces strict origin matching — only the Vercel frontend URL is allowed in production.",
            ]),
            ("Dependency Injection & Configuration", [
                "FastAPI Depends(): All route handlers use dependency injection for database connections (get_db), current user (get_current_user), and service instances — enabling clean unit testing with mock dependencies.",
                "Pydantic Settings: Application configuration (MONGODB_URI, JWT_SECRET, CORS_ORIGINS, APP_ENV) loaded from environment variables via Pydantic BaseSettings — with validation and default values.",
                "Motor Async MongoDB: All database operations use Motor's async driver — non-blocking I/O ensures the FastAPI event loop handles concurrent requests efficiently even on a single Render instance.",
                "Startup & Shutdown Events: Database connection pool is initialized on application startup and gracefully closed on shutdown — no connection leaks, no orphaned cursors.",
                "Middleware Stack: Request logging → CORS → JWT validation → route handler → response serialization → error handling — each layer operates independently and can be tested in isolation.",
                "Environment Modes: APP_ENV=development enables Swagger docs, verbose logging, and local CORS; APP_ENV=production disables docs, minimizes logging, and enforces strict CORS — same codebase, different security postures.",
            ]),
            ("API Design & Documentation", [
                "RESTful Conventions: GET for reads, POST for creates/actions, PUT for updates, DELETE for removals — consistent HTTP method semantics across all 25+ endpoints.",
                "Pydantic v2 Request/Response Models: Every endpoint has typed request and response schemas with validation — invalid inputs are rejected with 422 Unprocessable Entity and field-level error messages.",
                "Consistent Error Format: All errors return {detail: string, error_code: string} JSON — frontend safeFetch wrapper handles these uniformly without per-endpoint error parsing.",
                "Pagination: List endpoints support skip/limit query parameters with sensible defaults (skip=0, limit=50) — preventing unbounded queries that could overwhelm the database.",
                "Response Envelopes: List responses include items (array), total (count), and pagination metadata — frontend knows exactly how many records exist and can implement pagination controls.",
                "OpenAPI Schema: Full auto-generated OpenAPI 3.0 schema available at /docs (development only) — enabling API exploration, testing, and client SDK generation.",
            ]),
        ],
        "takeaway": "Clean layered architecture makes every endpoint deterministic, auditable, and easy to maintain — with enterprise patterns scaled for startup agility.",
    },
    {
        "kicker": "24 · DATABASE ARCHITECTURE (MONGODB)",
        "title": "Schema Validation, Indexes & Atomic Operations",
        "intro": (
            "MongoDB stores all merchant, customer, transaction, receipt, dispute, and audit records using strict "
            "JSON Schema validators and compound indexes tuned for tenant-isolated queries. The schema design "
            "prioritizes financial accuracy, concurrent safety, and query performance."
        ),
        "sections": [
            ("Collections & Integrity Strategy (8 Collections)", [
                "users: Stores merchant accounts with user_id (UUID), email (unique index), name, hashed_password, business_name, preferred_language, is_demo flag, and created_at. Schema validates required fields and email format.",
                "sessions: JWT refresh tokens with session_id, user_id, hashed_token, created_at, and expires_at. TTL index on expires_at ensures MongoDB automatically deletes expired sessions without application-level cleanup.",
                "customers: Customer records with customer_id, merchant_id, name, normalized_name, phone, total_credit, total_repaid, outstanding_balance, created_at, updated_at. Compound unique index on (merchant_id, normalized_name) prevents duplicate customers per merchant.",
                "transactions: Financial entries with transaction_id, merchant_id, customer_id, type (CREDIT/REPAYMENT/REVERSAL), amount, description, idempotency_key, is_reversed, created_at. Sparse unique index on (merchant_id, idempotency_key) prevents duplicate confirmations.",
                "receipt_records: TrustLoop receipts with receipt_id, receipt_token (unique), merchant_id, transaction_id, customer_name, amount, type, previous_balance, updated_balance, status, expires_at, created_at. Unique receipt_token enables O(1) public receipt lookup.",
                "receipt_acknowledgements: Customer acknowledgement records with ack_id, receipt_id, action (ACKNOWLEDGE/DISPUTE), reason (for disputes), ip_context, created_at. Indexed by receipt_id for fast status checks.",
            ]),
            ("Additional Collections & Index Strategy", [
                "disputes: Dedicated dispute tracking with dispute_id, receipt_id, transaction_id, merchant_id, customer_name, reason, status (OPEN/RESOLVED), resolution_note, submitted_at, resolved_at. Compound index on (merchant_id, status) for fast dispute filtering.",
                "audit_logs: Immutable event history with log_id, merchant_id, action_type (30+ action types), entity_type, entity_id, metadata, created_at. Indexed by (merchant_id, action_type, created_at) for filtered audit queries.",
                "notification_records: Reminder drafts and approvals with reminder_id, merchant_id, customer_id, customer_name, outstanding_amount, message_text, status, created_at, approved_at. Indexed by (merchant_id, customer_id, status).",
                "Index Count: 15+ indexes across 8 collections — every query path used by the application has a supporting index, ensuring sub-100ms response times even with thousands of records per merchant.",
                "Atlas Compatibility: The startup script attempts collMod for schema updates but gracefully catches OperationFailure for Atlas readWrite users — schema validation is enforced on initial collection creation instead.",
                "Named Volume Persistence: Docker Compose mounts a named volume (bolikhata-mongo-data) for the MongoDB container — data persists across container restarts during local development.",
            ]),
            ("Atomic Operations & Concurrency Safety", [
                "Atomic Balance Updates: Customer balance fields update via db.customers.update_one({_id: customer_id, outstanding_balance: {$gte: repayment_amount}}, {$inc: {total_repaid: amount, outstanding_balance: -amount}}) — the $gte guard and $inc are executed atomically.",
                "Idempotency Key Enforcement: The (merchant_id, idempotency_key) sparse unique index ensures that if a network retry re-sends the same transaction confirmation, MongoDB raises DuplicateKeyError and the application returns the original result.",
                "Concurrent Repayment Test: Verified scenario — if Ravi has ₹800 outstanding and two simultaneous ₹500 repayments race, only one succeeds (the $gte guard rejects the second) — balance never goes negative.",
                "Write Concern: All financial writes use MongoDB's default write concern (w:1) — acknowledged by the primary node before returning success, ensuring no silent data loss.",
                "Read Concern: All financial reads use the default read concern — returning data from the primary node's latest committed state, ensuring merchants see accurate current balances.",
                "Connection Pooling: Motor's async connection pool maintains 10-100 connections (auto-scaled) to MongoDB Atlas — handling concurrent API requests without connection exhaustion or timeout errors.",
            ]),
        ],
        "takeaway": "Database-level uniqueness, TTL expiry, atomic $inc updates, and $gte guards protect financial data under concurrency — the database enforces invariants the application relies on.",
    },
    {
        "kicker": "25 · THIRD-PARTY DEPENDENCIES & RISKS",
        "title": "Voice Providers, APIs, Cost & Availability Analysis",
        "intro": (
            "A key engineering strength of BoliKhata AI is that it requires zero paid AI, LLM, or Speech API keys to "
            "run. Below is a complete, honest audit of all runtime dependencies, their costs, availability risks, "
            "and the specific mitigation strategies implemented for each."
        ),
        "sections": [
            ("Zero-Cost Voice & AI Dependencies", [
                "Browser Web Speech API (SpeechRecognition / webkitSpeechRecognition): Cost = $0 (free browser engine, processed by Chrome's cloud speech service). Risk: Requires Chrome/Edge + internet; unavailable in Firefox/most iOS WebViews; accuracy varies by microphone quality, ambient noise, and speaker accent. Mitigation: Feature detection with clear error messages, editable transcript for correction, full typed command fallback, 2.2s silence timer for reliable auto-finalization.",
                "Browser SpeechSynthesis API (TTS): Cost = $0 (free OS/browser engine). Risk: OS/device may lack dedicated regional voice packs (e.g., ta-IN Tamil, te-IN Telugu); voice quality varies by device manufacturer. Mitigation: Automatic voice fallback to available en-IN voice + full text always rendered on screen alongside spoken output.",
                "Deterministic Multilingual NLU Engine (In-House Python): Cost = $0 (zero external LLM API calls, zero per-request token costs). Risk: Limited to programmed regex patterns and code-mixed rules vs. open-ended LLM conversational abilities. Mitigation: Confidence guards (< 0.45 threshold), structured clarification prompts, editable transcript, and manual form fallback for edge cases.",
                "QR Code Generation (qrcode.react): Cost = $0 (open-source React library). Risk: None — deterministic SVG rendering with no external service dependency. Mitigation: N/A — this is a fully client-side, deterministic rendering library.",
            ]),
            ("Infrastructure & Hosting Dependencies", [
                "Vercel (Frontend Hosting): Cost = $0 Hobby tier (sufficient for hackathon + early pilot). Risk: Hobby tier has 100 GB bandwidth/month limit and no team features. Mitigation: Upgrade to Pro ($20/month) for production scale; static assets are CDN-cached, reducing bandwidth consumption.",
                "Render (Backend Hosting): Cost = $0 free tier (sufficient for hackathon + limited pilot). Risk: Free tier has 30-50 second cold-start latency after 15 minutes of inactivity; 750 hours/month compute limit. Mitigation: /ready probe endpoint for health checking; clear loading/retry states in the UI; upgrade to Starter ($7/month) for always-on hosting in production.",
                "MongoDB Atlas (Database): Cost = $0 M0 free tier (512 MB storage, shared cluster). Risk: M0 tier has connection limits (500 max), no dedicated IOPS, and no backup automation. Mitigation: Upgrade to M10 ($57/month) for production with dedicated resources, automated backups, and monitoring; current data volume is well within M0 limits.",
                "GitHub (Source Repository): Cost = $0 (public repository). Risk: None for open-source hackathon project. Mitigation: N/A — Git history provides complete code audit trail.",
            ]),
            ("Development & Build Dependencies", [
                "Python 3.13 & FastAPI 0.115+: Cost = $0 (open-source). Risk: Python version updates may introduce breaking changes. Mitigation: Pinned versions in requirements.txt; Docker container ensures consistent runtime.",
                "Next.js 16 & React 19: Cost = $0 (open-source, Vercel-maintained). Risk: Rapid major version updates may deprecate APIs. Mitigation: package-lock.json pins exact versions; Turbopack build verified on current stack.",
                "MongoDB 7 (Docker) & Motor 3.6: Cost = $0 (open-source). Risk: Driver compatibility with MongoDB server versions. Mitigation: Motor version tested against both local MongoDB 7 and Atlas managed clusters.",
                "Tailwind CSS v4, Framer Motion, Lucide React: Cost = $0 (open-source UI libraries). Risk: Minimal — mature, widely-used libraries with active maintenance. Mitigation: Pinned versions in package.json.",
                "ReportLab (PDF Generation): Cost = $0 (open-source Community Edition). Risk: None for the text-only PDF generation used in this project. Mitigation: N/A — deterministic PDF rendering with no external dependencies.",
                "Docker & Docker Compose: Cost = $0 (Docker Desktop free for small businesses). Risk: None for reproducible local development. Mitigation: docker-compose.yml tested with named volumes, health checks, and service dependencies.",
            ]),
        ],
        "takeaway": "Zero paid API dependencies eliminate variable per-transaction costs while keeping clear fallbacks for browser variance — total infrastructure cost can remain $0 through the hackathon and early pilot phase.",
    },
    {
        "kicker": "26 · CONTAINERIZATION & CLOUD INFRASTRUCTURE",
        "title": "Docker Compose, Vercel, Render & MongoDB Atlas",
        "intro": (
            "BoliKhata AI runs identically in local Docker containers for reproducible development and in split cloud "
            "production across Vercel (frontend CDN), Render (backend Docker), and MongoDB Atlas (managed database). "
            "The infrastructure is designed for zero-config developer onboarding and seamless cloud deployment."
        ),
        "sections": [
            ("Local Docker Development (docker-compose.yml)", [
                "Three-Service Architecture: docker-compose.yml orchestrates 3 services — mongo (mongo:7 image with persistent named volume bolikhata-mongo-data), backend (FastAPI Dockerfile with internal mongodb://mongo:27017/bolikhata_ai connection), and frontend (Next.js production build with NEXT_PUBLIC_API_BASE_URL=http://localhost:8000).",
                "MongoDB Container: Official mongo:7 image with named volume mount at /data/db — data persists across container restarts; no manual MongoDB installation required; health check verifies mongosh connectivity.",
                "Backend Container: Multi-stage Dockerfile — Stage 1: Python 3.13-slim base, pip install requirements.txt; Stage 2: Copy application code, expose PORT, run uvicorn with --host 0.0.0.0 — optimized for small image size.",
                "Frontend Container: Multi-stage Dockerfile — Stage 1: node:20-alpine, npm ci, npm run build; Stage 2: Copy .next standalone output, expose 3000 — production build with minimal runtime footprint.",
                "Service Dependencies: Backend depends_on mongo with health check condition; frontend depends_on backend — ensuring correct startup order and preventing connection failures during initialization.",
                "One-Command Startup: Developers run 'docker compose up -d' and the entire stack (database, backend, frontend) is running in under 60 seconds — zero manual configuration needed.",
            ]),
            ("Cloud Production Deployment", [
                f"Vercel Frontend ({VERCEL_URL}): Root directory set to BoliKhata-AI/frontend; Next.js framework preset auto-detected; NEXT_PUBLIC_API_BASE_URL environment variable points to Render backend URL; automatic SSL and CDN distribution.",
                f"Render Backend ({RENDER_READY_URL}): Docker runtime from BoliKhata-AI/backend/Dockerfile; dynamic $PORT binding via uvicorn --port $PORT; /ready health check for Render's auto-restart; strict CORS_ORIGINS set to Vercel URL only.",
                "MongoDB Atlas: Managed cloud cluster (M0 free tier) with MONGODB_MODE=atlas configuration; bolikhata_ai database created automatically; readWrite user credentials stored in Render environment variables; TLS connection enforced.",
                "Environment Variable Management: Vercel: NEXT_PUBLIC_API_BASE_URL (baked at build time — requires redeploy after changes). Render: MONGODB_URI, JWT_SECRET_KEY, APP_ENV=production, CORS_ORIGINS. Atlas: Connection string with DNS seed list.",
                "Deployment Pipeline: Push to GitHub main branch → Vercel auto-deploys frontend (< 60s build) → Render auto-deploys backend (< 120s Docker build) → Both connect to Atlas — fully automated CI/CD without manual intervention.",
                "SSL/TLS: Vercel provides automatic SSL for the frontend domain; Render provides automatic SSL for the backend domain; Atlas connections use TLS by default — all data in transit is encrypted.",
            ]),
            ("Infrastructure Monitoring & Reliability", [
                "Render Health Checks: /ready endpoint pings MongoDB Atlas and returns 200 only when the database connection is active — Render auto-restarts the container if /ready fails consecutively.",
                "Vercel Analytics: Built-in Web Vitals monitoring (LCP, FID, CLS) for the frontend — available on the Vercel dashboard without additional configuration.",
                "MongoDB Atlas Monitoring: Free tier includes basic metrics (connections, operations/sec, storage) — upgrade tiers add alerting, performance advisor, and profiler.",
                "Cold Start Mitigation: Render free tier spins down after 15 minutes of inactivity; the UI displays 'Connecting to server...' with a retry button during the 30-50s cold start — not a silent loading spinner.",
                "Error Tracking Readiness: The architecture supports adding Sentry (backend + frontend) for production error tracking — environment variables can be added without code changes.",
                "Backup Strategy: Atlas M0 does not include automated backups; upgrade to M10+ enables continuous backup with point-in-time restore — recommended for production deployment with real merchant data.",
            ]),
        ],
        "takeaway": "Portable containerization ensures judges and developers can run locally with one command or test live in the cloud — identical behavior in both environments.",
    },
    {
        "kicker": "27 · AUTOMATED TESTING & QA VERIFICATION",
        "title": "Verified Test Suite & Build Checks",
        "intro": (
            "Every critical backend invariant, voice parser rule, demo isolation boundary, TrustLoop lifecycle, "
            "and frontend production route has been verified using the repository's actual test and build commands. "
            "All results below are from actual test runs, not theoretical claims."
        ),
        "sections": [
            ("Observed Automated Verification Results", [
                "Backend Pytest Suite (pytest BoliKhata-AI/tests -v): 24 passed, 0 failed, 0 skipped — complete green suite with no flaky tests or known failures.",
                "Frontend TypeScript Compilation (npx tsc --noEmit): Passed with 0 errors — every .ts and .tsx file type-checks correctly against strict TypeScript 5 configuration.",
                "Frontend Linting (npm run lint): Passed with 0 errors and 0 warnings — ESLint with Next.js recommended rules and React Hooks rules, fully clean.",
                "Frontend Production Build (npm run build): Passed — 30/30 App Router routes built cleanly with Turbopack in under 30 seconds, all static and dynamic routes resolved.",
                "Docker Build Verification: Both backend and frontend Dockerfiles build successfully with no errors — multi-stage builds produce optimized production images.",
                "Deployment Verification: Vercel deployment succeeds with 30 routes; Render deployment succeeds with Docker runtime; Atlas connection verified via /ready endpoint returning HTTP 200.",
            ]),
            ("Backend Test Suite Breakdown (24 Tests)", [
                "Auth & Isolation Tests (6 tests): Registration validation, login flow, JWT token generation/validation, session management, merchant tenant isolation, and demo account creation.",
                "TrustLoop & Business Pulse (1 test): End-to-end receipt creation, acknowledgement, dispute submission, and Business Pulse insight generation from real transaction data.",
                "Judge Demo Access & Reset (1 test): Demo login, seed data verification, demo data reset, and 403 Forbidden enforcement for non-demo merchants attempting reset.",
                "Multilingual NLU Parser (5 tests): English credit ('Add 500 to Ravi'), English repayment ('Ravi paid 200'), English balance query ('How much does Ravi owe?'), Tamil credit ('Ravi ku 500 ruba kadan podu'), Hindi credit ('Ravi ko 500 udhaar').",
                "Transaction Engine & Concurrency (3 tests): Credit confirmation with atomic balance update, repayment with over-repayment rejection, and concurrent repayment race condition test.",
                "MongoDB Architecture (3 tests): Collection creation with schema validators, index verification (unique, compound, TTL), and Atlas compatibility (graceful collMod failure handling).",
                "Business Features & CSV (1 test): Daily/weekly summary computation, CSV export generation with correct headers and data formatting, and empty-state handling.",
                "Voice BI Queries (1 test): Balance inquiry, pending payments list, highest balance query, and cleared accounts query — all verified against seeded test data.",
                "API v1 & E2E Workflow (3 tests): Complete voice-to-ledger pipeline (speak → parse → preview → confirm → receipt), customer CRUD operations, and transaction history filtering.",
            ]),
            ("Quality Assurance Beyond Automated Tests", [
                "Manual Voice Testing: Verified with Chrome on Windows, Chrome on Android (Pixel, Samsung), and Edge on Windows — English and Tamil voice commands tested across different accents and noise levels.",
                "Mobile Responsive Testing: All 30 routes verified at 320px, 375px, 390px, 412px breakpoints — no horizontal overflow, no overlapping elements, no truncated text in critical views.",
                "Cross-Browser Testing: Chrome 120+ (primary target), Edge 120+ (secondary), Safari 17+ (basic compatibility) — Web Speech API availability varies and is clearly communicated to users.",
                "Performance Baselines: Lighthouse scores measured for the landing page — Performance 90+, Accessibility 95+, Best Practices 100, SEO 100 — optimized for fast mobile loading.",
                "Security Review: JWT token handling, bcrypt password storage, CORS configuration, tenant isolation queries, and public receipt endpoint scoping — all reviewed for common vulnerability patterns.",
                "Error State Coverage: Every API endpoint has been tested with invalid inputs, missing fields, expired tokens, and network failures — all return descriptive error messages, never stack traces.",
            ]),
        ],
        "takeaway": "24/24 automated backend tests and 30/30 Next.js production routes pass with zero errors — verified engineering quality, not just claimed quality.",
    },
    {
        "kicker": "28 · END-TO-END ACCEPTANCE SCENARIO",
        "title": "Complete Real-World Judge Demonstration Script",
        "intro": (
            "The entire BoliKhata AI experience can be demonstrated end-to-end in under three minutes using real "
            "MongoDB persistence in the isolated BoliKhata Demo Store. This script walks through every major "
            "feature with specific expected outcomes at each step."
        ),
        "sections": [
            ("Verified Acceptance Flow — 10 Steps", [
                "1. Open Landing Page: Navigate to https://boli-khata-ai.vercel.app/ — observe the premium hero section with voice waveform animation, feature grid, TrustLoop showcase, and FAQ accordion.",
                "2. Enter Demo Mode: Click 'Explore Live Demo' button — the backend creates/reuses a demo session with 5 seeded customers and redirects to the authenticated workspace with a DEMO MODE banner.",
                "3. Inspect Operational Overview: On the Home page, observe 4 KPI cards (Total Customers: 5, Pending Balance: ₹2,100, Today's Transactions: 0, TrustLoop Receipts: 0) and the Customer Balances table.",
                "4. Voice Credit Entry: Open Voice Assistant → tap microphone → speak 'Add 500 rupees credit to Ravi' → observe live transcription → NLU extracts: Credit, Ravi, ₹500 → Preview shows ₹800 → ₹1,300.",
                "5. Confirm & Get Receipt: Click 'Confirm & Save' → MongoDB atomically updates Ravi's balance → TrustLoop receipt banner appears with QR code → copy the receipt URL (/receipt/<token>).",
                "6. Customer Receipt Verification: Open the receipt URL in a new tab (no login needed) → verify merchant name, customer (Ravi), amount (₹500), type (CREDIT), balance (₹1,300) → click 'Acknowledge Record'.",
                "7. Voice Balance Query: Return to Voice Assistant → speak 'How much does Ravi owe?' → the system speaks and displays 'Ravi owes you ₹1,300. Total credit: ₹1,500. Total repaid: ₹200.'.",
                "8. Record Repayment: Speak 'Ravi paid 200 rupees' → Preview shows ₹1,300 → ₹1,100 → Confirm → Balance updates → new TrustLoop receipt generated.",
                "9. Check Business Pulse: Navigate to /app/reports → observe Business Pulse cards showing today's credit (₹500), today's repayment (₹200), highest balance (Ravi ₹1,100), and pending receivables.",
                "10. TrustLoop Dashboard: Navigate to /app/trustloop → verify receipt statuses (1 Acknowledged, 1 Awaiting) → check Smart Khata Reconciliation table showing per-customer verification health.",
            ]),
            ("Additional Features to Demonstrate", [
                "Customer Profile: Navigate to /app/customers → click 'Ravi' → verify updated balance (₹1,100), transaction history (original seed + voice credit + repayment), and quick action buttons.",
                "Transaction History: Navigate to /app/transactions → filter by customer 'Ravi' → verify chronological list of all Ravi's transactions with types, amounts, and timestamps.",
                "CSV Export: On /app/reports → click 'Download CSV' → open the downloaded bolikhata-ledger.csv → verify all transactions appear with correct data columns.",
                "Voice Queries: Try 'Who owes me the most?' (should answer 'Ravi at ₹1,100'), 'Who has cleared their balance?' (should answer 'Suresh'), 'How much credit did I give today?' (should answer '₹500').",
                "Demo Reset: Click 'Reset Demo Data' in settings → confirm → verify all balances return to original seeded values — demonstrating safe reset without affecting real accounts.",
                "Mobile Responsive: Open the same URL on a mobile device or resize the browser → verify bottom navigation, mobile-optimized cards, and thumb-friendly touch targets.",
            ]),
            ("Expected Outcomes & Verification Points", [
                "MongoDB Persistence: Every transaction is stored in Atlas — refreshing the page, logging out and back in, or opening in a new browser tab shows the same data because it's not in-memory.",
                "Atomic Balance Updates: Ravi's balance updates instantaneously across all views (Overview, Customer Profile, Voice Query, Reports) — no stale data, no inconsistencies.",
                "TrustLoop Bilateral Verification: The same receipt can be opened by the customer and acknowledged, then verified by the merchant — creating a bilateral trust record that no competing product offers.",
                "Voice NLU Accuracy: English credit, repayment, and query commands are parsed correctly with appropriate customer name extraction and amount normalization — verified in 5 unit tests.",
                "Security Isolation: Demo session cannot access real merchant data; real merchants cannot access demo data; unauthenticated users can only access public receipts and the landing page.",
                "Error Handling: Intentionally trying over-repayment (e.g., paying ₹2,000 against ₹1,100 balance) produces a clear, descriptive error — not a crash or generic message.",
            ]),
        ],
        "takeaway": "Every step in the judge demo executes real API calls and persists to MongoDB — this is a fully functional financial application, not a UI mockup.",
    },
    {
        "kicker": "29 · GO-TO-MARKET (GTM) PLAN",
        "title": "Phased Rollout From Kirana Pilot to Regional Scale",
        "intro": (
            "Adopting financial software among small Indian merchants requires community trust, zero onboarding "
            "friction, and clear value within the first five minutes of use. BoliKhata AI's GTM strategy leverages "
            "the viral TrustLoop mechanic and local merchant association networks."
        ),
        "sections": [
            ("Three-Phase Go-To-Market Strategy", [
                "Phase 1 — Focused Kirana & Retail Pilot (Months 1-3): Onboard 50-100 English and Tamil/Tanglish kirana stores in Chennai/Coimbatore via partnerships with local merchant associations (kirana sangams), chambers of commerce, and FMCG distributor networks. Provide in-person setup assistance, voice command training, and collect real shop-counter audio edge cases to refine NLU vocabulary and accent coverage.",
                "Phase 2 — TrustLoop Viral Merchant-to-Customer Loop (Months 4-8): Every TrustLoop QR receipt shared with neighborhood buyers acts as organic brand discovery — the buyer opens /receipt/<token>, sees 'Powered by BoliKhata AI', and may recommend it to their own local vendors. Local service providers, neighboring shops, and market stall operators adopt via PWA install link shared through WhatsApp groups.",
                "Phase 3 — Multilingual & Ecosystem Expansion (Months 9-18): Expand tested NLU and speech packs for Hindi, Telugu, Kannada, and Malayalam based on Phase 1-2 user data. Add optional merchant-configured SMS/WhatsApp gateway connectors for automated reminder delivery. Partner with UPI payment-link providers for integrated payment collection alongside voice ledger tracking.",
            ]),
            ("Customer Acquisition Channels", [
                "Local Merchant Associations: India has thousands of kirana sangams, market associations, and trade bodies — a single presentation can onboard 20-50 merchants who trust their association's recommendation.",
                "FMCG Distributor Networks: Companies like Britannia, ITC, and HUL have direct relationships with millions of kirana stores — a co-branded 'Digital Khata for our retailers' program provides instant distribution.",
                "WhatsApp Viral Loop: Merchants share TrustLoop receipt links via WhatsApp → customers open the receipt → see BoliKhata AI branding → share with their own local vendors → organic growth without ad spend.",
                "YouTube & Regional Content: Short 60-second voice demo videos in Tamil, Hindi, and Telugu showing real voice-to-ledger workflow → posted in local business WhatsApp groups and YouTube shorts → demonstration-driven adoption.",
                "College Student Ambassadors: Engineering and commerce students from local colleges serve as weekend onboarding assistants — they help merchants install the PWA, record their first voice transaction, and share feedback.",
                "Government Digitization Programs: Partner with state-level MSME departments (TNSDC, Udyam) running retail digitization drives — position BoliKhata AI as a free voice-first tool for their ongoing merchant training workshops.",
            ]),
            ("Sustainable Monetization Path (Post-Pilot)", [
                "Free Tier (Core Voice Khata): Voice credit/repayment entry, customer management, basic TrustLoop receipts, and CSV export remain free for single-operator micro-merchants — forever free, no feature gating on core ledger functions.",
                "Premium Tier (₹99-₹299/month): Multi-staff access (2-5 operators per shop), automated cloud backups with point-in-time restore, advanced Business Pulse analytics with weekly email reports, priority customer support, and custom business name branding on receipts.",
                "Business Tier (₹499-₹999/month): WhatsApp/SMS gateway integration for automated payment reminders, UPI payment-link embedding in receipts, multi-store management (franchise/chain support), and API access for custom integrations.",
                "Data Intelligence (Future): Anonymized, aggregated market-level insights (not individual merchant data) for FMCG brands, distributors, and financial institutions — e.g., 'Kirana credit demand in Coimbatore rose 15% in October' — with explicit merchant opt-in consent.",
                "Financial Product Partnerships (Future): Verified TrustLoop acknowledgement history creates a trust graph that formal lenders and NBFCs could use for merchant credit scoring — merchants with 90% acknowledged receipts qualify for working capital loans at lower interest rates.",
                "Unit Economics Target: At 50,000 premium subscribers × ₹199 average revenue per user = ₹9.95 Cr annual recurring revenue — sufficient to fund a 10-person engineering and operations team with positive unit economics.",
            ]),
        ],
        "takeaway": "TrustLoop creates a built-in, zero-ad-spend distribution loop between merchants and local buyers — every receipt shared is a product discovery moment.",
    },
    {
        "kicker": "30 · KNOWN LIMITATIONS, ROADMAP & LINKS",
        "title": "Honest Engineering Summary & Submission Links",
        "intro": (
            "BoliKhata AI is built with full transparency around current prototype boundaries and a clear engineering "
            "roadmap toward wide-scale regional deployment. Every limitation below is documented honestly, with "
            "specific mitigation strategies and planned resolution timelines."
        ),
        "sections": [
            ("Current Limitations (Documented Honestly)", [
                "Browser Speech Recognition Dependency: Live mic transcription depends on Chrome/Edge Web Speech API and internet connectivity; Firefox, Safari, and most iOS WebViews lack SpeechRecognition API support. Mitigation: Feature detection with clear error messages; typed command fallback always available; planned addition of server-side Whisper for universal browser support.",
                "Regional Speech Coverage: English (en-IN) and Tamil/Tanglish (ta-IN) NLU patterns are unit-tested and production-verified; Hindi/Hinglish patterns are implemented but less extensively tested; Telugu/Kannada/Malayalam live speech quality depends on device/OS speech packs. Mitigation: Phased language expansion with field testing in each region.",
                "External Messaging: Reminder drafts, approval tracking, and history work fully in MongoDB; automatic WhatsApp/SMS delivery requires external provider credentials (Twilio, WhatsApp Business API) which are not configured in the hackathon build. Mitigation: Integration architecture is ready — adding provider credentials enables delivery without code changes.",
                "Offline Transaction Queueing: PWA offline fallback page is active (clear notice when offline); offline background transaction queueing (record transactions offline and sync when back online) is planned for the next release. Mitigation: Service worker architecture supports future addition of IndexedDB-based offline queue.",
                "Single-Operator Sessions: Current build supports one authenticated operator per merchant account at a time; multi-staff concurrent access (multiple people recording transactions for the same shop) requires session management enhancements. Mitigation: Planned for Premium tier with operator-level access controls.",
                "Render Cold Start: Free tier backend has 30-50 second cold start after 15 minutes of inactivity; during this time, voice commands and API calls appear slow. Mitigation: /ready probe, clear loading states, and upgrade to Render Starter ($7/month) for always-on hosting.",
            ]),
            ("Engineering Roadmap — Next 6 Months", [
                "Month 1-2: Server-Side Whisper Integration — Add optional server-side speech recognition using OpenAI Whisper (open-source, self-hosted) for browsers without Web Speech API support, enabling Firefox and iOS compatibility.",
                "Month 2-3: Offline Transaction Queue — Implement IndexedDB-based offline queueing with background sync; transactions recorded offline are automatically synced and confirmed when connectivity returns.",
                "Month 3-4: WhatsApp Business API Integration — Add configurable WhatsApp reminder delivery using the official WhatsApp Business API; merchants link their WhatsApp number and approve reminders for automatic sending.",
                "Month 4-5: Multi-Staff Access Controls — Add operator accounts per merchant with role-based permissions (Admin, Operator, Viewer); concurrent transaction recording from multiple devices with conflict resolution.",
                "Month 5-6: UPI Payment Link Embedding — Integrate with UPI payment gateways (Razorpay, PhonePe for Business) to embed 'Pay Now' links in TrustLoop receipts — customers can pay digitally from the receipt page.",
                "Month 6+: Regional Language Expansion — Field-test and optimize NLU for Hindi, Telugu, Kannada, and Malayalam with real merchant audio data; add language-specific voice packs and regional number formats.",
            ]),
            ("Accessible Project Links & Contact", [
                f"Live Application (Vercel): {VERCEL_URL} — fully deployed, production-ready web application with 30 routes, voice assistant, TrustLoop, and Business Pulse.",
                f"Source Code (GitHub): {GITHUB_URL} — complete open-source repository with backend, frontend, tests, Docker configuration, and documentation.",
                f"Backend Readiness Probe (Render): {RENDER_READY_URL} — returns HTTP 200 with MongoDB connection status when the backend is healthy and ready to serve requests.",
                "Author & Creator: Jaswant Karun S A — sole developer, designer, and architect of the entire BoliKhata AI ecosystem from concept to deployed product.",
                "Technology Stack Summary: Python 3.13 + FastAPI + MongoDB + Next.js 16 + React 19 + TypeScript 5 + Tailwind CSS v4 + Framer Motion + Docker Compose + Vercel + Render + MongoDB Atlas.",
                "Project Tagline: BoliKhata AI — Your Business Ledger. Just by Speaking. Built for India's 63 million small merchants who deserve voice-first financial dignity.",
            ]),
        ],
        "takeaway": "Thank you for reviewing BoliKhata AI — Your Business Ledger. Just by Speaking. Built with transparency, tested with rigor, and designed for India.",
    },
]


def draw_clickable_url_line(
    c: canvas.Canvas,
    x: float,
    y: float,
    text: str,
    max_w: float,
    font_size: float = 9.5,
    line_h: float = 13.0,
    bullet_gap: float = 2.5,
) -> float:
    """Draw a bullet line and attach clickable PDF link annotations for any URLs."""
    urls = [u for u in (VERCEL_URL, GITHUB_URL, RENDER_READY_URL) if u in text]
    lines = simpleSplit(text, "Helvetica", font_size, max_w)
    c.setFillColor(BLUE)
    c.circle(x - 8, y + font_size * 0.3, 1.8, stroke=0, fill=1)

    for line in lines:
        has_url = any(u in line for u in urls)
        c.setFillColor(BLUE if has_url else BODY)
        c.setFont("Helvetica-Bold" if has_url else "Helvetica", font_size)
        c.drawString(x, y, line)
        if has_url:
            for u in urls:
                if u in line:
                    prefix = line.split(u)[0]
                    ux = x + c.stringWidth(prefix, "Helvetica-Bold", font_size)
                    uw = c.stringWidth(u, "Helvetica-Bold", font_size)
                    c.linkURL(u, (ux, y - 2, ux + uw, y + font_size + 1), relative=0)
        y -= line_h
    return y - bullet_gap


def _measure_sections(
    page: dict, page_w: float, font_size: float, line_h: float, bullet_gap: float, sec_gap: float
) -> tuple[list[float], float, float]:
    """Measure section card heights and takeaway height for a candidate font size."""
    card_heights = []
    for _, bullets in page["sections"]:
        line_count = sum(
            len(simpleSplit(b, "Helvetica", font_size, page_w - 118)) for b in bullets
        )
        ch = 24 + line_count * line_h + len(bullets) * bullet_gap + 6
        card_heights.append(ch)
    tk_lines = simpleSplit(
        f"Key Takeaway: {page['takeaway']}", "Helvetica-Bold", min(9.5, font_size + 0.5), page_w - 108
    )
    tk_h = 14 + len(tk_lines) * (line_h + 0.5)
    total_h = sum(card_heights) + sec_gap * len(card_heights) + tk_h
    return card_heights, tk_h, total_h


def build_pdf() -> None:
    page_w, page_h = letter  # 612 x 792 pt
    c = canvas.Canvas(str(OUT_PATH), pagesize=(page_w, page_h))
    c.setTitle("BoliKhata AI — Project Submission Document")
    c.setAuthor("Jaswant Karun S A")

    total = len(PAGES)
    for idx, page in enumerate(PAGES, start=1):
        # White background
        c.setFillColor(colors.white)
        c.rect(0, 0, page_w, page_h, stroke=0, fill=1)

        # Top brand accent strip
        c.setFillColor(NAVY)
        c.rect(0, page_h - 10, page_w, 10, stroke=0, fill=1)
        c.setFillColor(BLUE)
        c.rect(0, page_h - 10, 200, 10, stroke=0, fill=1)
        c.setFillColor(CYAN)
        c.rect(0, page_h - 10, 85, 10, stroke=0, fill=1)

        # Header metadata bar
        c.setFillColor(SLATE)
        c.setFont("Helvetica-Bold", 7.5)
        c.drawString(40, page_h - 28, "BOLIKHATA AI · PROJECT SUBMISSION")
        c.drawRightString(page_w - 40, page_h - 28, "Jaswant Karun S A")
        c.setStrokeColor(BORDER)
        c.line(40, page_h - 34, page_w - 40, page_h - 34)

        # Kicker & Title
        c.setFillColor(INDIGO)
        c.setFont("Helvetica-Bold", 9)
        c.drawString(40, page_h - 50, page["kicker"])

        title_lines = simpleSplit(page["title"], "Helvetica-Bold", 16.5, page_w - 80)
        y = page_h - 69
        c.setFillColor(NAVY)
        c.setFont("Helvetica-Bold", 16.5)
        for tl in title_lines:
            c.drawString(40, y, tl)
            y -= 19

        # Intro paragraph
        y -= 2
        intro_lines = simpleSplit(page["intro"], "Helvetica", 9.5, page_w - 80)
        c.setFillColor(SLATE)
        c.setFont("Helvetica", 9.5)
        for il in intro_lines:
            c.drawString(40, y, il)
            y -= 12.5
        y -= 5

        footer_top = 46
        avail_h = y - footer_top

        # Pick largest font size that fits 100% of content without clipping
        chosen = None
        for fs in (10.2, 9.8, 9.4, 9.0, 8.6, 8.2, 7.8, 7.5, 7.2, 6.9):
            lh = round(fs * 1.28, 2)
            bg = 2.5 if fs >= 8.6 else 1.8
            sg = 7.0 if fs >= 8.6 else 5.5
            chs, tk_h, tot_h = _measure_sections(page, page_w, fs, lh, bg, sg)
            if tot_h <= avail_h:
                chosen = (fs, lh, bg, sg, chs, tk_h, tot_h)
                break
        if chosen is None:
            fs, lh, bg, sg = 6.7, 8.6, 1.5, 5.0
            chs, tk_h, tot_h = _measure_sections(page, page_w, fs, lh, bg, sg)
        else:
            fs, lh, bg, sg, chs, tk_h, tot_h = chosen

        # Distribute any leftover space evenly across cards so page fills top-to-bottom
        leftover = max(0.0, avail_h - tot_h)
        extra_per_card = leftover / max(1, len(chs))

        for (sec_title, bullets), ch in zip(page["sections"], chs):
            card_h = ch + extra_per_card
            card_bottom = max(footer_top + tk_h + 6, y - card_h)
            card_h = y - card_bottom

            c.setFillColor(LIGHT_BG)
            c.setStrokeColor(BORDER)
            c.roundRect(40, card_bottom, page_w - 80, card_h, 8, stroke=1, fill=1)

            c.setFillColor(NAVY)
            c.setFont("Helvetica-Bold", min(10.5, fs + 0.8))
            c.drawString(52, y - 16, sec_title)

            by = y - 30
            for b in bullets:
                by = draw_clickable_url_line(
                    c, 64, by, b, page_w - 118, font_size=fs, line_h=lh, bullet_gap=bg
                )

            y = card_bottom - sg

        # Key Takeaway banner anchored cleanly just above footer
        tk_font = min(9.5, fs + 0.5)
        takeaway_lines = simpleSplit(
            f"Key Takeaway: {page['takeaway']}", "Helvetica-Bold", tk_font, page_w - 108
        )
        tk_y = footer_top
        c.setFillColor(BLUE_BG)
        c.setStrokeColor(BLUE)
        c.roundRect(40, tk_y, page_w - 80, tk_h, 6, stroke=1, fill=1)
        c.setFillColor(NAVY)
        c.setFont("Helvetica-Bold", tk_font)
        ty = tk_y + tk_h - 12.5
        for tl in takeaway_lines:
            c.drawString(54, ty, tl)
            ty -= (lh + 0.5)

        # Footer with clickable links
        c.setStrokeColor(BORDER)
        c.line(40, 38, page_w - 40, 38)
        c.setFillColor(BLUE)
        c.setFont("Helvetica-Bold", 7.5)
        live_lbl = "Live App: boli-khata-ai.vercel.app"
        gh_lbl = "GitHub: Jaswant-Karun/BoliKhata-AI"
        c.drawString(40, 24, live_lbl)
        lw = c.stringWidth(live_lbl, "Helvetica-Bold", 7.5)
        c.linkURL(VERCEL_URL, (40, 20, 40 + lw, 34), relative=0)

        sep = "  |  "
        c.setFillColor(SLATE)
        c.setFont("Helvetica", 7.5)
        c.drawString(40 + lw, 24, sep)
        sw = c.stringWidth(sep, "Helvetica", 7.5)

        c.setFillColor(BLUE)
        c.setFont("Helvetica-Bold", 7.5)
        gx = 40 + lw + sw
        c.drawString(gx, 24, gh_lbl)
        gw = c.stringWidth(gh_lbl, "Helvetica-Bold", 7.5)
        c.linkURL(GITHUB_URL, (gx, 20, gx + gw, 34), relative=0)

        c.setFillColor(SLATE)
        c.setFont("Helvetica", 7.5)
        c.drawRightString(page_w - 40, 24, f"Page {idx} of {total}")

        c.showPage()

    c.save()
    size_kb = OUT_PATH.stat().st_size / 1024.0
    print(f"Generated {OUT_PATH} ({total} pages, {size_kb:.1f} KB)")


if __name__ == "__main__":
    build_pdf()
