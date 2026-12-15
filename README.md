# Rihla v3 — O'zbekiston audio-gid ilovasi

Yangi dizayn (o'zgartirilmagan) + 3 ta yangilik:
1. **2GIS xaritasi** — manzil pleyerida (joylashuv markeri) va viloyat sahifasida (viloyatdagi barcha obidalar, markerni bossangiz pleyer ochiladi).
2. **Kirish / ro'yxatdan o'tish** — *Foydalanuvchi* va *Business owner* rollari (v2 dan ko'chirildi). Parollar PBKDF2 bilan xeshlanadi. Hisob kartasi: Sozlamalar → yuqorida. Business owner shu yerda o'z joylarini qo'shadi/o'chiradi.
3. **Obuna narxi** — Sozlamalar → «Samarqand shahar sayohati» kartasi: $15.00 ≈ 190 000 UZS (DEMO rejim, haqiqiy to'lov olinmaydi).
4. **Minorai Kalon audiosi** — Kashf → Buxoro → *Poyi Kalon majmuasi*: o'zbek, English, Русский.

## Ishga tushirish
```bash
cd rihla-v3
pip install -r backend/requirements.txt
nano .env                      # DGIS_API_KEY=<2GIS kalitingiz>
uvicorn backend.main:app --port 8000
```
Brauzerda http://localhost:8000 oching.

## .env
| O'zgaruvchi | Vazifasi |
|---|---|
| `DGIS_API_KEY` | 2GIS MapGL kaliti. Backend `/api/config` orqali frontendga beradi. Kalitni platform.2gis.com da domeningiz bo'yicha cheklang. |
| `RIHLA_SECRET` | Token imzosi. Productionda albatta almashtiring. |

## Backendsiz (statik hosting)
Backend ishlamasa kirish qurilma ichida (localStorage) ishlaydi. Kalitni `frontend/config.js` ichiga yozing
yoki vaqtincha havolaga qo'shing: `index.html#dgis=KALIT`.

## Tuzilma
- `frontend/` — ilova (PWA); `frontend/audio/minorai-kalon-{uz,en,ru}.mp3`
- `backend/main.py` — FastAPI + SQLite (`/api/register`, `/api/login`, `/api/me`, `/api/places`, `/api/config`)
