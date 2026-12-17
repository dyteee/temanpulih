import React, { useState } from 'react';
import {
  HeartHandshake,
  ShieldCheck,
  Clock,
  Wallet,
  Star,
  Lock,
  CheckCircle2,
  MapPin,
  FileCheck2,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CityRegion, CompanionLevel } from '../types';
import { RoleGuideCard } from '../components/RoleGuideCard';
import { LocationGate } from '../components/LocationGate';

export const CompanionDashboardPage: React.FC = () => {
  const {
    currentUser,
    userLocation,
    companions,
    requests,
    activeCompanionLevel,
    setActiveCompanionLevel,
    claimRequestAsCompanion,
    addProgressUpdate,
    completeAndReleaseEscrow,
    openWorkspace,
    setCertificateModalOpen,
    setVerifyModalOpen,
    navigate,
    setPreselectedLoginRole,
    isCompanionBusy,
  } = useApp();

  const [cityFilter, setCityFilter] = useState<'Semua' | CityRegion>('Semua');

  if (!currentUser || currentUser.role !== 'pendamping') {
    return (
      <div className="mx-auto max-w-xl py-10 pb-20">
        <div className="editorial-card space-y-4 rounded-3xl p-6 text-center sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FBF2DF] text-[#9E6B1E]">
            <HeartHandshake className="h-7 w-7" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#1E2421]">
            Dashboard Khusus Pendamping (Relawan &amp; Freelance)
          </h1>
          <p className="text-sm leading-relaxed text-[#54605B]">
            Ruang kerja ini khusus untuk pendamping terverifikasi: menerima tugas di Ketapang atau
            Pontianak, mengirim check-in lokasi, mengelola pencairan Escrow, dan mencetak sertifikat.
          </p>
          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => {
                setPreselectedLoginRole('pendamping');
                navigate('login');
              }}
              className="min-h-[44px] rounded-full bg-[#1F5C4D] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
            >
              Masuk / Daftar sebagai Pendamping
            </button>
          </div>
        </div>
      </div>
    );
  }

  const profile =
    companions.find((c) => c.id === currentUser.companionId) ??
    companions.find((c) => c.level === activeCompanionLevel) ?? {
      id: currentUser.companionId || currentUser.id,
      name: currentUser.name,
      track: currentUser.companionTrack ?? 'relawan',
      level: activeCompanionLevel,
      verified: true,
      whatsapp: currentUser.whatsapp,
      verifications: {
        ktp: true,
        selfie: true,
        phone: true,
        communityRef: `Pendamping Terdaftar (${currentUser.city})`,
      },
      languages: ['Bahasa Indonesia'],
      city: currentUser.city,
      district: currentUser.originRegion || currentUser.city,
      lat: userLocation?.lat ?? 0,
      lng: userLocation?.lng ?? 0,
      distanceKm: 0,
      rating: 5.0,
      totalReviews: 0,
      completedHours: 0,
      completedTasks: 0,
      points: 50,
      bio: '',
      availability: 'Aktif · Tersedia Sekarang',
      badges: ['Sahabat Pulih'],
      avatarInitials: currentUser.name.slice(0, 2).toUpperCase(),
      avatarTone: 'sage' as const,
    };

  const myActiveTasks = requests.filter(
    (r) =>
      r.status !== 'Selesai' &&
      (r.assignedCompanionId === profile.id || r.assignedCompanionName === profile.name)
  );

  const openTasks = requests.filter(
    (r) =>
      r.status === 'Menunggu Pendamping' &&
      (cityFilter === 'Semua' || r.city === cityFilter)
  );

  const amIBusy = isCompanionBusy(profile.id);
  const heldEscrowTotal = myActiveTasks.reduce(
    (acc, r) => acc + (r.escrow.enabled ? r.escrow.baseAmount : 0),
    0
  );

  return (
    <LocationGate mode="jadi-pendamping">
    <div className="space-y-6 pb-20">
      <RoleGuideCard
        roleLabel="Pendamping (Relawan & Freelance)"
        subtitle="Alur singkat menerima tugas, mengirim kabar keluarga, hingga mencetak sertifikat."
        steps={[
          {
            number: 1,
            title: 'Ambil Tugas Masuk',
            detail: 'Pilih wilayah Ketapang atau Pontianak di Papan Tugas Masuk lalu klik "Ambil Tugas Ini".',
          },
          {
            number: 2,
            title: 'Kirim Check-in & Progres',
            detail: 'Klik "+ Check-in & Daftar" saat tiba di RS agar keluarga di kampung menerima kabar langsung.',
          },
          {
            number: 3,
            title: 'Selesai & Sertifikat',
            detail: 'Klik "Selesai" setelah tugas beres untuk mencatat jam pengabdian atau mencairkan Escrow.',
            actionLabel: 'Lihat Sertifikat Digital',
            onAction: () => setCertificateModalOpen(true),
          },
        ]}
      />

      <div className="editorial-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E5F0EC] px-3 py-1 text-xs font-semibold text-[#1F5C4D]">
                <ShieldCheck className="h-3.5 w-3.5" /> Terverifikasi 4 Lapis
              </span>
              <span className="rounded-full bg-[#FBF2DF] px-3 py-1 text-xs font-semibold text-[#9E6B1E]">
                Level {activeCompanionLevel}
              </span>
              <span className="rounded-full bg-[#FAECE6] px-3 py-1 text-xs font-semibold text-[#B25335]">
                {profile.track === 'relawan' ? 'Jalur Relawan' : 'Jalur Freelance'}
              </span>
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#1E2421] sm:text-3xl">
              Halo, {currentUser.name}
            </h1>
            <p className="text-xs text-[#54605B]">
              Lokasi GPS Aktif: <strong>{userLocation?.label}</strong> · Referensi:{' '}
              {profile.verifications.communityRef}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCertificateModalOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#1F5C4D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
            >
              <FileCheck2 className="h-4 w-4" /> Sertifikat Digital
            </button>
            <button
              type="button"
              onClick={() => setVerifyModalOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1E2421] cursor-pointer"
            >
              Perbarui Profil
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3.5">
            <p className="flex items-center gap-1 text-[11px] text-[#7D8882]">
              <Clock className="h-3.5 w-3.5 text-[#1F5C4D]" /> Jam Pengabdian
            </p>
            <p className="font-mono-num mt-1 text-xl font-bold text-[#1E2421]">
              {profile.completedHours} Jam
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3.5">
            <p className="flex items-center gap-1 text-[11px] text-[#7D8882]">
              <Star className="h-3.5 w-3.5 text-[#C98A2C]" /> Rating &amp; Poin
            </p>
            <p className="font-mono-num mt-1 text-xl font-bold text-[#1E2421]">
              {profile.rating} · {profile.points}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3.5">
            <p className="flex items-center gap-1 text-[11px] text-[#7D8882]">
              <Wallet className="h-3.5 w-3.5 text-[#C86443]" /> Escrow Aktif
            </p>
            <p className="font-mono-num mt-1 text-xl font-bold text-[#1F5C4D]">
              Rp {heldEscrowTotal.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3.5">
            <p className="text-[11px] text-[#7D8882]">Simulasi Level</p>
            <div className="mt-1.5 flex gap-1">
              {(['Baru', 'Terpercaya', 'Senior'] as CompanionLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setActiveCompanionLevel(lvl)}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
                    activeCompanionLevel === lvl
                      ? 'bg-[#1F5C4D] text-white'
                      : 'bg-[#E8E1D5] text-[#54605B]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#1E2421]">
          Tugas yang Sedang Saya Tangani ({myActiveTasks.length})
        </h2>
        {myActiveTasks.length === 0 ? (
          <div className="editorial-card rounded-3xl p-6 text-center text-xs text-[#54605B]">
            Belum ada tugas aktif. Ambil tugas dari papan permintaan masuk di bawah ini.
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {myActiveTasks.map((task) => (
              <div key={task.id} className="editorial-card space-y-4 rounded-3xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-num rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-xs font-semibold text-[#1F5C4D]">
                    {task.trackingCode}
                  </span>
                  <span className="rounded-full bg-[#FBF2DF] px-2.5 py-0.5 text-xs font-semibold text-[#9E6B1E]">
                    {task.status}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#1E2421]">
                    {task.serviceTitle}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#54605B]">
                    <MapPin className="h-3.5 w-3.5 text-[#C86443]" />
                    {task.hospitalName} · Pasien: <strong>{task.patientName}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      addProgressUpdate(
                        task.id,
                        'Sudah daftar, antrean loket selesai',
                        'Berkas pasien telah diverifikasi di loket pendaftaran RS.',
                        task.hospitalName
                      )
                    }
                    className="min-h-[38px] rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#1F5C4D] hover:bg-[#E5F0EC] cursor-pointer"
                  >
                    + Check-in &amp; Daftar
                  </button>
                  <button
                    type="button"
                    onClick={() => openWorkspace(task.id)}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#1F5C4D] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5" /> Chat Keluarga
                  </button>
                  <button
                    type="button"
                    onClick={() => completeAndReleaseEscrow(task.id)}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#C86443] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Selesai
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-[#1E2421]">
            Papan Tugas Masuk Terdekat ({openTasks.length})
          </h2>
          <div className="flex gap-1.5">
            {(['Semua', 'Ketapang', 'Pontianak'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCityFilter(c)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  cityFilter === c
                    ? 'bg-[#1F5C4D] text-white'
                    : 'border border-[#E8E1D5] bg-[#FFFDF9] text-[#54605B]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {openTasks.map((req) => {
            const isNightInpatient = req.serviceId === 'rawat_inap' && req.shift === 'Malam';
            const locked = isNightInpatient && activeCompanionLevel !== 'Senior';
            return (
              <div key={req.id} className="editorial-card flex flex-col justify-between rounded-3xl p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-num rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-xs font-semibold text-[#1F5C4D]">
                      {req.trackingCode} · {req.city}
                    </span>
                    <span className="rounded-full bg-[#FAECE6] px-2.5 py-0.5 text-xs font-semibold text-[#B25335]">
                      {req.escrow.status}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-lg font-semibold text-[#1E2421]">
                    {req.serviceTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#54605B]">
                    {req.hospitalName} · {req.scheduleDate} ({req.scheduleTime}, Shift {req.shift})
                  </p>
                  {isNightInpatient && (
                    <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FBEAEA] px-2.5 py-0.5 text-[11px] font-semibold text-[#B83B3B]">
                      <Lock className="h-3 w-3" /> Tugas Rawat Inap Malam — Khusus Level Senior
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E8E1D5] pt-3">
                  <button
                    type="button"
                    onClick={() => openWorkspace(req.id)}
                    className="text-xs font-semibold text-[#1F5C4D] hover:underline cursor-pointer"
                  >
                    Lihat Detail
                  </button>
                  <button
                    type="button"
                    disabled={amIBusy || locked}
                    onClick={() => claimRequestAsCompanion(req.id, profile.id)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold ${
                      amIBusy || locked
                        ? 'bg-[#F2ECE1] text-[#7D8882] cursor-not-allowed'
                        : 'bg-[#1F5C4D] text-white hover:bg-[#16463A] cursor-pointer'
                    }`}
                  >
                    {amIBusy
                      ? 'Selesaikan Tugas Aktif Dulu'
                      : locked
                        ? 'Butuh Level Senior'
                        : 'Ambil Tugas Ini'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
    </LocationGate>
  );
};
