# BoliKhata AI

**Voice-First Financial Management for India's Small Merchants**

BoliKhata AI enables Indian kirana shopkeepers, street vendors, and small retail merchants to record customer credit (`CREDIT`), repayments (`REPAYMENT`), and balance inquiries using natural speech.

## Monorepo Structure

- `frontend/` — Next.js (App Router, TypeScript, Tailwind CSS) voice-first web application
- `backend/` — Python FastAPI REST API with modular layers (`api`, `core`, `database`, `models`, `schemas`, `services`, `middleware`, `utils`)
- `ai-engine/` — Speech recognition, language processing, intent extraction, and conversation management modules
- `database/` — MongoDB configuration, index definitions, and seed scripts
- `docs/` — Architecture, API, deployment, and demo documentation
- `tests/` — Frontend, backend, and integration test suites
- `deployment/` — Dockerfiles and deployment helper scripts

## Quick Start (Phase 1 Independent Verification)

### Backend
```bash
cd backend
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
