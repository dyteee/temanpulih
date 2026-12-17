import React, { useState } from 'react';
import {
  User,
  Users,
  HeartHandshake,
  LogIn,
  UserPlus,
  ShieldCheck,
  ArrowRight,
  Navigation,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CompanionTrack, RegionSelection, UserRole } from '../types';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { RegionCascadeSelect } from '../components/RegionCascadeSelect';
import { EMPTY_REGION } from '../utils/wilayah';
import { TEST_ACCOUNTS } from '../data/testAccounts';

export const LoginPage: React.FC = () => {
  type PublicRole = Exclude<UserRole, 'admin'>;

  const {
    currentUser,
    preselectedLoginRole,
    loginWithCredentials,
    registerAccount,
    goToMyDashboard,
    logout,
    locationStatus,
    userLocation,
    requestRealtimeLocation,
    useFallbackLocation,
  } = useApp();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<PublicRole>(
    preselectedLoginRole === 'admin' ? 'pencari' : preselectedLoginRole
  );
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [password, setPassword] = useState('');
  const [region, setRegion] = useState<RegionSelection>(EMPTY_REGION);
  const [track, setTrack] = useState<CompanionTrack>('relawan');

  const roleCards: {
    id: PublicRole;
    title: string;
    desc: string;
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      id: 'pencari',
      title: 'Pasien Perantau',
      desc: 'Ajukan pendampingan untuk diri sendiri, cek catatan dokter, & kontrol privasi UU PDP.',
      icon: <User className="h-5 w-5" />,
      accent: 'border-[#1F5C4D] bg-[#E5F0EC] text-[#1F5C4D]',
    },
    {
      id: 'keluarga',
      title: 'Keluarga di Kampung',
      desc: 'Pesan untuk anggota keluarga, pantau antrean RS real-time, & kelola Escrow/Langganan.',
      icon: <Users className="h-5 w-5" />,
      accent: 'border-[#C86443] bg-[#FAECE6] text-[#B25335]',
    },
    {
      id: 'pendamping',
      title: 'Pendamping (Relawan / Freelance)',
      desc: 'Ambil tugas RS terdekat, kirim check-in progres, raih badge/sertifikat, atau cairkan Escrow.',
      icon: <HeartHandshake className="h-5 w-5" />,
      accent: 'border-[#C98A2C] bg-[#FBF2DF] text-[#9E6B1E]',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      loginWithCredentials(emailOrPhone, password, selectedRole);
    } else {
      if (!name.trim() || !emailOrPhone.trim()) return;
      if (selectedRole === 'pendamping' && (locationStatus !== 'granted' || !userLocation)) {
        requestRealtimeLocation();
        return;
      }
      registerAccount({
        name,
        emailOrPhone,
        whatsapp: whatsapp || emailOrPhone,
        password,
        role: selectedRole,
        province: region.provinceName,
        city: region.regencyName || userLocation?.city || 'Indonesia',
        district: region.districtName,
        village: region.villageName,
        originRegion: [region.villageName, region.districtName, region.regencyName]
          .filter(Boolean)
          .join(', '),
        track: selectedRole === 'pendamping' ? track : undefined,
      });
    }
  };

  const activeRoleCard = roleCards.find((r) => r.id === selectedRole) ?? roleCards[0];

  return (
    <div className="mx-auto max-w-xl space-y-6 pb-20">
      <div className="space-y-2 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#182420] sm:text-4xl">
          Masuk atau Daftar Akun
        </h1>
        <p className="text-sm text-[#4F5E58]">
          Pilih peran Anda agar dashboard menyesuaikan kebutuhan dengan nyaman.
        </p>
      </div>

      {currentUser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E3E9E6] bg-[#EAF3F0] p-4 sm:p-5">
          <div>
            <p className="text-xs font-semibold text-[#1D5E4F]">
              Anda sedang masuk sebagai {currentUser.name}
            </p>
            <p className="text-xs text-[#4F5E58]">
              Peran:{' '}
              <strong className="text-[#182420]">
                {currentUser.role === 'pencari'
                  ? 'Pasien Perantau'
                  : currentUser.role === 'keluarga'
                    ? 'Keluarga di Kampung'
                    : currentUser.role === 'admin'
                      ? 'Petugas Internal'
                      : 'Pendamping'}
              </strong>{' '}
              · Wilayah {currentUser.city}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={goToMyDashboard}
              className="rounded-full bg-[#1D5E4F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16483C] cursor-pointer"
            >
              Buka Dashboard Saya
            </button>
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-[#E3E9E6] bg-white px-4 py-2 text-xs font-semibold text-[#182420] cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>
      )}

      <div className="rounded-3xl border border-[#E3E9E6] bg-white p-6 shadow-[0_2px_12px_-4px_rgba(20,46,39,0.05)] sm:p-8">
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#F0F4F2] p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              mode === 'login' ? 'bg-white text-[#1D5E4F] shadow-xs' : 'text-[#4F5E58]'
            }`}
          >
            <LogIn className="h-4 w-4" /> Masuk Akun
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              mode === 'register' ? 'bg-white text-[#1D5E4F] shadow-xs' : 'text-[#4F5E58]'
            }`}
          >
            <UserPlus className="h-4 w-4" /> Daftar Baru
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#182420]">
              1. Pilih Peran Anda
            </label>
            <div className="grid grid-cols-3 gap-2">
              {roleCards.map((rc) => {
                const active = selectedRole === rc.id;
                const shortLabel =
                  rc.id === 'pencari'
                    ? 'Pasien'
                    : rc.id === 'keluarga'
                      ? 'Keluarga'
                      : 'Pendamping';
                return (
                  <button
                    key={rc.id}
                    type="button"
                    onClick={() => setSelectedRole(rc.id)}
                    className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-2.5 text-center transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1D5E4F] bg-[#EAF3F0] text-[#1D5E4F]'
                        : 'border-[#E3E9E6] bg-[#F6F8F7] text-[#4F5E58] hover:text-[#182420]'
                    }`}
                  >
                    {rc.icon}
                    <span className="text-xs font-semibold">{shortLabel}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 rounded-xl bg-[#F6F8F7] px-3 py-2 text-xs leading-relaxed text-[#4F5E58]">
              {activeRoleCard.desc}
            </p>
          </div>

          {mode === 'register' && (
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#182420]">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama sesuai identitas"
                  className="min-h-[48px] w-full rounded-xl border border-[#E3E9E6] bg-[#F6F8F7] px-3.5 text-sm text-[#182420] focus:border-[#1D5E4F] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#182420]">
                  Nomor WhatsApp Aktif *
                </label>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Contoh: 081256789012"
                  className="min-h-[48px] w-full rounded-xl border border-[#E3E9E6] bg-[#F6F8F7] px-3.5 text-sm text-[#182420] focus:border-[#1D5E4F] focus:bg-white focus:outline-none"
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
              {selectedRole === 'pendamping' && (
                <>
                  <div className="grid grid-cols-2 gap-2 sm:col-span-2">
                    <button
                      type="button"
                      onClick={() => setTrack('relawan')}
                      className={`min-h-[46px] rounded-xl border px-3 text-xs font-semibold cursor-pointer ${
                        track === 'relawan'
                          ? 'border-[#1D5E4F] bg-[#EAF3F0] text-[#1D5E4F]'
                          : 'border-[#E3E9E6] bg-[#F6F8F7] text-[#4F5E58]'
                      }`}
                    >
                      Jalur Relawan (Gratis)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTrack('freelance')}
                      className={`min-h-[46px] rounded-xl border px-3 text-xs font-semibold cursor-pointer ${
                        track === 'freelance'
                          ? 'border-[#1D5E4F] bg-[#EAF3F0] text-[#1D5E4F]'
                          : 'border-[#E3E9E6] bg-[#F6F8F7] text-[#4F5E58]'
                      }`}
                    >
                      Jalur Freelance (Rp 10rb/jam)
                    </button>
                  </div>
                  <div className="sm:col-span-2 rounded-2xl border border-[#E3E9E6] bg-[#EAF3F0]/70 p-3.5 text-xs">
                    {locationStatus === 'granted' && userLocation ? (
                      <p className="flex items-center gap-1.5 font-semibold text-[#1D5E4F]">
                        <Navigation className="h-4 w-4 shrink-0" />
                        GPS Real-Time Aktif: {userLocation.label}
                      </p>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#B25335]">
                          Pendamping wajib mengaktifkan GPS real-time.
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={requestRealtimeLocation}
                            className="rounded-full bg-[#1D5E4F] px-3.5 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                          >
                            Aktifkan GPS
                          </button>
                          <button
                            type="button"
                            onClick={() => useFallbackLocation()}
                            className="rounded-full border border-[#DCE5E1] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#1F5C4D] hover:bg-[#E5F0EC] cursor-pointer"
                          >
                            Lokasi Demo
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#182420]">
                Nomor HP / Email *
              </label>
              <input
                type="text"
                required
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                placeholder="0812xxxx atau email@anda.id"
                className="min-h-[48px] w-full rounded-xl border border-[#E3E9E6] bg-[#F6F8F7] px-3.5 text-sm text-[#182420] focus:border-[#1D5E4F] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#182420]">
                Kata Sandi *
              </label>
              <input
                type="password"
                required
                minLength={mode === 'register' ? 6 : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="min-h-[48px] w-full rounded-xl border border-[#E3E9E6] bg-[#F6F8F7] px-3.5 text-sm text-[#182420] focus:border-[#1D5E4F] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {mode === 'login' && (
            <button
              type="button"
              onClick={() => {
                const sample = TEST_ACCOUNTS.find((a) => a.user.role === selectedRole);
                if (sample) {
                  setEmailOrPhone(sample.user.emailOrPhone);
                  setPassword(sample.password);
                }
              }}
              className="w-full rounded-xl border border-[#E3E9E6] bg-[#F6F8F7] px-3.5 py-2.5 text-xs font-semibold text-[#1D5E4F] hover:bg-[#EAF3F0] cursor-pointer"
            >
              Isi otomatis akun uji coba{' '}
              {selectedRole === 'pencari'
                ? 'Pasien'
                : selectedRole === 'keluarga'
                  ? 'Keluarga'
                  : 'Pendamping'}
            </button>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1D5E4F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#16483C] cursor-pointer"
          >
            <span>{mode === 'login' ? 'Masuk ke Dashboard Saya' : 'Buat Akun & Masuk'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#4F5E58]">
        <ShieldCheck className="h-4 w-4 text-[#1D5E4F]" />
        Nomor HP hanya untuk verifikasi &amp; darurat SOS, tidak pernah dipublikasikan.
      </p>

      <DisclaimerBanner compact />
    </div>
  );
};
