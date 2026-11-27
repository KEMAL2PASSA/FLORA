# Flora — Mersin Bitkileri 🌿

TÜBİTAK projesi için hazırlanmış bitki tanıma sitesi. Tek dosya, bağımlılık yok.

## İçerik
- **74 tür**, hepsi fotoğraflı
  - **Mersin florası — 62 tür** (GBIF Mersin/TR33 kayıtlarına göre)
  - **Zehirli / riskli — 12 tür** (adam otu, baldıran, güzelavrat otu, yüksük otu, zakkum, kurt üzümü…)
- Katalogdaki diğer türler arama için yedekte duruyor (314 kayıt)
- Kamera + galeri tarama ekranı, 6 boyutlu renk imzası ile tanıma
- Filtreler: 🌊 Mersin · ☠️ Zehirli / riskli · 🌱 Yararlı · ⚠️ Zararlı

## Çalıştırma
`index.html` dosyasını tarayıcıda aç. Kamera özelliği için `localhost` üzerinden açmak gerekir:

```bash
python -m http.server 8000
# sonra: http://localhost:8000
```

## Yayınlama (GitHub Pages)
Settings → Pages → Branch: `main` / root → Save.
Adres: https://kemal2passa.github.io/flora/

## Dosyalar
- `index.html` — tüm site (CSS + JS + veri gömülü)
- `*.jpg` — 74 türün optimize edilmiş fotoğrafları (720px, ~5.7 MB toplam)

## Kaynak
Fotoğraflar GBIF / iNaturalist üzerinden, açık lisanslarla alınmıştır.
