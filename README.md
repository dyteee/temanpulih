# Teman Pulih — Pendampingan Pasien Perantau & Keluarga Jarak Jauh

**Web Application Competition — TECHCOMFEST 2027 (Politeknik Negeri Semarang)**

> **Sub-Tema:** Sub-Tema 3 — *Smart Lifestyle & Digital Wellbeing*  
> **Keterkaitan SDG:** SDG 3 — *Good Health and Well-being*

- **Tautan Web Hosting:** `[https://temanpulih.smkn1ktg.net/#/login]`
- **Tautan Video Demo:** `[https://drive.google.com/drive/folders/1PzQi9WZ7wFivFJRYeWIxUx6BNbrWaPK4]`

---

## Latar Belakang & Solusi

Mahasiswa, pekerja, dan pasien rujukan daerah yang merantau ke kota besar sering menghadapi kondisi rentan ketika jatuh sakit: tidak ada keluarga dekat yang mendampingi antre BPJS, menebus obat, atau menjaga rawat inap, sementara keluarga di kampung halaman diliputi stres dan kecemasan karena sulit memantau kondisi pasien secara langsung.

**Teman Pulih** hadir sebagai aplikasi web pelayanan masyarakat yang menjembatani **Pasien Perantau** dan **Keluarga Jarak Jauh** dengan **Pendamping Terverifikasi** (jalur **Relawan Gratis** maupun **Freelance Berbayar**), sehingga dapat mengurangi beban stres, meningkatkan ketenangan mental, dan menjaga kualitas hidup sehari-hari pasien perantau beserta keluarganya.

---

## Fitur Utama

1. **9 Layanan Pendampingan Non-Medis:**
   - Administrasi & antre BPJS, antar-jemput rumah sakit, temani konsultasi dokter, tebus obat, jaga rawat inap, antar makanan, penerjemah bahasa daerah, kabar berkala ke keluarga, dan temani pemulihan di kos/rumah.
2. **Pesan untuk Orang Lain & Dashboard 4 Peran:**
   - Mendukung pemesanan oleh keluarga di kampung halaman maupun pasien langsung, dengan dashboard khusus untuk **Pasien Perantau**, **Keluarga**, **Pendamping**, dan **Admin**.
3. **Peta RS & Pendamping Terdekat (Leaflet + GPS / Lokasi Demo):**
   - Deteksi rumah sakit terdekat secara dinamis di seluruh Indonesia berbasis GPS real-time, dilengkapi opsi **Lokasi Demo** (Pontianak, Ketapang, Semarang) apabila perangkat/browser tidak mengaktifkan GPS.
4. **Chat Aman & Laporan Progres Real-Time:**
   - Komunikasi dalam aplikasi tanpa membuka nomor HP pribadi secara publik, lengkap dengan *check-in* progres pendampingan.
5. **Escrow, Donasi Silang & Keamanan:**
   - Penahanan dana *escrow* hingga tugas selesai, program subsidi donasi silang untuk pasien kurang mampu, verifikasi 4 lapis pendamping, level berjenjang (`Baru -> Terpercaya -> Senior`), tombol **SOS Darurat**, serta kepatuhan prinsip **UU PDP (UU No. 27 Tahun 2022)**.

---

## Teknologi yang Digunakan

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling & UI:** Tailwind CSS 4, Lucide React
- **Peta & Geolokasi:** Leaflet, OpenStreetMap Overpass/Nominatim API, API Wilayah Indonesia
- **Mobile / PWA:** Capacitor Android, Web App Manifest, Service Worker

---

## Akun Uji Coba (Demo)

Di halaman **Masuk** (`#/login`), tersedia tombol **Isi otomatis akun uji coba** sesuai peran, atau gunakan kredensial berikut:

| Peran | Email / Akun | Kata Sandi |
| --- | --- | --- |
| Pasien Perantau | `pasien@temanpulih.id` | `123456` |
| Keluarga di Kampung | `keluarga@temanpulih.id` | `123456` |
| Pendamping | `pendamping@temanpulih.id` | `123456` |
| Admin | `admin@temanpulih.id` | `admin123` |

> **Catatan Uji Coba:** Jika browser tidak mengizinkan akses GPS saat membuka menu *Minta Bantuan*, *Peta Pendamping*, atau pendaftaran *Pendamping*, gunakan tombol **Lokasi Uji Coba / Lokasi Demo** yang tersedia di layar.

---

## Arsitektur Penyimpanan & Rancangan Produksi

- **Versi Demo Web:** Menggunakan `localStorage` dan `sessionStorage` di sisi browser agar seluruh alur aplikasi (registrasi, permintaan pendampingan, klaim tugas, chat, progres, escrow, dan donasi) berjalan cepat dan stabil tanpa dependensi server tambahan.
- **Rancangan Database Produksi:** Skema database relasional untuk **PostgreSQL / Supabase** telah disiapkan pada [docs/database-schema.sql](docs/database-schema.sql).

---

## Cara Menjalankan di Lokal

```bash
# 1. Install dependencies
npm install

# 2. Jalankan mode development
npm run dev

# 3. Build untuk produksi (output di folder dist/)
npm run build
```

### Deployment (Vercel / Netlify)

Proyek ini menggunakan **Vite** dengan *hash routing* (`#/`) dan output statis di `dist/`, sehingga dapat langsung di-deploy ke **Vercel** atau **Netlify**:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
