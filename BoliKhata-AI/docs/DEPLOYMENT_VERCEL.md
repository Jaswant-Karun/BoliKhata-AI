# Vercel Frontend Deployment Guide (BoliKhata AI)

## 1. Repository & Project Settings
1. Push `BoliKhata-AI/` to a GitHub repository.
2. In Vercel, click **Add New -> Project** and import your GitHub repository.
3. Configure Build & Root settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Next.js`
   - **Install Command:** `npm ci`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (default for Next.js)

## 2. Environment Variables (Vercel Dashboard)
Add under **Settings -> Environment Variables** (Production & Preview):
- `NEXT_PUBLIC_API_BASE_URL` = `https://YOUR-RENDER-BACKEND.onrender.com` *(no trailing slash)*

> **Security:** Never place `JWT_SECRET_KEY` or `MONGODB_URI` in Vercel `NEXT_PUBLIC_*` variables.

## 3. PWA & Mobile Verification on Vercel
Vercel serves all routes over HTTPS, which is required for browser `SpeechRecognition` and Service Worker (`/sw.js`) installation:
- `/manifest.webmanifest`
- `/sw.js`
- `/offline`
- `/icons/icon-192.png` & `/icons/icon-512.png`
