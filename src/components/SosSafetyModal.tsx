import React, { useState } from 'react';
import { ShieldAlert, PhoneCall, MapPin, X, Ban, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SosSafetyModal: React.FC = () => {
  const {
    sosModalOpen,
    setSosModalOpen,
    sosActive,
    triggerSos,
    clearSos,
    submitSafetyReport,
    userLocation,
    hospitals,
  } = useApp();
  const nearestHosp = hospitals[0];

  const [sosNote, setSosNote] = useState('');
  const [reportTarget, setReportTarget] = useState('');
  const [reportCategory, setReportCategory] = useState('Pendampingan di luar batas non-medis');
  const [reportDesc, setReportDesc] = useState('');
  const [blockAccount, setBlockAccount] = useState(true);

  if (!sosModalOpen) return null;

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTarget.trim() || !reportDesc.trim()) return;
    submitSafetyReport(reportTarget.trim(), reportCategory, reportDesc.trim(), blockAccount);
    setReportTarget('');
    setReportDesc('');
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-[#1E2421]/55 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Pusat Keselamatan SOS dan Pelaporan"
    >
      <div className="max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-[#E8E1D5] bg-[#FAF7F2] shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-[#E8E1D5] bg-[#FFFDF9] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#FBEAEA] text-[#B83B3B]">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#1E2421]">
                Pusat Keselamatan, SOS &amp; Pelaporan
              </h3>
              <p className="text-xs text-[#54605B]">
                Perlindungan dua arah bagi pasien perantau, keluarga, dan pendamping.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSosModalOpen(false)}
            className="rounded-full p-2 text-[#54605B] hover:bg-[#F2ECE1] cursor-pointer"
            aria-label="Tutup modal SOS"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="rounded-2xl border border-[#B83B3B]/30 bg-[#FBEAEA]/75 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-[#B83B3B]">
                  Tombol Darurat SOS (Check-in Lokasi Seketika)
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#54605B]">
                  Mengirimkan titik lokasi terakhir Anda ({userLocation?.city || 'Indonesia'}) ke Tim
                  Keamanan Teman Pulih dan kontak darurat keluarga yang terdaftar.
                </p>
              </div>
              {sosActive && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#B83B3B] px-3 py-1 text-xs font-semibold text-white">
                  <MapPin className="h-3.5 w-3.5" /> SOS Aktif
                </span>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <input
                type="text"
                value={sosNote}
                onChange={(e) => setSosNote(e.target.value)}
                placeholder="Keterangan singkat kondisi darurat (opsional)..."
                className="flex-1 rounded-xl border border-[#B83B3B]/30 bg-white px-3.5 py-2 text-xs text-[#1E2421] focus:outline-none"
              />
              {!sosActive ? (
                <button
                  type="button"
                  onClick={() => triggerSos(sosNote)}
                  className="rounded-full bg-[#B83B3B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9B2F2F] cursor-pointer"
                >
                  Aktifkan Sinyal SOS
                </button>
              ) : (
                <button
                  type="button"
                  onClick={clearSos}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1F5C4D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" /> Tandai Sudah Aman
                </button>
              )}
            </div>

            <div className="mt-4 grid gap-2 border-t border-[#B83B3B]/20 pt-3 text-xs sm:grid-cols-3">
              <div className="flex items-center gap-2 text-[#1E2421]">
                <PhoneCall className="h-3.5 w-3.5 text-[#B83B3B]" />
                <span>
                  Ambulans / PSC: <strong className="font-mono-num">119</strong>
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#1E2421]">
                <PhoneCall className="h-3.5 w-3.5 text-[#B83B3B]" />
                <span>
                  {nearestHosp?.name.split(' ')[0] || 'IGD'}:{' '}
                  <strong className="font-mono-num">{nearestHosp?.phone || '119'}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2 text-[#1E2421]">
                <PhoneCall className="h-3.5 w-3.5 text-[#B83B3B]" />
                <span>
                  Polisi: <strong className="font-mono-num">110</strong>
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleReportSubmit}
            className="space-y-3 rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-5"
          >
            <div className="flex items-center gap-2">
              <Ban className="h-4 w-4 text-[#C86443]" />
              <h4 className="text-sm font-semibold text-[#1E2421]">
                Laporkan &amp; Blokir Akun Bermasalah
              </h4>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={reportTarget}
                onChange={(e) => setReportTarget(e.target.value)}
                placeholder="Nama akun / kode tugas (mis. TP-PTK-4821)"
                className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              />
              <select
                value={reportCategory}
                onChange={(e) => setReportCategory(e.target.value)}
                className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
              >
                <option>Pendampingan di luar batas non-medis</option>
                <option>Indikasi penipuan / permintaan transfer di luar escrow</option>
                <option>Perilaku tidak sopan atau melanggar privasi</option>
                <option>Ketidaksesuaian identitas verifikasi</option>
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={reportDesc}
              onChange={(e) => setReportDesc(e.target.value)}
              placeholder="Ceritakan kronologi singkat agar tim kami bisa segera menindaklanjuti..."
              className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] p-3 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
            />
            <label className="flex items-center gap-2 text-xs text-[#54605B]">
              <input
                type="checkbox"
                checked={blockAccount}
                onChange={(e) => setBlockAccount(e.target.checked)}
                className="accent-[#1F5C4D]"
              />
              Sekaligus blokir akun ini agar tidak lagi muncul dalam matching saya
            </label>
            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-full bg-[#1E2421] px-5 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#333B37] cursor-pointer"
              >
                Kirim Laporan Keamanan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
