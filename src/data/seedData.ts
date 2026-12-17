import {
  CareRequest,
  CommunityGroup,
  CompanionProfile,
  DonationCampaign,
  DonationEntry,
  VolunteerBadge,
} from '../types';

export const SEED_COMPANIONS: CompanionProfile[] = [];

export const SEED_REQUESTS: CareRequest[] = [];

export const SEED_COMMUNITIES: CommunityGroup[] = [];

export const SEED_CAMPAIGNS: DonationCampaign[] = [];

export const SEED_DONATIONS: DonationEntry[] = [];

export const SEED_BADGES: VolunteerBadge[] = [
  {
    id: 'badge-sahabat',
    name: 'Sahabat Pulih',
    description: 'Menyelesaikan minimal 5 pendampingan dengan ulasan positif dari pasien/keluarga.',
    requirement: '5+ pendampingan selesai',
    earned: false,
    tone: 'sage',
  },
  {
    id: 'badge-malam',
    name: 'Penjaga Malam',
    description: 'Mencapai level Senior dan tuntas mendampingi shift rawat inap malam dengan aman.',
    requirement: 'Level Senior · 3x jaga malam',
    earned: false,
    tone: 'ochre',
  },
  {
    id: 'badge-bahasa',
    name: 'Penerjemah Daerah',
    description: 'Membantu menjembatani komunikasi pasien berbahasa daerah di fasilitas kesehatan.',
    requirement: 'Aktif minimal 2 bahasa daerah',
    earned: false,
    tone: 'terracotta',
  },
  {
    id: 'badge-keluarga',
    name: 'Jembatan Keluarga',
    description: 'Konsisten mengirim laporan progres real-time yang menenangkan keluarga di kampung.',
    requirement: '10+ laporan progres tepat waktu',
    earned: false,
    tone: 'sage',
  },
];

export const INSPIRATIONAL_STORIES: {
  id: string;
  title: string;
  quote: string;
  author: string;
  companion: string;
}[] = [];

export const FAMILY_SUBSCRIPTION_PLANS = [
  {
    id: 'plan-bulanan',
    name: 'Paket Tenang Bulanan',
    price: 120000,
    period: '/bulan',
    description: 'Untuk keluarga dengan anak kuliah atau orang tua merantau di kota tujuan.',
    features: [
      '2x prioritas pendampingan rutin (administrasi / kontrol poli)',
      'Dashboard pemantauan keluarga real-time tanpa batas',
      '1x layanan tebus & antar obat gratis biaya platform',
    ],
  },
  {
    id: 'plan-semester',
    name: 'Paket Rantau Semesteran',
    price: 590000,
    period: '/6 bulan',
    description: 'Pilihan hemat untuk orang tua mahasiswa selama satu semester penuh.',
    features: [
      '10x pendampingan kontrol atau antar-jemput RS terjadwal',
      'Prioritas matching pendamping berbahasa daerah yang sama',
      'Sudah termasuk alokasi 10% langsung ke Tabung Donasi Silang',
    ],
  },
];
