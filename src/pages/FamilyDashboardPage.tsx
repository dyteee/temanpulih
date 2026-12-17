import React, { useMemo, useState } from 'react';
import {
  Radio,
  Search,
  MapPin,
  ShieldCheck,
  MessageSquare,
  Wallet,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PontianakMap } from '../components/PontianakMap';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { RoleGuideCard } from '../components/RoleGuideCard';

export const FamilyDashboardPage: React.FC = () => {
  const {
    currentUser,
    companions,
    requests,
    openWorkspace,
    navigate,
    selectedSubscriptionPlanId,
    setPreselectedLoginRole,
  } = useApp();
  const [searchCode, setSearchCode] = useState('');
  const [selectedId, setSelectedId] = useState<string>(requests[0]?.id ?? '');

  if (!currentUser || currentUser.role !== 'keluarga') {
    return (
      <div className="mx-auto max-w-xl py-10 pb-20">
        <div className="editorial-card space-y-4 rounded-3xl p-6 text-center sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FAECE6] text-[#B25335]">
            <Radio className="h-7 w-7" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#1E2421]">
            Dashboard Khusus Keluarga Jarak Jauh
          </h1>
          <p className="text-sm leading-relaxed text-[#54605B]">
            Halaman ini khusus untuk orang tua atau kerabat di kampung untuk memesan pendampingan
            bagi anggota keluarga, memantau progres RS secara real-time, dan mengelola Escrow.
          </p>
          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => {
                setPreselectedLoginRole('keluarga');
                navigate('login');
              }}
              className="min-h-[44px] rounded-full bg-[#C86443] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#B25335] cursor-pointer"
            >
              Masuk / Daftar sebagai Keluarga
            </button>
          </div>
        </div>
      </div>
    );
  }

  const familyRequests = requests.filter((r) => r.ownerUserId === currentUser.id);

  const filteredList = useMemo(() => {
    const q = searchCode.trim().toLowerCase();
    if (!q) return familyRequests;
    return requests.filter(
      (r) =>
        r.trackingCode.toLowerCase() === q ||
        (r.ownerUserId === currentUser.id &&
          (r.patientName.toLowerCase().includes(q) ||
            r.hospitalName.toLowerCase().includes(q)))
    );
  }, [familyRequests, requests, searchCode, currentUser.id]);

  const activeReq =
    filteredList.find((r) => r.id === selectedId) ?? filteredList[0];

  const assignedCompanion = activeReq
    ? companions.find((c) => c.id === activeReq.assignedCompanionId)
    : undefined;

  return (
    <div className="space-y-7 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAECE6] px-3 py-1 text-xs font-semibold text-[#B25335]">
            <Radio className="h-3.5 w-3.5" /> Dashboard Keluarga · {currentUser.name}
          </span>
          <h1 className="font-display mt-2 text-2xl font-semibold text-[#1E2421] sm:text-3xl">
            Pantau Anggota Keluarga di Ketapang &amp; Pontianak
          </h1>
          <p className="mt-1 text-xs text-[#54605B] sm:text-sm">
            Pantau status antrean RS, check-in lokasi pendamping, catatan penjelasan dokter, dan
            chat aman dari kampung halaman secara real-time.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('request')}
          className="min-h-[44px] w-full rounded-full bg-[#1F5C4D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#16463A] sm:w-auto cursor-pointer"
        >
          + Pesan untuk Anggota Keluarga
        </button>
      </div>

      <RoleGuideCard
        roleLabel="Keluarga di Kampung"
        subtitle="Cara memesan dan memantau kondisi anggota keluarga Anda secara real-time."
        steps={[
          {
            number: 1,
            title: 'Pesan untuk Orang Lain',
            detail: 'Klik "+ Pesan untuk Anggota Keluarga" jika anak/orang tua Anda terlalu lemah memesan sendiri.',
            actionLabel: 'Pesan Sekarang',
            onAction: () => navigate('request'),
          },
          {
            number: 2,
            title: 'Pilih Kode Pantau RS',
            detail: 'Ketik atau klik kode pantau seperti TP-KTP-7312 untuk melihat antrean poli & peta lokasi.',
          },
          {
            number: 3,
            title: 'Chat & Konfirmasi Escrow',
            detail: 'Buka ruang chat aman dengan pendamping, lalu konfirmasi selesai bila tugas telah tuntas.',
            actionLabel: activeReq ? 'Buka Chat & Laporan' : undefined,
            onAction: activeReq ? () => openWorkspace(activeReq.id) : undefined,
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="editorial-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#7D8882]">Keluarga Sedang Dipantau</p>
          <p className="font-mono-num mt-1 text-lg font-bold text-[#1E2421]">
            {familyRequests.length} Anggota Keluarga
          </p>
        </div>
        <div className="editorial-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#7D8882]">Keamanan Dana Escrow</p>
          <p className="mt-1 text-sm font-bold text-[#1F5C4D]">
            Terlindungi Hingga Tugas Selesai
          </p>
        </div>
        <div className="editorial-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#7D8882]">Langganan Keluarga</p>
          <p className="mt-1 text-sm font-bold text-[#C86443]">
            {selectedSubscriptionPlanId ? 'Paket Aktif' : 'Belum Berlangganan'}
          </p>
        </div>
      </div>

      <div className="editorial-card flex flex-col gap-3 rounded-3xl p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7D8882]" />
          <input
            type="text"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            placeholder="Cari kode pantau (mis. TP-PTK-4821) atau nama pasien..."
            className="w-full rounded-full border border-[#E8E1D5] bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {filteredList.slice(0, 4).map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedId(r.id)}
              className={`font-mono-num rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                activeReq?.id === r.id
                  ? 'bg-[#1F5C4D] text-white'
                  : 'bg-[#F2ECE1] text-[#54605B] hover:text-[#1E2421]'
              }`}
            >
              {r.trackingCode}
            </button>
          ))}
        </div>
      </div>

      {!activeReq ? (
        <div className="editorial-card space-y-3 rounded-3xl p-8 text-center">
          <p className="font-display text-lg font-semibold text-[#1E2421]">
            Belum Ada Pemesanan Keluarga
          </p>
          <p className="mx-auto max-w-md text-xs leading-relaxed text-[#54605B]">
            Klik tombol <strong>“+ Pesan untuk Anggota Keluarga”</strong> untuk memesankan pendamping,
            atau ketik Kode Pantau yang dibagikan oleh pasien pada kolom pencarian di atas.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="editorial-card rounded-3xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-num rounded-full bg-[#E5F0EC] px-3 py-1 text-xs font-semibold text-[#1F5C4D]">
                      {activeReq.trackingCode}
                    </span>
                    <span className="rounded-full bg-[#FBF2DF] px-3 py-1 text-xs font-semibold text-[#9E6B1E]">
                      {activeReq.status}
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-2xl font-semibold text-[#1E2421]">
                    {activeReq.patientName}
                  </h2>
                  <p className="mt-1 text-xs text-[#54605B]">
                    Asal: {activeReq.patientOrigin} · Lokasi: <strong>{activeReq.hospitalName}</strong>
                  </p>
                  {activeReq.ordererName && (
                    <p className="mt-0.5 text-xs text-[#C86443]">
                      Dipesan oleh: {activeReq.ordererName} ({activeReq.ordererRelation})
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {assignedCompanion && (
                    <a
                      href={
                        activeReq.whatsappDispatchUrl ||
                        `https://wa.me/${assignedCompanion.whatsapp}?text=${encodeURIComponent(
                          `Halo ${assignedCompanion.name}, saya ${currentUser.name} keluarga dari ${activeReq.patientName} (${activeReq.trackingCode}).`
                        )}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/15 px-4 py-2.5 text-xs font-semibold text-[#128C7E] hover:bg-[#25D366]/25"
                    >
                      WhatsApp Pendamping
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openWorkspace(activeReq.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5C4D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
                  >
                    <span>Buka Chat &amp; Laporan</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3.5">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-[#7D8882]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#1F5C4D]" /> Pendamping
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#1E2421]">
                    {activeReq.assignedCompanionName || 'Sedang Mencocokkan'}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3.5">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-[#7D8882]">
                    <Wallet className="h-3.5 w-3.5 text-[#C86443]" /> Pembayaran
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#1E2421]">
                    {activeReq.escrow.status}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3.5">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-[#7D8882]">
                    <MessageSquare className="h-3.5 w-3.5 text-[#1F5C4D]" /> Pesan Aman
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#1E2421]">
                    {activeReq.chatMessages.length} percakapan
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7D8882]">
                  <Clock className="h-3.5 w-3.5" /> Laporan Progres Real-Time
                </h3>
                <div className="space-y-3 border-l-2 border-[#1F5C4D]/30 pl-4">
                  {[...activeReq.progressLogs].reverse().map((log) => (
                    <div
                      key={log.id}
                      className="relative rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-4"
                    >
                      <span className="absolute -left-[23px] top-4 h-3 w-3 rounded-full border-2 border-[#FAF7F2] bg-[#1F5C4D]" />
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#1E2421]">{log.label}</span>
                        <span className="font-mono-num text-[11px] text-[#7D8882]">
                          {log.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#54605B]">{log.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="editorial-card rounded-3xl p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-[#1E2421]">
                  Titik Check-in Lokasi Terakhir
                </h3>
                <MapPin className="h-4 w-4 text-[#C86443]" />
              </div>
              <PontianakMap
                requests={[activeReq]}
                center={[activeReq.lat, activeReq.lng]}
                zoom={14}
                heightClass="h-[260px]"
              />
              {activeReq.lastCheckIn && (
                <div className="mt-3 rounded-2xl bg-[#E5F0EC]/65 p-3.5 text-xs text-[#1E2421]">
                  <p className="font-semibold">{activeReq.lastCheckIn.locationName}</p>
                  <p className="mt-0.5 font-mono-num text-[11px] text-[#54605B]">
                    Terakhir diperbarui: {activeReq.lastCheckIn.time}
                  </p>
                </div>
              )}
            </div>

            <DisclaimerBanner compact />
          </div>
        </div>
      )}
    </div>
  );
};
