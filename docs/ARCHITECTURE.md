# BoliKhata AI — System Architecture, Dependency Report & Roadmap

## 1. Environment & Dependency Report (Steps 1 & 2)

### Workspace Inspection
- **Workspace Path**: `c:\Users\jaswant karun\BoliKhata AI`
- **Status**: Greenfield repository (no pre-existing application source files; only `docs/ARCHITECTURE.md`).

### Installed Tooling
| Tool | Version | Status |
| :--- | :--- | :--- |
| **Node.js** | `v22.17.0` | Installed & Ready |
| **npm** | `11.7.0` | Installed & Ready |
| **Python** | `3.13.5` | Installed & Ready |
| **pip** | `26.2` | Installed & Ready |
| **Git** | `2.50.0.windows.1` | Installed (repo not yet initialized) |
| **Docker CLI** | `29.9.2` (build `a82e528`) | Installed |
| **Docker Compose** | `v5.6.1` | Installed |
| **Docker Daemon** | — | **Not running** (`dockerDesktopLinuxEngine` pipe unavailable; must be started for Phase 5) |

### Backend Python Dependencies (Observed in Global Python Environment)
| Package | Installed Version | Role |
| :--- | :--- | :--- |
| `fastapi` | `0.115.7` | REST API framework |
| `uvicorn` | `0.34.0` | ASGI server |
| `pydantic` | `2.11.9` | Schema & request/response validation |
| `pydantic-settings` | `2.11.0` | Environment configuration |
| `pymongo` | `4.20.0` | MongoDB driver (supports sync + `AsyncMongoClient`) |
| `pytest` | `8.3.4` | Automated testing |
| `httpx` | `0.28.1` | FastAPI `TestClient` / async HTTP tests |
| `python-dotenv` | `1.0.1` | `.env` loading |
| `PyJWT` / `bcrypt` | `2.10.1` / `5.0.0` | Lightweight merchant session auth |

*(Note: A dedicated `backend/.venv` or Docker image will pin exact versions in `backend/requirements.txt`.)*

### Frontend Node Dependencies (To Be Installed in Phase 1)
- `next` (App Router, TypeScript), `react`, `react-dom`
- `tailwindcss`, `postcss`, `autoprefixer`
- `lucide-react` (icons)
- `framer-motion` (restrained animations & waveform transitions)
- TypeScript types (`@types/node`, `@types/react`, `@types/react-dom`)

---

## 2. System Architecture (Step 3)

```
+-----------------------------------------------------------------------+
|                    Next.js Frontend (Port 3000)                       |
|  - App Router, React, TypeScript, Tailwind CSS, Framer Motion         |
|  - Web Speech API (SpeechRecognition) + SpeechSynthesis API (TTS)     |
|  - Modules: Landing, Auth, Onboarding, Voice Workspace, Ledger,       |
|             Repayments, Financial Summary, Settings                   |
+-----------------------------------+-----------------------------------+
                                    | REST / JSON (NEXT_PUBLIC_API_URL)
                                    v
+-----------------------------------------------------------------------+
|                    FastAPI Backend (Port 8000)                        |
|  - Pydantic v2 Validation & Structured Error Responses                |
|  - Voice Intent & Entity Interpreter (Deterministic + Multilingual)   |
|  - Transaction Preview & Idempotent Confirmation Engine               |
|  - Atomic Balance Updates + Audit Trail Service                       |
+-----------------------------------+-----------------------------------+
                                    | PyMongo (MONGODB_URI)
                                    v
+-----------------------------------------------------------------------+
|                    MongoDB 7 (Port 27017)                             |
|  - Database: bolikhata_ai                                             |
|  - Collections: users, customers, transactions, audit_logs            |
|  - Persistent Named Volume: mongo_data                                |
+-----------------------------------------------------------------------+
```

---

## 3. Product Modules & Frontend Routing (Steps 4 & 5)

