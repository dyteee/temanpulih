import React, { useEffect, useState } from 'react';
import {
  HeartHandshake,
  Users,
  User,
  AlertCircle,
  ShieldCheck,
  Wallet,
  HandHeart,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FREELANCE_RATE_PER_HOUR, SERVICE_CATALOG } from '../data/services';
import { AVAILABLE_REGIONAL_LANGUAGES } from '../data/i18n';
import { CompanionTrack, ServiceId, ShiftType, UrgencyLevel } from '../types';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { LocationGate } from '../components/LocationGate';

export const RequestHelpPage: React.FC = () => {
  const {
    currentUser,
    userLocation,
    hospitals,
    companions,
    isCompanionBusy,
    preselectedServiceId,
    preselectedHospitalId,
    preselectedCompanionId,
    createCareRequest,
    openWorkspace,
    navigate,
  } = useApp();

  const [orderedForOther, setOrderedForOther] = useState(
    currentUser?.role === 'keluarga'
  );
  const [serviceId, setServiceId] = useState<ServiceId>(preselectedServiceId);
  const [patientName, setPatientName] = useState(
    currentUser?.role === 'pencari' ? currentUser.name : ''
  );
  const [patientWhatsapp, setPatientWhatsapp] = useState(
    currentUser?.role === 'pencari' ? currentUser.whatsapp : ''
  );
  const [patientOrigin, setPatientOrigin] = useState(
    currentUser?.originRegion ?? ''
  );
  const [ordererName, setOrdererName] = useState(
    currentUser?.role === 'keluarga' ? currentUser.name : ''
  );
  const [ordererWhatsapp, setOrdererWhatsapp] = useState(
    currentUser?.role === 'keluarga' ? currentUser.whatsapp : ''
  );
  const [ordererRelation, setOrdererRelation] = useState('Orang Tua');
  const [hospitalId, setHospitalId] = useState(preselectedHospitalId);
  const [customLocation, setCustomLocation] = useState('');
  const [scheduleDate, setScheduleDate] = useState('2026-12-12');
  const [scheduleTime, setScheduleTime] = useState('08:30');
  const [durationHours, setDurationHours] = useState(2);
  const [shift, setShift] = useState<ShiftType>('Siang');
  const [urgency, setUrgency] = useState<UrgencyLevel>('Hari Ini');
  const [preferredTrack, setPreferredTrack] = useState<CompanionTrack>('relawan');
  const [useCrossSubsidy, setUseCrossSubsidy] = useState(false);
  const [selectedCompanionId, setSelectedCompanionId] = useState<string>(
    preselectedCompanionId ?? ''
  );
  const [preferredLanguages, setPreferredLanguages] = useState<string[]>([
    'Bahasa Indonesia',
    'Melayu Pontianak',
  ]);
  const [sensitiveHealthNotes, setSensitiveHealthNotes] = useState('');
  const [pdpConsentGiven, setPdpConsentGiven] = useState(false);
  const [nonMedicalAcknowledged, setNonMedicalAcknowledged] = useState(false);

  useEffect(() => {
    setServiceId(preselectedServiceId);
  }, [preselectedServiceId]);

  useEffect(() => {
    setHospitalId(preselectedHospitalId);
  }, [preselectedHospitalId]);

  useEffect(() => {
    if (preselectedCompanionId) {
      setSelectedCompanionId(preselectedCompanionId);
      const comp = companions.find((c) => c.id === preselectedCompanionId);
      if (comp) {
        setPreferredTrack(comp.track);
        const matchingHosp = hospitals.find((h) => h.city === comp.city);
        if (matchingHosp) setHospitalId(matchingHosp.id);
      }
    }
  }, [preselectedCompanionId, companions, hospitals]);

  const selectedService =
    SERVICE_CATALOG.find((s) => s.id === serviceId) ?? SERVICE_CATALOG[0];
  const selectedHospital =
    hospitals.find((h) => h.id === hospitalId) ?? hospitals[0];
  const cityCompanions = companions.filter((c) => c.verified);
  const chosenCompanion = companions.find((c) => c.id === selectedCompanionId);
  const effectiveTrack = chosenCompanion ? chosenCompanion.track : preferredTrack;

  const estimatedTariff = durationHours * FREELANCE_RATE_PER_HOUR;
  const estimatedFee =
    effectiveTrack === 'freelance' && !useCrossSubsidy ? Math.round(estimatedTariff * 0.07) : 0;

  const toggleLanguage = (lang: string) => {
    setPreferredLanguages((prev) =>
      prev.includes(lang) ? prev.filter((item) => item !== lang) : [...prev, lang]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientWhatsapp.trim() || !pdpConsentGiven || !nonMedicalAcknowledged) {
      return;
    }

    const created = createCareRequest({
      serviceId,
      orderedForOther,
      patientName: patientName.trim(),
      patientWhatsapp: patientWhatsapp.trim(),
      patientOrigin: patientOrigin.trim() || 'Perantau di Kalbar',
      ordererName: orderedForOther ? ordererName.trim() || 'Keluarga di Kampung' : undefined,
      ordererWhatsapp: orderedForOther ? ordererWhatsapp.trim() || patientWhatsapp.trim() : undefined,
      ordererRelation: orderedForOther ? ordererRelation : undefined,
      hospitalId,
      customLocation: customLocation.trim() || undefined,
      scheduleDate,
      scheduleTime: `${scheduleTime} WIB`,
      durationHours,
      shift,
      urgency,
      preferredTrack: effectiveTrack,
      useCrossSubsidy,
      preferredLanguages,
      sensitiveHealthNotes: sensitiveHealthNotes.trim(),
      pdpConsentGiven,
      nonMedicalAcknowledged,
      selectedCompanionId: selectedCompanionId || undefined,
    });

    if (created.whatsappDispatchUrl) {
      window.open(created.whatsappDispatchUrl, '_blank', 'noopener,noreferrer');
    }

    openWorkspace(created.id);
    if (currentUser?.role === 'pencari') {
      navigate('patient-dashboard');
    } else if (orderedForOther) {
      navigate('family');
    } else {
      navigate('explore');
    }
  };

  return (
    <LocationGate mode="minta-bantuan">
    <div className="mx-auto max-w-4xl space-y-6 pb-16">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F0EC] px-3 py-1 text-xs font-semibold text-[#1F5C4D]">
          <HeartHandshake className="h-3.5 w-3.5" /> Lokasi Real-Time: {userLocation?.label}
        </span>
        <h1 className="font-display text-2xl font-semibold text-[#1E2421] sm:text-3xl">
          Ajukan Pendampingan di Indonesia
        </h1>
        <p className="text-sm text-[#54605B]">
          Daftar rumah sakit otomatis diurutkan dari yang terdekat dengan posisi GPS Anda saat ini.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setOrderedForOther(false)}
          className={`flex items-start gap-3 rounded-3xl border p-4 text-left transition-all cursor-pointer ${
            !orderedForOther
              ? 'border-[#1F5C4D] bg-[#E5F0EC] shadow-xs'
              : 'border-[#E8E1D5] bg-[#FFFDF9]'
          }`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFFDF9] text-[#1F5C4D]">
            <User className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#1E2421]">Untuk Diri Sendiri</p>
            <p className="mt-0.5 text-xs text-[#54605B]">
              Saya sedang sakit di perantauan dan butuh teman mengurus RS atau kebutuhan harian.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setOrderedForOther(true)}
          className={`flex items-start gap-3 rounded-3xl border p-4 text-left transition-all cursor-pointer ${
            orderedForOther
              ? 'border-[#C86443] bg-[#FAECE6] shadow-xs'
              : 'border-[#E8E1D5] bg-[#FFFDF9]'
          }`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFFDF9] text-[#C86443]">
            <Users className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#1E2421]">
              Pesan untuk Orang Lain (Keluarga di Kampung)
            </p>
            <p className="mt-0.5 text-xs text-[#54605B]">
              Saya berada di luar kota dan ingin memesan pendamping untuk anak/orang tua yang sakit.
            </p>
          </div>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="editorial-card rounded-3xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-[#1E2421]">
            1. Pilih Jenis Layanan (Katalog Tugas)
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            {SERVICE_CATALOG.map((svc) => {
              const active = svc.id === serviceId;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setServiceId(svc.id)}
                  className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-[#1F5C4D] bg-[#E5F0EC] text-[#1E2421]'
                      : 'border-[#E8E1D5] bg-[#FAF7F2] text-[#54605B] hover:border-[#1F5C4D]/40'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#1E2421]">{svc.shortTitle}</p>
                  <p className="mt-1 text-[11px] leading-snug text-[#54605B]">
                    {svc.typicalDuration}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="mt-3 rounded-2xl bg-[#F2ECE1] px-4 py-2.5 text-xs text-[#54605B]">
            <strong className="text-[#1E2421]">Batas Tugas:</strong> {selectedService.scopeNotes}
          </div>
        </div>

        <div className="editorial-card space-y-4 rounded-3xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-[#1E2421]">
            2. Data Pasien {orderedForOther ? '& Pemesan (Keluarga)' : ''}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Nama Pasien yang Didampingi *
              </label>
              <input
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Contoh: Raka Pratama"
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Nomor WhatsApp Pasien *
              </label>
              <input
                type="tel"
                required
                value={patientWhatsapp}
                onChange={(e) => setPatientWhatsapp(e.target.value)}
                placeholder="Contoh: 081256784410"
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Asal Daerah Pasien (Kampung Halaman)
              </label>
              <input
                type="text"
                value={patientOrigin}
                onChange={(e) => setPatientOrigin(e.target.value)}
                placeholder="Contoh: Sandai / Kendawangan / Sintang"
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>

            {orderedForOther && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                    Nama Pemesan (Keluarga) *
                  </label>
                  <input
                    type="text"
                    required
                    value={ordererName}
                    onChange={(e) => setOrdererName(e.target.value)}
                    placeholder="Contoh: Ibu Mariam (di Kendawangan)"
                    className="min-h-[44px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                    Nomor WhatsApp Keluarga *
                  </label>
                  <input
                    type="tel"
                    required
                    value={ordererWhatsapp}
                    onChange={(e) => setOrdererWhatsapp(e.target.value)}
                    placeholder="Contoh: 085245119021"
                    className="min-h-[44px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                    Hubungan dengan Pasien
                  </label>
                  <select
                    value={ordererRelation}
                    onChange={(e) => setOrdererRelation(e.target.value)}
                    className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                  >
                    <option>Orang Tua</option>
                    <option>Anak Kandung</option>
                    <option>Saudara Kandung</option>
                    <option>Pasangan</option>
                    <option>Kerabat / Teman Dekat</option>
                  </select>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="editorial-card space-y-4 rounded-3xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-[#1E2421]">
            3. Lokasi RS, Jadwal &amp; Tingkat Urgensi
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Rumah Sakit / Puskesmas Tujuan
              </label>
              <select
                value={hospitalId}
                onChange={(e) => setHospitalId(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              >
                {hospitals.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                    {h.distanceKm !== undefined ? ` (${h.distanceKm} km)` : ` (${h.city})`}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Alamat Kos / Titik Jemput (opsional)
              </label>
              <input
                type="text"
                value={customLocation}
                onChange={(e) => setCustomLocation(e.target.value)}
                placeholder="Mis. Kos Putri Jl. Sepakat II No. 14"
                className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Tanggal &amp; Jam Mulai
              </label>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-2.5 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                />
                <input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-2.5 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                />
                <select
                  value={durationHours}
                  onChange={(e) => setDurationHours(Number(e.target.value))}
                  aria-label="Durasi jam pendampingan"
                  className="min-h-[42px] rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-2.5 py-2 text-xs font-semibold text-[#1F5C4D]"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 12].map((hr) => (
                    <option key={hr} value={hr}>
                      {hr} Jam
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1E2421]">Shift</label>
                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value as ShiftType)}
                  className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                >
                  <option value="Siang">Siang (06.00–18.00)</option>
                  <option value="Malam">Malam (18.00–06.00)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1E2421]">Urgensi</label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                  className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                >
                  <option value="Terjadwal">Terjadwal</option>
                  <option value="Hari Ini">Hari Ini</option>
                  <option value="Mendesak">Mendesak</option>
                </select>
              </div>
            </div>
          </div>

          {serviceId === 'rawat_inap' && shift === 'Malam' && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-[#C98A2C]/40 bg-[#FBF2DF] p-3.5 text-xs text-[#6E4A14]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C98A2C]" />
              <span>
                <strong>Perlindungan Keamanan:</strong> Tugas jaga rawat inap shift malam otomatis
                hanya dikirimkan ke pendamping terverifikasi <strong>Level Senior</strong>.
              </span>
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#1E2421]">
              Preferensi Bahasa Daerah Pendamping
            </label>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_REGIONAL_LANGUAGES.map((lang) => {
                const active = preferredLanguages.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLanguage(lang)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1F5C4D] text-white'
                        : 'border border-[#E8E1D5] bg-[#FAF7F2] text-[#54605B]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="editorial-card space-y-4 rounded-3xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-[#1E2421]">
            4. Pilih Pendamping &amp; Jalur Pembayaran (Rp 10.000/jam)
          </h2>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#1E2421]">
              Pilih Pendamping di {selectedHospital?.city} (Langsung Arahkan ke WhatsApp):
            </label>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSelectedCompanionId('')}
                className={`rounded-2xl border p-3 text-left text-xs transition-all cursor-pointer ${
                  selectedCompanionId === ''
                    ? 'border-[#1F5C4D] bg-[#E5F0EC]'
                    : 'border-[#E8E1D5] bg-[#FAF7F2]'
                }`}
              >
                <p className="font-semibold text-[#1E2421]">Cocokkan Otomatis oleh Sistem</p>
                <p className="mt-0.5 text-[11px] text-[#54605B]">
                  Kirim ke papan tugas agar diambil pendamping tersedia terdekat.
                </p>
              </button>

              {cityCompanions.map((comp) => {
                const busy = isCompanionBusy(comp.id);
                const selected = selectedCompanionId === comp.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      setSelectedCompanionId(comp.id);
                      setPreferredTrack(comp.track);
                    }}
                    className={`rounded-2xl border p-3 text-left text-xs transition-all ${
                      busy
                        ? 'border-[#E8E1D5] bg-[#F2ECE1]/70 opacity-65 cursor-not-allowed'
                        : selected
                          ? 'border-[#1F5C4D] bg-[#E5F0EC] cursor-pointer'
                          : 'border-[#E8E1D5] bg-[#FAF7F2] hover:border-[#1F5C4D]/40 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#1E2421]">{comp.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          busy
                            ? 'bg-[#FBEAEA] text-[#B83B3B]'
                            : 'bg-[#FFFDF9] text-[#1F5C4D]'
                        }`}
                      >
                        {busy ? 'Sedang Mendampingi' : 'Tersedia'}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#54605B]">
                      {comp.track === 'relawan' ? 'Relawan Gratis' : 'Freelance Rp 10.000/jam'} ·
                      Level {comp.level}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setPreferredTrack('relawan');
                setUseCrossSubsidy(false);
              }}
              className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                effectiveTrack === 'relawan' && !useCrossSubsidy
                  ? 'border-[#1F5C4D] bg-[#E5F0EC]'
                  : 'border-[#E8E1D5] bg-[#FAF7F2]'
              }`}
            >
              <p className="text-sm font-semibold text-[#1F5C4D]">Relawan Sosial (Gratis · Rp 0)</p>
              <p className="mt-1 text-xs text-[#54605B]">
                Dibantu relawan terverifikasi dari kampus/komunitas tanpa biaya jasa.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setPreferredTrack('freelance');
                setUseCrossSubsidy(false);
              }}
              className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                effectiveTrack === 'freelance' && !useCrossSubsidy
                  ? 'border-[#C86443] bg-[#FAECE6]'
                  : 'border-[#E8E1D5] bg-[#FAF7F2]'
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#B25335]">
                  Freelance (Rp 10.000 / jam)
                </p>
                <Wallet className="h-4 w-4 text-[#C86443]" />
              </div>
              <p className="mt-1 text-xs text-[#54605B]">
                {durationHours} jam × Rp 10.000 = Rp {estimatedTariff.toLocaleString('id-ID')} +
                fee 7% (Rp {Math.round(estimatedTariff * 0.07).toLocaleString('id-ID')}).
              </p>
            </button>
          </div>

          <label className="flex items-start gap-2.5 rounded-2xl border border-[#1F5C4D]/25 bg-[#E5F0EC]/45 p-3.5 text-xs text-[#1E2421] cursor-pointer">
            <input
              type="checkbox"
              checked={useCrossSubsidy}
              onChange={(e) => {
                setUseCrossSubsidy(e.target.checked);
                if (e.target.checked) setPreferredTrack('relawan');
              }}
              className="mt-0.5 accent-[#1F5C4D]"
            />
            <div>
              <span className="inline-flex items-center gap-1 font-semibold text-[#1F5C4D]">
                <HandHeart className="h-3.5 w-3.5" /> Ajukan Subsidi Donasi Silang (untuk pasien
                kurang mampu)
              </span>
              <p className="mt-0.5 text-[#54605B]">
                Biaya transportasi dan kebutuhan ringan pendampingan dapat disubsidi dari Tabung
                Donasi Silang Teman Pulih.
              </p>
            </div>
          </label>

          {effectiveTrack === 'freelance' && !useCrossSubsidy && (
            <div className="flex items-center justify-between rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-4 py-3 text-xs">
              <span className="text-[#54605B]">
                Total Escrow ({durationHours} jam × Rp 10.000 + fee 7%):
              </span>
              <span className="font-mono-num text-sm font-bold text-[#1F5C4D]">
                Rp {(estimatedTariff + estimatedFee).toLocaleString('id-ID')}
              </span>
            </div>
          )}
        </div>

        <div className="editorial-card space-y-4 rounded-3xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-[#1E2421]">
            5. Catatan Seperlunya &amp; Persetujuan UU PDP
          </h2>
          <textarea
            rows={3}
            value={sensitiveHealthNotes}
            onChange={(e) => setSensitiveHealthNotes(e.target.value)}
            placeholder="Tulis informasi yang benar-benar perlu diketahui pendamping (mis. poli tujuan, alergi obat untuk loket, atau kebutuhan kursi roda)..."
            className="w-full rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3.5 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
          />

          <div className="space-y-2.5 text-xs">
            <label className="flex items-start gap-2.5 text-[#1E2421] cursor-pointer">
              <input
                type="checkbox"
                required
                checked={pdpConsentGiven}
                onChange={(e) => setPdpConsentGiven(e.target.checked)}
                className="mt-0.5 accent-[#1F5C4D]"
              />
              <span>
                <strong>Persetujuan UU Perlindungan Data Pribadi (UU PDP):</strong> Saya menyetujui
                data di atas dibagikan secara terbatas hanya kepada pendamping terverifikasi yang
                menangani tugas ini.
              </span>
            </label>
            <label className="flex items-start gap-2.5 text-[#1E2421] cursor-pointer">
              <input
                type="checkbox"
                required
                checked={nonMedicalAcknowledged}
                onChange={(e) => setNonMedicalAcknowledged(e.target.checked)}
                className="mt-0.5 accent-[#C86443]"
              />
              <span>
                <strong>Pemahaman Batas Tugas Non-Medis:</strong> Saya memahami bahwa pendamping
                bukan tenaga medis dan tidak diperkenankan melakukan tindakan klinis.
              </span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#54605B]">
              <ShieldCheck className="h-4 w-4 text-[#1F5C4D]" /> Kode pantau keluarga dibuat otomatis
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#1F5C4D] px-7 py-3 text-sm font-semibold text-[#FAF7F2] shadow-sm hover:bg-[#16463A] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Kirim Permintaan &amp; Cari Pendamping
            </button>
          </div>
        </div>
      </form>

      <DisclaimerBanner compact />
    </div>
    </LocationGate>
  );
};
