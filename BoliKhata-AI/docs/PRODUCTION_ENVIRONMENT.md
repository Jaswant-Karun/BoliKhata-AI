# Production Environment Variable Checklist

## Frontend (Vercel — `frontend/`)
| Variable | Required | Example / Value | Notes |
| :--- | :---: | :--- | :--- |
| `NEXT_PUBLIC_API_BASE_URL` | Yes | `https://YOUR-RENDER-BACKEND.onrender.com` | Browser-accessible HTTPS URL (no trailing slash). |

## Backend (Render — `backend/`)
| Variable | Required | Example / Value | Notes |
| :--- | :---: | :--- | :--- |
| `APP_NAME` | Yes | `BoliKhata AI` | Service display name. |
| `APP_ENV` | Yes | `production` | Disables Swagger `/docs` & `/redoc`. |
| `MONGODB_MODE` | Yes | `atlas` | Selects Atlas connection mode. |
| `MONGODB_URI` | Yes | `mongodb+srv://...` | Atlas SRV URI with `bolikhata_ai`. |
| `MONGODB_DB_NAME` | Yes | `bolikhata_ai` | Target database name. |
| `JWT_SECRET_KEY` | Yes | *(64+ char random hex)* | Unique production signing key. |
| `JWT_ALGORITHM` | Yes | `HS256` | JWT signing algorithm. |
| `JWT_ACCESS_TOKEN_EXPIRE_MINUTES` | Yes | `30` | Access token TTL. |
| `JWT_REFRESH_TOKEN_EXPIRE_DAYS` | Yes | `7` | Refresh session TTL. |
| `CORS_ORIGINS` | Yes | `https://YOUR-APP.vercel.app` | Exact allowed frontend origin(s), comma-separated. |
| `PORT` | Auto | *(Assigned by Render)* | Read via `${PORT:-8000}` in `Dockerfile`. |
