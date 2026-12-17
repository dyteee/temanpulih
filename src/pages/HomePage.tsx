import React from 'react';
import {
  ArrowRight,
  FileText,
  Car,
  Stethoscope,
  Pill,
  BedDouble,
  Utensils,
  Languages,
  MessageCircleHeart,
  Home,
  ShieldCheck,
  Navigation,
  Smartphone,
  User,
  Users,
  HeartHandshake,
  Lock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICE_CATALOG } from '../data/services';
import { ServiceId } from '../types';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

const ICON_MAP = {
  FileText,
  Car,
  Stethoscope,
  Pill,
  BedDouble,
  Utensils,
  Languages,
  MessageCircleHeart,
  Home,
};

export const HomePage: React.FC = () => {
  const {
    navigate,
    currentUser,
    goToMyDashboard,
    setPreselectedLoginRole,
    setPreselectedServiceId,
    setHelpGuideOpen,
    triggerNativeInstall,
    locationStatus,
    userLocation,
    requestRealtimeLocation,
  } = useApp();

  const enterAsRole = (targetRole: 'pencari' | 'keluarga' | 'pendamping') => {
    if (currentUser?.role === targetRole) {
      goToMyDashboard();
      return;
    }
    setPreselectedLoginRole(targetRole);
    navigate('login');
  };

  const handleSelectService = (id: ServiceId) => {
    setPreselectedServiceId(id);
    navigate('request');
  };

  return (
    <div className="space-y-14 pb-16">
      <section className="rounded-3xl border border-[#E3E9E6] bg-white px-6 py-10 shadow-[0_2px_12px_-4px_rgba(20,46,39,0.05)] sm:px-12 sm:py-14">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <div className="flex justify-center">
            {locationStatus === 'granted' && userLocation ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E3E9E6] bg-[#EAF3F0] px-4 py-1.5 text-xs font-semibold text-[#1D5E4F]">
                <Navigation className="h-3.5 w-3.5" />
                Lokasi Aktif: {userLocation.city}, {userLocation.province}
              </span>
            ) : (
              <button
                type="button"
                onClick={requestRealtimeLocation}
                className="inline-flex items-center gap-2 rounded-full border border-[#E3E9E6] bg-[#F6F8F7] px-4 py-1.5 text-xs font-medium text-[#1D5E4F] hover:bg-[#EAF3F0] transition-colors cursor-pointer"
              >
                <Navigation className="h-3.5 w-3.5" />
                Aktifkan Lokasi Anda untuk Lihat RS Terdekat
              </button>
            )}
          </div>

          <h1 className="font-display text-3xl font-semibold leading-[1.2] text-[#182420] sm:text-[42px]">
            Sakit jauh dari keluarga? Cari teman untuk menemani ke rumah sakit.
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#4F5E58]">
            Relawan gratis atau pendamping berbayar{' '}
            <strong className="font-semibold text-[#182420]">Rp 10.000/jam</strong> di sekitar rumah
            sakit seluruh Indonesia. Keluarga di kampung bisa ikut memantau dengan tenang.
          </p>

          <div className="flex flex-col items-center gap-4 pt-1">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('explore')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1D5E4F] px-7 py-3 text-sm font-semibold text-white hover:bg-[#16483C] cursor-pointer"
              >
                <span>Cari Pendamping</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('login')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E3E9E6] bg-white px-7 py-3 text-sm font-semibold text-[#182420] hover:bg-[#F0F4F2] cursor-pointer"
              >
                <span>Masuk / Daftar</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => void triggerNativeInstall()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4F5E58] underline-offset-4 hover:text-[#1D5E4F] hover:underline cursor-pointer"
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Pasang sebagai aplikasi di HP</span>
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#182420] sm:text-3xl">
              Anda Sebagai Apa?
            </h2>
            <p className="mt-1 text-sm text-[#4F5E58]">
              Pilih satu peran agar tampilan sesuai kebutuhan Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setHelpGuideOpen(true)}
            className="text-xs font-semibold text-[#1D5E4F] hover:underline cursor-pointer"
          >
            Butuh arahan? Buka Cara Pakai →
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              role: 'pencari' as const,
              icon: <User className="h-5 w-5" />,
              title: 'Saya Pasien',
              desc: 'Butuh teman untuk mengantre BPJS, menebus obat, atau menemani periksa ke dokter.',
              cta: 'Masuk sebagai Pasien',
            },
            {
              role: 'keluarga' as const,
              icon: <Users className="h-5 w-5" />,
              title: 'Saya Keluarga di Kampung',
              desc: 'Ingin memesankan pendamping untuk keluarga di kota lain dan memantau kabarnya.',
              cta: 'Masuk sebagai Keluarga',
            },
            {
              role: 'pendamping' as const,
              icon: <HeartHandshake className="h-5 w-5" />,
              title: 'Saya Mau Jadi Pendamping',
              desc: 'Membantu pasien di RS sekitar sebagai Relawan (Gratis) atau Freelance (Rp 10.000/jam).',
              cta: 'Daftar Jadi Pendamping',
            },
          ].map((item) => (
            <div
              key={item.role}
              className="flex flex-col justify-between rounded-2xl border border-[#E3E9E6] bg-white p-6 shadow-[0_2px_12px_-4px_rgba(20,46,39,0.04)]"
            >
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF3F0] text-[#1D5E4F]">
                  {item.icon}
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold text-[#182420]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5E58]">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => enterAsRole(item.role)}
                className="mt-6 min-h-[44px] w-full rounded-full border border-[#E3E9E6] bg-[#F6F8F7] px-4 py-2.5 text-xs font-semibold text-[#1D5E4F] hover:bg-[#1D5E4F] hover:text-white transition-colors cursor-pointer"
              >
                {item.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold text-[#182420] sm:text-3xl">
          Cara Pakainya Hanya 3 Langkah
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              num: '1',
              title: 'Aktifkan Lokasi Anda',
              desc: 'Aplikasi otomatis mencari rumah sakit terdekat di kota Anda saat ini.',
            },
            {
              num: '2',
              title: 'Pilih Pendamping Tersedia',
              desc: 'Lihat siapa yang sedang kosong, gratis atau Rp 10.000/jam.',
            },
            {
              num: '3',
              title: 'Langsung Chat via WhatsApp',
              desc: 'Nama, nomor HP, RS tujuan, dan kebutuhan pasien otomatis tertulis di pesan.',
            },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-[#E3E9E6] bg-white p-5"
            >
              <span className="font-mono-num inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF3F0] text-sm font-bold text-[#1D5E4F]">
                {step.num}
              </span>
              <h3 className="font-display mt-3 text-lg font-semibold text-[#182420]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4F5E58]">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#182420] sm:text-3xl">
            9 Bantuan yang Bisa Anda Minta
          </h2>
          <p className="mt-1 text-sm text-[#4F5E58]">
            Semua layanan tersedia gratis (Relawan) atau Rp 10.000/jam (Freelance). Klik untuk
            memesan.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CATALOG.map((service) => {
            const IconComp = ICON_MAP[service.iconName];
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleSelectService(service.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#E3E9E6] bg-white p-5 text-left transition-colors hover:border-[#1D5E4F]/45 cursor-pointer"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAF3F0] text-[#1D5E4F] group-hover:bg-[#1D5E4F] group-hover:text-white transition-colors">
                    <IconComp className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-3.5 text-base font-semibold text-[#182420]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4F5E58]">
                    {service.description}
                  </p>
                </div>
                <p className="mt-4 text-xs font-semibold text-[#1D5E4F]">Pesan bantuan ini →</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold text-[#182420] sm:text-3xl">
          Kenapa Aman?
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <ShieldCheck className="h-5 w-5 text-[#1D5E4F]" />,
              title: 'KTP Terverifikasi',
              desc: 'Setiap pendamping dicek KTP, foto wajah, nomor WhatsApp, dan komunitasnya.',
            },
            {
              icon: <Stethoscope className="h-5 w-5 text-[#1D5E4F]" />,
              title: 'Bukan Tenaga Medis',
              desc: 'Hanya membantu antrean, obat, & kabar keluarga—tidak memberi tindakan medis.',
            },
            {
              icon: <Lock className="h-5 w-5 text-[#1D5E4F]" />,
              title: 'Privasi Terjaga',
              desc: 'Data kesehatan sensitif disembunyikan dan hanya dibuka atas izin Anda.',
            },
            {
              icon: <MessageCircleHeart className="h-5 w-5 text-[#1D5E4F]" />,
              title: 'Pembayaran Aman',
              desc: 'Untuk jasa berbayar, dana ditahan sistem dulu hingga tugas selesai.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#E3E9E6] bg-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAF3F0]">
                {item.icon}
              </div>
              <h3 className="mt-3 text-sm font-bold text-[#182420]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4F5E58]">{item.desc}</p>
            </div>
          ))}
        </div>
        <DisclaimerBanner compact />
      </section>
    </div>
  );
};
