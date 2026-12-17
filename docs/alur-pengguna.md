# Alur Pengguna (User Flow) — Teman Pulih

Dokumen ini merangkum alur utama pada web app **Teman Pulih** (Pilot Kota Pontianak).

## 1. Alur Pencari Bantuan & Pesan untuk Orang Lain

```mermaid
flowchart TD
    A[Pasien / Keluarga di Kampung] --> B{Pilih Mode Pemesanan}
    B -->|Untuk Diri Sendiri| C[Isi Data Pasien & Lokasi RS]
    B -->|Pesan untuk Orang Lain| D[Isi Data Pasien + Kontak Keluarga]
    C --> E[Pilih 1 dari 9 Layanan & Jadwal/Shift]
    D --> E
    E --> F{Pilih Jalur}
    F -->|Relawan Gratis| G[Rp 0 · Notifikasi Relawan Terdekat]
    F -->|Freelance| H[Dana Ditahan di Escrow + Fee 7%]
    F -->|Kurang Mampu| I[Ajukan Subsidi Donasi Silang]
    G --> J[Persetujuan UU PDP & Batas Non-Medis]
    H --> J
    I --> J
    J --> K[Kode Pantau Keluarga Aktif]
```

## 2. Alur Pendamping, Level Keamanan & Escrow

```mermaid
flowchart LR
    P1[Daftar Pendamping] --> P2[Verifikasi 4 Lapis: KTP, Selfie, HP, Referensi Komunitas]
    P2 --> P3[Aktif di Level Baru]
    P3 --> P4{Pilih Tugas di Papan Tugas}
    P4 -->|Rawat Inap Shift Malam| P5{Cek Level}
    P5 -->|Level Baru / Terpercaya| P6[Ditolak Sistem Demi Keamanan]
    P5 -->|Level Senior| P7[Tugas Diterima]
    P4 -->|Layanan Reguler / Siang| P7
    P7 --> P8[Check-in Lokasi + Kirim Laporan Progres & Chat Aman]
    P8 --> P9[Konfirmasi Selesai -> Escrow Cair / Jam Pengabdian Tercatat]
    P9 --> P10[Rating & Ulasan Dua Arah]
```

## 3. Alur Pemantauan Keluarga Jarak Jauh

1. Keluarga membuka halaman **Pantau Keluarga** dan memasukkan kode (contoh: `TP-PTK-4821`).
2. Sistem menampilkan linimasa real-time: *"Check-in RSUD dr. Soedarso"*, *"Sudah daftar, antrean no. 14"*, hingga *"Sudah bertemu dokter"*.
3. Keluarga berkomunikasi melalui **Chat Aman Dalam Aplikasi** tanpa saling membuka nomor telepon pribadi.
4. Catatan kesehatan sensitif terproteksi **UU PDP** dan hanya dibuka seperlunya atas izin pasien.