| Module | Route | Responsibility |
| :--- | :--- | :--- |
| **Public Landing Page** | `/` | BoliKhata AI value proposition, language preview, CTA to start/sign in |
| **Authentication** | `/auth` | Simple merchant sign-in / quick-start profile (phone/PIN or demo merchant session) |
| **Merchant Onboarding** | `/onboarding` | Shop name, merchant name, primary language selection (`en-IN`, `ta-IN`, `hi-IN`, `te-IN`, `kn-IN`, `ml-IN`) |
| **Voice Assistant Workspace** | `/workspace` | Primary screen: central mic button, live waveform, transcript, TTS response, confirmation card |
| **Customer Management & Ledger** | `/customers` | Searchable customer list, outstanding balances, create customer |
| **Customer Detail & History** | `/customers/[id]` | Per-customer credit/repayment timeline and balance breakdown |
| **Repayments & Quick Entry** | `/workspace` & `/customers/[id]` | Voice-first or manual fallback repayment with balance cap validation |
| **Financial Summary** | `/summary` | Total outstanding credit, total repayments, customer count, recent transactions |
| **Settings** | `/settings` | Preferred language, TTS voice/rate toggle, shop profile, microphone test |

---

## 4. Database Design (`bolikhata_ai`) (Step 5)

### `users`
- `user_id` (str, unique)
- `name` (str)
- `shop_name` (str)
- `phone` (optional str)
- `preferred_language` (str, default `"en-IN"`)
- `created_at` (datetime)

### `customers`
- `customer_id` (str, unique, indexed)
- `name` (str)
- `normalized_name` (str, indexed — lowercase trimmed for matching)
- `phone` (optional str)
- `total_credit` (float, `>= 0`)
- `total_repaid` (float, `>= 0`)
- `outstanding_balance` (float, `>= 0`; invariant: `total_credit - total_repaid`)
- `created_at` (datetime)
- `updated_at` (datetime)

### `transactions`
- `transaction_id` (str, unique, indexed)
- `customer_id` (str, indexed)
- `customer_name` (str)
- `transaction_type` (`"CREDIT"` | `"REPAYMENT"`)
- `amount` (float, strictly `> 0`)
- `description` (str)
- `idempotency_key` (str, unique sparse index — prevents duplicate submissions)
- `transaction_date` (datetime)
- `created_at` (datetime)

### `audit_logs`
- `log_id` (str, unique)
- `action` (str: `CUSTOMER_CREATED`, `TRANSACTION_PREVIEWED`, `TRANSACTION_CONFIRMED`, `VALIDATION_FAILED`)
- `entity_type` (str)
- `entity_id` (str)
- `details` (dict)
- `created_at` (datetime)

### Consistency & Validation Rules
1. Never allow `amount <= 0`.
2. Never allow `REPAYMENT` where `amount > customer.outstanding_balance`.
3. Enforce atomic conditional updates (`find_one_and_update` with `outstanding_balance >= amount` for repayments) so concurrent requests cannot produce negative balances.
4. Enforce `idempotency_key` to prevent accidental double-clicks or repeated voice confirmations.
5. Voice interpreter never writes to MongoDB directly.

---

## 5. Core API Contracts (Step 5)

- `GET /api/health` — Returns API status and MongoDB ping status.
- `POST /api/customers` — Create customer (`name`, optional `phone`).
- `GET /api/customers?q=` — List/search customers sorted by `updated_at` / `name`.
- `GET /api/customers/{customer_id}` — Customer details + transaction history.
- `GET /api/customers/{customer_id}/balance` — Current `total_credit`, `total_repaid`, `outstanding_balance`.
- `POST /api/voice/interpret` — Input: `{ transcript, language, confidence }`. Output: `{ intent, customer_name, matched_customer_id, amount, transaction_type, needs_clarification, confirmation_prompt, spoken_response }`.
- `POST /api/transactions/preview` — Validates proposed transaction against DB state without mutating data.
- `POST /api/transactions/confirm` — Validates, checks `idempotency_key`, atomically updates customer & inserts transaction + audit log.
- `GET /api/transactions?customer_id=&limit=` — Lists recent transactions.

---

## 6. Proposed Folder Structure

```
BoliKhata AI/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx                 # Public landing / onboarding entry
│   │   │   ├── auth/page.tsx            # Merchant sign-in
│   │   │   ├── onboarding/page.tsx      # Language & shop setup
│   │   │   ├── workspace/page.tsx       # Main voice assistant workspace
│   │   │   ├── customers/page.tsx       # Customer ledger & search
│   │   │   ├── customers/[id]/page.tsx  # Customer history & balance
│   │   │   ├── summary/page.tsx         # Financial summary
│   │   │   └── settings/page.tsx        # Language & voice settings
│   │   ├── components/                  # MicButton, Waveform, ConfirmCard, Nav, etc.
│   │   ├── lib/                         # api.ts, speech.ts, languages.ts
│   │   └── types/                       # Shared TS types
│   ├── Dockerfile
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── db.py
│   │   ├── models/
│   │   ├── routers/
│   │   └── services/
│   ├── tests/
│   ├── Dockerfile
│   └── requirements.txt
├── docs/
│   └── ARCHITECTURE.md
├── docker-compose.yml
├── .env.example
├── .dockerignore
└── README.md
```

