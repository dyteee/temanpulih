import React, { useEffect, useState } from 'react';
import {
  X,
  HelpCircle,
  User,
  Users,
  HeartHandshake,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageRoute, UserRole } from '../types';

type PublicRole = Exclude<UserRole, 'admin'>;

export const HelpGuideModal: React.FC = () => {
  const { helpGuideOpen, setHelpGuideOpen, currentUser, navigate, setPreselectedLoginRole } =
    useApp();

  const [activeTab, setActiveTab] = useState<PublicRole>(
    currentUser?.role && currentUser.role !== 'admin' ? currentUser.role : 'pencari'
  );

  useEffect(() => {
    if (helpGuideOpen && currentUser?.role && currentUser.role !== 'admin') {
      setActiveTab(currentUser.role);
    }
  }, [helpGuideOpen, currentUser?.role]);

  if (!helpGuideOpen) return null;

  const go = (route: PageRoute) => {
    setHelpGuideOpen(false);
    navigate(route);
  };

  const goLoginWithRole = (r: PublicRole) => {
    setHelpGuideOpen(false);
    setPreselectedLoginRole(r);
    navigate('login');
  };

  const roleContent: Record<
    PublicRole,
    {
      title: string;
      goal: string;
      steps: { title: string; desc: string; ctaLabel?: string; ctaRoute?: PageRoute }[];
    }
  > = {
    pencari: {
      title: 'Panduan untuk Pasien Perantau',
      goal: 'Memesan pendamping terverifikasi untuk menemani ke RS, menebus obat, atau mengurus BPJS saat Anda sedang sakit jauh dari keluarga.',
      steps: [
        {
          title: '1. Masuk atau Daftar Akun Pasien',
          desc: 'Buka halaman Masuk / Daftar Baru dan pilih peran Pasien agar Anda punya ruang kerja pribadi.',
          ctaLabel: 'Buka Dashboard Pasien',
          ctaRoute: 'patient-dashboard',
        },
        {
          title: '2. Isi Form Minta Bantuan',
          desc: 'Pilih 1 dari 9 layanan (misal: Tebus Obat atau Temani Konsultasi), pilih RS di Ketapang/Pontianak, dan pilih jalur Relawan (Gratis) atau Freelance.',
          ctaLabel: 'Buka Form Minta Bantuan',
          ctaRoute: 'request',
        },
        {
          title: '3. Salin Kode Pantau untuk Orang Tua',
          desc: 'Di Dashboard Pasien, salin kode seperti TP-KTP-7405 dan kirim ke keluarga di kampung agar mereka ikut tenang.',
        },
        {
          title: '4. Chat Aman & Kontrol Privasi',
          desc: 'Komunikasi lewat Chat Dalam Aplikasi tanpa membocorkan nomor HP pribadi. Anda bebas buka/tutup catatan kesehatan sensitif (UU PDP).',
        },
      ],
    },
    keluarga: {
      title: 'Panduan untuk Keluarga di Kampung',
      goal: 'Memesankan pendamping untuk anak atau orang tua yang merantau, lalu memantau antrean RS dan catatan dokter secara langsung dari rumah.',
      steps: [
        {
          title: '1. Pilih "Pesan untuk Orang Lain"',
          desc: 'Buka Form Minta Bantuan dan pilih mode Pesan untuk Orang Lain jika pasien terlalu lemah untuk memesan sendiri.',
          ctaLabel: 'Pesan untuk Keluarga',
          ctaRoute: 'request',
        },
        {
          title: '2. Masukkan Kode Pantau di Dashboard Keluarga',
          desc: 'Ketik kode seperti TP-KTP-7312 (Ketapang) atau TP-PTK-4821 (Pontianak) untuk melihat linimasa antrean RS dan peta check-in.',
          ctaLabel: 'Buka Dashboard Keluarga',
          ctaRoute: 'family',
        },
        {
          title: '3. Chat Langsung dengan Pendamping',
          desc: 'Tanyakan kondisi pasien atau titip pesan tanpa perlu menelepon atau menyebarkan nomor HP pribadi.',
        },
        {
          title: '4. Konfirmasi Selesai & Cairkan Escrow',
          desc: 'Jika memakai pendamping Freelance, dana ditahan aman di Escrow dan baru dicairkan setelah Anda mengonfirmasi tugas selesai.',
        },
      ],
    },
    pendamping: {
      title: 'Panduan untuk Pendamping (Relawan & Freelance)',
      goal: 'Mengambil tugas pendampingan di sekitar lokasi Anda, mengirim kabar progres ke keluarga, dan mencatat jam pengabdian atau penghasilan.',
      steps: [
        {
          title: '1. Buka Dashboard Pendamping & Papan Tugas',
          desc: 'Pilih wilayah Ketapang atau Pontianak untuk melihat permintaan bantuan yang masih menunggu pendamping.',
          ctaLabel: 'Buka Dashboard Pendamping',
          ctaRoute: 'companion-dashboard',
        },
        {
          title: '2. Perhatikan Level Kepercayaan',
          desc: 'Pendamping Baru & Terpercaya dapat mengambil tugas siang. Khusus jaga Rawat Inap Malam hanya terbuka untuk Level Senior.',
        },
        {
          title: '3. Kirim Check-in & Progres Cepat',
          desc: 'Gunakan tombol cepat seperti "+ Check-in & Daftar" atau "Sudah bertemu dokter" agar keluarga di kampung tenang.',
        },
        {
          title: '4. Selesai & Cetak Sertifikat Digital',
          desc: 'Setelah tugas ditandai selesai, poin & jam pengabdian otomatis bertambah dan bisa dicetak menjadi Sertifikat PDF.',
          ctaLabel: 'Lihat Ruang Relawan',
          ctaRoute: 'volunteer',
        },
      ],
    },
  };

  const current = roleContent[activeTab];

  const glossary = [
    {
      term: 'Kode Pantau (mis. TP-KTP-7312)',
      meaning: 'Kode unik untuk melacak progres pendampingan pasien di rumah sakit secara real-time.',
    },
    {
      term: 'Escrow (Pembayaran Aman)',
      meaning: 'Dana jasa freelance ditahan sistem terlebih dahulu, baru dicairkan setelah tugas benar-benar selesai.',
    },
    {
      term: 'Level Baru / Terpercaya / Senior',
      meaning: 'Tingkatan pengalaman pendamping; tugas jaga rawat inap malam khusus untuk level Senior.',
    },
    {
      term: 'UU PDP',
      meaning: 'Perlindungan Data Pribadi—catatan kesehatan sensitif disembunyikan dan hanya dibuka seperlunya.',
    },
    {
      term: 'Donasi Silang',
      meaning: 'Dana sumbangan donatur untuk mensubsidi biaya pasien perantau yang kurang mampu.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#1E2421]/55 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Pusat Panduan dan Cara Pakai Teman Pulih"
    >
      <div className="flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-[#E8E1D5] bg-[#FAF7F2] shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-[#E8E1D5] bg-[#FFFDF9] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#E5F0EC] text-[#1F5C4D]">
              <HelpCircle className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1E2421]">
                Pusat Arahan &amp; Cara Pakai
              </h2>
              <p className="text-xs text-[#54605B]">
                Pilih peran Anda di bawah untuk melihat langkah mudahnya.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setHelpGuideOpen(false)}
            className="rounded-full p-2 text-[#54605B] hover:bg-[#F2ECE1] cursor-pointer"
            aria-label="Tutup panduan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto border-b border-[#E8E1D5] bg-[#FFFDF9] px-5 py-2.5 sm:px-6">
          {[
            { id: 'pencari' as PublicRole, label: 'Pasien', icon: <User className="h-3.5 w-3.5" /> },
            { id: 'keluarga' as PublicRole, label: 'Keluarga', icon: <Users className="h-3.5 w-3.5" /> },
            {
              id: 'pendamping' as PublicRole,
              label: 'Pendamping',
              icon: <HeartHandshake className="h-3.5 w-3.5" />,
            },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                activeTab === t.id
                  ? 'bg-[#1F5C4D] text-white'
                  : 'bg-[#F2ECE1] text-[#54605B] hover:text-[#1E2421]'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          <div className="rounded-2xl border border-[#1F5C4D]/25 bg-[#E5F0EC]/65 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#1E2421]">
                  {current.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#54605B]">{current.goal}</p>
              </div>
              <button
                type="button"
                onClick={() => goLoginWithRole(activeTab)}
                className="min-h-[40px] rounded-full bg-[#1F5C4D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
              >
                Masuk / Daftar Sekarang
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {current.steps.map((s) => (
              <div
                key={s.title}
                className="flex flex-col justify-between rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4"
              >
                <div>
                  <h4 className="text-xs font-bold text-[#1E2421]">{s.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#54605B]">{s.desc}</p>
                </div>
                {s.ctaLabel && s.ctaRoute && (
                  <button
                    type="button"
                    onClick={() => go(s.ctaRoute!)}
                    className="mt-3 inline-flex items-center gap-1 self-start text-xs font-semibold text-[#C86443] hover:underline cursor-pointer"
                  >
                    <span>{s.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
            <h4 className="flex items-center gap-1.5 text-xs font-bold text-[#1E2421]">
              <BookOpen className="h-4 w-4 text-[#C86443]" /> Kamus Istilah Sederhana
            </h4>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {glossary.map((item) => (
                <div key={item.term} className="rounded-xl bg-[#FAF7F2] p-3 text-xs">
                  <p className="font-semibold text-[#1F5C4D]">{item.term}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#54605B]">
                    {item.meaning}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
