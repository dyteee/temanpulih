import React, { useState } from 'react';
import {
  X,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Wallet,
  Star,
  Lock,
  Eye,
  EyeOff,
  Send,
  CheckCircle2,
  Flag,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DisclaimerBanner } from './DisclaimerBanner';

export const CareWorkspaceModal: React.FC = () => {
  const {
    requests,
    companions,
    activeWorkspaceRequestId,
    closeWorkspace,
    addProgressUpdate,
    sendChatMessage,
    completeAndReleaseEscrow,
    submitTwoWayReview,
    setSosModalOpen,
    role,
  } = useApp();

  const [tab, setTab] = useState<'progress' | 'chat' | 'escrow' | 'review' | 'pdp'>('progress');
  const [customLabel, setCustomLabel] = useState('');
  const [customDetail, setCustomDetail] = useState('');
  const [customLoc, setCustomLoc] = useState('');
  const [chatText, setChatText] = useState('');
  const [revealSensitive, setRevealSensitive] = useState(false);

  const [patientRating, setPatientRating] = useState(5);
  const [patientComment, setPatientComment] = useState('');
  const [companionRating, setCompanionRating] = useState(5);
  const [companionComment, setCompanionComment] = useState('');

  const req = requests.find((r) => r.id === activeWorkspaceRequestId);
  if (!req) return null;

  const assignedComp = companions.find((c) => c.id === req.assignedCompanionId);
  const waHref =
    req.whatsappDispatchUrl ||
    (assignedComp
      ? `https://wa.me/${assignedComp.whatsapp}?text=${encodeURIComponent(
          `Halo ${assignedComp.name}, saya menghubungi terkait tugas ${req.trackingCode} (${req.patientName}) di ${req.hospitalName}.`
        )}`
      : undefined);

  const quickPresets = [
    {
      label: 'Sudah daftar, antrean no. 14',
      detail: 'Berkas BPJS & rujukan sudah terverifikasi di loket pendaftaran.',
      location: `Loket Pendaftaran ${req.hospitalName}`,
    },
    {
      label: 'Sudah bertemu dokter',
      detail: 'Konsultasi berjalan lancar. Catatan arahan jadwal kontrol & obat sudah ditulis.',
      location: `Poli Spesialis ${req.hospitalName}`,
    },
    {
      label: 'Obat sudah ditebus di farmasi',
      detail: 'Resep telah ditebus sesuai anjuran dokter dan diserahkan ke pasien.',
      location: `Instalasi Farmasi ${req.hospitalName}`,
    },
  ];

  const handleSendProgress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLabel.trim()) return;
    addProgressUpdate(
      req.id,
      customLabel.trim(),
      customDetail.trim() || 'Pembaruan status pendampingan.',
      customLoc.trim() || req.hospitalName
    );
    setCustomLabel('');
    setCustomDetail('');
    setCustomLoc('');
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    const senderRole = role === 'pendamping' ? 'pendamping' : role === 'keluarga' ? 'keluarga' : 'pasien';
    const senderName =
      senderRole === 'pendamping'
        ? req.assignedCompanionName || 'Pendamping'
        : senderRole === 'keluarga'
          ? req.ordererName || 'Keluarga di Kampung'
          : req.patientName;
    sendChatMessage(req.id, chatText, senderRole, senderName);
    setChatText('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1E2421]/50 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Ruang Kerja Pendampingan"
    >
      <div className="flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-[#E8E1D5] bg-[#FAF7F2] shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E8E1D5] bg-[#FFFDF9] px-5 py-4 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-num rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-xs font-semibold text-[#1F5C4D]">
                {req.trackingCode}
              </span>
              <span className="rounded-full bg-[#FBF2DF] px-2.5 py-0.5 text-xs font-semibold text-[#9E6B1E]">
                {req.status}
              </span>
              {req.orderedForOther && (
                <span className="rounded-full bg-[#FAECE6] px-2.5 py-0.5 text-xs font-medium text-[#B25335]">
                  Dipesan Keluarga
                </span>
              )}
            </div>
            <h3 className="font-display mt-1.5 text-xl font-semibold text-[#1E2421]">
              {req.serviceTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[#54605B]">
              Pasien: <strong className="text-[#1E2421]">{req.patientName}</strong> ({req.patientOrigin}) ·{' '}
              {req.hospitalName}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSosModalOpen(true)}
              className="inline-flex items-center gap-1 rounded-full border border-[#B83B3B]/30 bg-[#FBEAEA] px-3 py-1.5 text-xs font-semibold text-[#B83B3B] hover:bg-[#B83B3B] hover:text-white cursor-pointer"
            >
              <Flag className="h-3.5 w-3.5" />
              Lapor / SOS
            </button>
            <button
              type="button"
              onClick={closeWorkspace}
              className="rounded-full p-2 text-[#54605B] hover:bg-[#F2ECE1] hover:text-[#1E2421] cursor-pointer"
              aria-label="Tutup ruang kerja"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto border-b border-[#E8E1D5] bg-[#FFFDF9] px-5 py-2.5 sm:px-6">
          {[
            { id: 'progress', label: 'Progres & Lokasi', icon: <MapPin className="h-3.5 w-3.5" /> },
            {
              id: 'chat',
              label: `Chat Aman (${req.chatMessages.length})`,
              icon: <MessageSquare className="h-3.5 w-3.5" />,
            },
            { id: 'escrow', label: 'Escrow & Biaya', icon: <Wallet className="h-3.5 w-3.5" /> },
            { id: 'review', label: 'Ulasan Dua Arah', icon: <Star className="h-3.5 w-3.5" /> },
            { id: 'pdp', label: 'Data Sensitif (PDP)', icon: <Lock className="h-3.5 w-3.5" /> },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-[#1F5C4D] text-[#FAF7F2]'
                  : 'bg-[#F2ECE1] text-[#54605B] hover:text-[#1E2421]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          <DisclaimerBanner compact />

          {waHref && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3 text-xs">
              <span className="font-medium text-[#1E2421]">
                Terhubung langsung ke WhatsApp <strong>{req.assignedCompanionName}</strong> dengan
                data pasien lengkap.
              </span>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center rounded-full bg-[#128C7E] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0E7266]"
              >
                Buka WhatsApp Pendamping
              </a>
            </div>
          )}

          {tab === 'progress' && (
            <div className="space-y-5">
              {req.lastCheckIn && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1F5C4D]/25 bg-[#E5F0EC]/70 p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-[#1F5C4D]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#1F5C4D]">
                        Check-in Lokasi Terakhir
                      </p>
                      <p className="text-sm font-semibold text-[#1E2421]">
                        {req.lastCheckIn.locationName}
                      </p>
                      <p className="font-mono-num text-xs text-[#54605B]">
                        Pukul {req.lastCheckIn.time} · Pendamping:{' '}
                        {req.assignedCompanionName || 'Belum ditugaskan'}
                      </p>
                    </div>
                  </div>
                  {req.status !== 'Selesai' && (
                    <button
                      type="button"
                      onClick={() => completeAndReleaseEscrow(req.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5C4D] px-4 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#16463A] cursor-pointer"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Tandai Tugas Selesai
                    </button>
                  )}
                </div>
              )}

              {req.status !== 'Selesai' && (
                <div className="rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
                  <p className="text-xs font-semibold text-[#1E2421]">
                    Kirim Pembaruan Cepat (Simulasi Sisi Pendamping):
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {quickPresets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() =>
                          addProgressUpdate(req.id, preset.label, preset.detail, preset.location)
                        }
                        className="rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#1F5C4D] hover:bg-[#E5F0EC] cursor-pointer"
                      >
                        + {preset.label}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSendProgress} className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      value={customLabel}
                      onChange={(e) => setCustomLabel(e.target.value)}
                      placeholder="Judul progres (mis. Masuk ruang lab)"
                      className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={customLoc}
                      onChange={(e) => setCustomLoc(e.target.value)}
                      placeholder="Lokasi check-in (opsional)"
                      className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={customDetail}
                      onChange={(e) => setCustomDetail(e.target.value)}
                      placeholder="Catatan singkat untuk keluarga di kampung..."
                      className="sm:col-span-2 rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                    />
                    <div className="sm:col-span-2 flex justify-end">
                      <button
                        type="submit"
                        className="rounded-full bg-[#C86443] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B25335] cursor-pointer"
                      >
                        Kirim Laporan Progres
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7D8882]">
                  Linimasa Real-Time
                </h4>
                <div className="space-y-3 border-l-2 border-[#E8E1D5] pl-4">
                  {[...req.progressLogs].reverse().map((log) => (
                    <div
                      key={log.id}
                      className="relative rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-3.5"
                    >
                      <span className="absolute -left-[23px] top-4 h-3 w-3 rounded-full border-2 border-[#FFFDF9] bg-[#1F5C4D]" />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#1E2421]">{log.label}</span>
                        <span className="font-mono-num text-[11px] text-[#7D8882]">
                          {log.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#54605B]">{log.detail}</p>
                      <p className="mt-1.5 text-[11px] text-[#7D8882]">
                        Oleh: {log.authorName}
                        {log.locationName ? ` · ${log.locationName}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'chat' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-[#E8E1D5] bg-[#E5F0EC]/60 px-4 py-2.5 text-xs text-[#1F5C4D]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <ShieldCheck className="h-4 w-4" />
                  Chat terenkripsi dalam aplikasi. Nomor HP pribadi kedua pihak disembunyikan.
                </span>
              </div>

              <div className="max-h-72 space-y-3 overflow-y-auto rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
                {req.chatMessages.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#7D8882]">
                    Belum ada percakapan. Sapa pendamping atau keluarga melalui chat aman di bawah.
                  </p>
                ) : (
                  req.chatMessages.map((msg) => {
                    const isCompanion = msg.senderRole === 'pendamping';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isCompanion ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                            isCompanion
                              ? 'bg-[#1F5C4D] text-[#FAF7F2]'
                              : 'border border-[#E8E1D5] bg-[#FAF7F2] text-[#1E2421]'
                          }`}
                        >
                          <p className="mb-1 text-[10px] font-semibold opacity-80">
                            {msg.senderName} · {msg.timestamp}
                          </p>
                          <p>{msg.text}</p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  placeholder="Tulis pesan aman tanpa membagikan nomor HP pribadi..."
                  className="flex-1 rounded-full border border-[#E8E1D5] bg-[#FFFDF9] px-4 py-2.5 text-xs text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5C4D] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#16463A] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Kirim
                </button>
              </form>
            </div>
          )}

          {tab === 'escrow' && (
            <div className="space-y-4 rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7D8882]">
                    Status Pembayaran Aman (Escrow)
                  </p>
                  <h4 className="font-display mt-1 text-lg font-semibold text-[#1E2421]">
                    {req.escrow.status}
                  </h4>
                </div>
                <span className="rounded-full bg-[#FBF2DF] px-3 py-1 text-xs font-semibold text-[#9E6B1E]">
                  {req.preferredTrack === 'relawan' ? 'Jalur Relawan' : 'Jalur Freelance'}
                </span>
              </div>

              <div className="space-y-2 border-y border-[#E8E1D5] py-3 text-xs">
                <div className="flex justify-between text-[#54605B]">
                  <span>Tarif Pendampingan ({req.durationHours} jam × Rp 10.000/jam)</span>
                  <span className="font-mono-num font-semibold text-[#1E2421]">
                    Rp {req.escrow.baseAmount.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between text-[#54605B]">
                  <span>Fee Keberlanjutan Platform ({req.escrow.platformFeePercent}%)</span>
                  <span className="font-mono-num font-semibold text-[#1E2421]">
                    Rp {req.escrow.platformFeeAmount.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-bold text-[#1E2421]">
                  <span>Total Diamankan</span>
                  <span className="font-mono-num text-[#1F5C4D]">
                    Rp {req.escrow.totalPaid.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#54605B]">
                Dana pada jalur freelance ditahan di rekening bersama (escrow) dan baru dicairkan ke
                pendamping setelah pasien atau keluarga mengonfirmasi tugas selesai beserta bukti
                laporan progres. Tugas relawan selalu gratis (Rp 0).
              </p>

              {req.status !== 'Selesai' && (
                <button
                  type="button"
                  onClick={() => completeAndReleaseEscrow(req.id)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1F5C4D] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#16463A] cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Konfirmasi Tugas Selesai &amp; Cairkan Dana
                </button>
              )}
            </div>
          )}

          {tab === 'review' && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
                <h4 className="text-sm font-semibold text-[#1E2421]">
                  Ulasan dari Pasien / Keluarga
                </h4>
                {req.review.fromPatientOrFamily ? (
                  <div className="mt-3 space-y-1.5 text-xs">
                    <p className="font-semibold text-[#C98A2C]">
                      {'★'.repeat(req.review.fromPatientOrFamily.rating)} (
                      {req.review.fromPatientOrFamily.rating}/5)
                    </p>
                    <p className="text-[#54605B]">{req.review.fromPatientOrFamily.comment}</p>
                    <p className="text-[11px] text-[#7D8882]">
                      {req.review.fromPatientOrFamily.createdAt}
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setPatientRating(n)}
                          className={`text-lg cursor-pointer ${
                            n <= patientRating ? 'text-[#C98A2C]' : 'text-[#D6CEC0]'
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={3}
                      value={patientComment}
                      onChange={(e) => setPatientComment(e.target.value)}
                      placeholder="Bagaimana ketepatan waktu dan keramahan pendamping?"
                      className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] p-2.5 text-xs focus:border-[#1F5C4D] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        submitTwoWayReview(
                          req.id,
                          'fromPatientOrFamily',
                          patientRating,
                          patientComment || 'Pendamping sangat membantu dan amanah.'
                        )
                      }
                      className="rounded-full bg-[#1F5C4D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
                    >
                      Kirim Ulasan Keluarga
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-4">
                <h4 className="text-sm font-semibold text-[#1E2421]">
                  Ulasan Balik dari Pendamping
                </h4>
                {req.review.fromCompanion ? (
                  <div className="mt-3 space-y-1.5 text-xs">
                    <p className="font-semibold text-[#C98A2C]">
                      {'★'.repeat(req.review.fromCompanion.rating)} (
                      {req.review.fromCompanion.rating}/5)
                    </p>
                    <p className="text-[#54605B]">{req.review.fromCompanion.comment}</p>
                    <p className="text-[11px] text-[#7D8882]">
                      {req.review.fromCompanion.createdAt}
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setCompanionRating(n)}
                          className={`text-lg cursor-pointer ${
                            n <= companionRating ? 'text-[#C98A2C]' : 'text-[#D6CEC0]'
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={3}
                      value={companionComment}
                      onChange={(e) => setCompanionComment(e.target.value)}
                      placeholder="Apakah kejelasan tugas dan komunikasi keluarga baik?"
                      className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] p-2.5 text-xs focus:border-[#1F5C4D] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        submitTwoWayReview(
                          req.id,
                          'fromCompanion',
                          companionRating,
                          companionComment || 'Pasien & keluarga sangat kooperatif.'
                        )
                      }
                      className="rounded-full bg-[#C86443] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B25335] cursor-pointer"
                    >
                      Kirim Ulasan Pendamping
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'pdp' && (
            <div className="space-y-4 rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Lock className="h-5 w-5 text-[#1F5C4D]" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#1E2421]">
                      Catatan Kesehatan Sensitif (Terlindungi UU PDP)
                    </h4>
                    <p className="text-xs text-[#54605B]">
                      Disembunyikan secara default; hanya dibuka seperlunya saat pendampingan.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRevealSensitive((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-semibold text-[#1F5C4D] hover:bg-[#E5F0EC] cursor-pointer"
                >
                  {revealSensitive ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Sembunyikan
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Buka Seperlunya
                    </>
                  )}
                </button>
              </div>

              <div
                className={`rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-4 text-xs leading-relaxed text-[#1E2421] transition-all ${
                  revealSensitive ? '' : 'select-none blur-xs'
                }`}
              >
                {req.sensitiveHealthNotes || 'Tidak ada catatan kesehatan sensitif yang dilampirkan.'}
              </div>

              <p className="text-[11px] text-[#7D8882]">
                Status Persetujuan Eksplisit UU PDP:{' '}
                <strong className="text-[#1F5C4D]">
                  {req.pdpConsentGiven ? 'Disetujui Pasien/Wali' : 'Belum Disetujui'}
                </strong>{' '}
                · Data otomatis diarsipkan terenkripsi setelah pendampingan selesai.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