---

## 7. Docker Plan (Step 6)

- **`mongo` service**: `mongo:7` image, named volume `mongo_data:/data/db`, health check via `mongosh --eval "db.adminCommand('ping')"`.
- **`backend` service**: Python 3.13-slim + `uvicorn app.main:app --host 0.0.0.0 --port 8000`, `MONGODB_URI=mongodb://mongo:27017/bolikhata_ai`, `depends_on: mongo (service_healthy)`, health check on `/api/health`.
- **`frontend` service**: Multi-stage Node 22 build (`next build` + `next start`), `NEXT_PUBLIC_API_URL=http://localhost:8000`, `depends_on: backend (service_healthy)`.
- Local dev outside Docker uses `MONGODB_URI=mongodb://localhost:27017/bolikhata_ai`.

---

## 8. Browser Speech Limitations, Multilingual Risks & Fallbacks (Step 7)

| Risk / Limitation | Impact | Mitigation / Fallback |
| :--- | :--- | :--- |
| **Browser Support** | `SpeechRecognition` (`webkitSpeechRecognition`) works reliably in Chrome/Edge; unsupported in Firefox and restricted in some mobile WebViews. | Feature-detect on mount; show clear banner + seamless **text input fallback** so users can still type or test commands. |
| **HTTPS / Mic Permissions** | Browsers block microphone access on non-secure origins (except `localhost`). | Handle `not-allowed` / `audio-capture` errors gracefully with actionable permission prompts. |
| **Regional Accents & Code-Switching (Tanglish/Hinglish)** | Browser STT may transcribe Tamil/Hindi words phonetically in Latin script or mixed Unicode (e.g., `"ரவிக்கு 500 ரூபாய் கடன்"` or `"Ravi ku 500 credit"`). | Normalize numbers (digits + Indian number words), support bilingual keyword dictionaries (English + Tamil/Tanglish prioritized and tested; Hindi/Telugu/Kannada/Malayalam structured with explicit testing caveats). |
| **Background Noise & Low Confidence** | Shop environments are noisy; partial or garbled transcripts risk wrong amounts. | Check `confidence` score and entity completeness; if `< threshold` or ambiguous, **never guess**—return `CLARIFICATION_REQUIRED` and ask merchant to repeat. |
| **TTS Voice Availability** | `speechSynthesis` may lack `ta-IN` or regional voices on some OS installations. | Select matching `lang` voice if installed, otherwise gracefully fall back to `en-IN` / default voice while always displaying the text response. |

---

## 9. Phased Implementation Roadmap (Step 8)

- **PHASE 1 — Repository structure, frontend foundation and UI**: Initialize Next.js (App Router, TypeScript, Tailwind CSS, Lucide, Framer Motion), build mobile-first UI screens (Landing, Onboarding, Voice Workspace, Customer Ledger, Confirmation Card, Summary, Settings).
- **PHASE 2 — FastAPI backend and MongoDB integration**: Build FastAPI app, Pydantic models, MongoDB connection + indexes, customer/transaction/balance/health endpoints, atomic balance updates, audit logging, and pytest unit/integration tests.
- **PHASE 3 — Voice engine and multilingual interaction**: Implement Web Speech API STT + SpeechSynthesis TTS wrappers, backend `POST /api/voice/interpret` parser (prioritizing English + Tamil-English mixed speech), clarification & retry flows, and text fallback.
- **PHASE 4 — End-to-end transaction flow**: Connect frontend voice workspace to backend interpret -> preview -> confirm -> MongoDB -> immediate balance update -> voice balance inquiry.
- **PHASE 5 — Docker containerization and deployment**: Add `frontend/Dockerfile`, `backend/Dockerfile`, `docker-compose.yml`, `.env.example`, `.dockerignore`, and verify `docker compose up --build` end-to-end.
- **PHASE 6 — Full QA, security, GitHub and hackathon demo preparation**: Run full test suite, verify security/no-secrets, finalize `README.md`, API docs, 3-minute demo script, and pitch deck outline.
