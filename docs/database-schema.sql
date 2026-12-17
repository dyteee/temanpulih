-- =============================================================================
-- TEMAN PULIH - Rancangan Skema Database Relasional (PostgreSQL / Supabase)
-- Kepatuhan: UU Perlindungan Data Pribadi (UU No. 27 Tahun 2022)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Pengguna Utama (Pencari Bantuan, Keluarga Jarak Jauh, Pendamping)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(120) NOT NULL,
    phone_hash VARCHAR(255) NOT NULL UNIQUE, -- Disamarkan; komunikasi melalui in-app chat
    primary_role VARCHAR(20) NOT NULL CHECK (primary_role IN ('pencari', 'keluarga', 'pendamping')),
    origin_region VARCHAR(100),
    current_city VARCHAR(80) DEFAULT 'Pontianak',
    preferred_locale VARCHAR(20) DEFAULT 'id',
    is_blocked BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Profil & Verifikasi 4-Lapis Pendamping (Relawan & Freelance)
CREATE TABLE companion_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    track VARCHAR(20) NOT NULL CHECK (track IN ('relawan', 'freelance')),
    trust_level VARCHAR(20) NOT NULL DEFAULT 'Baru' CHECK (trust_level IN ('Baru', 'Terpercaya', 'Senior')),
    ktp_encrypted_ref TEXT NOT NULL, -- Disimpan di bucket privat terenkripsi (AES-256)
    selfie_encrypted_ref TEXT NOT NULL,
    phone_verified BOOLEAN DEFAULT FALSE,
    community_reference VARCHAR(160) NOT NULL,
    languages TEXT[] NOT NULL DEFAULT ARRAY['Bahasa Indonesia'],
    district VARCHAR(80) NOT NULL,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    hourly_rate_idr INTEGER DEFAULT 0,
    total_hours INTEGER DEFAULT 0,
    total_points INTEGER DEFAULT 0,
    rating_avg NUMERIC(3,2) DEFAULT 5.00,
    verified_at TIMESTAMPTZ
);

-- 3. Katalog 9 Jenis Layanan Resmi
CREATE TABLE service_catalog (
    id VARCHAR(40) PRIMARY KEY,
    title VARCHAR(140) NOT NULL,
    requires_senior_at_night BOOLEAN DEFAULT FALSE,
    base_estimate_min INTEGER NOT NULL,
    base_estimate_max INTEGER NOT NULL
);

-- 4. Permintaan Pendampingan (Mendukung "Pesan untuk Orang Lain")
CREATE TABLE care_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tracking_code VARCHAR(20) NOT NULL UNIQUE,
    service_id VARCHAR(40) NOT NULL REFERENCES service_catalog(id),
    requester_user_id UUID REFERENCES users(id),
    ordered_for_other BOOLEAN NOT NULL DEFAULT FALSE,
    patient_name VARCHAR(120) NOT NULL,
    patient_origin VARCHAR(100),
    orderer_relation VARCHAR(60),
    hospital_name VARCHAR(140) NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    schedule_at TIMESTAMPTZ NOT NULL,
    shift VARCHAR(10) NOT NULL CHECK (shift IN ('Siang', 'Malam')),
    urgency VARCHAR(20) NOT NULL CHECK (urgency IN ('Terjadwal', 'Hari Ini', 'Mendesak')),
    preferred_track VARCHAR(20) NOT NULL CHECK (preferred_track IN ('relawan', 'freelance')),
    use_cross_subsidy BOOLEAN DEFAULT FALSE,
    assigned_companion_id UUID REFERENCES companion_profiles(user_id),
    status VARCHAR(40) NOT NULL DEFAULT 'Menunggu Pendamping',
    -- Data sensitif dienkripsi aplikasi dan hanya dibuka via RLS saat tugas aktif
    sensitive_health_notes_enc TEXT,
    pdp_consent_given BOOLEAN NOT NULL DEFAULT FALSE,
    non_medical_acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Laporan Progres & Check-in Lokasi Real-Time
CREATE TABLE progress_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID NOT NULL REFERENCES care_requests(id) ON DELETE CASCADE,
    author_user_id UUID REFERENCES users(id),
    label VARCHAR(160) NOT NULL,
    detail TEXT,
    location_name VARCHAR(160),
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Chat Aman Dalam Aplikasi (Tanpa Membuka Nomor Pribadi)
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID NOT NULL REFERENCES care_requests(id) ON DELETE CASCADE,
    sender_user_id UUID NOT NULL REFERENCES users(id),
    message_body TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Transaksi Escrow & Fee Keberlanjutan (Midtrans / Xendit)
CREATE TABLE escrow_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID NOT NULL UNIQUE REFERENCES care_requests(id) ON DELETE CASCADE,
    base_amount_idr INTEGER NOT NULL,
    platform_fee_percent NUMERIC(4,2) NOT NULL DEFAULT 7.00,
    platform_fee_idr INTEGER NOT NULL,
    total_paid_idr INTEGER NOT NULL,
    escrow_status VARCHAR(30) NOT NULL CHECK (
        escrow_status IN ('Gratis (Relawan)', 'Ditahan (Escrow)', 'Dicairkan ke Pendamping', 'Disubsidi Donasi Silang')
    ),
    payment_gateway_ref VARCHAR(120),
    released_at TIMESTAMPTZ
);

-- 8. Ulasan Dua Arah
CREATE TABLE two_way_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID NOT NULL REFERENCES care_requests(id) ON DELETE CASCADE,
    reviewer_user_id UUID NOT NULL REFERENCES users(id),
    reviewee_user_id UUID NOT NULL REFERENCES users(id),
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Komunitas Paguyuban Daerah & Donasi Silang
CREATE TABLE communities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(160) NOT NULL,
    origin_region VARCHAR(120) NOT NULL,
    city VARCHAR(80) NOT NULL,
    coordinator_name VARCHAR(120) NOT NULL,
    languages TEXT[] NOT NULL,
    verified_partner BOOLEAN DEFAULT TRUE
);

CREATE TABLE cross_donations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_code VARCHAR(50) NOT NULL,
    donor_display_name VARCHAR(120) NOT NULL,
    amount_idr INTEGER NOT NULL CHECK (amount_idr > 0),
    encouragement_note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Pelaporan Keamanan & SOS
CREATE TABLE safety_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_user_id UUID REFERENCES users(id),
    target_user_id UUID REFERENCES users(id),
    request_id UUID REFERENCES care_requests(id),
    category VARCHAR(120) NOT NULL,
    description TEXT NOT NULL,
    is_sos_emergency BOOLEAN DEFAULT FALSE,
    block_requested BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Catatan Row-Level Security (RLS):
-- 1. Kolom sensitive_health_notes_enc pada care_requests hanya dapat dibaca oleh
--    requester_user_id dan assigned_companion_id selama status != 'Selesai'.
-- 2. Data KTP/Selfie pada companion_profiles tidak pernah diekspos ke API publik.
