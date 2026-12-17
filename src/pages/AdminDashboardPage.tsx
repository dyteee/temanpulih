import React, { useState } from 'react';
import {
  ShieldCheck,
  ClipboardList,
  Users,
  Building2,
  Wallet,
  HandHeart,
  ShieldAlert,
  Download,
  RotateCcw,
  Trash2,
  PlusCircle,
  CheckCircle2,
  ExternalLink,
  Lock,
  LogIn,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CityRegion,
  CompanionLevel,
  CompanionTrack,
  Hospital,
  RequestStatus,
} from '../types';
import { RoleGuideCard } from '../components/RoleGuideCard';

type AdminTab =
  | 'requests'
  | 'companions'
  | 'hospitals'
  | 'finance'
  | 'communities'
  | 'safety';

export const AdminDashboardPage: React.FC = () => {
  const {
    currentUser,
    loginWithCredentials,
    logout,
    navigate,
    requests,
    companions,
    hospitals,
    campaigns,
    communities,
    safetyReports,
    sosActive,
    clearSos,
    setSosModalOpen,
    openWorkspace,
    completeAndReleaseEscrow,
    adminAssignCompanion,
    adminUpdateRequestStatus,
    adminDeleteRequest,
    adminUpdateCompanion,
    adminDeleteCompanion,
    adminAddHospital,
    adminDeleteHospital,
    adminAddCampaign,
    adminDeleteCampaign,
    adminToggleCommunityVerify,
    adminDeleteCommunity,
    adminResolveSafetyReport,
    clearLocalData,
    pushToast,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('requests');
  const [cityFilter, setCityFilter] = useState<'Semua' | CityRegion>('Semua');
  const [showAddHospital, setShowAddHospital] = useState(false);
  const [showAddCampaign, setShowAddCampaign] = useState(false);

  const [hospName, setHospName] = useState('');
  const [hospCity, setHospCity] = useState<CityRegion>('Ketapang');
  const [hospType, setHospType] = useState<Hospital['type']>('RS Swasta');
  const [hospDistrict, setHospDistrict] = useState('Delta Pawan, Ketapang');
  const [hospAddress, setHospAddress] = useState('');
  const [hospPhone, setHospPhone] = useState('(0534) ');
  const [hospBpjs, setHospBpjs] = useState('BPJS Kesehatan & Umum');
  const [hospIgd, setHospIgd] = useState(true);

  const [campTitle, setCampTitle] = useState('');
  const [campSummary, setCampSummary] = useState('');
  const [campTarget, setCampTarget] = useState(10000000);
  const [campTag, setCampTag] = useState('Prioritas Ketapang');

  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState('');

  if (!currentUser || currentUser.role !== 'admin') {
    const handlePrivateAdminLogin = (e: React.FormEvent) => {
      e.preventDefault();
      const ok = loginWithCredentials(adminEmail, adminPassword, 'admin');
      if (!ok) {
        setAuthError('Email atau kata sandi petugas tidak valid.');
      } else {
        setAuthError('');
      }
    };

    return (
      <div className="mx-auto max-w-md py-10 pb-20">
        <div className="editorial-card space-y-5 rounded-3xl p-6 sm:p-8">
          <div className="text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1E2421] text-[#FAF7F2]">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#1E2421]">
              Portal Petugas Internal
            </h1>
            <p className="text-xs leading-relaxed text-[#54605B] sm:text-sm">
              Halaman ini bersifat tertutup dan hanya diperuntukkan bagi petugas pengelola Teman
              Pulih yang berwenang. Pendaftaran publik tidak tersedia.
            </p>
          </div>

          <form onSubmit={handlePrivateAdminLogin} className="space-y-3.5 text-left">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Email Petugas
              </label>
              <input
                type="email"
                required
                autoComplete="username"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="Email petugas internal"
                className="min-h-[48px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Kata Sandi
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Masukkan kata sandi petugas"
                className="min-h-[48px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>

            {authError && (
              <p className="rounded-xl border border-[#B83B3B]/30 bg-[#FBEAEA] px-3 py-2 text-xs font-semibold text-[#B83B3B]">
                {authError}
              </p>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1E2421] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#333B37] cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                <span>Masuk Portal Petugas</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="min-h-[42px] w-full rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-6 py-2 text-xs font-semibold text-[#54605B] hover:bg-[#F2ECE1] cursor-pointer"
              >
                Kembali ke Beranda
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const activeRequestsCount = requests.filter((r) => r.status !== 'Selesai').length;
  const verifiedCompanionsCount = companions.filter((c) => c.verified).length;
  const totalEscrowHeld = requests
    .filter((r) => r.escrow.enabled && r.escrow.status === 'Ditahan (Escrow)')
    .reduce((acc, r) => acc + r.escrow.totalPaid, 0);
  const totalPlatformFee = requests
    .filter((r) => r.escrow.enabled)
    .reduce((acc, r) => acc + r.escrow.platformFeeAmount, 0);
  const totalDonationRaised = campaigns.reduce((acc, c) => acc + c.raisedAmount, 0);
  const unresolvedReports = safetyReports.filter((r) => !r.resolved).length;

  const filteredRequests = requests.filter(
    (r) => cityFilter === 'Semua' || r.city === cityFilter
  );
  const filteredCompanions = companions.filter(
    (c) => cityFilter === 'Semua' || c.city === cityFilter
  );
  const filteredHospitals = hospitals.filter(
    (h) => cityFilter === 'Semua' || h.city === cityFilter
  );

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      hospitalsCount: hospitals.length,
      companionsCount: companions.length,
      requests,
      campaigns,
      communities,
      safetyReports,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `teman-pulih-admin-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Data Diekspor (JSON)', 'Snapshot seluruh data platform berhasil diunduh.', 'sage');
  };

  const handleAddHospitalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hospName.trim() || !hospAddress.trim()) return;
    adminAddHospital({
      name: hospName.trim(),
      city: hospCity,
      type: hospType,
      district: hospDistrict.trim() || hospCity,
      address: hospAddress.trim(),
      lat: hospCity === 'Ketapang' ? -1.839 : -0.045,
      lng: hospCity === 'Ketapang' ? 109.976 : 109.344,
      igd24Jam: hospIgd,
      bpjsSupport: hospBpjs.trim() || 'BPJS Kesehatan & Umum',
      phone: hospPhone.trim() || '-',
      notes: 'Ditambahkan melalui Dashboard Admin Pengelola.',
    });
    setHospName('');
    setHospAddress('');
    setShowAddHospital(false);
  };

  const handleAddCampaignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campTitle.trim()) return;
    adminAddCampaign({
      title: campTitle.trim(),
      beneficiarySummary:
        campSummary.trim() || 'Program subsidi silang untuk pasien perantau yang membutuhkan.',
      targetAmount: campTarget,
      urgencyTag: campTag.trim() || 'Prioritas',
    });
    setCampTitle('');
    setCampSummary('');
    setShowAddCampaign(false);
  };

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'requests',
      label: `Permintaan (${requests.length})`,
      icon: <ClipboardList className="h-3.5 w-3.5" />,
    },
    {
      id: 'companions',
      label: `Pendamping (${companions.length})`,
      icon: <Users className="h-3.5 w-3.5" />,
    },
    {
      id: 'hospitals',
      label: `RS & Puskesmas (${hospitals.length})`,
      icon: <Building2 className="h-3.5 w-3.5" />,
    },
    {
      id: 'finance',
      label: 'Escrow & Donasi',
      icon: <Wallet className="h-3.5 w-3.5" />,
    },
    {
      id: 'communities',
      label: `Paguyuban (${communities.length})`,
      icon: <HandHeart className="h-3.5 w-3.5" />,
    },
    {
      id: 'safety',
      label: `SOS & Laporan (${unresolvedReports})`,
      icon: <ShieldAlert className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <div className="space-y-6 pb-20">
      <RoleGuideCard
        roleLabel="Admin Pengelola"
        subtitle="Semua kendali operasional tersusun dalam 6 tab di bawah ini."
        steps={[
          {
            number: 1,
            title: 'Pilih Tab Pengelolaan',
            detail: 'Gunakan tab Permintaan, Pendamping, RS & Puskesmas, Escrow & Donasi, Paguyuban, atau SOS.',
          },
          {
            number: 2,
            title: 'Filter Ketapang / Pontianak',
            detail: 'Saring data per wilayah agar lebih mudah menugaskan pendamping atau menambah fasilitas RS baru.',
            actionLabel: 'Kelola RS & Puskesmas',
            onAction: () => setTab('hospitals'),
          },
          {
            number: 3,
            title: 'Pantau SOS & Ekspor Data',
            detail: 'Jika ada sinyal SOS aktif, koordinasikan lewat tab SOS & Laporan, lalu ekspor rekap JSON.',
            actionLabel: 'Ekspor Snapshot JSON',
            onAction: handleExportJson,
          },
        ]}
      />

      <div className="editorial-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E2421] px-3 py-1 text-xs font-semibold text-[#FAF7F2]">
              <ShieldCheck className="h-3.5 w-3.5" /> Dashboard Admin Pengelola · Ketapang &amp;
              Pontianak
            </span>
            <h1 className="font-display mt-2 text-2xl font-semibold text-[#1E2421] sm:text-3xl">
              Pusat Kendali Operasional Teman Pulih
            </h1>
            <p className="mt-1 text-xs text-[#54605B] sm:text-sm">
              Kelola penugasan pendamping, verifikasi 4 lapis, direktori rumah sakit, pencairan
              Escrow, kampanye donasi silang, dan moderasi keamanan.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1E2421] hover:bg-[#F2ECE1] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Ekspor JSON
            </button>
            <button
              type="button"
              onClick={clearLocalData}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#C86443]/35 bg-[#FAECE6] px-4 py-2 text-xs font-semibold text-[#B25335] hover:bg-[#C86443] hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Bersihkan Data Lokal
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#B83B3B]/35 bg-[#FBEAEA] px-4 py-2 text-xs font-semibold text-[#B83B3B] hover:bg-[#B83B3B] hover:text-white cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Keluar
            </button>
          </div>
        </div>

        {sosActive && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B83B3B] bg-[#FBEAEA] p-4">
            <div className="flex items-center gap-2.5 text-xs text-[#B83B3B]">
              <ShieldAlert className="h-5 w-5 animate-pulse" />
              <span>
                <strong>PERHATIAN SOS AKTIF:</strong> Ada sinyal darurat yang memerlukan koordinasi
                segera!
              </span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSosModalOpen(true)}
                className="rounded-full bg-[#B83B3B] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Detail SOS
              </button>
              <button
                type="button"
                onClick={clearSos}
                className="rounded-full bg-[#1F5C4D] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Tandai Aman
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="editorial-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#7D8882]">Permintaan Aktif / Total</p>
          <p className="font-mono-num mt-1 text-xl font-bold text-[#1E2421]">
            {activeRequestsCount} / {requests.length}
          </p>
        </div>
        <div className="editorial-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#7D8882]">Pendamping Terverifikasi</p>
          <p className="font-mono-num mt-1 text-xl font-bold text-[#1F5C4D]">
            {verifiedCompanionsCount} / {companions.length}
          </p>
        </div>
        <div className="editorial-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#7D8882]">Escrow Ditahan (Fee 7%)</p>
          <p className="font-mono-num mt-1 text-xl font-bold text-[#C86443]">
            Rp {totalEscrowHeld.toLocaleString('id-ID')}
          </p>
        </div>
        <div className="editorial-card rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#7D8882]">Total Donasi Silang</p>
          <p className="font-mono-num mt-1 text-xl font-bold text-[#C98A2C]">
            Rp {totalDonationRaised.toLocaleString('id-ID')}
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                tab === item.id
                  ? 'bg-[#1F5C4D] text-white'
                  : 'border border-[#E8E1D5] bg-[#FFFDF9] text-[#54605B] hover:text-[#1E2421]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {(tab === 'requests' || tab === 'companions' || tab === 'hospitals') && (
          <div className="flex shrink-0 rounded-full border border-[#E8E1D5] bg-[#FFFDF9] p-1 self-start">
            {(['Semua', 'Ketapang', 'Pontianak'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCityFilter(c)}
                className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                  cityFilter === c ? 'bg-[#1F5C4D] text-white' : 'text-[#54605B]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === 'requests' && (
        filteredRequests.length === 0 ? (
          <div className="editorial-card rounded-3xl p-6 text-center text-xs text-[#54605B]">
            Belum ada permintaan pendampingan yang masuk.
          </div>
        ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredRequests.map((req) => (
            <div key={req.id} className="editorial-card space-y-3 rounded-3xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-num rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-xs font-semibold text-[#1F5C4D]">
                  {req.trackingCode} · {req.city}
                </span>
                <button
                  type="button"
                  onClick={() => adminDeleteRequest(req.id)}
                  className="rounded-full p-1.5 text-[#7D8882] hover:bg-[#FBEAEA] hover:text-[#B83B3B] cursor-pointer"
                  title="Hapus permintaan"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-[#1E2421]">
                  {req.serviceTitle}
                </h3>
                <p className="mt-0.5 text-xs text-[#54605B]">
                  Pasien: <strong>{req.patientName}</strong> · {req.hospitalName}
                </p>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#7D8882]">
                    Tugaskan Pendamping
                  </label>
                  <select
                    value={req.assignedCompanionId ?? ''}
                    onChange={(e) => adminAssignCompanion(req.id, e.target.value)}
                    className="min-h-[40px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-2.5 text-xs text-[#1E2421]"
                  >
                    <option value="">-- Pilih Pendamping --</option>
                    {companions
                      .filter((c) => c.verified)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.city} · {c.level})
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#7D8882]">
                    Ubah Status Tugas
                  </label>
                  <select
                    value={req.status}
                    onChange={(e) =>
                      adminUpdateRequestStatus(req.id, e.target.value as RequestStatus)
                    }
                    className="min-h-[40px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-2.5 text-xs text-[#1E2421]"
                  >
                    <option value="Menunggu Pendamping">Menunggu Pendamping</option>
                    <option value="Pendamping Menuju Lokasi">Pendamping Menuju Lokasi</option>
                    <option value="Sedang Mendampingi">Sedang Mendampingi</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E8E1D5] pt-2.5 text-xs">
                <span className="text-[#54605B]">{req.escrow.status}</span>
                <button
                  type="button"
                  onClick={() => openWorkspace(req.id)}
                  className="inline-flex items-center gap-1 font-semibold text-[#1F5C4D] hover:underline cursor-pointer"
                >
                  Ruang Pantau <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
        )
      )}

      {tab === 'companions' && (
        filteredCompanions.length === 0 ? (
          <div className="editorial-card rounded-3xl p-6 text-center text-xs text-[#54605B]">
            Belum ada pendamping yang terdaftar.
          </div>
        ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredCompanions.map((c) => (
            <div key={c.id} className="editorial-card space-y-3 rounded-3xl p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#1E2421]">{c.name}</h3>
                  <p className="text-[11px] text-[#54605B]">
                    {c.city} · {c.district}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => adminDeleteCompanion(c.id)}
                  className="rounded-full p-1.5 text-[#7D8882] hover:bg-[#FBEAEA] hover:text-[#B83B3B] cursor-pointer"
                  title="Hapus pendamping"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <p className="text-[11px] text-[#54605B]">
                Ref: <strong>{c.verifications.communityRef}</strong>
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="mb-1 block text-[10px] font-semibold text-[#7D8882]">
                    Level Kepercayaan
                  </label>
                  <select
                    value={c.level}
                    onChange={(e) =>
                      adminUpdateCompanion(c.id, { level: e.target.value as CompanionLevel })
                    }
                    className="min-h-[38px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-2 text-xs"
                  >
                    <option value="Baru">Baru</option>
                    <option value="Terpercaya">Terpercaya</option>
                    <option value="Senior">Senior</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold text-[#7D8882]">
                    Jalur
                  </label>
                  <select
                    value={c.track}
                    onChange={(e) =>
                      adminUpdateCompanion(c.id, { track: e.target.value as CompanionTrack })
                    }
                    className="min-h-[38px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-2 text-xs"
                  >
                    <option value="relawan">Relawan</option>
                    <option value="freelance">Freelance</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => adminUpdateCompanion(c.id, { verified: !c.verified })}
                className={`min-h-[38px] w-full rounded-full text-xs font-semibold cursor-pointer ${
                  c.verified
                    ? 'bg-[#E5F0EC] text-[#1F5C4D]'
                    : 'bg-[#FBF2DF] text-[#9E6B1E]'
                }`}
              >
                {c.verified ? '✓ Terverifikasi 4 Lapis (Klik Batalkan)' : 'Verifikasi Sekarang'}
              </button>
            </div>
          ))}
        </div>
        )
      )}

      {tab === 'hospitals' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-[#54605B]">
              Menampilkan <strong>{filteredHospitals.length}</strong> fasilitas kesehatan aktif di
              Peta &amp; Form Permintaan.
            </p>
            <button
              type="button"
              onClick={() => setShowAddHospital((p) => !p)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1F5C4D] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" /> Tambah RS / Puskesmas
            </button>
          </div>

          {showAddHospital && (
            <form
              onSubmit={handleAddHospitalSubmit}
              className="editorial-card space-y-3 rounded-3xl p-5 text-xs"
            >
              <h3 className="font-display text-base font-semibold text-[#1E2421]">
                Tambah Rumah Sakit / Puskesmas Baru
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  value={hospName}
                  onChange={(e) => setHospName(e.target.value)}
                  placeholder="Nama RS / Puskesmas"
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                />
                <select
                  value={hospCity}
                  onChange={(e) => setHospCity(e.target.value as CityRegion)}
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                >
                  <option value="Ketapang">Kabupaten Ketapang</option>
                  <option value="Pontianak">Kota Pontianak</option>
                </select>
                <select
                  value={hospType}
                  onChange={(e) => setHospType(e.target.value as Hospital['type'])}
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                >
                  <option value="RSUD">RSUD</option>
                  <option value="RS Swasta">RS Swasta</option>
                  <option value="RSIA">RSIA</option>
                  <option value="RS Pratama">RS Pratama</option>
                  <option value="Puskesmas">Puskesmas</option>
                </select>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={hospDistrict}
                  onChange={(e) => setHospDistrict(e.target.value)}
                  placeholder="Kecamatan"
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                />
                <input
                  type="text"
                  value={hospPhone}
                  onChange={(e) => setHospPhone(e.target.value)}
                  placeholder="Nomor Telepon"
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                />
                <input
                  type="text"
                  value={hospBpjs}
                  onChange={(e) => setHospBpjs(e.target.value)}
                  placeholder="Dukungan BPJS"
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                />
              </div>
              <input
                type="text"
                required
                value={hospAddress}
                onChange={(e) => setHospAddress(e.target.value)}
                placeholder="Alamat lengkap fasilitas kesehatan..."
                className="min-h-[42px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-[#1E2421]">
                  <input
                    type="checkbox"
                    checked={hospIgd}
                    onChange={(e) => setHospIgd(e.target.checked)}
                    className="accent-[#1F5C4D]"
                  />
                  Tersedia IGD 24 Jam
                </label>
                <button
                  type="submit"
                  className="min-h-[40px] rounded-full bg-[#1F5C4D] px-5 font-semibold text-white cursor-pointer"
                >
                  Simpan Fasilitas
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredHospitals.map((h) => (
              <div key={h.id} className="editorial-card flex flex-col justify-between rounded-3xl p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1F5C4D]">
                      {h.city} · {h.type}
                    </span>
                    <button
                      type="button"
                      onClick={() => adminDeleteHospital(h.id)}
                      className="rounded-full p-1 text-[#7D8882] hover:bg-[#FBEAEA] hover:text-[#B83B3B] cursor-pointer"
                      title="Hapus RS"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="font-display mt-2.5 text-base font-semibold text-[#1E2421]">
                    {h.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#54605B]">{h.address}</p>
                  <p className="mt-1.5 text-[11px] font-medium text-[#1F5C4D]">{h.bpjsSupport}</p>
                </div>
                <p className="font-mono-num mt-3 border-t border-[#E8E1D5] pt-2 text-[11px] text-[#7D8882]">
                  {h.phone}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'finance' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-[#1E2421]">
                Transaksi Escrow Freelance
              </h2>
              <span className="font-mono-num text-xs font-semibold text-[#1F5C4D]">
                Total Fee 7%: Rp {totalPlatformFee.toLocaleString('id-ID')}
              </span>
            </div>
            {requests.filter((r) => r.escrow.enabled).length === 0 ? (
              <div className="editorial-card rounded-2xl p-5 text-center text-xs text-[#54605B]">
                Belum ada transaksi Escrow freelance.
              </div>
            ) : (
              requests
                .filter((r) => r.escrow.enabled)
                .map((req) => (
                  <div key={req.id} className="editorial-card rounded-2xl p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num font-bold text-[#1F5C4D]">
                        {req.trackingCode}
                      </span>
                      <span className="rounded-full bg-[#FBF2DF] px-2.5 py-0.5 font-semibold text-[#9E6B1E]">
                        {req.escrow.status}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-[#1E2421]">{req.serviceTitle}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-mono-num text-[#54605B]">
                        Total: Rp {req.escrow.totalPaid.toLocaleString('id-ID')} (Fee Rp{' '}
                        {req.escrow.platformFeeAmount.toLocaleString('id-ID')})
                      </span>
                      {req.escrow.status === 'Ditahan (Escrow)' && (
                        <button
                          type="button"
                          onClick={() => completeAndReleaseEscrow(req.id)}
                          className="rounded-full bg-[#1F5C4D] px-3 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                        >
                          Cairkan Escrow
                        </button>
                      )}
                    </div>
                  </div>
                ))
            )}
          </div>

          <div className="space-y-3 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-[#1E2421]">
                Kampanye Donasi Silang ({campaigns.length})
              </h2>
              <button
                type="button"
                onClick={() => setShowAddCampaign((p) => !p)}
                className="inline-flex items-center gap-1 rounded-full bg-[#C86443] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                <PlusCircle className="h-3.5 w-3.5" /> Kampanye Baru
              </button>
            </div>

            {showAddCampaign && (
              <form
                onSubmit={handleAddCampaignSubmit}
                className="editorial-card space-y-2.5 rounded-2xl p-4 text-xs"
              >
                <input
                  type="text"
                  required
                  value={campTitle}
                  onChange={(e) => setCampTitle(e.target.value)}
                  placeholder="Judul Kampanye Donasi Silang"
                  className="min-h-[40px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={500000}
                    step={500000}
                    value={campTarget}
                    onChange={(e) => setCampTarget(Number(e.target.value))}
                    className="min-h-[40px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                  />
                  <input
                    type="text"
                    value={campTag}
                    onChange={(e) => setCampTag(e.target.value)}
                    placeholder="Label Prioritas"
                    className="min-h-[40px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3"
                  />
                </div>
                <textarea
                  rows={2}
                  value={campSummary}
                  onChange={(e) => setCampSummary(e.target.value)}
                  placeholder="Ringkasan penerima manfaat..."
                  className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] p-2.5"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#1F5C4D] px-4 py-2 font-semibold text-white cursor-pointer"
                >
                  Simpan Kampanye
                </button>
              </form>
            )}

            {campaigns.length === 0 ? (
              <div className="editorial-card rounded-2xl p-5 text-center text-xs text-[#54605B]">
                Belum ada kampanye donasi silang. Klik Kampanye Baru untuk menambahkan.
              </div>
            ) : (
              campaigns.map((camp) => (
                <div key={camp.id} className="editorial-card rounded-2xl p-4 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-[#E5F0EC] px-2 py-0.5 text-[10px] font-semibold text-[#1F5C4D]">
                        {camp.urgencyTag}
                      </span>
                      <h3 className="mt-1 font-semibold text-[#1E2421]">{camp.title}</h3>
                      <p className="font-mono-num mt-1 text-[#54605B]">
                        Terkumpul: Rp {camp.raisedAmount.toLocaleString('id-ID')} / Rp{' '}
                        {camp.targetAmount.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => adminDeleteCampaign(camp.id)}
                      className="rounded-full p-1 text-[#7D8882] hover:bg-[#FBEAEA] hover:text-[#B83B3B] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'communities' && (
        communities.length === 0 ? (
          <div className="editorial-card rounded-3xl p-6 text-center text-xs text-[#54605B]">
            Belum ada paguyuban atau komunitas terdaftar.
          </div>
        ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {communities.map((comm) => (
            <div key={comm.id} className="editorial-card space-y-3 rounded-3xl p-5 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#1E2421]">
                    {comm.name}
                  </h3>
                  <p className="text-[#C86443]">
                    {comm.city} · {comm.activeVolunteers} Relawan
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => adminDeleteCommunity(comm.id)}
                  className="rounded-full p-1 text-[#7D8882] hover:bg-[#FBEAEA] hover:text-[#B83B3B] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="leading-relaxed text-[#54605B]">{comm.description}</p>
              <button
                type="button"
                onClick={() => adminToggleCommunityVerify(comm.id)}
                className={`min-h-[38px] w-full rounded-full font-semibold cursor-pointer ${
                  comm.verifiedPartner
                    ? 'bg-[#E5F0EC] text-[#1F5C4D]'
                    : 'bg-[#F2ECE1] text-[#54605B]'
                }`}
              >
                {comm.verifiedPartner ? '✓ Mitra Paguyuban Terverifikasi' : 'Aktifkan Mitra'}
              </button>
            </div>
          ))}
        </div>
        )
      )}

      {tab === 'safety' && (
        <div className="space-y-4">
          <div className="editorial-card flex flex-wrap items-center justify-between gap-3 rounded-3xl p-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#1E2421]">
                Status Monitor Tombol SOS Global
              </h3>
              <p className="text-xs text-[#54605B]">
                Status saat ini:{' '}
                <strong className={sosActive ? 'text-[#B83B3B]' : 'text-[#1F5C4D]'}>
                  {sosActive ? 'DARURAT SOS AKTIF' : 'Aman & Terkendali'}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSosModalOpen(true)}
              className="rounded-full border border-[#B83B3B]/35 bg-[#FBEAEA] px-4 py-2 text-xs font-semibold text-[#B83B3B] cursor-pointer"
            >
              Buka Pusat SOS
            </button>
          </div>

          {safetyReports.length === 0 ? (
            <div className="editorial-card rounded-3xl p-6 text-center text-xs text-[#54605B]">
              Belum ada laporan pelanggaran atau pemblokiran akun yang masuk.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {safetyReports.map((rep) => (
                <div key={rep.id} className="editorial-card space-y-2 rounded-2xl p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#1E2421]">{rep.targetName}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        rep.resolved
                          ? 'bg-[#E5F0EC] text-[#1F5C4D]'
                          : 'bg-[#FBEAEA] text-[#B83B3B]'
                      }`}
                    >
                      {rep.resolved ? 'Selesai Ditangani' : rep.actionTaken}
                    </span>
                  </div>
                  <p className="font-semibold text-[#C86443]">{rep.category}</p>
                  <p className="text-[#54605B]">{rep.description}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono-num text-[11px] text-[#7D8882]">
                      {rep.createdAt}
                    </span>
                    {!rep.resolved && (
                      <button
                        type="button"
                        onClick={() => adminResolveSafetyReport(rep.id)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1F5C4D] px-3 py-1 text-[11px] font-semibold text-white cursor-pointer"
                      >
                        <CheckCircle2 className="h-3 w-3" /> Tandai Selesai
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
