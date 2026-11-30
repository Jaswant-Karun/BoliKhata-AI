"""Generate the comprehensive 30-page BoliKhata AI Hackathon Submission PDF."""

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
                f"Author & Creator: Jaswant Karun S A",
                f"Live Web Application (Vercel): {VERCEL_URL}",
                f"Public Source Repository (GitHub): {GITHUB_URL}",
                f"Live Backend Readiness Endpoint (Render): {RENDER_READY_URL}",
                "Tagline: Your Business Ledger. Just by Speaking.",
            ]),
            ("Core Value Proposition", [
                "Hands-Free Counter Operation: Merchants speak credit, repayment, and balance queries while serving customers.",
                "Explicit Confirmation Guardrail: Every parsed entry displays Customer, Type, Amount, Current Balance, and New Balance before saving.",
                "Signature Innovation (TrustLoop): Every confirmed transaction generates a cryptographically random QR receipt for customer acknowledgement or discrepancy reporting.",
                "Zero Paid AI API Keys: Runs using browser-native Web Speech APIs, deterministic multilingual NLU, FastAPI, and MongoDB.",
                "Verified Engineering Quality: 24/24 backend pytest tests passing, 30/30 Next.js routes built, and 0 TypeScript or ESLint errors.",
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
            "while merchants handle physical goods and cash, traditional notebooks and typing-heavy apps fail."
        ),
        "sections": [
            ("Seven Critical Pain Points Observed", [
                "1. Manual Udhaar Notebooks: Paper registers get torn, smudged by groceries/rain, or misplaced during busy hours.",
                "2. Forgotten Repayments: Serving multiple buyers simultaneously causes verbal promises and partial payments to go unrecorded.",
                "3. Calculation Errors: Summing dozens of small ₹50-₹500 credit entries and partial repayments by hand creates arithmetic mistakes.",
                "4. Slow Customer Lookup: Flipping through unindexed notebook pages to answer 'How much do I owe?' delays checkout.",
                "5. Language & Typing Barriers: Conventional accounting software uses English accounting jargon and multi-field forms.",
                "6. Unorganized Financial History: Merchants lack a clean chronological timeline of when credit was given or repaid.",
                "7. Memory & Reconciliation Disputes: Merchants and customers often remember different amounts, eroding neighborhood trust.",
            ]),
            ("Why Existing Software Falls Short", [
                "Desktop accounting suites require dedicated operators and keyboard entry unsuitable for single-person counters.",
                "Standard digital ledger apps still require manual tapping, customer selection, and numeric keypad entry for every ₹20-₹500 entry.",
            ]),
        ],
        "takeaway": "Merchants need a zero-typing, voice-first ledger that works in their language and prevents disputes at the source.",
    },
    {
        "kicker": "03 · TARGET USERS & PERSONAS",
        "title": "Built for India's Everyday Entrepreneurs",
        "intro": (
            "BoliKhata AI is engineered specifically for high-frequency, low-friction retail environments where "
            "merchants operate with one hand occupied and rely on repeat local customer relationships."
        ),
        "sections": [
            ("Primary Merchant Personas", [
                "Kirana & Provision Store Owners: Manage 30-150 regular neighborhood credit accounts with daily groceries and monthly settlements.",
                "Street Vendors & Market Stall Owners: Fruit, vegetable, dairy, and snack sellers who cannot stop to type on small screens.",
                "Small Independent Retailers: Pharmacies, hardware shops, stationery stores, and mobile accessory shops tracking partial payments.",
                "Local Service Providers: Tailors, laundry shops, repair technicians, and tiffin services managing recurring customer balances.",
            ]),
            ("Secondary Stakeholder: The End Customer", [
                "Neighborhood Buyers: Receive a simple QR verification link (/receipt/<token>) without needing to download an app or create an account.",
                "Transparent Verification: Customers can acknowledge a displayed credit/repayment record or flag an amount discrepancy immediately.",
            ]),
        ],
        "takeaway": "Every UI target (44px+ touch buttons), voice prompt, and public receipt is designed for low-friction everyday use.",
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
                "TAM (Total Addressable Market): ~63 million+ MSMEs and ~12-13 million+ kirana/unorganized retail outlets across India managing informal credit and daily cashflow.",
                "SAM (Serviceable Addressable Market): ~18-25 million smartphone-enabled urban and semi-urban retail merchants with 4G/5G connectivity in Tier 1, Tier 2, and Tier 3 cities.",
                "SOM (Serviceable Obtainable Market — Initial 12-24 Months): 50,000-150,000 English and Tamil/Tanglish-speaking kirana and retail merchants in South India and metro clusters.",
            ]),
            ("Structural Tailwinds Driving Adoption", [
                "Widespread affordable Android smartphones and low-cost mobile data across Tier 2/3 towns.",
                "High comfort with voice messaging (WhatsApp voice notes) compared to English form typing.",
                "Growing merchant demand for transparent digital records to reduce udhaar leakage and customer disputes.",
            ]),
        ],
        "takeaway": "Capturing even a small fraction of India's smartphone-enabled kirana base represents a massive underserved fintech wedge.",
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
                "Voice-First Bookkeeping: Capture speech via browser Web Speech API, transcribe live, and parse intent, customer, and amount.",
                "Deterministic Transaction Engine: FastAPI validates positive amounts, prevents over-repayments, and executes atomic MongoDB balance updates.",
                "TrustLoop Two-Way Receipts: Automatically issues a unique QR digital receipt per confirmed transaction for customer acknowledgement or dispute.",
                "BoliKhata Business Pulse: Generates explainable daily/weekly insights and duplicate-entry warnings backed by real database records.",
                "Multi-Channel Access: Responsive web app + installable PWA for Android smartphones and desktop browsers, with full typed fallback.",
            ]),
            ("Public vs. Authenticated Separation", [
                "Public Experience (/): Product storytelling, interactive isolated voice demo, FAQ, and one-click Judge Live Demo access.",
                "Authenticated Workspace (/app/*): JWT-protected merchant dashboard, voice assistant, customer ledger, TrustLoop, Business Pulse, and settings.",
            ]),
        ],
        "takeaway": "BoliKhata AI unites speed at the counter with institutional-grade ledger integrity.",
    },
    {
        "kicker": "06 · END-TO-END VOICE-TO-LEDGER WORKFLOW",
        "title": "Six Verified Steps From Spoken Command to Ledger",
        "intro": (
            "Every voice transaction follows a strict six-step pipeline designed to eliminate silent errors while "
            "keeping counter interactions under ten seconds."
        ),
        "sections": [
            ("Step-by-Step Pipeline Execution", [
                "01 — SPEAK OR TYPE: Merchant taps the microphone button and says 'Add 500 rupees credit to Ravi' (or types in the editable fallback box).",
                "02 — RECOGNIZE: Client-side Web Speech API streams live interim transcription and promotes final recognized text without dropping words.",
                "03 — UNDERSTAND: POST /api/v1/voice/interpret normalizes multilingual text and extracts Intent (ADD_CREDIT), Customer (Ravi), and Amount (500).",
                "04 — VALIDATE & PREVIEW: POST /api/v1/transactions/preview checks customer existence, calculates Current vs. Projected Balance, and checks 10-minute duplicate warnings.",
                "05 — CONFIRM: UI displays the Transaction Preview card and reads the confirmation prompt aloud; nothing is saved until the merchant clicks Confirm & Save.",
                "06 — SAVE, SPEAK & RECEIPT: POST /api/v1/transactions/confirm atomically updates MongoDB, writes an audit log, generates a TrustLoop QR receipt, and speaks confirmation.",
            ]),
            ("New Customer & Error Recovery Flows", [
                "If a spoken customer name does not exist yet, BoliKhata AI asks 'Create new customer & Preview?' instead of silently creating duplicates.",
                "If speech is unclear or confidence is low (<0.45), the parser returns UNCLEAR and prompts the merchant to repeat or edit.",
            ]),
        ],
        "takeaway": "Explicit human confirmation sits between natural-language AI parsing and database writes.",
    },
    {
        "kicker": "07 · MULTILINGUAL & CODE-MIXED NLU ENGINE",
        "title": "Handling Natural Indian Speech & Tanglish/Hinglish",
        "intro": (
            "Indian shopkeepers rarely speak textbook English; they naturally mix regional grammar with English numbers "
            "and words like 'credit', 'rupees', 'kadan', or 'udhaar'. BoliKhata AI's deterministic NLU parser is built "
            "specifically for these real-world code-mixed patterns."
        ),
        "sections": [
            ("Language Coverage & Honest Verification Status", [
                "English (en-IN) — Priority Tested: Handles 'Add 500 rupees credit to Ravi', 'Ravi paid 200 rupees', 'How much does Ravi owe?'.",
                "Tamil / Tanglish (ta-IN) — Priority Tested: Handles 'Ravi ku 500 ruba kadan podu', 'Ravi 200 thiruppi koduthan', 'Ravi balance evlo?'.",
                "Hindi / Hinglish (hi-IN) — NLU Patterns & Selectable: Supports 'Ravi ko 500 udhaar likh do', 'Ravi ne 200 jama kiya', 'Ravi ka hisab kitna hai?'.",
                "Telugu (te-IN), Kannada (kn-IN), Malayalam (ml-IN): Selectable in settings & voice workspace; live browser recognition depends on OS/browser speech packs.",
            ]),
            ("NLU Normalizer & Confidence Guards", [
                "Word-to-number normalization and currency/postposition extraction (ku, kitta, ko, se, to, from, for).",
                "Confidence threshold check (< 0.45) and missing-amount/missing-customer clarification guards prevent guessed entries.",
            ]),
        ],
        "takeaway": "Deterministic multilingual parsing gives predictable, zero-cost, sub-20ms intent extraction without paid LLM latency.",
    },
    {
        "kicker": "08 · SPOKEN FINANCIAL QUERIES (VOICE BI)",
        "title": "Conversational Ledger Lookup Straight From MongoDB",
        "intro": (
            "Beyond recording transactions, merchants can ask natural spoken questions at any time and receive "
            "accurate text and spoken answers retrieved directly from their persisted MongoDB records."
        ),
        "sections": [
            ("Supported Voice Business Intelligence Queries", [
                "Customer Balance Inquiry: 'How much does Ravi owe?' / 'Ravi balance evlo?' -> Returns exact outstanding balance, total credit, and total repaid.",
                "Pending Payments List: 'Who owes me money?' / 'Who has pending payments?' -> Lists all customers with outstanding_balance > 0.",
                "Highest Balance Query: 'Who has the highest outstanding balance?' / 'Who owes me the most?' -> Sorts pending customers descending and highlights the top debtor.",
                "Cleared Accounts: 'Which customers have cleared their balances?' -> Lists settled customers with zero outstanding balance.",
                "Period Totals: 'How much credit did I give today?' / 'How much repayment did I receive today?' -> Aggregates today's confirmed transactions.",
                "Recent Activity: 'Show my recent transactions' -> Summarizes the latest confirmed ledger entries.",
            ]),
        ],
        "takeaway": "Voice BI turns raw transaction logs into instant spoken answers at the shop counter.",
    },
    {
        "kicker": "09 · SIGNATURE INNOVATION: BOLIKHATA TRUSTLOOP",
        "title": "Two-Way Digital Transaction Acknowledgement",
        "intro": (
            "Informal credit relies on mutual memory. When a shopkeeper writes ₹500 in a register and a buyer remembers "
            "₹400 weeks later, relationships suffer. BoliKhata TrustLoop closes this trust gap by giving every confirmed "
            "transaction a verifiable, token-scoped digital receipt."
        ),
        "sections": [
            ("The TrustLoop Lifecycle", [
                "1. Automatic Receipt Creation: Upon transaction confirmation, TransactionService creates a receipt_records document with a unique reference (e.g., BK-XXXX).",
                "2. Cryptographic Tokenization: Generates a 24-byte URL-safe cryptographic token (secrets.token_urlsafe(24)) with a 14-day configurable expiry.",
                "3. Scannable QR & Share Link: Renders a scannable SVG QR code (qrcode.react) and copyable /receipt/<token> URL.",
                "4. Customer Action: Customer opens the public receipt on any phone browser and chooses 'Acknowledge Record' or 'Report Discrepancy'.",
                "5. Merchant Reconciliation: Merchant tracks Awaiting Ack, Acknowledged, Disputed, and Revoked/Expired statuses in /app/trustloop.",
            ]),
            ("Important Financial & Legal Distinction", [
                "The public receipt explicitly states: 'Customer acknowledgement confirms receipt of the displayed transaction record and does not independently establish payment or legal liability.'",
            ]),
        ],
        "takeaway": "TrustLoop transforms a private merchant ledger into a transparent, mutually verifiable record.",
    },
    {
        "kicker": "10 · TRUSTLOOP PUBLIC RECEIPTS & PRIVACY",
        "title": "Zero-Leak Tokenized Customer Receipt Architecture",
        "intro": (
            "Public receipt links must be effortless for customers to open without creating an account, while strictly "
            "isolating all private merchant financials and internal database identifiers."
        ),
        "sections": [
            ("Public Endpoint & Data Minimization (/receipt/[token])", [
                "Route: GET /api/v1/trustloop/public/{receipt_token} (unauthenticated, scoped strictly to the single receipt token).",
                "Exposed Fields Only: merchant_business_name, customer_name, transaction_reference, transaction_type, amount, previous_balance, updated_balance, status, timestamps, and disclaimer.",
                "Strictly Excluded: Never exposes merchant_id, customer_id, internal MongoDB _id, JWT tokens, phone numbers, or other customers' records.",
                "QR Privacy: The QR code encodes only the opaque verification URL (/receipt/<token>), never embedding raw customer financial payloads.",
            ]),
            ("Lifecycle Controls: Expiry & Revocation", [
                "Merchants can revoke any active receipt link from /app/trustloop (POST /api/v1/trustloop/receipts/{receipt_id}/revoke).",
                "Revoked or expired links return HTTP 410 Gone on acknowledgement/dispute attempts and display a clear inactive notice.",
            ]),
        ],
        "takeaway": "Customers get frictionless transparency while merchant privacy remains 100% protected.",
    },
    {
        "kicker": "11 · TRUSTLOOP DISPUTE HANDLING",
        "title": "Auditable Discrepancy Reporting Without Silent Edits",
        "intro": (
            "If a customer spots a mismatch on their receipt, BoliKhata AI ensures the concern is captured cleanly "
            "without ever allowing silent tampering or deletion of original financial records."
        ),
        "sections": [
            ("Immutable Dispute & Resolution Flow", [
                "1. Customer Reports Discrepancy: Submits a reason (e.g., 'Thought amount was ₹400') via POST /api/v1/trustloop/public/{token}/dispute.",
                "2. Dual Persistence: Receipt status updates to DISPUTED and a dedicated document is inserted into the disputes collection referencing transaction_id.",
                "3. Original Transaction Preserved: The underlying transaction in MongoDB is never modified or deleted.",
                "4. Merchant Alerting: Disputed counts surface immediately in the Operational Overview KPI card, Business Pulse, and /app/trustloop.",
                "5. Auditable Resolution: Merchant reviews the discrepancy and records a resolution_note via POST /api/v1/trustloop/receipts/{receipt_id}/resolve, creating a TRUSTLOOP_DISPUTE_RESOLVED audit log.",
            ]),
        ],
        "takeaway": "Disputes become structured, auditable conversations rather than verbal arguments.",
    },
    {
        "kicker": "12 · SMART KHATA RECONCILIATION",
        "title": "Customer-Wise Balance & Acknowledgement Accountability",
        "intro": (
            "Inside /app/trustloop, the Smart Khata Reconciliation table gives merchants a complete per-customer "
            "breakdown combining financial totals with TrustLoop verification counts."
        ),
        "sections": [
            ("Per-Customer Reconciliation Metrics", [
                "Total Credit: Sum of all confirmed credit transactions for the customer.",
                "Total Repaid: Sum of all confirmed repayments recorded for the customer.",
                "Outstanding Balance: Authoritative balance (Total Credit - Total Repaid) computed from stored MongoDB records.",
                "Acknowledged Count: Number of receipts confirmed by the customer.",
                "Pending Acknowledgement Count: Active receipts awaiting customer review.",
                "Disputed Count: Receipts flagged with a discrepancy requiring merchant resolution.",
            ]),
            ("Accounting Accuracy Rule", [
                "Valid confirmed transactions are NEVER excluded from a customer's outstanding balance merely because a receipt is still awaiting acknowledgement.",
            ]),
        ],
        "takeaway": "Merchants see both exact rupee balances and verification health for every customer in one table.",
    },
    {
        "kicker": "13 · BOLIKHATA BUSINESS PULSE",
        "title": "Explainable Financial Intelligence Backed by Real Data",
        "intro": (
            "Small shopkeepers do not need complex BI dashboards or speculative AI credit scores. BoliKhata Business "
            "Pulse computes deterministic, plain-language insights directly from confirmed MongoDB transactions."
        ),
        "sections": [
            ("Deterministic Insight Engine (GET /api/v1/reports/pulse)", [
                "Pending Receivables Summary: Reports total outstanding rupees across pending customers and identifies the highest-balance customer.",
                "Today's Net Balance Movement: Surfaces insights such as 'Ravi's outstanding balance increased by ₹500 today' from today's confirmed net delta.",
                "Repayment Momentum: Compares today's collected repayments against yesterday's repayments and highlights positive trends.",
                "Duplicate Candidate Detection: Scans recent non-reversed transactions and flags pairs with matching customer, type, and amount within 15 minutes.",
                "Disputed Receipt Alerts: Highlights open TrustLoop disputes needing merchant review.",
            ]),
            ("Strict Anti-Hallucination Policy", [
                "Every Business Pulse card includes its supporting_metric and explanation derived from actual database sums — zero fabricated predictions or unvalidated credit scores.",
            ]),
        ],
        "takeaway": "Every Business Pulse insight is transparent, auditable, and 100% grounded in stored transactions.",
    },
    {
        "kicker": "14 · INTELLIGENT TRANSACTION SAFETY",
        "title": "Deterministic Guardrails & Concurrent Atomicity",
        "intro": (
            "Voice interfaces introduce real-world risks such as double-taps, background noise, or repeated phrases. "
            "BoliKhata AI protects ledger accuracy at both the preview and persistence layers."
        ),
        "sections": [
            ("Ten-Point Financial Safety Layer", [
                "1. Explicit Confirmation: Speech recognition never triggers a database write on its own.",
                "2. Idempotency Keys: Every confirm request carries a unique UUID idempotency_key indexed uniquely per merchant.",
                "3. Duplicate Preview Warning: Preview checks the last 10 minutes for identical customer/type/amount and warns the merchant without blocking valid repeats.",
                "4. Positive Amount Enforcement: Pydantic and MongoDB $jsonSchema reject zero or negative amounts.",
                "5. Atomic Credit & Repayment Updates: Customer balances update atomically in MongoDB; repayments exceeding outstanding_balance are rejected cleanly.",
                "6. Concurrency Safety: Verified under concurrent repayment tests so balances never drift negative.",
                "7. Unknown Customer Guard: Repayments for unknown customers are rejected; new credit customers prompt confirmation.",
                "8. Immutable Audit Logs: Every registration, login, transaction, reversal, receipt, and dispute writes to audit_logs.",
            ]),
        ],
        "takeaway": "Financial invariants are enforced by FastAPI and MongoDB, never left to client state or AI guesses.",
    },
    {
        "kicker": "15 · CUSTOMER MANAGEMENT & LEDGER PROFILES",
        "title": "Complete Digital Khata Per Customer",
        "intro": (
            "Every customer in BoliKhata AI has a dedicated profile and ledger view accessible from the Operational "
            "Overview, Customer Directory (/app/customers), or Voice Assistant."
        ),
        "sections": [
            ("Implemented Customer Capabilities", [
                "Create & Edit Customers: Add customers with name and optional phone number; edit details cleanly via modal forms.",
                "Normalized Case-Insensitive Matching: normalized_name index enables instant search and voice name matching.",
                "Customer Profile (/app/customers/[id]): Displays Total Credit, Total Repaid, Outstanding Balance, and full chronological transaction history.",
                "Quick Credit & Repayment Actions: Log credit or repayment directly from the customer's profile with server preview.",
                "Integrated Reminder Drafts: Prepare and review payment reminder drafts directly for customers with pending balances.",
            ]),
        ],
        "takeaway": "All customer records are strictly scoped by merchant_id so tenants never see each other's buyers.",
    },
    {
        "kicker": "16 · CREDIT, REPAYMENT & REVERSAL WORKFLOWS",
        "title": "Accurate Accounting & Auditable Corrections",
        "intro": (
            "BoliKhata AI supports both voice-driven and manual form-driven credit and repayment workflows through "
            "the unified /app/ledger and /api/v1/transactions endpoints."
        ),
        "sections": [
            ("Credit, Repayment & Reversal Integrity", [
                "Credit Entry: Increases total_credit and outstanding_balance atomically; creates customer on confirmation if authorized.",
                "Repayment Entry: Validates amount <= outstanding_balance, increases total_repaid, and decreases outstanding_balance atomically.",
                "Transaction Reversal (POST /api/v1/transactions/{id}/reverse): Instead of deleting mistaken entries, records an auditable offsetting reversal transaction with reason and idempotency key.",
                "Real-Time Sync: Confirming a transaction broadcasts a ledger-updated event so Overview KPIs and customer balances refresh immediately.",
            ]),
        ],
        "takeaway": "Immutable entries and offsetting reversals mirror real-world accounting best practices.",
    },
    {
        "kicker": "17 · SEARCH, FILTERS & CSV EXPORTS",
        "title": "Organizing & Exporting Shop Financial Records",
        "intro": (
            "Merchants can inspect historical activity across any time window and export clean tabular records "
            "for external accounting or personal backup."
        ),
        "sections": [
            ("Search, Filter & Reporting Tools", [
                "Transaction History (/app/transactions): Filter by customer, transaction type (CREDIT / REPAYMENT), and start/end date range.",
                "Daily & Weekly Summaries (/app/reports): Computes today's and trailing 7-day credit totals, repayment totals, and transaction counts from MongoDB.",
                "One-Click CSV Export (GET /api/v1/reports/export.csv): Downloads a formatted bolikhata-ledger.csv file with customer, type, amount, description, and timestamp.",
                "Clear Empty & Error States: Every list and report provides actionable retry buttons and clean empty-state guidance.",
            ]),
        ],
        "takeaway": "Shopkeepers retain full ownership and portability of their financial history via CSV export.",
    },
    {
        "kicker": "18 · SMART PAYMENT FOLLOW-UP ASSISTANT",
        "title": "Merchant-Approved Repayment Reminders",
        "intro": (
            "Following up on overdue udhaar is sensitive in neighborhood commerce. BoliKhata AI assists merchants "
            "by drafting polite reminders from real balances while keeping communication strictly under merchant control."
        ),
        "sections": [
            ("Reminder Workflow & Honest Channel Controls", [
                "Draft Generation (POST /api/v1/reminders/draft): Creates a polite reminder message using the customer's actual outstanding balance in MongoDB.",
                "Explicit Merchant Approval (POST /api/v1/reminders/{id}/approve): Reminders remain in PENDING status until reviewed and approved by the merchant.",
                "Reminder History: Persisted in notification_records per customer and merchant for full traceability.",
                "Honest Delivery Guarantee: BoliKhata AI never claims automatic WhatsApp/SMS delivery when external messaging providers are not configured.",
            ]),
        ],
        "takeaway": "Automation prepares the draft; the merchant always decides when and how to follow up.",
    },
    {
        "kicker": "19 · AUTHENTICATION & MERCHANT ISOLATION",
        "title": "JWT Security, Password Hashing & Tenant Boundaries",
        "intro": (
            "Every merchant account operates inside a strictly isolated workspace backed by industry-standard "
            "authentication and database-level ownership filtering."
        ),
        "sections": [
            ("Implemented Security Controls", [
                "Registration & Onboarding: Validates name, email, password (min 8 chars), optional business name, and preferred language; hashes passwords with bcrypt.",
                "JWT Access & Refresh Tokens: Short-lived access tokens (30 min) paired with hashed refresh tokens (7 days) stored in the sessions collection.",
                "Session Revocation: Logout revokes the active refresh token in MongoDB; expired tokens are rejected automatically.",
                "Strict Tenant Isolation: Every customer, transaction, receipt, dispute, reminder, and report query filters by merchant_id = current_user.user_id.",
                "Production Hardening: Swagger/OpenAPI docs disabled when APP_ENV=production; CORS origins normalized and enforced.",
            ]),
        ],
        "takeaway": "No merchant can ever view, modify, or infer another shopkeeper's customers or balances.",
    },
    {
        "kicker": "20 · JUDGE DEMO ACCESS & GUIDED WALKTHROUGH",
        "title": "Zero-Friction Hackathon Evaluation in One Click",
        "intro": (
            "Hackathon judges should be able to evaluate the live voice-to-MongoDB workflow in seconds without "
            "completing a lengthy signup form, while never touching real merchant accounts."
        ),
        "sections": [
            ("Dedicated Demo Architecture (POST /api/v1/auth/demo)", [
                "One-Click Entry: 'Explore Live Demo' buttons on the Landing Page, Navbar, Footer, and Login/Signup screen issue a rate-limited (30 req/min/IP) JWT session for BoliKhata Demo Store.",
                "Realistic MongoDB Seed: Idempotently seeds 5 demo customers — Ravi (₹1,000 credit - ₹200 repaid = ₹800 due), Kumar (₹650), Priya (₹300), Suresh (₹0 settled), Meena (₹350).",
                "Persistent DEMO MODE Banner: Clearly labels the workspace as demonstration data across every authenticated route.",
                "4-Step Guided Judge Walkthrough: Dismissible welcome card guiding judges through voice credit, confirmation, ledger, and repayment.",
                "Safe Reset Demo Data (POST /api/v1/auth/demo/reset): Restricted strictly to is_demo == true (403 Forbidden for real merchants); resets only demo tenant records after confirmation.",
            ]),
        ],
        "takeaway": "Judges test real FastAPI + MongoDB persistence in one click with zero risk to real accounts.",
    },
    {
        "kicker": "21 · FRONTEND ARCHITECTURE & DESIGN SYSTEM",
        "title": "Next.js 16 App Router & Cohesive Fintech UI",
        "intro": (
            "The frontend is built as a fast, modular TypeScript application with a unified design system across "
            "both the public product website and the authenticated merchant workspace."
        ),
        "sections": [
            ("Frontend Architecture Highlights", [
                "Framework: Next.js 16.4.6 (App Router, Turbopack), React 19.3.0, TypeScript 5, Tailwind CSS v4.",
                "Motion & Iconography: Framer Motion (respecting reduced-motion preferences) and Lucide React icons.",
                "Reusable UI Primitives: Button, Badge, Card, DataTable, Dropdown, Input, Modal, PageHeader, Toast, LoadingState, EmptyState, ErrorState.",
                "Public Website (/): Crisp white/indigo hero with angled smartphone mockup, alternating editorial photo bands, 6-step workflow, TrustLoop showcase, Business Pulse preview, interactive voice demo, Neo-fintech FAQ, and hanging ID card footer.",
                "Auth & Workspace (/auth, /onboarding, /app/*, /receipt/[token]): 30 built routes with unified API client (authFetch) and automatic token refresh.",
            ]),
        ],
        "takeaway": "Clean separation between public marketing/demo routes and the authenticated merchant workspace.",
    },
    {
        "kicker": "22 · MOBILE-FIRST EXPERIENCE & PWA",
        "title": "Designed for One-Handed Use on Android Smartphones",
        "intro": (
            "Most Indian small merchants manage their business from mid-range Android smartphones rather than laptops. "
            "Every authenticated screen is optimized for mobile viewports (320px to 430px) and fast touch interaction."
        ),
        "sections": [
            ("Mobile & Progressive Web App Capabilities", [
                "Installable PWA: Configured with manifest.webmanifest, 192px/512px icons, and service worker (public/sw.js) for 'Add to Home Screen' installation in Chrome/Edge.",
                "Mobile Bottom Navigation: 5-tab bottom bar (Home, Customers, Ledger, History, More drawer) with safe-area padding.",
                "44px+ Touch Targets: Large central microphone button, accessible form inputs, and zero horizontal overflow.",
                "Offline Fallback Page (/offline): Displays a clear notice when connectivity drops instead of a broken browser error.",
                "Editable Transcript & Typed Fallback: Ensures smooth operation even in noisy markets or unsupported mobile WebViews.",
            ]),
        ],
        "takeaway": "Merchants get an app-like mobile experience directly from the browser without app store friction.",
    },
    {
        "kicker": "23 · BACKEND ARCHITECTURE (FASTAPI)",
        "title": "Layered Router-Service-Repository Design",
        "intro": (
            "The Python 3.13 FastAPI backend enforces strict separation of concerns so speech parsing, business "
            "validation, financial math, and MongoDB persistence remain clean and testable."
        ),
        "sections": [
            ("Modular Backend Structure (/api/v1/*)", [
                "API Routers: auth.py, customers.py, transactions.py, ledger.py, voice.py, reports.py, reminders.py, trustloop.py, health.py.",
                "Service Layer: auth_service.py, demo_service.py, transaction_service.py, voice_service.py, trustloop_service.py, pulse_service.py, report_service.py.",
                "Repository Layer: customer_repo.py, transaction_repo.py, audit_repo.py encapsulating all PyMongo AsyncMongoClient queries.",
                "Health & Readiness Probes: GET /health (process liveness) and GET /ready (live MongoDB ping verification).",
                "Structured Logging & Exception Handlers: Request-ID logging middleware and standardized JSON error responses.",
            ]),
        ],
        "takeaway": "Clean layered architecture makes every endpoint deterministic, auditable, and easy to maintain.",
    },
    {
        "kicker": "24 · DATABASE ARCHITECTURE (MONGODB)",
        "title": "Schema Validation, Indexes & Atomic Operations",
        "intro": (
            "MongoDB stores all merchant, customer, transaction, receipt, dispute, and audit records using strict "
            "JSON Schema validators and compound indexes tuned for tenant-isolated queries."
        ),
        "sections": [
            ("Collections & Integrity Strategy", [
                "users & sessions: Unique email/user_id indexes; TTL index on sessions.expires_at for automatic token cleanup.",
                "customers: Unique customer_id + compound (merchant_id, normalized_name) index; atomic $inc/$gte guards prevent negative balances.",
                "transactions: Unique transaction_id + sparse unique (merchant_id, idempotency_key) + date-sorted indexes.",
                "receipt_records, receipt_acknowledgements & disputes: Unique receipt_token and (merchant_id, transaction_id) indexes.",
                "audit_logs & notification_records: Immutable event and reminder draft history scoped by merchant_id.",
                "Atlas Compatibility: Gracefully skips collMod when connected as an Atlas readWrite user while enforcing strict validation on creation.",
            ]),
        ],
        "takeaway": "Database-level uniqueness, TTL expiry, and atomic updates protect financial data under concurrency.",
    },
    {
        "kicker": "25 · THIRD-PARTY DEPENDENCIES & RISKS",
        "title": "Voice Providers, APIs, Cost & Availability Analysis",
        "intro": (
            "A key engineering strength of BoliKhata AI is that it requires zero paid AI, LLM, or Speech API keys to "
            "run. Below is a complete audit of all runtime dependencies, costs, and availability risks."
        ),
        "sections": [
            ("Dependency Inventory, Cost & Risk Matrix", [
                "Browser Web Speech API (SpeechRecognition / webkitSpeechRecognition): Cost = $0 (free browser engine). Risk: Requires Chrome/Edge + internet; unavailable in Firefox/some iOS WebViews; accuracy varies by mic/accent. Mitigation: Feature detection, clear error messages, editable transcript, and typed command fallback.",
                "Browser SpeechSynthesis API (TTS): Cost = $0. Risk: OS/device may lack dedicated regional voice packs (e.g., ta-IN). Mitigation: Automatic voice fallback + full text always rendered on screen.",
                "Deterministic Multilingual NLU Engine (In-House Python): Cost = $0 (zero external LLM API calls). Risk: Limited to programmed patterns/code-mixed rules vs. open-ended LLM chat. Mitigation: Confidence guards + clarification prompts + structured UI fallback.",
                "Cloud Hosting & DB (Vercel Hobby/Pro, Render Web Service, MongoDB Atlas M0/Dedicated): Cost = $0 free tiers available for pilot/hackathon. Risk: Render free tier cold-start latency (~30-50s). Mitigation: /ready probe + clear loading/retry states.",
            ]),
        ],
        "takeaway": "Zero paid API dependencies eliminate variable per-transaction burn while keeping clear fallbacks for browser variance.",
    },
    {
        "kicker": "26 · CONTAINERIZATION & CLOUD INFRASTRUCTURE",
        "title": "Docker Compose, Vercel, Render & MongoDB Atlas",
        "intro": (
            "BoliKhata AI runs identically in local Docker containers for reproducible development and in split cloud "
            "production across Vercel, Render, and MongoDB Atlas."
        ),
        "sections": [
            ("Local Docker & Live Cloud Topology", [
                "Docker Compose (docker-compose.yml): Orchestrates 3 healthy services — mongo (mongo:7 with persistent named volume), backend (FastAPI Dockerfile on internal mongodb://mongo:27017/bolikhata_ai), and frontend (Next.js production build).",
                f"Vercel Frontend ({VERCEL_URL}): Root directory BoliKhata-AI/frontend, Next.js preset, NEXT_PUBLIC_API_BASE_URL configured.",
                f"Render Backend ({RENDER_READY_URL}): Docker runtime from BoliKhata-AI/backend/Dockerfile, dynamic $PORT binding, /ready health check, strict CORS_ORIGINS.",
                "MongoDB Atlas: Managed cloud cluster (MONGODB_MODE=atlas) with bolikhata_ai database and readWrite user.",
            ]),
        ],
        "takeaway": "Portable containerization ensures judges and developers can run locally or test live in the cloud.",
    },
    {
        "kicker": "27 · AUTOMATED TESTING & QA VERIFICATION",
        "title": "Verified Test Suite & Build Checks",
        "intro": (
            "Every critical backend invariant, voice parser rule, demo isolation boundary, TrustLoop lifecycle, "
            "and frontend production route has been verified using the repository's actual test and build commands."
        ),
        "sections": [
            ("Observed Automated Verification Results", [
                "Backend Pytest Suite (pytest BoliKhata-AI/tests -v): 24 passed, 0 failed, 0 skipped.",
                "Covered Backend Suites: Auth & Isolation (6 tests), TrustLoop & Business Pulse (1 test), Judge Demo Access & Reset (1 test), Multilingual NLU (5 tests), Transaction Engine & Concurrency (3 tests), MongoDB Architecture (3 tests), Business Features & CSV (1 test), Voice BI Queries (1 test), API v1 & E2E Workflow (3 tests).",
                "Frontend TypeScript (npx tsc --noEmit): Passed with 0 errors.",
                "Frontend Linting (npm run lint): Passed with 0 errors and 0 warnings.",
                "Frontend Production Build (npm run build): Passed — 30/30 App Router routes built cleanly.",
            ]),
        ],
        "takeaway": "24/24 automated backend tests and 30/30 Next.js production routes pass with zero errors.",
    },
    {
        "kicker": "28 · END-TO-END ACCEPTANCE SCENARIO",
        "title": "Complete Real-World Judge Demonstration Script",
        "intro": (
            "The entire BoliKhata AI experience can be demonstrated end-to-end in under three minutes using real "
            "MongoDB persistence in the isolated BoliKhata Demo Store."
        ),
        "sections": [
            ("Verified Acceptance Flow", [
                "1. Open https://boli-khata-ai.vercel.app/ and click 'Explore Live Demo' -> enters BoliKhata Demo Store.",
                "2. Inspect Ravi's initial seeded balance: ₹1,000 credit - ₹200 repayment = ₹800 outstanding.",
                "3. Open Voice Assistant and speak (or type): 'Add 500 rupees credit to Ravi.' -> Preview shows ₹800 -> ₹1,300.",
                "4. Click Confirm & Save -> MongoDB persists entry; TrustLoop Digital Receipt banner appears.",
                "5. Open the QR Receipt link (/receipt/<token>) and click 'Acknowledge Record' -> status updates to ACKNOWLEDGED.",
                "6. Ask 'How much does Ravi owe?' -> Backend retrieves ₹1,300 from MongoDB and speaks the answer.",
                "7. Record ₹200 repayment -> Balance updates to ₹1,100; check Business Pulse on /app/reports and TrustLoop on /app/trustloop.",
            ]),
        ],
        "takeaway": "Every step in the judge demo executes real API calls and persists to MongoDB.",
    },
    {
        "kicker": "29 · GO-TO-MARKET (GTM) PLAN",
        "title": "Phased Rollout From Kirana Pilot to Regional Scale",
        "intro": (
            "Adopting financial software among small Indian merchants requires community trust, zero onboarding "
            "friction, and clear value within the first five minutes of use."
        ),
        "sections": [
            ("Three-Phase Go-To-Market Strategy", [
                "Phase 1 — Focused Kirana & Retail Pilot (Months 1-3): Onboard 50-100 English and Tamil/Tanglish kirana stores in Chennai/Coimbatore via local merchant associations; collect real shop-counter audio edge cases and refine NLU vocabulary.",
                "Phase 2 — TrustLoop Viral Merchant-to-Customer Loop (Months 4-8): Every TrustLoop QR receipt shared with neighborhood buyers acts as organic brand discovery; local service providers and neighboring shops adopt via PWA install.",
                "Phase 3 — Multilingual & Ecosystem Expansion (Months 9-18): Expand tested NLU and speech packs for Hindi, Telugu, Kannada, and Malayalam; add optional merchant-configured SMS/WhatsApp gateway connectors and UPI payment-link helpers.",
            ]),
            ("Sustainable Monetization Path (Post-Pilot)", [
                "Core voice khata & basic customer ledger remain free for micro-merchants; optional paid tier for multi-staff shops, automated backup/exports, and configured messaging credits.",
            ]),
        ],
        "takeaway": "TrustLoop creates a built-in, zero-ad-spend distribution loop between merchants and local buyers.",
    },
    {
        "kicker": "30 · KNOWN LIMITATIONS, ROADMAP & LINKS",
        "title": "Honest Engineering Summary & Submission Links",
        "intro": (
            "BoliKhata AI is built with full transparency around current prototype boundaries and a clear engineering "
            "roadmap toward wide-scale regional deployment."
        ),
        "sections": [
            ("Current Limitations (Documented Honestly)", [
                "Browser Speech Recognition: Live mic transcription depends on Chrome/Edge Web Speech API and internet connectivity; typed fallback is always available.",
                "Regional Speech Coverage: EN-IN and Tamil/Tanglish NLU are unit-tested; Hindi/Telugu/Kannada/Malayalam live speech depends on device/OS speech packs.",
                "External Messaging: Reminder drafts and status tracking work in MongoDB; automatic WhatsApp/SMS delivery requires external provider credentials.",
                "Offline Queueing: PWA offline fallback page is active; offline background transaction queueing is planned for the next release.",
            ]),
            ("Accessible Project Links", [
                f"Live Application (Vercel): {VERCEL_URL}",
                f"Source Code (GitHub): {GITHUB_URL}",
                f"Backend Readiness Probe (Render): {RENDER_READY_URL}",
                "Author: Jaswant Karun S A",
            ]),
        ],
        "takeaway": "Thank you for reviewing BoliKhata AI — Your Business Ledger. Just by Speaking.",
    },
]


