"""Generate the BoliKhata AI Round 2 Pitch Deck PDF using ReportLab."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import landscape, letter
from reportlab.pdfgen import canvas

OUT_PATH = Path(__file__).resolve().parent / "BoliKhata_AI_Pitch_Deck.pdf"

NAVY = colors.HexColor("#0F172A")
BLUE = colors.HexColor("#2563EB")
CYAN = colors.HexColor("#06B6D4")
SLATE = colors.HexColor("#475569")
LIGHT_BG = colors.HexColor("#F8FAFC")
BORDER = colors.HexColor("#CBD5E1")

SLIDES = [
    {
        "kicker": "SCALAR HACKATHON ROUND 2",
        "title": "BoliKhata AI",
        "subtitle": "Your Business Ledger. Just by Speaking.",
        "bullets": [
            "Voice-first credit & repayment management for India's small merchants.",
            "Speak naturally in English or Tamil-English to record udhaar & check balances.",
            "Zero paid API keys required — runs locally via Docker Compose.",
        ],
    },
    {
        "kicker": "01 · THE PROBLEM",
        "title": "Paper Khatas & Typing Apps Fail Busy Merchants",
        "bullets": [
            "Handwritten udhaar notebooks get torn, smudged, or misplaced.",
            "Serving multiple customers at once leads to forgotten credit entries.",
            "Manual totals and partial repayments cause costly calculation errors.",
            "Traditional accounting apps require slow typing and complex menus.",
        ],
    },
    {
        "kicker": "02 · TARGET USERS",
        "title": "Built for India's Everyday Entrepreneurs",
        "bullets": [
            "Kirana shopkeepers managing daily neighborhood credit.",
            "Street vendors and market stall owners with hands-busy workflows.",
            "Small retail businesses & independent service providers.",
            "Rural and semi-urban merchants preferring voice over typing.",
        ],
    },
    {
        "kicker": "03 · THE PRODUCT",
        "title": "Voice-First Digital Ledger with Financial Guardrails",
        "bullets": [
            "Record CREDIT and REPAYMENT transactions by speaking.",
            "Ask natural questions: 'How much does Ravi owe?' or 'Who has pending payments?'",
            "Customer-wise profiles, daily/weekly summaries, and CSV export.",
            "Optional payment reminder drafts with explicit merchant approval.",
        ],
    },
    {
        "kicker": "04 · VOICE WORKFLOW",
        "title": "Speak -> Understand -> Confirm -> Save",
        "bullets": [
            "1. Merchant taps mic and speaks: 'Add 500 rupees credit to Ravi.'",
            "2. Backend NLU extracts Customer (Ravi), Type (CREDIT), and Amount (500).",
            "3. System previews & reads details aloud — asks for explicit confirmation.",
            "4. FastAPI validates & atomically saves to MongoDB; balance updates immediately.",
        ],
    },
    {
        "kicker": "05 · ARCHITECTURE & TECH STACK",
        "title": "Production-Grade Full-Stack Architecture",
        "bullets": [
            "Frontend: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion.",
            "Voice Layer: Browser Web Speech API (STT) + SpeechSynthesis API (TTS).",
            "Backend: Python 3.13, FastAPI (/api/v1), Pydantic v2, bcrypt, PyJWT.",
            "Database & Infra: MongoDB 7 (PyMongo AsyncMongoClient) + Docker Compose.",
        ],
    },
    {
        "kicker": "06 · DEPENDENCIES & ZERO-KEY DESIGN",
        "title": "Runs Out-of-the-Box Without Paid API Keys",
        "bullets": [
            "Browser-native speech recognition & synthesis eliminate paid STT/TTS keys.",
            "Deterministic multilingual NLU parser handles English, Tanglish, and Hinglish.",
            "Strict financial invariants: no zero/negative amounts, no over-repayments.",
            "Idempotency keys & immutable reversal entries guarantee ledger reconciliation.",
        ],
    },
    {
        "kicker": "07 · EXPECTED IMPACT",
        "title": "Faster Checkout & Fewer Disputes",
        "bullets": [
            "Hands-free transaction logging in seconds while serving customers.",
            "Spoken & visual confirmation eliminates accidental wrong entries.",
            "Clear customer-wise balances build trust and reduce payment disputes.",
            "Instant daily/weekly visibility and exportable CSV records.",
        ],
    },
    {
        "kicker": "08 · RISKS & MITIGATIONS",
        "title": "Honest Engineering for Real-World Constraints",
        "bullets": [
            "Browser Speech Variance: Feature-detect + clearly labelled typed-input fallback.",
            "Noisy Shops / Low Confidence: Never guess amounts; ask merchant to repeat.",
            "Regional Languages: English & Tanglish prioritized; Telugu/Kannada/Malayalam selectable.",
            "Concurrent Edits: Atomic MongoDB updates prevent negative balances.",
        ],
    },
    {
        "kicker": "09 · LAUNCH PLAN",
        "title": "From Hackathon Prototype to Merchant Pilot",
        "bullets": [
            "Phase A (Now): Verified Docker Compose prototype + 22 automated tests.",
            "Phase B: Live cloud deployment (Vercel + Render + MongoDB Atlas).",
            "Phase C: Field pilot with Tamil & English kirana merchants to refine accents.",
            "Phase D: Expand tested voice coverage across Hindi, Telugu, Kannada, and Malayalam.",
        ],
    },
]


def build_deck() -> None:
    page_w, page_h = landscape(letter)
    c = canvas.Canvas(str(OUT_PATH), pagesize=(page_w, page_h))

    for idx, slide in enumerate(SLIDES, start=1):
        # Clean white background + top accent bar
        c.setFillColor(colors.white)
        c.rect(0, 0, page_w, page_h, stroke=0, fill=1)

        c.setFillColor(NAVY)
        c.rect(0, page_h - 14, page_w, 14, stroke=0, fill=1)
        c.setFillColor(CYAN)
        c.rect(0, page_h - 14, 180, 14, stroke=0, fill=1)

        # Kicker
        c.setFillColor(BLUE)
        c.setFont("Helvetica-Bold", 11)
        c.drawString(54, page_h - 68, slide["kicker"])

        # Title
        c.setFillColor(NAVY)
        c.setFont("Helvetica-Bold", 28 if idx == 1 else 24)
        c.drawString(54, page_h - 106, slide["title"])

        y_cursor = page_h - 145
        if "subtitle" in slide:
            c.setFillColor(CYAN)
            c.setFont("Helvetica-Bold", 16)
            c.drawString(54, y_cursor, slide["subtitle"])
            y_cursor -= 44

        # Content card
        card_top = y_cursor + 10
        card_h = card_top - 74
        c.setFillColor(LIGHT_BG)
        c.setStrokeColor(BORDER)
        c.roundRect(54, 74, page_w - 108, card_h, 12, stroke=1, fill=1)

        # Bullets
        text_y = card_top - 36
        for bullet in slide["bullets"]:
            c.setFillColor(BLUE)
            c.circle(78, text_y + 4, 3.5, stroke=0, fill=1)
            c.setFillColor(NAVY)
            c.setFont("Helvetica", 14)
            c.drawString(94, text_y, bullet)
            text_y -= 42

        # Footer
        c.setFillColor(SLATE)
        c.setFont("Helvetica", 9.5)
        c.drawString(54, 36, "BoliKhata AI · Your Business Ledger. Just by Speaking.")
        c.drawRightString(page_w - 54, 36, f"Slide {idx} of {len(SLIDES)}")

        c.showPage()

    c.save()
    print(f"Generated {OUT_PATH} ({len(SLIDES)} slides)")


if __name__ == "__main__":
    build_deck()
