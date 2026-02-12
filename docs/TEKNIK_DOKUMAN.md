# CEVEN Teknik Sistem Dokümantasyonu (TR)

Bu doküman, CEVEN platformunun mimari ve iş mantığı seviyesinde uygulanabilir bir teknik referansıdır.

## 1. Sistem Mimarisi

### 1.1 Servis Sınırları
- **API Gateway**: Tek giriş noktası, rate limiting, TLS sonlandırma.
- **Auth Servisi**: JWT, rol tabanlı erişim, 2FA süreçleri.
- **Tesis Servisi**: Facility/NACE/benchmark profil yönetimi.
- **Karbon Servisi**: Scope 1-2-3 envanter, belirsizlik, birim dönüşüm.
- **Enerji Servisi**: ISO 50001 EnPI, EnB, CUSUM, SEU.
- **CBAM Servisi**: Embedded emission, benchmark farkı, maliyet simülasyonu.
- **Raporlama Servisi**: ISO 14064 / ISO 50001 / CBAM rapor üretimi.

### 1.2 Senkron/Asenkron Akış
- Senkron: Frontend → API Gateway → domain servisleri.
- Asenkron: Celery/Queue ile uzun süren hesaplamalar ve rapor üretimi.

### 1.3 Veri Katmanı
- İlişkisel işlemler: PostgreSQL.
- Zaman serisi yoğun veri: TimescaleDB (önerilen).
- Cache ve task broker: Redis.

## 2. Karbon Hesaplama Motoru

### 2.1 IPCC Tier yaklaşımı
- **Tier 1**: Standart EF, düşük veri kalitesi.
- **Tier 2**: Ülke/bölge EF, orta kalite.
- **Tier 3**: Tesis spesifik ölçüm/CEMS, yüksek kalite.

### 2.2 Hesaplama omurgası
- Aktivite verisi normalize edilir.
- Uygun emisyon faktörü seçilir (bölge/yıl/validite).
- CO2, CH4, N2O ayrı hesaplanır.
- GWP ile CO2e toplamına çevrilir.
- Scope ve kategori bazında toplanır.

### 2.3 Belirsizlik
- Aktivite kalitesi + faktör güvenilirliği birleşik belirsizlik üretir.
- Monte Carlo ile %95 güven aralığı raporlanır.

## 3. ISO 14064-1 Modülü

### 3.1 Envanter sınırları
- Organizasyonel sınırlar (kontrol/hisse yaklaşımı).
- Operasyonel sınırlar (Scope 1/2/3 kategorileri).

### 3.2 Denetim izi
- Veri giriş, düzenleme, silme ve doğrulama hareketleri versiyonlanır.
- Her değişiklikte eski/yeni değer, kullanıcı, zaman, gerekçe saklanır.

### 3.3 Rapor üretimi
- Veri toplama → şablon doldurma → grafik üretimi → PDF render pipeline.

## 4. ISO 50001 Enerji Modülü

### 4.1 EnB ve EnPI
- Baz yıl kriterleri: temsil kabiliyeti, veri bütünlüğü, istatistiksel uygunluk.
- EnPI: spesifik enerji, maliyet yoğunluğu, karbon yoğunluğu gibi göstergeler.

### 4.2 CUSUM
- Referans model ile tahmini tüketim üretilir.
- Gerçekleşen - tahmin farkı kümülatif toplanır.
- Negatif eğilim doğrulanmış tasarruf potansiyeli olarak yorumlanır.

## 5. CBAM Finans Modülü

### 5.1 Ürün yoğunluğu
- SEE = (Scope1 + Scope2) / üretim.
- Ürün bazlı allokasyon fiziksel veya ekonomik yöntemle yapılır.

### 5.2 Maliyet
- Yükümlülük = max(SEE - benchmark, 0) × ihracat × ETS fiyatı.
- Senaryo analizi (fiyat, benchmark, kota) ile risk matrisi üretilir.

## 6. Frontend Mimari İlkeleri

### 6.1 State katmanı
- Auth, Facility, Carbon, Energy, CBAM, UI store ayrımı.
- Kritik state persistence (token, filtre, son tesis) kontrollü tutulur.

### 6.2 Dashboard
- KPI kartları + trend ve dağılım grafikleri.
- Canlıya geçişte mock veri yerine API + WebSocket beslemesi.

## 7. Güvenlik ve Yetkilendirme
- Rol bazlı erişim matrisi zorunlu.
- Kısa ömürlü access token, dönen refresh token modeli.
- 2FA, brute-force koruması, audit log zorunluluğu.

## 8. Uygulama Yol Haritası
1. API sözleşmesini `/api/v1` altında stabilize et.
2. Domain tablolarını migration + index + constraint ile genişlet.
3. Carbon/Energy/CBAM servislerinde async job orchestration tamamla.
4. Rapor şablonlarını parametreli hale getir.
5. Gözlemlenebilirlik (metrics, tracing, structured logs) ekle.

---
Bu doküman, mevcut repository’nin bir başlangıç iskeletinden kurumsal seviyeye taşınması için referans teknik çerçevedir.
