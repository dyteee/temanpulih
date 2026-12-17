import { CareRequest, CompanionProfile } from '../types';
import { FREELANCE_RATE_PER_HOUR } from '../data/services';

export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('8')) {
    return `62${digits}`;
  }
  return digits;
}

export function buildCompanionWhatsappUrl(
  companion: CompanionProfile,
  request: CareRequest
): string {
  const targetPhone = normalizeWhatsappNumber(companion.whatsapp);
  const isFreelance = request.preferredTrack === 'freelance' && !request.useCrossSubsidy;
  const totalTariff = request.durationHours * FREELANCE_RATE_PER_HOUR;

  const lines = [
    `Halo ${companion.name}, saya menghubungi melalui *Teman Pulih*.`,
    ``,
    `*Kode Pantau:* ${request.trackingCode}`,
    `*Layanan:* ${request.serviceTitle}`,
    `*Nama Pasien:* ${request.patientName}`,
    `*No. WhatsApp Pasien:* ${request.patientWhatsapp || '-'}`,
    `*Asal Daerah:* ${request.patientOrigin}`,
  ];

  if (request.orderedForOther) {
    lines.push(
      `*Dipesan oleh Keluarga:* ${request.ordererName || '-'} (${request.ordererRelation || 'Keluarga'})`
    );
    if (request.ordererWhatsapp) {
      lines.push(`*No. WhatsApp Keluarga:* ${request.ordererWhatsapp}`);
    }
  }

  lines.push(
    `*Rumah Sakit / Lokasi:* ${request.hospitalName}${request.customLocation ? ` (${request.customLocation})` : ''}`,
    `*Jadwal & Durasi:* ${request.scheduleDate} · ${request.scheduleTime} (Shift ${request.shift}, ${request.durationHours} jam)`,
    `*Jalur & Tarif:* ${
      request.useCrossSubsidy
        ? 'Subsidi Donasi Silang (Gratis bagi Pasien)'
        : isFreelance
          ? `Freelance (Rp 10.000/jam × ${request.durationHours} jam = Rp ${totalTariff.toLocaleString('id-ID')})`
          : 'Relawan Sosial (Gratis · Rp 0)'
    }`
  );

  if (request.sensitiveHealthNotes) {
    lines.push(
      `*Catatan Kesehatan:* Tersedia aman di Ruang Kerja Teman Pulih (dilindungi UU PDP).`
    );
  }

  lines.push(``, `Mohon konfirmasi kesediaannya ya. Terima kasih banyak!`);

  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
