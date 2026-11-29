# BoliKhata AI

**Your Business Ledger. Just by Speaking.**

Voice-first credit and repayment management for India's small merchants, kirana shopkeepers, and street vendors — built for **Scalar Hackathon Round 2**.

---

## 1. Product Purpose & Problem Statement
Small merchants across India manage dozens of daily *udhaar* (credit) and repayment transactions while serving customers in busy shops. Paper notebooks get lost or damaged, manual totals cause arithmetic errors, and traditional bookkeeping apps require slow typing and accounting jargon.

**BoliKhata AI** lets merchants speak naturally — *"Add 500 rupees credit to Ravi"* or *"How much does Ravi owe?"* — previews the parsed transaction, asks for explicit voice and visual confirmation, and records verified balances in MongoDB.

## 2. Target Users
- Kirana shopkeepers
- Street vendors
- Small retail businesses
- Independent merchants
- Rural and semi-urban entrepreneurs

## 3. Core Features
- **Public SaaS Website**: Landing page (`/`), `/features`, `/how-it-works`, `/languages`, `/about`, `/privacy`, `/terms`, and `/design-system`.
- **Merchant Auth & Onboarding**: `bcrypt` password hashing, JWT access + rotating refresh tokens, onboarding for business name, category, location, and preferred language.
- **Voice-First Workspace (`/app` & `/app/voice`)**: Browser Web Speech API (`SpeechRecognition` + `SpeechSynthesis`), live audio-level waveform, Start/Pause/Resume/Retry controls, typed-input fallback, and overlap prevention.
- **Multilingual NLU**: Deterministic parser supporting English, Tamil-English (Tanglish), and Hindi-English (Hinglish) with confidence & ambiguity guards (zero paid API keys required).
- **Digital Ledger & Transaction Engine**: Customer profiles (`/app/customers/[id]`), partial/full repayments, over-repayment prevention, `idempotency_key` deduplication, immutable reversals (`/reverse`), and audit logs.
- **Voice BI Queries & Reports**: Spoken answers for pending payments, daily/weekly credit & repayment totals, cleared customers, recent transactions, and CSV export (`/api/v1/reports/export.csv`).
- **Payment Reminder Drafts**: Draft reminders requiring explicit merchant approval before marking sent.

## 4. Architecture

```
Next.js Frontend (App Router, TypeScript, Tailwind CSS)
   │  Web Speech API (STT) + SpeechSynthesis (TTS)
   ▼  REST / JSON (Bearer JWT)
FastAPI Backend (/api/v1/*)
   │  Pydantic v2 · Multilingual NLU · Atomic Ledger · Audit Logs
   ▼  PyMongo AsyncMongoClient
MongoDB 7 (Local Docker / MongoDB Atlas)
   └─ Collections: users, sessions, customers, transactions, audit_logs, notification_records
```

## 5. Technology Stack
- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion
- **Backend**: Python 3.13, FastAPI, Pydantic v2, PyMongo (`AsyncMongoClient`), `bcrypt`, `PyJWT`
- **Database**: MongoDB 7 (with `$jsonSchema` validators and unique/compound indexes)
- **Infrastructure**: Docker, Docker Compose

## 6. Folder Structure
```
BoliKhata-AI/
├── frontend/                 # Next.js App Router application & Dockerfile
├── backend/                  # FastAPI modular API (api, core, database, repositories, schemas, services, middleware, utils)
├── ai-engine/                # Voice & NLU documentation and module layout
├── database/                 # MongoDB schema docs and dev seed script (seeds/seed_dev.py)
├── docs/                     # Architecture, database, deployment, and demo pitch deck/script
├── tests/                    # Backend & E2E integration pytest suites
├── docker-compose.yml
├── render.yaml
├── .env.example
└── LICENSE
```

## 7. Key API Endpoints (`/api/v1`)
- `GET /api/v1/health`, `GET /api/v1/health/ready`
- `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `POST /api/v1/auth/refresh`, `POST /api/v1/auth/logout`, `GET /api/v1/auth/me`, `POST /api/v1/auth/onboarding`, `PATCH /api/v1/auth/profile`
- `POST /api/v1/customers`, `GET /api/v1/customers`, `GET /api/v1/customers/{id}`, `GET /api/v1/customers/{id}/balance`, `PATCH /api/v1/customers/{id}`, `DELETE /api/v1/customers/{id}`
- `POST /api/v1/transactions/preview`, `POST /api/v1/transactions/confirm`, `POST /api/v1/transactions/{id}/reverse`, `GET /api/v1/transactions`
- `GET /api/v1/ledger`, `GET /api/v1/ledger/{customer_id}`
- `POST /api/v1/voice/interpret`
- `GET /api/v1/reports/summary`, `GET /api/v1/reports/export.csv`
- `POST /api/v1/reminders/draft`, `POST /api/v1/reminders/{id}/approve`, `GET /api/v1/reminders`

Interactive Swagger docs are available at `/docs` on the backend.

## 8. Docker Setup & Commands
No paid API keys are required. From `BoliKhata-AI/`:
```bash
# Build and start MongoDB, FastAPI backend, and Next.js frontend
docker compose up -d --build

# Check container status and health
docker compose ps

# Follow logs
docker compose logs -f

# Stop containers (preserves persistent mongo_data volume)
docker compose down
```
> **Warning:** Do not run `docker compose down -v` during normal shutdown; `-v` deletes the `mongo_data` volume.

See [docs/deployment/DOCKER.md](docs/deployment/DOCKER.md) and [docs/deployment/PRODUCTION_DEPLOYMENT.md](docs/deployment/PRODUCTION_DEPLOYMENT.md) for port configuration and Render/Vercel/Atlas deployment.

## 9. Running Tests
```bash
# Backend & E2E integration tests (requires local MongoDB)
backend\.venv\Scripts\pytest.exe tests -v

# Frontend checks
cd frontend
npx tsc --noEmit
npm run lint
npm run build
```

## 10. Known Limitations
- Browser `SpeechRecognition` (`webkitSpeechRecognition`) works best in Chrome/Edge and typically requires an active internet connection; a typed-input fallback is provided.
- English (`en-IN`), Tamil-English (`ta-IN`), and Hindi-English (`hi-IN`) NLU phrases are unit-tested. Telugu (`te-IN`), Kannada (`kn-IN`), and Malayalam (`ml-IN`) are selectable in the UI but have not yet been speech-tested with native speakers.

## 11. Screenshots
- Add screenshots of `/`, `/app`, `/app/customers/[id]`, and `/app/reports` in `docs/demo/screenshots/` after capturing from the live app.
