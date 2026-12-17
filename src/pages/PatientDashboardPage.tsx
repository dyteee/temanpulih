import React, { useState } from 'react';
import {
  User,
  HeartHandshake,
  ShieldCheck,
  Lock,
  Copy,
  MessageSquare,
  MapPin,
  BookOpen,
  ShieldAlert,
  Eye,
  EyeOff,
  Building2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { RoleGuideCard } from '../components/RoleGuideCard';

export const PatientDashboardPage: React.FC = () => {
  const {
    currentUser,
    hospitals,
    companions,
    requests,
    openWorkspace,
    navigate,
    setSosModalOpen,
    pushToast,
    setPreselectedLoginRole,
  } = useApp();

  const [showSensitive, setShowSensitive] = useState(false);

  if (!currentUser || currentUser.role !== 'pencari') {
    return (
      <div className="mx-auto max-w-xl py-10 pb-20">
        <div className="editorial-card space-y-4 rounded-3xl p-6 text-center sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F0EC] text-[#1F5C4D]">
            <User className="h-7 w-7" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#1E2421]">
            Dashboard Khusus Pasien Perantau
          </h1>
          <p className="text-sm leading-relaxed text-[#54605B]">
            Halaman ini dirancang khusus untuk pasien agar dapat memesan pendamping, mengontrol
            privasi data medis (UU PDP), dan membagikan kode pantau ke keluarga di kampung.
          </p>
          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => {
                setPreselectedLoginRole('pencari');
                navigate('login');
              }}
              className="min-h-[44px] rounded-full bg-[#1F5C4D] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
            >
              Masuk / Daftar sebagai Pasien
            </button>
          </div>
        </div>
      </div>
    );
  }

  const myRequests = requests.filter((r) => r.ownerUserId === currentUser.id);
  const activeReq = myRequests[0];
  const nearbyHospitals = hospitals.filter((h) => h.city === currentUser.city).slice(0, 4);

  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => undefined);
    pushToast(
      `Kode Pantau ${code} Disalin`,
      'Bagikan kode ini ke orang tua atau keluarga agar mereka bisa memantau dari kampung.',
      'sage'
    );
  };

  return (
    <div className="space-y-6 pb-20">
      <RoleGuideCard
        roleLabel="Pasien Perantau"
        subtitle="Ikuti 3 langkah mudah ini agar Anda segera terbantu dengan aman."
        steps={[
          {
            number: 1,
            title: 'Pesan Pendampingan',
            detail: 'Klik "Minta Pendampingan" untuk memilih 1 dari 9 layanan di RS Ketapang atau Pontianak.',
            actionLabel: 'Buka Form Bantuan',
            onAction: () => navigate('request'),
          },
          {
            number: 2,
            title: 'Bagikan Kode ke Keluarga',
            detail: 'Salin kode pantau (mis. TP-KTP-7405) agar orang tua di kampung bisa memantau dari jauh.',
            actionLabel: activeReq ? 'Salin Kode Sekarang' : undefined,
            onAction: activeReq ? () => handleCopyCode(activeReq.trackingCode) : undefined,
          },
          {
            number: 3,
            title: 'Chat Aman & Kontrol Privasi',
            detail: 'Gunakan Chat Dalam Aplikasi agar nomor HP pribadi tetap rahasia & atur privasi catatan medis.',
            actionLabel: activeReq ? 'Buka Chat & Progres' : undefined,
            onAction: activeReq ? () => openWorkspace(activeReq.id) : undefined,
          },
        ]}
      />

      <div className="editorial-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F0EC] px-3 py-1 text-xs font-semibold text-[#1F5C4D]">
              <User className="h-3.5 w-3.5" /> Dashboard Pasien · {currentUser.city}
            </span>
            <h1 className="font-display mt-2 text-2xl font-semibold text-[#1E2421] sm:text-3xl">
              Semoga Lekas Pulih, {currentUser.name}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#54605B] sm:text-sm">
              Anda tidak sendirian di perantauan. Pesan pendamping, atur privasi data Anda, atau
              hubungi tombol darurat kapan saja.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('request')}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1F5C4D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#16463A] sm:w-auto cursor-pointer"
            >
              <HeartHandshake className="h-4 w-4" /> Minta Pendampingan
            </button>
            <button
              type="button"
              onClick={() => setSosModalOpen(true)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#B83B3B]/40 bg-[#FBEAEA] px-4 py-2.5 text-xs font-semibold text-[#B83B3B] sm:w-auto cursor-pointer"
            >
              <ShieldAlert className="h-4 w-4" /> Tombol SOS
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-xl font-semibold text-[#1E2421]">
            Pendampingan Aktif Saya ({myRequests.length})
          </h2>
          {myRequests.length === 0 ? (
            <div className="editorial-card space-y-3 rounded-3xl p-6 text-center">
              <p className="font-display text-lg font-semibold text-[#1E2421]">
                Anda Belum Memiliki Permintaan Pendampingan
              </p>
              <p className="text-xs text-[#54605B]">
                Pilih pendamping yang tersedia di sekitar RS Ketapang atau Pontianak, lalu hubungi
                langsung melalui WhatsApp.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('explore')}
                  className="min-h-[42px] rounded-full bg-[#1F5C4D] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Cari &amp; Pilih Pendamping
                </button>
                <button
                  type="button"
                  onClick={() => navigate('request')}
                  className="min-h-[42px] rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-5 py-2 text-xs font-semibold text-[#1E2421] cursor-pointer"
                >
                  Buat Permintaan Baru
                </button>
              </div>
            </div>
          ) : (
            myRequests.map((req) => {
              const assignedComp = companions.find((c) => c.id === req.assignedCompanionId);
              const waHref =
                req.whatsappDispatchUrl ||
                (assignedComp
                  ? `https://wa.me/${assignedComp.whatsapp}?text=${encodeURIComponent(
                      `Halo ${assignedComp.name}, saya ${req.patientName} (Kode ${req.trackingCode}) di ${req.hospitalName}.`
                    )}`
                  : undefined);
              return (
                <div key={req.id} className="editorial-card rounded-3xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-num rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-xs font-semibold text-[#1F5C4D]">
                        {req.trackingCode}
                      </span>
                      <span className="rounded-full bg-[#FBF2DF] px-2.5 py-0.5 text-xs font-semibold text-[#9E6B1E]">
                        {req.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(req.trackingCode)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-1 text-[11px] font-semibold text-[#1E2421] hover:bg-[#F2ECE1] cursor-pointer"
                    >
                      <Copy className="h-3 w-3" /> Salin Kode Keluarga
                    </button>
                  </div>

                  <h3 className="font-display mt-3 text-lg font-semibold text-[#1E2421]">
                    {req.serviceTitle}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#54605B]">
                    <MapPin className="h-3.5 w-3.5 text-[#C86443]" />
                    {req.hospitalName} · {req.scheduleDate} ({req.scheduleTime})
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FAF7F2] p-3.5 text-xs">
                    <div>
                      <p className="text-[11px] text-[#7D8882]">Pendamping Anda</p>
                      <p className="font-semibold text-[#1E2421]">
                        {req.assignedCompanionName || 'Sedang mencocokkan relawan terdekat...'}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {waHref && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 px-3.5 py-2 text-xs font-semibold text-[#128C7E] hover:bg-[#25D366]/25"
                        >
                          WhatsApp
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openWorkspace(req.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1F5C4D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
                      >
                        <MessageSquare className="h-3.5 w-3.5" /> Chat &amp; Progres
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="space-y-5 lg:col-span-5">
          {activeReq && (
            <div className="editorial-card rounded-3xl p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#1F5C4D]" />
                  <h3 className="font-display text-base font-semibold text-[#1E2421]">
                    Kontrol Privasi Data Kesehatan
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSensitive((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F2ECE1] px-3 py-1 text-[11px] font-semibold text-[#1E2421] cursor-pointer"
                >
                  {showSensitive ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  {showSensitive ? 'Tutup' : 'Lihat'}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-[#54605B]">
                Sesuai UU PDP, catatan sensitif Anda hanya dapat dilihat oleh pendamping aktif
                selama tugas berlangsung.
              </p>
              <div
                className={`mt-3 rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3 text-xs text-[#1E2421] ${
                  showSensitive ? '' : 'blur-xs select-none'
                }`}
              >
                {activeReq.sensitiveHealthNotes}
              </div>
            </div>
          )}

          <div className="editorial-card rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display flex items-center gap-2 text-base font-semibold text-[#1E2421]">
                <Building2 className="h-4 w-4 text-[#C86443]" /> RS Terdekat di {currentUser.city}
              </h3>
              <button
                type="button"
                onClick={() => navigate('guide')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F5C4D] hover:underline cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" /> Panduan BPJS
              </button>
            </div>
            <div className="mt-3 space-y-2">
              {nearbyHospitals.map((h) => (
                <div
                  key={h.id}
                  className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3 text-xs"
                >
                  <p className="font-semibold text-[#1E2421]">{h.name}</p>
                  <p className="mt-0.5 text-[11px] text-[#54605B]">{h.address}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-[#E5F0EC]/65 p-3.5 text-xs text-[#1F5C4D]">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Pendamping bukan tenaga medis. Hubungi IGD 119 untuk kondisi darurat.</span>
          </div>
        </div>
      </div>

      <DisclaimerBanner compact />
    </div>
  );
};
