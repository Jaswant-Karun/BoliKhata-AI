"""Generate the BoliKhata AI Hackathon Submission Pitch Deck PDF using ReportLab."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import landscape, letter
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

OUT_PATH = Path(__file__).resolve().parent / "BoliKhata_AI_Pitch_Deck.pdf"

NAVY = colors.HexColor("#0B1F3A")
BLUE = colors.HexColor("#2563EB")
INDIGO = colors.HexColor("#4F46E5")
CYAN = colors.HexColor("#0891B2")
EMERALD = colors.HexColor("#059669")
SLATE = colors.HexColor("#475569")
LIGHT_BG = colors.HexColor("#F8FAFC")
CARD_BG = colors.HexColor("#FFFFFF")
BORDER = colors.HexColor("#CBD5E1")

SLIDES = [
    {
        "kicker": "SCALAR HACKATHON · PROJECT SUBMISSION",
        "title": "BoliKhata AI",
        "subtitle": "Your Business Ledger. Just by Speaking.",
        "bullets": [
            "Multilingual voice-first digital credit (udhaar) & repayment ledger for India's small merchants.",
            "Signature Innovation: BoliKhata TrustLoop — two-way QR digital receipts & customer acknowledgement.",
            "Live Web App (Vercel): https://boli-khata-ai.vercel.app/",
            "Source Code (GitHub): https://github.com/Jaswant-Karun/BoliKhata-AI.git",
            "Created by: Jaswant Karun",
        ],
    },
    {
        "kicker": "01 · PROBLEM STATEMENT",
        "title": "Why Paper Khatas & Typing Apps Fail Busy Merchants",
        "bullets": [
            "Manual udhaar notebooks get torn, smudged, or lost during busy counter hours.",
            "Serving multiple customers at once leads to forgotten repayments and awkward disputes.",
            "Hand-calculating partial repayments and running balances causes costly arithmetic errors.",
            "Traditional accounting apps rely on slow typing, menus, and English financial jargon.",
            "Merchants lack organized customer timelines and instant daily cashflow visibility.",
        ],
    },
    {
        "kicker": "02 · TARGET USERS & IMPACT",
        "title": "Designed for India's Everyday Shopkeepers",
        "bullets": [
            "Kirana & general grocery stores managing daily neighborhood udhaar accounts.",
            "Street vendors & market stalls needing hands-free, 5-second transaction logging.",
            "Small independent retailers & local service providers tracking partial repayments.",
            "Impact: Faster checkout, spoken confirmation to prevent mistakes, and fewer customer disputes.",
        ],
    },
    {
        "kicker": "03 · THE SOLUTION",
        "title": "Voice-First Digital Ledger With Explicit Guardrails",
        "bullets": [
            "Record CREDIT and REPAYMENT transactions by speaking naturally or via typed fallback.",
            "Spoken financial queries: 'How much does Ravi owe?', 'Who has pending payments?', 'Who owes me the most?'",
            "Customer-wise profiles with chronological timelines, search, date/type filters, and CSV export.",
            "Optional payment reminder drafts prepared from real balances (always merchant-approved first).",
        ],
    },
    {
        "kicker": "04 · SIGNATURE INNOVATION: BOLIKHATA TRUSTLOOP",
        "title": "Speak. Verify. Remember. Reconcile.",
        "bullets": [
            "Every confirmed transaction generates a cryptographically random receipt token & QR code.",
            "Customers open /receipt/<token> (no login needed) to Acknowledge Record or Report Discrepancy.",
            "Public receipt strictly hides internal database IDs, auth tokens, and other customers' records.",
            "Disputes preserve the original transaction and require an auditable merchant resolution note.",
            "Smart Khata Reconciliation tracks acknowledged, pending, and disputed counts per customer.",
        ],
    },
    {
        "kicker": "05 · VOICE & MULTILINGUAL WORKFLOW",
        "title": "Speak -> Understand -> Preview -> Confirm -> Save",
        "bullets": [
            "1. Browser Web Speech API captures live interim & final transcripts (with typed fallback).",
            "2. Backend NLU extracts intent, customer name, and amount (EN-IN & Tanglish prioritized).",
            "3. Preview shows Customer, Type, Amount, Current Balance, New Balance & Duplicate Warnings.",
            "4. Nothing is saved until explicit confirmation; FastAPI atomically updates MongoDB & speaks result.",
            "5. Language selector supports English (IN), Tamil (IN), Hindi, Telugu, Kannada, and Malayalam.",
        ],
    },
    {
        "kicker": "06 · BOLIKHATA BUSINESS PULSE & TRANSACTION SAFETY",
        "title": "Explainable Insights & Deterministic Ledger Integrity",
        "bullets": [
            "Business Pulse computes daily credit/repayments, yesterday comparison, and pending totals from MongoDB.",
            "Duplicate Detection: Flags same customer, type, and amount within 10-15 minutes without blocking valid repeats.",
            "Financial Invariants: Rejects <=0 amounts, prevents over-repayments, and enforces idempotency keys.",
            "Immutable Audit Trail: Every registration, transaction, reversal, receipt, and dispute is logged.",
        ],
    },
    {
        "kicker": "07 · JUDGE DEMO ACCESS (ZERO-FRICTION EVALUATION)",
        "title": "One-Click Live Demo Tenant in MongoDB",
        "bullets": [
            "Click 'Explore Live Demo' on the landing page or login screen (POST /api/v1/auth/demo).",
            "Issues a rate-limited JWT session for 'BoliKhata Demo Store' (isolated demo merchant).",
            "Pre-seeded in MongoDB with 5 customers (Ravi ₹800, Kumar ₹650, Priya ₹300, Suresh ₹0, Meena ₹350).",
            "Includes a persistent DEMO MODE banner, 4-step Guided Walkthrough, and safe Reset Demo Data.",
        ],
    },
    {
        "kicker": "08 · SYSTEM ARCHITECTURE & TECH STACK",
        "title": "Full-Stack Cloud & Containerized Architecture",
        "bullets": [
            "Frontend: Next.js 16.4.6 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Framer Motion, PWA.",
            "Voice & QR: Browser Web Speech API (STT), SpeechSynthesis (TTS), and qrcode.react SVG QR codes.",
            "Backend: Python 3.13, FastAPI (/api/v1), Pydantic v2, PyJWT, bcrypt password hashing.",
            "Database: MongoDB (PyMongo AsyncMongoClient) with strict $jsonSchema validators & compound indexes.",
            "Deployment: Vercel (Frontend), Render Docker Web Service (Backend), MongoDB Atlas, Docker Compose.",
        ],
    },
    {
        "kicker": "09 · VERIFIED TECHNICAL STATS & QA RESULTS",
        "title": "Tested End-to-End Across Backend, Frontend & Database",
        "stats": [
            ("24 / 24", "Pytest Tests Passing"),
            ("30 / 30", "Next.js Routes Built"),
            ("0", "TypeScript & ESLint Errors"),
            ("9", "MongoDB Collections & Indexes"),
        ],
        "bullets": [
            "Backend pytest suite: 24 passed, 0 failed, 0 skipped (Auth, Isolation, NLU, Concurrency, Demo, TrustLoop, Pulse).",
            "Frontend checks: npx tsc --noEmit (0 errors), npm run lint (0 warnings), npm run build (30/30 routes).",
            "Docker Compose: 3 healthy services (frontend, backend, mongo) with persistent named volume & /ready probe.",
        ],
    },
    {
        "kicker": "10 · HONEST LIMITATIONS & FUTURE ROADMAP",
        "title": "Transparent Engineering & Next Milestones",
        "bullets": [
            "Speech Recognition: Relies on Chrome/Edge Web Speech API & internet; typed fallback always available.",
            "Regional Languages: EN-IN & Tanglish NLU tested; Hindi/Telugu/Kannada/Malayalam depend on OS speech packs.",
            "External Messaging: Reminder drafts & status are persisted; WhatsApp/SMS delivery requires provider keys.",
            "Offline Sync: PWA offline fallback page is active; queued background sync is planned for next phase.",
            "Live Links: https://boli-khata-ai.vercel.app/  |  https://github.com/Jaswant-Karun/BoliKhata-AI.git",
        ],
    },
]


def draw_wrapped_bullet(c: canvas.Canvas, x: float, y: float, text: str, max_w: float) -> float:
    lines = simpleSplit(text, "Helvetica", 13, max_w)
    c.setFillColor(BLUE)
    c.circle(x - 14, y + 4, 3.2, stroke=0, fill=1)
    c.setFillColor(NAVY)
    c.setFont("Helvetica", 13)
    for line in lines:
        c.drawString(x, y, line)
        y -= 18
    return y - 10


def build_deck() -> None:
    page_w, page_h = landscape(letter)
    c = canvas.Canvas(str(OUT_PATH), pagesize=(page_w, page_h))

    for idx, slide in enumerate(SLIDES, start=1):
        # Clean white background + top accent bar
        c.setFillColor(colors.white)
        c.rect(0, 0, page_w, page_h, stroke=0, fill=1)

        c.setFillColor(NAVY)
        c.rect(0, page_h - 14, page_w, 14, stroke=0, fill=1)
        c.setFillColor(BLUE)
        c.rect(0, page_h - 14, 220, 14, stroke=0, fill=1)
        c.setFillColor(CYAN)
        c.rect(0, page_h - 14, 90, 14, stroke=0, fill=1)

        # Kicker
        c.setFillColor(INDIGO)
        c.setFont("Helvetica-Bold", 10.5)
        c.drawString(52, page_h - 58, slide["kicker"])

        # Title
        c.setFillColor(NAVY)
        c.setFont("Helvetica-Bold", 28 if idx == 1 else 22)
        c.drawString(52, page_h - 92, slide["title"])

        y_cursor = page_h - 122
        if "subtitle" in slide:
            c.setFillColor(CYAN)
            c.setFont("Helvetica-Bold", 15)
            c.drawString(52, y_cursor, slide["subtitle"])
            y_cursor -= 32

        # Optional 4-card stats row
        if "stats" in slide:
            stats = slide["stats"]
            gap = 12
            box_w = (page_w - 104 - gap * (len(stats) - 1)) / len(stats)
            box_h = 64
            box_y = y_cursor - box_h + 6
            for i, (val, lbl) in enumerate(stats):
                bx = 52 + i * (box_w + gap)
                c.setFillColor(LIGHT_BG)
                c.setStrokeColor(BORDER)
                c.roundRect(bx, box_y, box_w, box_h, 10, stroke=1, fill=1)
                c.setFillColor(BLUE)
                c.setFont("Helvetica-Bold", 20)
                c.drawString(bx + 14, box_y + 32, val)
                c.setFillColor(SLATE)
                c.setFont("Helvetica-Bold", 9.5)
                c.drawString(bx + 14, box_y + 14, lbl)
            y_cursor = box_y - 16

        # Content card
        card_top = y_cursor + 4
        card_bottom = 62
        card_h = card_top - card_bottom
        c.setFillColor(LIGHT_BG)
        c.setStrokeColor(BORDER)
        c.roundRect(52, card_bottom, page_w - 104, card_h, 12, stroke=1, fill=1)

        text_y = card_top - 30
        max_text_w = page_w - 156
        for bullet in slide["bullets"]:
            text_y = draw_wrapped_bullet(c, 92, text_y, bullet, max_text_w)

        # Footer
        c.setFillColor(SLATE)
        c.setFont("Helvetica", 9)
        c.drawString(
            52,
            32,
            "BoliKhata AI · https://boli-khata-ai.vercel.app/ · Created by Jaswant Karun",
        )
        c.drawRightString(page_w - 52, 32, f"Slide {idx} of {len(SLIDES)}")

        c.showPage()

    c.save()
    print(f"Generated {OUT_PATH} ({len(SLIDES)} slides)")


if __name__ == "__main__":
    build_deck()
