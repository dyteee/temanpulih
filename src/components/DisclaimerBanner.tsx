import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';

interface DisclaimerBannerProps {
  compact?: boolean;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#E3E9E6] bg-[#F0F4F2] px-4 py-3 text-[13px] leading-relaxed text-[#4F5E58]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#1D5E4F]" />
        <span>
          <strong className="font-semibold text-[#182420]">Bukan Tenaga Medis:</strong>{' '}
          Pendamping membantu administrasi, antrean, logistik &amp; komunikasi keluarga—tidak
          memberi tindakan atau saran medis. Data dilindungi sesuai{' '}
          <strong className="font-semibold text-[#182420]">UU PDP</strong>.
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#E3E9E6] bg-white p-5 sm:p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FAECE6] text-[#C86443]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h4 className="text-sm font-semibold text-[#182420]">
              Batas Tugas Jelas: Pendamping Bukan Tenaga Medis
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#4F5E58]">
              Relawan dan pendamping freelance dilarang melakukan tindakan klinis, mengganti dosis
              obat, atau memberikan diagnosis medis. Untuk kondisi gawat darurat, segera hubungi{' '}
              <span className="font-semibold text-[#B83B3B]">119 / IGD RS terdekat</span>.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3F0] text-[#1D5E4F]">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <h4 className="text-sm font-semibold text-[#182420]">
              Privasi &amp; Kepatuhan UU Perlindungan Data Pribadi (PDP)
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#4F5E58]">
              Nomor telepon pribadi disamarkan lewat chat dalam aplikasi. Catatan kesehatan
              sensitif hanya dibuka seperlunya atas persetujuan eksplisit pasien atau wali sah.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
