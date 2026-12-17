import React from 'react';
import { Award, Printer, X, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CertificateModal: React.FC = () => {
  const {
    certificateModalOpen,
    setCertificateModalOpen,
    companions,
    activeCompanionLevel,
    userLocation,
  } = useApp();

  if (!certificateModalOpen) return null;

  const featured =
    companions.find((c) => c.level === activeCompanionLevel) ??
    companions[0] ?? {
      name: 'Relawan Teman Pulih',
      city: userLocation?.city || 'Indonesia',
      verifications: { communityRef: 'Terdaftar di Teman Pulih' },
      completedHours: 0,
      completedTasks: 0,
      level: activeCompanionLevel,
    };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-[#1E2421]/55 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Sertifikat Digital Pengabdian Relawan"
    >
      <div className="max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-[#E8E1D5] bg-[#FAF7F2] p-5 shadow-2xl sm:rounded-3xl sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1F5C4D]">
            Portofolio Pengabdian Mahasiswa &amp; Relawan
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5C4D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Cetak / Simpan PDF
            </button>
            <button
              type="button"
              onClick={() => setCertificateModalOpen(false)}
              className="rounded-full p-2 text-[#54605B] hover:bg-[#F2ECE1] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          id="printable-certificate"
          className="relative overflow-hidden rounded-3xl border-2 border-[#1F5C4D]/40 bg-[#FFFDF9] p-7 text-center sm:p-10"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5F0EC] text-[#1F5C4D]">
            <Award className="h-7 w-7" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#C86443]">
            Sertifikat Jam Pengabdian Masyarakat
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#1E2421]">
            Teman Pulih Indonesia
          </h2>
          <p className="mt-4 text-xs text-[#54605B]">Diberikan dengan penuh apresiasi kepada:</p>
          <p className="font-display mt-2 text-2xl font-semibold text-[#1F5C4D]">
            {featured.name}
          </p>
          <p className="mt-1 text-xs font-medium text-[#54605B]">
            Referensi: {featured.verifications.communityRef}
          </p>

          <div className="mx-auto my-6 grid max-w-md grid-cols-3 gap-3 rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-4">
            <div>
              <p className="font-mono-num text-xl font-bold text-[#1E2421]">
                {featured.completedHours} Jam
              </p>
              <p className="text-[11px] text-[#54605B]">Total Pengabdian</p>
            </div>
            <div>
              <p className="font-mono-num text-xl font-bold text-[#1E2421]">
                {featured.completedTasks} Tugas
              </p>
              <p className="text-[11px] text-[#54605B]">Pasien Didampingi</p>
            </div>
            <div>
              <p className="font-mono-num text-xl font-bold text-[#C98A2C]">
                {featured.level}
              </p>
              <p className="text-[11px] text-[#54605B]">Level Kepercayaan</p>
            </div>
          </div>

          <p className="mx-auto max-w-lg text-xs leading-relaxed text-[#54605B]">
            Telah berkontribusi aktif mendampingi pasien perantau dalam pengurusan administrasi RS,
            konsultasi poli, dan komunikasi keluarga jarak jauh di wilayah{' '}
            {userLocation?.city || featured.city || 'Indonesia'} dengan mematuhi kode etik
            non-medis serta perlindungan data pribadi.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E1D5] pt-5 text-left text-[11px] text-[#54605B]">
            <div className="inline-flex items-center gap-1.5 text-[#1F5C4D]">
              <ShieldCheck className="h-4 w-4" />
              <span>Terverifikasi Digital · ID: TP-CERT-2026-ID094</span>
            </div>
            <div>Diterbitkan di {userLocation?.city || featured.city || 'Indonesia'} · Desember 2026</div>
          </div>
        </div>
      </div>
    </div>
  );
};
