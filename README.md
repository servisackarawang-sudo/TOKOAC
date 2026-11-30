# E-TOKO Dingin & Repair (Next.js Vercel + Google Apps Script)

Aplikasi e-commerce & jasa repair untuk **AC, Mesin Cuci, Kulkas, dan Jasa Teknisi** berbasis arsitektur **Google Sheets + Google Apps Script (`gas/Code.gs`)** sebagai backend dan **Next.js App Router di Vercel** sebagai frontend + API Route Proxy (`/api/gas`).

## Struktur Folder Wajib
```
etoko-dingin-repair-vercel/
├── app/
│   ├── api/
│   │   └── gas/
│   │       └── route.js       # API Route Proxy ke Google Apps Script (anti-CORS)
│   ├── globals.css
│   ├── layout.js
│   └── page.js                # Antarmuka Etalase Publik & Dashboard Admin RBAC
├── gas/
│   └── Code.gs                # Backend Google Apps Script untuk Google Sheets
├── .env.example
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## Langkah Singkat Deploy
1. Buat Google Spreadsheet baru -> **Ekstensi > Apps Script** -> tempel isi `gas/Code.gs` -> jalankan `setupSheet()` sekali.
2. Klik **Terapkan > Deployment baru > Aplikasi web** (Jalankan sebagai: **Saya**, Yang memiliki akses: **Siapa saja**), salin URL `/exec`.
3. Upload seluruh isi folder proyek ini ke repositori **GitHub** (pertahankan struktur folder `app/` dan `gas/`).
4. Impor repositori di **Vercel**, tambahkan Environment Variable `GAS_API_URL` dengan URL `/exec` tadi, lalu klik **Deploy**.
5. Uji koneksi melalui `https://domain-anda.vercel.app/api/gas?test=1`.
