import React, { useMemo, useState } from 'react';
import {
  ShieldCheck,
  Star,
  Clock,
  Filter,
  Lock,
  CheckCircle2,
  UserPlus,
  Navigation,
  RefreshCw,
  Search,
  Building2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AVAILABLE_REGIONAL_LANGUAGES } from '../data/i18n';
import { CompanionLevel, CompanionTrack, Hospital, RegionSelection } from '../types';
import { PontianakMap } from '../components/PontianakMap';
import { LocationGate } from '../components/LocationGate';
import { RegionCascadeSelect } from '../components/RegionCascadeSelect';
import { EMPTY_REGION, normalizeRegionMatch } from '../utils/wilayah';

export const ExploreMatchPage: React.FC = () => {
  const {
    currentUser,
    userLocation,
    hospitalsLoading,
    manualRefreshLocation,
    searchNationwideHospitals,
    hospitals,
    companions,
    requests,
    activeCompanionLevel,
    setActiveCompanionLevel,
    claimRequestAsCompanion,
    openWorkspace,
    navigate,
    setPreselectedCompanionId,
    isCompanionBusy,
    setVerifyModalOpen,
  } = useApp();

  const isPatientOrFamily =
    currentUser?.role === 'pencari' || currentUser?.role === 'keluarga';
  const [viewTab, setViewTab] = useState<'companions' | 'tasks'>(
    currentUser?.role === 'pendamping' ? 'tasks' : 'companions'
  );
  const [maxDistance, setMaxDistance] = useState<number>(25);
  const [regionFilter, setRegionFilter] = useState<RegionSelection>(EMPTY_REGION);
  const [languageFilter, setLanguageFilter] = useState<string>('Semua');
  const [trackFilter, setTrackFilter] = useState<'semua' | CompanionTrack>('semua');
  const [levelFilter, setLevelFilter] = useState<'semua' | CompanionLevel>('semua');
  const [hospitalSearch, setHospitalSearch] = useState('');
  const [remoteHospitals, setRemoteHospitals] = useState<Hospital[]>([]);
  const [searchingHosp, setSearchingHosp] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const displayedHospitals = useMemo(() => {
    if (remoteHospitals.length) return remoteHospitals;
    return hospitals.slice(0, 18);
  }, [hospitals, remoteHospitals]);

  const hasAdminRegionFilter = Boolean(
    regionFilter.provinceName ||
      regionFilter.regencyName ||
      regionFilter.districtName ||
      regionFilter.villageName
  );

  const filteredCompanions = useMemo(() => {
    return companions
      .filter((c) => {
        if (!hasAdminRegionFilter && c.distanceKm > maxDistance) return false;
        if (
          regionFilter.provinceName &&
          normalizeRegionMatch(c.province) !== normalizeRegionMatch(regionFilter.provinceName)
        ) {
          return false;
        }
        if (
          regionFilter.regencyName &&
          normalizeRegionMatch(c.city) !== normalizeRegionMatch(regionFilter.regencyName)
        ) {
          return false;
        }
        if (
          regionFilter.districtName &&
          normalizeRegionMatch(c.district) !== normalizeRegionMatch(regionFilter.districtName)
        ) {
          return false;
        }
        if (
          regionFilter.villageName &&
          normalizeRegionMatch(c.village) !== normalizeRegionMatch(regionFilter.villageName)
        ) {
          return false;
        }
        if (trackFilter !== 'semua' && c.track !== trackFilter) return false;
        if (levelFilter !== 'semua' && c.level !== levelFilter) return false;
        if (languageFilter !== 'Semua' && !c.languages.includes(languageFilter)) return false;
        return true;
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [
    companions,
    hasAdminRegionFilter,
    regionFilter,
    maxDistance,
    trackFilter,
    levelFilter,
    languageFilter,
  ]);

  const openRequests = requests.filter((r) => r.status === 'Menunggu Pendamping');

  const mapCenter: [number, number] = userLocation
    ? [userLocation.lat, userLocation.lng]
    : [-1.837, 109.975];
  const mapZoom = 13;

  const handleNationwideSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hospitalSearch.trim()) {
      setRemoteHospitals([]);
      return;
    }
    setSearchingHosp(true);
    const res = await searchNationwideHospitals(hospitalSearch);
    setRemoteHospitals(res);
    setSearchingHosp(false);
  };

  return (
    <LocationGate mode="cari-pendamping">
      <div className="space-y-7 pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F0EC] px-3 py-1 text-xs font-semibold text-[#1F5C4D]">
              <Navigation className="h-3.5 w-3.5" /> Lokasi Terkunci Stabil:{' '}
              {userLocation?.label} (±{Math.round(userLocation?.accuracy ?? 0)}m)
            </span>
            <h1 className="font-display mt-2 text-2xl font-semibold text-[#1E2421] sm:text-3xl">
              RS Terdekat di Sekitar Anda &amp; Pencocokan Pendamping
            </h1>
            <p className="mt-1 text-xs text-[#54605B] sm:text-sm">
              Menampilkan rumah sakit di Indonesia sesuai koordinat GPS Anda saat ini beserta
              pendamping terverifikasi yang tersedia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={hospitalsLoading}
              onClick={manualRefreshLocation}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#1F5C4D] hover:bg-[#E5F0EC] cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${hospitalsLoading ? 'animate-spin' : ''}`} />
              <span>Perbarui Lokasi GPS</span>
            </button>
            <button
              type="button"
              onClick={() => setViewTab('companions')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                viewTab === 'companions'
                  ? 'bg-[#1F5C4D] text-white'
                  : 'border border-[#E8E1D5] bg-[#FFFDF9] text-[#54605B]'
              }`}
            >
              Cari Pendamping ({filteredCompanions.length})
            </button>
            {!isPatientOrFamily && (
              <button
                type="button"
                onClick={() => setViewTab('tasks')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  viewTab === 'tasks'
                    ? 'bg-[#C86443] text-white'
                    : 'border border-[#E8E1D5] bg-[#FFFDF9] text-[#54605B]'
                }`}
              >
                Papan Tugas ({openRequests.length})
              </button>
            )}
          </div>
        </div>

        <PontianakMap
          hospitals={displayedHospitals}
          companions={filteredCompanions}
          requests={requests.filter((r) => r.status !== 'Selesai')}
          userLocation={userLocation}
          center={mapCenter}
          zoom={mapZoom}
          heightClass="h-[260px] sm:h-[360px]"
          onSelectRequest={(req) => openWorkspace(req.id)}
        />

        <div className="editorial-card rounded-3xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#C86443]" />
              <h2 className="text-sm font-bold text-[#1E2421]">
                {remoteHospitals.length
                  ? `Hasil Pencarian RS Indonesia (${remoteHospitals.length})`
                  : `Rumah Sakit Terdekat di Sekitar ${userLocation?.city} (${displayedHospitals.length})`}
              </h2>
            </div>
            <form onSubmit={handleNationwideSearch} className="flex w-full gap-2 sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7D8882]" />
                <input
                  type="text"
                  value={hospitalSearch}
                  onChange={(e) => setHospitalSearch(e.target.value)}
                  placeholder="Cari RS lain di seluruh Indonesia..."
                  className="min-h-[38px] w-full rounded-full border border-[#E8E1D5] bg-[#FAF7F2] pl-8 pr-3 text-xs focus:border-[#1F5C4D] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={searchingHosp}
                className="rounded-full bg-[#1F5C4D] px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                {searchingHosp ? '...' : 'Cari'}
              </button>
              {remoteHospitals.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setRemoteHospitals([]);
                    setHospitalSearch('');
                  }}
                  className="rounded-full border border-[#E8E1D5] px-3 py-1.5 text-xs text-[#54605B] cursor-pointer"
                >
                  Reset
                </button>
              )}
            </form>
          </div>

          <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
            {displayedHospitals.slice(0, 8).map((h) => (
              <div
                key={h.id}
                className="min-w-[220px] max-w-[250px] shrink-0 rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E5F0EC] px-2 py-0.5 text-[10px] font-semibold text-[#1F5C4D]">
                    {h.type}
                  </span>
                  {h.distanceKm !== undefined && (
                    <span className="font-mono-num text-[11px] font-bold text-[#C86443]">
                      {h.distanceKm} km
                    </span>
                  )}
                </div>
                <p className="mt-1.5 line-clamp-1 font-bold text-[#1E2421]">{h.name}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-[#54605B]">{h.address}</p>
              </div>
            ))}
          </div>
        </div>

      {viewTab === 'companions' ? (
        <>
          <div className="editorial-card rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#182420]">
                <Filter className="h-4 w-4 text-[#1D5E4F]" />
                <span>Filter Wilayah &amp; Kriteria</span>
                {(hasAdminRegionFilter ||
                  trackFilter !== 'semua' ||
                  levelFilter !== 'semua' ||
                  languageFilter !== 'Semua') && (
                  <span className="h-2 w-2 rounded-full bg-[#1D5E4F]" title="Filter aktif" />
                )}
              </div>
              <button
                type="button"
                onClick={() => setShowFilters((prev) => !prev)}
                className="rounded-full border border-[#E3E9E6] bg-[#F6F8F7] px-4 py-1.5 text-xs font-semibold text-[#1D5E4F] hover:bg-[#EAF3F0] cursor-pointer"
              >
                {showFilters ? 'Tutup Filter' : 'Atur Filter Wilayah'}
              </button>
            </div>

            {showFilters && (
              <div className="mt-4 space-y-4 border-t border-[#E3E9E6] pt-4">
                <RegionCascadeSelect
                  mode="filter"
                  value={regionFilter}
                  onChange={setRegionFilter}
                />

                <div className="grid gap-3 border-t border-[#E3E9E6] pt-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#4F5E58]">
                      Jarak Maksimal:{' '}
                      <span className="font-mono-num font-semibold text-[#1D5E4F]">
                        {maxDistance} km
                      </span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={50}
                      step={1}
                      value={maxDistance}
                      onChange={(e) => setMaxDistance(Number(e.target.value))}
                      className="w-full accent-[#1D5E4F]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#4F5E58]">
                      Bahasa Daerah
                    </label>
                    <select
                      value={languageFilter}
                      onChange={(e) => setLanguageFilter(e.target.value)}
                      className="w-full rounded-xl border border-[#E3E9E6] bg-[#F6F8F7] px-3 py-2 text-xs text-[#182420]"
                    >
                      <option value="Semua">Semua Bahasa</option>
                      {AVAILABLE_REGIONAL_LANGUAGES.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#4F5E58]">
                      Jalur Pendamping
                    </label>
                    <select
                      value={trackFilter}
                      onChange={(e) => setTrackFilter(e.target.value as typeof trackFilter)}
                      className="w-full rounded-xl border border-[#E3E9E6] bg-[#F6F8F7] px-3 py-2 text-xs text-[#182420]"
                    >
                      <option value="semua">Relawan &amp; Freelance</option>
                      <option value="relawan">Relawan (Gratis)</option>
                      <option value="freelance">Freelance (Berbayar)</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#4F5E58]">
                      Level Kepercayaan
                    </label>
                    <select
                      value={levelFilter}
                      onChange={(e) => setLevelFilter(e.target.value as typeof levelFilter)}
                      className="w-full rounded-xl border border-[#E3E9E6] bg-[#F6F8F7] px-3 py-2 text-xs text-[#182420]"
                    >
                      <option value="semua">Semua Level</option>
                      <option value="Senior">Senior (Bisa Rawat Inap Malam)</option>
                      <option value="Terpercaya">Terpercaya</option>
                      <option value="Baru">Baru</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {filteredCompanions.length === 0 ? (
            <div className="editorial-card space-y-3 rounded-3xl p-7 text-center">
              <p className="font-display text-lg font-semibold text-[#1E2421]">
                Belum Ada Pendamping Terdaftar di Sekitar Anda
              </p>
              <p className="mx-auto max-w-md text-xs leading-relaxed text-[#54605B]">
                Saat ada relawan atau pendamping freelance yang mendaftar di kota Anda, namanya
                akan langsung tampil di sini untuk dipilih.
              </p>
              <button
                type="button"
                onClick={() => setVerifyModalOpen(true)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#1F5C4D] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <UserPlus className="h-4 w-4" /> Daftar Jadi Pendamping Pertama
              </button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCompanions.map((c) => {
              const busy = isCompanionBusy(c.id);
              return (
                <div
                  key={c.id}
                  className={`editorial-card flex flex-col justify-between rounded-3xl p-5 ${
                    busy ? 'opacity-85' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold text-white ${
                            c.avatarTone === 'sage'
                              ? 'bg-[#1F5C4D]'
                              : c.avatarTone === 'terracotta'
                                ? 'bg-[#C86443]'
                                : 'bg-[#C98A2C]'
                          }`}
                        >
                          {c.avatarInitials}
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-bold text-[#1E2421]">{c.name}</h3>
                            {c.verified && <ShieldCheck className="h-4 w-4 text-[#1F5C4D]" />}
                          </div>
                          <p className="text-[11px] text-[#54605B]">
                            {[c.village, c.district, c.city, c.province].filter(Boolean).join(', ')}{' '}
                            · <span className="font-mono-num font-semibold">{c.distanceKm} km</span>
                          </p>
                        </div>
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          c.level === 'Senior'
                            ? 'bg-[#FBF2DF] text-[#9E6B1E]'
                            : c.level === 'Terpercaya'
                              ? 'bg-[#E5F0EC] text-[#1F5C4D]'
                              : 'bg-[#F2ECE1] text-[#54605B]'
                        }`}
                      >
                        Level {c.level}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          busy
                            ? 'bg-[#FBEAEA] text-[#B83B3B]'
                            : 'bg-[#E5F0EC] text-[#1F5C4D]'
                        }`}
                      >
                        {busy ? '● Sedang Mendampingi Pasien Lain' : '● Tersedia · Bisa Dipilih'}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          c.track === 'relawan'
                            ? 'bg-[#E5F0EC] text-[#1F5C4D]'
                            : 'bg-[#FAECE6] text-[#B25335]'
                        }`}
                      >
                        {c.track === 'relawan'
                          ? 'Relawan · Gratis'
                          : 'Freelance · Rp 10.000/jam'}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-semibold text-[#C98A2C]">
                        <Star className="h-3 w-3 fill-[#C98A2C]" /> {c.rating} ({c.totalReviews})
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] text-[#54605B]">
                        <Clock className="h-3 w-3" /> {c.completedHours} jam
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#54605B]">{c.bio}</p>

                    <div className="mt-3 space-y-1 text-[11px] text-[#54605B]">
                      <p>
                        <strong className="text-[#1E2421]">Bahasa:</strong> {c.languages.join(', ')}
                      </p>
                      <p>
                        <strong className="text-[#1E2421]">Ref:</strong>{' '}
                        {c.verifications.communityRef}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-[#E8E1D5] pt-3">
                    {busy && (
                      <p className="text-[11px] text-[#B83B3B]">
                        Baru bisa dipilih kembali setelah selesai mendampingi pasien saat ini.
                      </p>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[#7D8882]">{c.availability}</span>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => {
                          setPreselectedCompanionId(c.id);
                          navigate('request');
                        }}
                        className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                          busy
                            ? 'bg-[#F2ECE1] text-[#7D8882] cursor-not-allowed'
                            : 'bg-[#1F5C4D] text-white hover:bg-[#16463A] cursor-pointer'
                        }`}
                      >
                        {busy ? 'Tidak Tersedia' : 'Pilih & Hubungi via WA'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            </div>
          )}
        </>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
            <div className="text-xs text-[#54605B]">
              <strong className="text-[#1E2421]">Simulasi Level Pendamping Anda:</strong> Uji aturan
              keamanan tugas rawat inap malam (khusus level Senior).
            </div>
            <div className="flex items-center gap-2">
              {(['Baru', 'Terpercaya', 'Senior'] as CompanionLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setActiveCompanionLevel(lvl)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    activeCompanionLevel === lvl
                      ? 'bg-[#1F5C4D] text-white'
                      : 'bg-[#F2ECE1] text-[#54605B]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setVerifyModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-full border border-[#C86443]/40 bg-[#FAECE6] px-3 py-1 text-xs font-semibold text-[#B25335] cursor-pointer"
              >
                <UserPlus className="h-3.5 w-3.5" /> Daftar Baru
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {requests.map((req) => {
              const isNightInpatient = req.serviceId === 'rawat_inap' && req.shift === 'Malam';
              const blockedByLevel = isNightInpatient && activeCompanionLevel !== 'Senior';
              return (
                <div
                  key={req.id}
                  className="editorial-card flex flex-col justify-between rounded-3xl p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-num rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-xs font-semibold text-[#1F5C4D]">
                        {req.trackingCode}
                      </span>
                      <span className="rounded-full bg-[#FBF2DF] px-2.5 py-0.5 text-xs font-semibold text-[#9E6B1E]">
                        {req.status}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-lg font-semibold text-[#1E2421]">
                      {req.serviceTitle}
                    </h3>
                    <p className="mt-1 text-xs text-[#54605B]">
                      {req.hospitalName} · {req.scheduleDate} ({req.scheduleTime}, Shift{' '}
                      {req.shift})
                    </p>
                    <p className="mt-2 text-xs text-[#54605B]">
                      Pasien: <strong className="text-[#1E2421]">{req.patientName}</strong> (
                      {req.patientOrigin})
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                      <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[#54605B]">
                        {req.escrow.status}
                      </span>
                      <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[#54605B]">
                        Bahasa: {req.preferredLanguages.join(', ')}
                      </span>
                      {isNightInpatient && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FBEAEA] px-2.5 py-0.5 font-semibold text-[#B83B3B]">
                          <Lock className="h-3 w-3" /> Wajib Level Senior
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E1D5] pt-3">
                    <button
                      type="button"
                      onClick={() => openWorkspace(req.id)}
                      className="text-xs font-semibold text-[#1F5C4D] hover:underline cursor-pointer"
                    >
                      Lihat Detail &amp; Chat
                    </button>

                    {req.status === 'Menunggu Pendamping' ? (
                      <button
                        type="button"
                        onClick={() => claimRequestAsCompanion(req.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                          blockedByLevel
                            ? 'bg-[#F2ECE1] text-[#7D8882]'
                            : 'bg-[#1F5C4D] text-white hover:bg-[#16463A]'
                        }`}
                      >
                        {blockedByLevel ? (
                          <>
                            <Lock className="h-3.5 w-3.5" /> Terkunci (Butuh Senior)
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Ambil Tugas Ini
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="text-xs text-[#54605B]">
                        Ditangani: <strong>{req.assignedCompanionName}</strong>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      </div>
    </LocationGate>
  );
};
