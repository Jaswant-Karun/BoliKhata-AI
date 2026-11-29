# BoliKhata AI — Final Deployment Guide (Vercel + Render + MongoDB Atlas)

## 1. MongoDB Atlas
- Cluster database name: `bolikhata_ai`
- Create a `readWrite` user scoped to `bolikhata_ai`.
- Connection string format:
  `mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/bolikhata_ai?retryWrites=true&w=majority`

## 2. Render (FastAPI Backend)
- Service type: Web Service (`Docker`)
- Root Directory: `BoliKhata-AI/backend`
- Dockerfile Path: `./Dockerfile`
- Docker Build Context: `.`
- Health Check Path: `/ready`
- Environment Variables:
  - `APP_NAME=BoliKhata AI`
  - `APP_ENV=production`
  - `MONGODB_MODE=atlas`
  - `MONGODB_DB_NAME=bolikhata_ai`
  - `MONGODB_URI=<Atlas URI>`
  - `JWT_SECRET_KEY=<Strong random secret>`
  - `JWT_ALGORITHM=HS256`
  - `JWT_ACCESS_TOKEN_EXPIRE_MINUTES=30`
  - `JWT_REFRESH_TOKEN_EXPIRE_DAYS=7`
  - `CORS_ORIGINS=https://YOUR-VERCEL-APP.vercel.app`

## 3. Vercel (Next.js Frontend & PWA)
- Framework Preset: `Next.js`
- Root Directory: `BoliKhata-AI/frontend`
- Install Command: `npm ci`
- Build Command: `npm run build`
- Output Directory: `.next`
- Environment Variable:
  - `NEXT_PUBLIC_API_BASE_URL=https://YOUR-RENDER-BACKEND.onrender.com`
