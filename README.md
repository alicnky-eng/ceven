# CEVEN - Karbon ve Enerji Yönetim Yazılımı

Bu depo CEVEN için production'a yaklaşan bir başlangıç projesidir.

## İçerik

- Docker Compose orkestrasyonu (PostgreSQL, Redis, Django, Next.js)
- JWT tabanlı hesap API uçları
- Emisyon hesaplama yardımcıları
- ISO 14064 PDF rapor üretici iskeleti
- Görsel dashboard demo ekranı (KPI + grafikler)

## Hızlı Başlangıç (Docker)

```bash
docker-compose up --build
```

- Frontend: `http://localhost:3000`
- Dashboard: `http://localhost:3000/dashboard`
- Backend health: `http://localhost:8000/health/`

## Yerel Geliştirme

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Notlar

- Bu repo demo veriler içerir; canlı veri entegrasyonu için API entegrasyonu ve migration süreçleri genişletilmelidir.
- Ortam kısıtlarında (registry erişimi vb.) frontend bağımlılık kurulumu başarısız olabilir.


## Teknik Dokümantasyon

- Detaylı mimari ve iş mantığı dokümanı: `docs/TEKNIK_DOKUMAN.md`