def draw_clickable_url_line(
    c: canvas.Canvas, x: float, y: float, text: str, max_w: float
) -> float:
    """Draw a bullet line and attach clickable PDF link annotations for any URLs."""
    urls = [u for u in (VERCEL_URL, GITHUB_URL, RENDER_READY_URL) if u in text]
    lines = simpleSplit(text, "Helvetica", 10.5, max_w)
    c.setFillColor(BLUE)
    c.circle(x - 10, y + 3.5, 2.5, stroke=0, fill=1)

    for line in lines:
        has_url = any(u in line for u in urls)
        c.setFillColor(BLUE if has_url else BODY)
        c.setFont("Helvetica-Bold" if has_url else "Helvetica", 10.5)
        c.drawString(x, y, line)
        if has_url:
            for u in urls:
                if u in line:
                    prefix = line.split(u)[0]
                    ux = x + c.stringWidth(prefix, "Helvetica-Bold", 10.5)
                    uw = c.stringWidth(u, "Helvetica-Bold", 10.5)
                    c.linkURL(u, (ux, y - 3, ux + uw, y + 11), relative=0)
        y -= 15
    return y - 5


def build_pdf() -> None:
    page_w, page_h = letter  # 612 x 792 pt (Portrait for rich full-page readability)
    c = canvas.Canvas(str(OUT_PATH), pagesize=(page_w, page_h))
    c.setTitle("BoliKhata AI — Project Submission Document")
    c.setAuthor("Jaswant Karun S A")

    total = len(PAGES)
    for idx, page in enumerate(PAGES, start=1):
        # White page canvas
        c.setFillColor(colors.white)
        c.rect(0, 0, page_w, page_h, stroke=0, fill=1)

        # Top brand accent strip
        c.setFillColor(NAVY)
        c.rect(0, page_h - 12, page_w, 12, stroke=0, fill=1)
        c.setFillColor(BLUE)
        c.rect(0, page_h - 12, 220, 12, stroke=0, fill=1)
        c.setFillColor(CYAN)
        c.rect(0, page_h - 12, 95, 12, stroke=0, fill=1)

        # Header metadata bar
        c.setFillColor(SLATE)
        c.setFont("Helvetica-Bold", 8.5)
        c.drawString(46, page_h - 34, "BOLIKHATA AI · PROJECT SUBMISSION")
        c.drawRightString(page_w - 46, page_h - 34, "Jaswant Karun S A")
        c.setStrokeColor(BORDER)
        c.line(46, page_h - 42, page_w - 46, page_h - 42)

        # Kicker & Title
        c.setFillColor(INDIGO)
        c.setFont("Helvetica-Bold", 10)
        c.drawString(46, page_h - 66, page["kicker"])

        title_lines = simpleSplit(page["title"], "Helvetica-Bold", 19, page_w - 92)
        y = page_h - 90
        c.setFillColor(NAVY)
        c.setFont("Helvetica-Bold", 19)
        for tl in title_lines:
            c.drawString(46, y, tl)
            y -= 23

        # Intro summary paragraph
        y -= 4
        intro_lines = simpleSplit(page["intro"], "Helvetica", 11, page_w - 92)
        c.setFillColor(SLATE)
        c.setFont("Helvetica", 11)
        for il in intro_lines:
            c.drawString(46, y, il)
            y -= 15.5
        y -= 10

        # Structured content cards filling top-to-bottom
        for sec_title, bullets in page["sections"]:
            # Estimate card height dynamically
            line_count = sum(
                len(simpleSplit(b, "Helvetica", 10.5, page_w - 134)) for b in bullets
            )
            card_h = 34 + line_count * 15 + len(bullets) * 5 + 10
            card_bottom = y - card_h

            c.setFillColor(LIGHT_BG)
            c.setStrokeColor(BORDER)
            c.roundRect(46, card_bottom, page_w - 92, card_h, 10, stroke=1, fill=1)

            c.setFillColor(NAVY)
            c.setFont("Helvetica-Bold", 11.5)
            c.drawString(62, y - 22, sec_title)

            by = y - 42
            for b in bullets:
                by = draw_clickable_url_line(c, 76, by, b, page_w - 134)

            y = card_bottom - 14

        # Bottom Key Takeaway Banner
        takeaway_lines = simpleSplit(
            f"Key Takeaway: {page['takeaway']}", "Helvetica-Bold", 10.5, page_w - 124
        )
        tk_h = 20 + len(takeaway_lines) * 14
        tk_y = max(56, min(y - tk_h, 118))
        c.setFillColor(BLUE_BG)
        c.setStrokeColor(BLUE)
        c.roundRect(46, tk_y, page_w - 92, tk_h, 8, stroke=1, fill=1)
        c.setFillColor(NAVY)
        c.setFont("Helvetica-Bold", 10.5)
        ty = tk_y + tk_h - 17
        for tl in takeaway_lines:
            c.drawString(60, ty, tl)
            ty -= 14

        # Footer with clickable Vercel & GitHub links on every page
        c.setStrokeColor(BORDER)
        c.line(46, 42, page_w - 46, 42)
        c.setFillColor(BLUE)
        c.setFont("Helvetica-Bold", 8.5)
        live_lbl = "Live App: boli-khata-ai.vercel.app"
        gh_lbl = "GitHub: Jaswant-Karun/BoliKhata-AI"
        c.drawString(46, 26, live_lbl)
        lw = c.stringWidth(live_lbl, "Helvetica-Bold", 8.5)
        c.linkURL(VERCEL_URL, (46, 22, 46 + lw, 36), relative=0)

        sep = "  |  "
        c.setFillColor(SLATE)
        c.setFont("Helvetica", 8.5)
        c.drawString(46 + lw, 26, sep)
        sw = c.stringWidth(sep, "Helvetica", 8.5)

        c.setFillColor(BLUE)
        c.setFont("Helvetica-Bold", 8.5)
        gx = 46 + lw + sw
        c.drawString(gx, 26, gh_lbl)
        gw = c.stringWidth(gh_lbl, "Helvetica-Bold", 8.5)
        c.linkURL(GITHUB_URL, (gx, 22, gx + gw, 36), relative=0)

        c.setFillColor(SLATE)
        c.setFont("Helvetica", 8.5)
        c.drawRightString(page_w - 46, 26, f"Page {idx} of {total}")

        c.showPage()

    c.save()
    size_kb = OUT_PATH.stat().st_size / 1024.0
    print(f"Generated {OUT_PATH} ({total} pages, {size_kb:.1f} KB)")


if __name__ == "__main__":
    build_pdf()
