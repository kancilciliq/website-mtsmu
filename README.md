# Landing Page MTs Musidomulyo

Situs statis satu halaman: HTML + CSS + JavaScript murni. Tanpa build tools,
tanpa framework, tanpa database. Cukup unggah foldernya.

## Struktur

```
website/
├── index.html              # seluruh konten halaman
├── assets/
│   ├── css/style.css       # seluruh desain (warna, huruf, layout)
│   ├── js/config.js        # SATU-SATUNYA file yang perlu diubah
│   ├── js/main.js          # menu mobile, animasi, scroll-spy
│   └── img/                # gambar (placeholder, ganti dengan foto asli)
└── README.md
```

## Yang perlu diubah sebelum tayang

1. **`assets/js/config.js`**
   - `presensiUrl` → alamat aplikasi presensi, mis. `https://presensi.mts.musidomulyo.cloud`
   - `presensiSiswaUrl` / `presensiGuruUrl` → opsional, bila pintu masuknya berbeda
   - WhatsApp, email, alamat, statistik (siswa, guru, ekskul, akreditasi)
2. **`index.html`** — teks berita, agenda, sambutan kepala madrasah, tautan PPDB.
3. **`assets/img/`** — ganti 6 gambar placeholder dengan foto asli madrasah
   (ukuran ideal: hero 900×1100, profil 800×960, berita 900×600 dan 500×500).
4. **Font** — memakai Google Fonts (Fraunces + Plus Jakarta Sans). Jika ingin
   sepenuhnya offline, unduh font dan ganti tag `<link>` di `index.html`.

## Menjalankan di komputer

```bash
cd website
python3 -m http.server 8080
# buka http://localhost:8080
```

## Cara menayangkan (rekomendasi)

### Opsi A — Cloudflare Pages (gratis, cocok untuk `mts.musidomulyo.cloud`)

1. Simpan folder `website` ke repositori GitHub, mis. `landingpage-mts`.
2. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command: kosong. Output directory: `/` (atau `website` bila di dalam repo).
4. Setelah deploy, buka **Custom domains → Set up a domain** → `mts.musidomulyo.cloud`.
5. Tambahkan DNS record di pengelola domain `musidomulyo.cloud`:
   - `CNAME` — nama `mts` — target `<project>.pages.dev` — proxy **aktif** (oranye).
6. Aktifkan **SSL/TLS → Full** dan **Always Use HTTPS**.

### Opsi B — Netlify / Vercel

Sama: hubungkan repo, tanpa build command, publish folder `website`. Lalu
tambahkan domain `mts.musidomulyo.cloud` dan buat `CNAME` ke target yang diberikan.

### Opsi C — Hosting kampus/sekolah (cPanel)

Unggah isi folder `website` ke `public_html` (atau subfolder), lalu arahkan
subdomain `mts` ke folder tersebut melalui menu **Subdomains** di cPanel.
Aktifkan AutoSSL/Let's Encrypt agar HTTPS.

> Catatan DNS: jika memakai Cloudflare, jangan membuat record `A` ke IP asal
> sekaligus `CNAME` ke Pages — pilih salah satu agar tidak konflik.

## Integrasi tombol presensi

Tiga cara, dari paling sederhana:

1. **Tautan biasa (disarankan)** — isi `presensiUrl` di `config.js`. Tombol
   membuka aplikasi presensi di tab yang sama. Cepat, aman, tidak perlu ubah
   aplikasi presensi.
2. **Tab baru** — tambahkan `target="_blank" rel="noopener"` pada elemen
   `[data-presensi]` di `index.html` bila ingin aplikasi terbuka terpisah.
3. **Iframe / subdomain** — bila aplikasi presensi menolak iframe (header
   `X-Frame-Options`), pakai subdomain terpisah seperti
   `presensi.mts.musidomulyo.cloud`, bukan iframe.

## Rekomendasi menu

Menu yang dipakai di desain ini sudah cukup untuk tahap awal:

| Menu | Isi |
|---|---|
| Beranda | Sambutan singkat, statistik, tombol presensi, berita terbaru |
| Profil | Sejarah, visi & misi, struktur organisasi, guru & staf |
| Akademik | Kurikulum, program unggulan, jadwal, kalender pendidikan |
| Kesiswaan | Ekstrakurikuler, prestasi, organisasi siswa |
| Informasi | Berita, pengumuman, agenda, galeri |
| Kontak | Alamat, peta, telepon/WA, jam layanan |
| **Presensi** (tombol) | Pintu masuk aplikasi presensi siswa & guru |

Menu tambahan yang bisa menyusul: **PPDB** (halaman pendaftaran), **E-Learning**,
**Perpustakaan digital**, **Alumni**.

## Catatan

- Semua data statistik, berita, prestasi, dan gambar saat ini adalah
  **contoh/placeholder** — wajib diganti dengan data resmi madrasah.
- Desain responsif, mendukung keyboard, `prefers-reduced-motion`, dan kontras
  teks yang memadai.
