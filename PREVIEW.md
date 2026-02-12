# CEVEN Mevcut Durum Önizleme

## Tamamlananlar

- Backend temel mimari: Django + DRF + JWT
- Frontend demo dashboard: KPI kartları + 3 grafik
- Docker dosyaları: backend/frontend Dockerfile eklendi
- Frontend yapılandırma dosyaları: `next.config.js`, `postcss.config.js`, `tsconfig.json`, `next-env.d.ts`

## Endpointler

- `GET /health/`
- `POST /api/accounts/register/`
- `POST /api/accounts/login/`
- `POST /api/accounts/refresh/`
- `GET/PATCH /api/accounts/profile/`
- `GET /api/accounts/activity/`

## İnceleme

Lokal ortamda:

```bash
cd frontend
npm install
npm run dev
```

Sonra `http://localhost:3000/dashboard` adresini açın.
