import { AuthUser, CompanionProfile } from '../types';
import { FREELANCE_RATE_PER_HOUR } from './services';

export interface TestAccountEntry {
  user: AuthUser;
  password: string;
}

export const TEST_COMPANION_PROFILE: CompanionProfile = {
  id: 'comp-test-pendamping',
  name: 'Pendamping Uji 1',
  track: 'freelance',
  level: 'Terpercaya',
  verified: true,
  whatsapp: '6281211110003',
  verifications: {
    ktp: true,
    selfie: true,
    phone: true,
    communityRef: 'Relawan & Pendamping Uji Coba (Kabupaten Ketapang)',
  },
  languages: ['Bahasa Indonesia', 'Melayu Pontianak'],
  province: 'Kalimantan Barat',
  city: 'Kabupaten Ketapang',
  district: 'Delta Pawan',
  village: 'Mulia Baru',
  lat: -1.836,
  lng: 109.974,
  distanceKm: 0.4,
  rating: 4.9,
  totalReviews: 12,
  completedHours: 28,
  completedTasks: 9,
  points: 180,
  hourlyRate: FREELANCE_RATE_PER_HOUR,
  bio: 'Akun pendamping uji coba di Mulia Baru, Delta Pawan, Kabupaten Ketapang. Siap membantu pasien ke RS dengan amanah.',
  availability: 'Aktif · Tersedia Sekarang',
  badges: ['Sahabat Pulih'],
  avatarInitials: 'PU',
  avatarTone: 'sage',
};

export const TEST_ACCOUNTS: TestAccountEntry[] = [
  {
    password: '123456',
    user: {
      id: 'user-test-pasien',
      name: 'Pasien Uji 1',
      emailOrPhone: 'pasien@temanpulih.id',
      whatsapp: '6281211110001',
      role: 'pencari',
      province: 'Kalimantan Barat',
      city: 'Kabupaten Ketapang',
      district: 'Delta Pawan',
      village: 'Kantor',
      originRegion: 'Kantor, Delta Pawan, Kabupaten Ketapang',
    },
  },
  {
    password: '123456',
    user: {
      id: 'user-test-keluarga',
      name: 'Keluarga Uji 1',
      emailOrPhone: 'keluarga@temanpulih.id',
      whatsapp: '6281211110002',
      role: 'keluarga',
      province: 'Kalimantan Barat',
      city: 'Kabupaten Ketapang',
      district: 'Benua Kayong',
      village: 'Kauman',
      originRegion: 'Kauman, Benua Kayong, Kabupaten Ketapang',
    },
  },
  {
    password: '123456',
    user: {
      id: 'user-test-pendamping',
      name: 'Pendamping Uji 1',
      emailOrPhone: 'pendamping@temanpulih.id',
      whatsapp: '6281211110003',
      role: 'pendamping',
      province: 'Kalimantan Barat',
      city: 'Kabupaten Ketapang',
      district: 'Delta Pawan',
      village: 'Mulia Baru',
      originRegion: 'Mulia Baru, Delta Pawan, Kabupaten Ketapang',
      companionId: 'comp-test-pendamping',
      companionTrack: 'freelance',
      companionLevel: 'Terpercaya',
    },
  },
  {
    password: 'admin123',
    user: {
      id: 'user-admin-primary',
      name: 'Admin Uji 1',
      emailOrPhone: 'admin@temanpulih.id',
      whatsapp: '6281100001122',
      role: 'admin',
      province: 'Kalimantan Barat',
      city: 'Kabupaten Ketapang',
      district: 'Delta Pawan',
      originRegion: 'Indonesia',
    },
  },
];
