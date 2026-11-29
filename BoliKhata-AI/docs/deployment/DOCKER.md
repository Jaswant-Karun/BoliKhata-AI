# BoliKhata AI — Docker Deployment Guide

## 1. Architecture
`docker-compose.yml` runs three connected services on the internal `bolikhata-ai_default` network:
- **`mongo`** (`mongo:7`): Persistent named volume `mongo_data:/data/db`, health check via `mongosh`.
- **`backend`** (FastAPI): Connects to `mongodb://mongo:27017/bolikhata_ai`, health check on `/api/v1/health/ready`, `depends_on: mongo (service_healthy)`.
- **`frontend`** (Next.js production build): Connects to browser-accessible `NEXT_PUBLIC_API_URL`, `depends_on: backend (service_healthy)`.

*(Note: Default host ports in `docker-compose.yml` are `3001` for frontend, `8001` for backend, and `27019` for MongoDB to avoid collisions; override via `FRONTEND_HOST_PORT`, `BACKEND_HOST_PORT`, and `MONGO_HOST_PORT` in `.env`.)*

## 2. Common Commands

### Build images
```bash
docker compose build
```

### Start in background
```bash
docker compose up -d
```

### Check container status & health
```bash
docker compose ps
```

### Inspect logs
```bash
docker compose logs -f
```

### Stop containers (preserves MongoDB data)
```bash
docker compose down
```

> **Important:** Never run `docker compose down -v` during normal shutdown — `-v` deletes the persistent `mongo_data` volume and wipes your database.
