# BoliKhata AI — 3-Minute YouTube Demonstration Script

**Target Duration:** 3:00  
**Headline:** *Your Business Ledger. Just by Speaking.*

---

## [0:00 – 0:25] 1. Public Landing Page & Problem
- **Screen:** Open `http://localhost:3001` (Public SaaS Landing Page).
- **Narration:** "Small kirana shopkeepers and street vendors in India still rely on paper udhaar notebooks that get lost, damaged, or miscalculated. BoliKhata AI replaces paper khatas with a voice-first digital ledger — just by speaking."
- **Action:** Scroll briefly past the Hero preview card and click **Start for Free**.

## [0:25 – 0:55] 2. Merchant Registration & Onboarding
- **Screen:** `/auth?mode=register` → `/onboarding`.
- **Narration:** "A merchant registers securely with email and password, hashed with bcrypt, and completes a quick onboarding: shop name, category, and preferred speech language — English, Tamil, Hindi, Telugu, Kannada, or Malayalam."
- **Action:** Submit registration, enter *Sri Murugan Kirana*, select *English (India)* (or *Tamil (India)*), and click **Save & Launch Voice Workspace**.

## [0:55 – 1:40] 3. Live Voice Transaction & Explicit Confirmation
- **Screen:** `/app` (Voice Ledger Home).
- **Narration:** "Inside the voice workspace, the microphone is front and center. Watch as I record a real credit entry."
- **Action:**
  1. Tap the central **Microphone** button.
  2. Speak: **"Add 500 rupees credit to Ravi."**
  3. Tap **Stop** — show the live transcript, new-customer prompt (*Create Ravi & Preview*), and the **Confirm Transaction** card (`Ravi · CREDIT · ₹500`).
  4. Point out that BoliKhata AI reads the preview aloud and **never saves without explicit confirmation**.
  5. Click **Confirm & Save** and let the app speak the MongoDB-verified result.

## [1:40 – 2:05] 4. MongoDB-Backed Ledger Update
- **Screen:** Navigate to `/app/customers` → click **Ravi** (`/app/customers/[id]`).
- **Narration:** "Opening Ravi's customer profile shows the exact server-verified balance of ₹500 and the immutable transaction history stored in MongoDB."

## [2:05 – 2:35] 5. Spoken Financial Balance Query
- **Screen:** Return to `/app/voice`.
- **Narration:** "Now, instead of flipping through notebook pages, the merchant simply asks..."
- **Action:** Tap the mic (or typed fallback) and ask: **"How much does Ravi owe?"**
- **Result:** Show the visual balance card (`Credit ₹500 · Repaid ₹0 · Due ₹500`) and hear the spoken answer: *"Ravi currently owes 500 rupees."*

## [2:35 – 3:00] 6. Docker Deployment & Closing
- **Screen:** Terminal / Docker Desktop showing `bolikhata-ai-mongo-1`, `bolikhata-ai-backend-1`, and `bolikhata-ai-frontend-1` all healthy.
- **Narration:** "The entire stack — Next.js frontend, FastAPI backend, and MongoDB with persistent volumes — runs out of the box via `docker compose up -d --build` with zero paid API keys. BoliKhata AI: Your Business Ledger. Just by Speaking."
