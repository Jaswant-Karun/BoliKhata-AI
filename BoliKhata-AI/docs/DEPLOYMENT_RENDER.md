# Render Backend Deployment Guide (BoliKhata AI)

## 1. Option A — Blueprint (`render.yaml`)
1. Push `BoliKhata-AI/` to GitHub.
2. In Render, click **New -> Blueprint** and select your repository.
3. Render reads `render.yaml` (`./backend/Dockerfile`, context `./backend`, health check `/ready`).

## 2. Option B — Manual Web Service
- **Service Type:** Web Service
- **Root Directory:** `backend`
- **Runtime:** `Docker` (or `Python 3` with Build Command `pip install -r requirements.txt` and Start Command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`)
- **Health Check Path:** `/ready`

## 3. Required Render Environment Variables
- `APP_NAME` = `BoliKhata AI`
- `APP_ENV` = `production` *(disables `/docs`, `/redoc`, `/openapi.json`)*
- `MONGODB_MODE` = `atlas`
- `MONGODB_URI` = `mongodb+srv://USERNAME:PASSWORD@YOUR-CLUSTER.mongodb.net/bolikhata_ai?retryWrites=true&w=majority`
- `MONGODB_DB_NAME` = `bolikhata_ai`
- `JWT_SECRET_KEY` = *(generate a strong 64+ character random secret; never reuse dev secrets)*
- `JWT_ALGORITHM` = `HS256`
- `JWT_ACCESS_TOKEN_EXPIRE_MINUTES` = `30`
- `JWT_REFRESH_TOKEN_EXPIRE_DAYS` = `7`
- `CORS_ORIGINS` = `https://YOUR-VERCEL-APP.vercel.app` *(exact origin, no trailing slash, no `*`)*

## 4. Verify After Deploy
- `GET https://YOUR-RENDER-BACKEND.onrender.com/health` -> `{"status":"ok","database":"connected"}`
- `GET https://YOUR-RENDER-BACKEND.onrender.com/ready` -> `{"status":"ready","database":"connected"}`
