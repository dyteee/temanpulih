import React, { useState } from 'react';
import { ShieldCheck, X, FileCheck, CheckCircle2, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AVAILABLE_REGIONAL_LANGUAGES } from '../data/i18n';
import { CompanionTrack, RegionSelection } from '../types';
import { RegionCascadeSelect } from './RegionCascadeSelect';
import { EMPTY_REGION } from '../utils/wilayah';

export const CompanionVerifyModal: React.FC = () => {
  const {
    verifyModalOpen,
    setVerifyModalOpen,
    submitCompanionVerification,
    locationStatus,
    userLocation,
    requestRealtimeLocation,
  } = useApp();

  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [track, setTrack] = useState<CompanionTrack>('relawan');
  const [region, setRegion] = useState<RegionSelection>(EMPTY_REGION);
  const [communityRef, setCommunityRef] = useState('');
  const [hourlyRate, setHourlyRate] = useState(10000);
  const [bio, setBio] = useState('');
  const [selectedLangs, setSelectedLangs] = useState<string[]>([
    'Bahasa Indonesia',
    'Melayu Pontianak',
  ]);
  const [ktpChecked, setKtpChecked] = useState(true);
  const [selfieChecked, setSelfieChecked] = useState(true);
  const [phoneChecked, setPhoneChecked] = useState(true);
  const [nonMedicalPledge, setNonMedicalPledge] = useState(true);

  if (!verifyModalOpen) return null;

  const toggleLang = (lang: string) => {
    setSelectedLangs((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      locationStatus !== 'granted' ||
      !userLocation ||
      !name.trim() ||
      !whatsapp.trim() ||
      !communityRef.trim() ||
      !nonMedicalPledge
    ) {
      return;
    }
    submitCompanionVerification({
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      track,
      province: region.provinceName || userLocation.province,
      city: region.regencyName || userLocation.city,
      district: region.districtName || userLocation.district,
      village: region.villageName || undefined,
      languages: selectedLangs,
      communityRef: communityRef.trim(),
      bio:
        bio.trim() ||
        'Siap mendampingi pasien perantau dengan sabar dan amanah.',
      hourlyRate: track === 'freelance' ? hourlyRate : undefined,
    });
    setVerifyModalOpen(false);
    setName('');
    setWhatsapp('');
    setCommunityRef('');
    setBio('');
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-[#1E2421]/55 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Verifikasi Identitas Pendamping"
    >
      <div className="max-h-[94dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-[#E8E1D5] bg-[#FAF7F2] shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-[#E8E1D5] bg-[#FFFDF9] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#E5F0EC] text-[#1F5C4D]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#1E2421]">
                Pendaftaran &amp; Verifikasi Pendamping
              </h3>
              <p className="text-xs text-[#54605B]">
                4 lapis verifikasi demi keamanan pasien dan keluarga di kampung.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setVerifyModalOpen(false)}
            className="rounded-full p-2 text-[#54605B] hover:bg-[#F2ECE1] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6 text-xs">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setTrack('relawan')}
              className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                track === 'relawan'
                  ? 'border-[#1F5C4D] bg-[#E5F0EC] text-[#1F5C4D]'
                  : 'border-[#E8E1D5] bg-[#FFFDF9] text-[#54605B]'
              }`}
            >
              <p className="font-semibold">Jalur Relawan (Gratis)</p>
              <p className="mt-0.5 text-[11px] opacity-85">
                Dapat badge, poin &amp; sertifikat jam pengabdian.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setTrack('freelance')}
              className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                track === 'freelance'
                  ? 'border-[#C86443] bg-[#FAECE6] text-[#B25335]'
                  : 'border-[#E8E1D5] bg-[#FFFDF9] text-[#54605B]'
              }`}
            >
              <p className="font-semibold">Jalur Freelance (Berbayar)</p>
              <p className="mt-0.5 text-[11px] opacity-85">
                Tarif disepakati + pembayaran aman via Escrow.
              </p>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold text-[#1E2421]">Nama Lengkap (sesuai KTP)</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Bagas Prasetyo"
                className="min-h-[42px] w-full rounded-xl border border-[#E8E1D5] bg-[#FFFDF9] px-3 py-2 text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-[#1E2421]">Nomor WhatsApp Aktif *</label>
              <input
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="Contoh: 081255001122"
                className="min-h-[42px] w-full rounded-xl border border-[#E8E1D5] bg-[#FFFDF9] px-3 py-2 text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <RegionCascadeSelect
                mode="form"
                required
                value={region}
                onChange={setRegion}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-semibold text-[#1E2421]">
              Referensi Komunitas / Kampus / Sekolah
            </label>
            <input
              type="text"
              required
              value={communityRef}
              onChange={(e) => setCommunityRef(e.target.value)}
              placeholder="Contoh: BEM Fakultas Kedokteran UNTAN / Paguyuban Jawa"
              className="w-full rounded-xl border border-[#E8E1D5] bg-[#FFFDF9] px-3 py-2 text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
            />
          </div>

          {track === 'freelance' && (
            <div>
              <label className="mb-1 block font-semibold text-[#1E2421]">
                Tarif Dasar per Jam (Rp)
              </label>
              <input
                type="number"
                min={20000}
                step={5000}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full rounded-xl border border-[#E8E1D5] bg-[#FFFDF9] px-3 py-2 text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block font-semibold text-[#1E2421]">
              Bahasa Daerah yang Dikuasai
            </label>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_REGIONAL_LANGUAGES.map((lang) => {
                const active = selectedLangs.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLang(lang)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1F5C4D] text-white'
                        : 'border border-[#E8E1D5] bg-[#FFFDF9] text-[#54605B]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
            <p className="font-semibold text-[#1E2421]">Kelengkapan Verifikasi Identitas:</p>
            <label className="flex items-center gap-2 text-[#54605B]">
              <input
                type="checkbox"
                checked={ktpChecked}
                onChange={(e) => setKtpChecked(e.target.checked)}
                className="accent-[#1F5C4D]"
              />
              <FileCheck className="h-3.5 w-3.5 text-[#1F5C4D]" />
              Unggah foto KTP asli (dienkripsi sesuai UU PDP)
            </label>
            <label className="flex items-center gap-2 text-[#54605B]">
              <input
                type="checkbox"
                checked={selfieChecked}
                onChange={(e) => setSelfieChecked(e.target.checked)}
                className="accent-[#1F5C4D]"
              />
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1F5C4D]" />
              Foto selfie verifikasi wajah real-time
            </label>
            <label className="flex items-center gap-2 text-[#54605B]">
              <input
                type="checkbox"
                checked={phoneChecked}
                onChange={(e) => setPhoneChecked(e.target.checked)}
                className="accent-[#1F5C4D]"
              />
              <CheckCircle2 className="h-3.5 w-3.5 text-[#1F5C4D]" />
              Verifikasi nomor telepon aktif (disembunyikan dari publik)
            </label>
          </div>

          <textarea
            rows={2}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Perkenalan singkat & pengalaman mendampingi..."
            className="w-full rounded-xl border border-[#E8E1D5] bg-[#FFFDF9] p-3 text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
          />

          <label className="flex items-start gap-2 rounded-xl bg-[#FAECE6]/70 p-3 text-[#1E2421]">
            <input
              type="checkbox"
              required
              checked={nonMedicalPledge}
              onChange={(e) => setNonMedicalPledge(e.target.checked)}
              className="mt-0.5 accent-[#C86443]"
            />
            <span>
              Saya berkomitmen bertindak <strong>hanya sebagai pendamping non-medis</strong>, tidak
              memberikan tindakan/saran medis, dan menjaga kerahasiaan data pasien sesuai UU PDP.
            </span>
          </label>

          <div className="rounded-2xl border border-[#1F5C4D]/30 bg-[#E5F0EC]/65 p-3.5">
            {locationStatus === 'granted' && userLocation ? (
              <p className="flex items-center gap-2 font-semibold text-[#1F5C4D]">
                <Navigation className="h-4 w-4 shrink-0" />
                Lokasi Real-Time Aktif: {userLocation.label}
              </p>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#B25335]">
                  Wajib aktifkan lokasi GPS real-time untuk mendaftar sebagai pendamping.
                </span>
                <button
                  type="button"
                  onClick={requestRealtimeLocation}
                  className="rounded-full bg-[#1F5C4D] px-3.5 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                >
                  Aktifkan GPS Sekarang
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setVerifyModalOpen(false)}
              className="rounded-full border border-[#E8E1D5] px-4 py-2 font-semibold text-[#54605B] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={locationStatus !== 'granted' || !userLocation}
              className="rounded-full bg-[#1F5C4D] px-6 py-2 font-semibold text-white hover:bg-[#16463A] disabled:opacity-50 cursor-pointer"
            >
              Ajukan Verifikasi (Level Baru)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
