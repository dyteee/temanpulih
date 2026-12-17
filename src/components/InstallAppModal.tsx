import React from 'react';
import { X, Smartphone, Download, Share, MoreVertical } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const InstallAppModal: React.FC = () => {
  const { installModalOpen, setInstallModalOpen, canInstallNative, triggerNativeInstall } =
    useApp();

  if (!installModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#1E2421]/55 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Pasang Aplikasi Teman Pulih"
    >
      <div className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[#E8E1D5] bg-[#FAF7F2] shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-[#E8E1D5] bg-[#FFFDF9] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#E5F0EC] text-[#1F5C4D]">
              <Smartphone className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1E2421]">
                Pasang Aplikasi Teman Pulih
              </h2>
              <p className="text-xs text-[#54605B]">
                Bisa dipakai seperti aplikasi di HP &amp; Laptop tanpa Play Store.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setInstallModalOpen(false)}
            className="rounded-full p-2 text-[#54605B] hover:bg-[#F2ECE1] cursor-pointer"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <a
            href="./TemanPulih.apk"
            download="TemanPulih.apk"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C86443] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#B25335]"
          >
            <Download className="h-4 w-4" />
            <span>Unduh APK Android (TemanPulih.apk)</span>
          </a>

          {canInstallNative && (
            <button
              type="button"
              onClick={() => void triggerNativeInstall()}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1F5C4D] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#16463A] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Pasang Sekarang (1-Klik)</span>
            </button>
          )}

          <div className="space-y-3 text-xs">
            <div className="rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
              <p className="flex items-center gap-1.5 font-bold text-[#1F5C4D]">
                <MoreVertical className="h-4 w-4" /> 1. Pengguna HP Android (Chrome)
              </p>
              <p className="mt-1 leading-relaxed text-[#54605B]">
                Ketuk tombol titik tiga (⋮) di pojok kanan atas browser Chrome, lalu pilih{' '}
                <strong>“Tambahkan ke Layar Utama”</strong> atau <strong>“Instal Aplikasi”</strong>.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
              <p className="flex items-center gap-1.5 font-bold text-[#C86443]">
                <Share className="h-4 w-4" /> 2. Pengguna iPhone / iPad (Safari)
              </p>
              <p className="mt-1 leading-relaxed text-[#54605B]">
                Ketuk ikon <strong>Bagikan (Share)</strong> di bagian bawah Safari, lalu pilih{' '}
                <strong>“Tambah ke Layar Utama” (Add to Home Screen)</strong>.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
              <p className="flex items-center gap-1.5 font-bold text-[#1E2421]">
                <Download className="h-4 w-4" /> 3. Pengguna Laptop (Chrome / Edge)
              </p>
              <p className="mt-1 leading-relaxed text-[#54605B]">
                Klik ikon pasang aplikasi di ujung kanan kotak alamat browser (sebelah ikon bintang),
                lalu klik <strong>Instal</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
