# Production Verification Checklist

Run these checks once Vercel, Render, and MongoDB Atlas URLs are live:

1. **Backend Health & DB Readiness**
   - `GET https://YOUR-RENDER-BACKEND.onrender.com/health` → `200 OK` (`status: "ok"`)
   - `GET https://YOUR-RENDER-BACKEND.onrender.com/ready` → `200 OK` (`status: "ready", database: "connected"`)
2. **Frontend HTTPS & PWA**
   - Open `https://YOUR-VERCEL-APP.vercel.app` over HTTPS.
   - Verify `/manifest.webmanifest`, `/sw.js`, and `/offline` load without console errors.
   - Confirm no `localhost` or `http://backend` references in browser Network tab.
3. **CORS & Auth**
   - Register a merchant account on `/auth?mode=register` and complete `/onboarding`.
   - Verify `OPTIONS` preflight and `POST /api/v1/auth/login` succeed from the Vercel origin.
   - Verify unauthenticated `GET /api/v1/customers` returns `401`.
4. **End-to-End Voice Transaction & Persistence**
   - In `/app`, speak or type `"Add 500 rupees credit to Ravi."` → confirm customer creation & transaction preview → **Confirm & Save**.
   - Record a repayment (`₹200`) and verify balance updates to `₹300`.
   - Ask `"How much does Ravi owe?"` and verify spoken & visual balance is `₹300`.
   - Reload the page and verify `₹300` persists in MongoDB Atlas.
