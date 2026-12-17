import { InterfaceLocale } from '../types';

export interface LocaleDictionary {
  label: string;
  shortLabel: string;
  greetingBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaNeedHelp: string;
  ctaBeCompanion: string;
  navHome: string;
  navRequest: string;
  navExplore: string;
  navFamily: string;
  navVolunteer: string;
  navGuide: string;
  navDonation: string;
  nonMedicalBadge: string;
  familyWatchLabel: string;
}

export const LOCALE_TEXT: Record<InterfaceLocale, LocaleDictionary> = {
  id: {
    label: 'Bahasa Indonesia',
    shortLabel: 'ID',
    greetingBadge: 'Layanan Pendampingan Rumah Sakit Seluruh Indonesia',
    heroTitle: 'Sakit jauh dari keluarga? Cari teman untuk menemani ke rumah sakit.',
    heroSubtitle:
      'Relawan gratis atau pendamping berbayar Rp 10.000/jam di sekitar rumah sakit Anda.',
    ctaNeedHelp: 'Minta Pendampingan',
    ctaBeCompanion: 'Daftar Jadi Pendamping',
    navHome: 'Beranda',
    navRequest: 'Minta Bantuan',
    navExplore: 'Cari Pendamping',
    navFamily: 'Pantau Keluarga',
    navVolunteer: 'Ruang Relawan',
    navGuide: 'Panduan Perantau',
    navDonation: 'Donasi Silang',
    nonMedicalBadge: 'Pendamping Non-Medis Terverifikasi',
    familyWatchLabel: 'Keluarga di Kampung Memantau Real-Time',
  },
  melayu_ptk: {
    label: 'Melayu Pontianak',
    shortLabel: 'Melayu PTK',
    greetingBadge: 'Layanan Pendampingan Rumah Sakit Seluruh Indonesia',
    heroTitle: 'Sakit di rantau orang, kinik tak lagi sorang-sorang.',
    heroSubtitle:
      'Teman Pulih nyambungkan kawan perantau dan keluarge di kampong dengan relawan serta pendamping terverifikasi—ngurus daftar RS, nebus obat, sampai nemankan jumpa dokter dengan tenang.',
    ctaNeedHelp: 'Mintak Dampingi',
    ctaBeCompanion: 'Daftar Jadi Pendamping',
    navHome: 'Utame',
    navRequest: 'Mintak Tolong',
    navExplore: 'Peta & Cari',
    navFamily: 'Pantau Keluarge',
    navVolunteer: 'Ruang Relawan',
    navGuide: 'Panduan Rantau',
    navDonation: 'Donasi Silang',
    nonMedicalBadge: 'Pendamping Bukan Tenaga Medis',
    familyWatchLabel: 'Keluarge di Kampong Pantau Langsong',
  },
  jawa: {
    label: 'Basa Jawa (Ramah)',
    shortLabel: 'Jawa',
    greetingBadge: 'Layanan Pendampingan Rumah Sakit Seluruh Indonesia',
    heroTitle: 'Gerahi wonten ing rantau, sakmenika mboten piyambakan malih.',
    heroSubtitle:
      'Teman Pulih nyambungaken sedherek perantau lan kulawarga ing dusun kaliyan relawan saha pendamping resmi—ngrencangi administrasi griya sakit, nebus obat, ngantos ngancani konsultasi dokter.',
    ctaNeedHelp: 'Nyuwun Pendampingan',
    ctaBeCompanion: 'Daftar Dados Pendamping',
    navHome: 'Ngajeng',
    navRequest: 'Nyuwun Tulung',
    navExplore: 'Peta & Pados',
    navFamily: 'Pantau Kulawarga',
    navVolunteer: 'Ruang Relawan',
    navGuide: 'Panduan Perantau',
    navDonation: 'Donasi Silang',
    nonMedicalBadge: 'Pendamping Sanes Tenaga Medis',
    familyWatchLabel: 'Kulawarga Ing Kampung Ngawasi Real-Time',
  },
};

export const AVAILABLE_REGIONAL_LANGUAGES = [
  'Bahasa Indonesia',
  'Melayu Pontianak',
  'Dayak Kanayatn',
  'Madura',
  'Jawa',
  'Tionghoa / Khek',
  'Bugis',
  'Sunda',
];
