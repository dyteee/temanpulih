import { ServiceItem } from '../types';

export const FREELANCE_RATE_PER_HOUR = 10000;

export const SERVICE_CATALOG: ServiceItem[] = [
  {
    id: 'administrasi',
    title: 'Mengurus Administrasi & Pendaftaran RS',
    shortTitle: 'Administrasi RS / BPJS',
    description:
      'Membantu antre loket pendaftaran RS, verifikasi kartu BPJS Kesehatan, pengurusan surat rujukan, hingga kelengkapan berkas asuransi.',
    scopeNotes: 'Pendamping membantu berkas & antrean, tidak menandatangani persetujuan tindakan medis.',
    typicalDuration: '1,5 – 3 jam',
    freelanceEstimateMin: 20000,
    freelanceEstimateMax: 30000,
    iconName: 'FileText',
  },
  {
    id: 'antar_jemput',
    title: 'Antar-Jemput ke RS atau Puskesmas',
    shortTitle: 'Antar-Jemput RS',
    description:
      'Mendampingi perjalanan pasien dari kos/kontrakan menuju rumah sakit atau puskesmas dan mengantar pulang dengan aman.',
    scopeNotes: 'Berangkat bersama dari titik jemput terverifikasi; bukan layanan ambulans gawat darurat.',
    typicalDuration: '1 – 2 jam',
    freelanceEstimateMin: 10000,
    freelanceEstimateMax: 20000,
    iconName: 'Car',
  },
  {
    id: 'konsultasi_dokter',
    title: 'Menemani Konsultasi & Catat Penjelasan Dokter',
    shortTitle: 'Temani Konsultasi Dokter',
    description:
      'Mendampingi di ruang tunggu hingga poli, lalu membantu mencatat arahan jadwal minum obat & kontrol ulang dari dokter untuk keluarga.',
    scopeNotes: 'Mencatat atas izin pasien; tidak memberi diagnosis atau saran medis pribadi.',
    typicalDuration: '2 – 3 jam',
    freelanceEstimateMin: 20000,
    freelanceEstimateMax: 30000,
    iconName: 'Stethoscope',
  },
  {
    id: 'tebus_obat',
    title: 'Menebus dan Mengantar Obat',
    shortTitle: 'Tebus & Antar Obat',
    description:
      'Mengantre di instalasi farmasi rumah sakit atau apotek rujukan menggunakan resep resmi, lalu mengantar obat langsung ke pasien.',
    scopeNotes: 'Struk apotek diunggah transparan di laporan progres sebelum escrow dicairkan.',
    typicalDuration: '1 – 2 jam',
    freelanceEstimateMin: 10000,
    freelanceEstimateMax: 20000,
    iconName: 'Pill',
  },
  {
    id: 'rawat_inap',
    title: 'Menjaga atau Menemani Rawat Inap (Siang / Malam)',
    shortTitle: 'Jaga Rawat Inap',
    description:
      'Berjaga di ruang rawat inap, membantu memanggil perawat bila perlu, mengambilkan air hangat, dan mengirim kabar berkala ke keluarga.',
    scopeNotes: 'Khusus shift malam hanya terbuka untuk pendamping terverifikasi level Senior.',
    typicalDuration: '4 – 8 jam / shift',
    freelanceEstimateMin: 40000,
    freelanceEstimateMax: 80000,
    requiresSeniorAtNight: true,
    iconName: 'BedDouble',
  },
  {
    id: 'antar_makanan',
    title: 'Mengantar Makanan dan Kebutuhan Harian',
    shortTitle: 'Antar Makan & Kebutuhan',
    description:
      'Membelikan bubur, lauk ramah lambung, tisu, air mineral, atau perlengkapan mandi saat pasien tidak kuat keluar kamar kos atau bangsal.',
    scopeNotes: 'Mengikuti pantangan makan dari pasien/dokter dengan nota belanja transparan.',
    typicalDuration: '45 – 90 menit',
    freelanceEstimateMin: 10000,
    freelanceEstimateMax: 20000,
    iconName: 'Utensils',
  },
  {
    id: 'penerjemah_daerah',
    title: 'Menjadi Penerjemah Bahasa Daerah',
    shortTitle: 'Penerjemah Bahasa Daerah',
    description:
      'Menjembatani komunikasi pasien lansia atau perantau yang lebih nyaman berbahasa daerah (Melayu, Dayak, Madura, Jawa, Bugis, Khek) dengan petugas RS.',
    scopeNotes: 'Menerjemahkan secara netral dan akurat sesuai ucapan pasien dan tenaga medis.',
    typicalDuration: '1,5 – 3 jam',
    freelanceEstimateMin: 20000,
    freelanceEstimateMax: 30000,
    iconName: 'Languages',
  },
  {
    id: 'kabar_keluarga',
    title: 'Memberi Kabar Berkala ke Keluarga',
    shortTitle: 'Kabar Berkala Keluarga',
    description:
      'Mengirim ringkasan kondisi non-medis, nomor antrean, foto resep/nota, dan jadwal kontrol langsung ke dashboard keluarga di kampung.',
    scopeNotes: 'Selalu meminta persetujuan UU PDP pasien sebelum membagikan ringkasan ke keluarga.',
    typicalDuration: 'Terintegrasi / Harian',
    freelanceEstimateMin: 10000,
    freelanceEstimateMax: 20000,
    iconName: 'MessageCircleHeart',
  },
  {
    id: 'pemulihan_rumah',
    title: 'Menemani di Rumah / Kos Selama Pemulihan',
    shortTitle: 'Temani Pemulihan di Kos',
    description:
      'Menemani pasca pulang dari RS di rumah kontrakan atau kos, memastikan pasien makan teratur, mengingatkan jadwal kontrol, dan menemani mengobrol.',
    scopeNotes: 'Pendampingan sosial dan logistik ringan; bukan perawat medis rumahan.',
    typicalDuration: '2 – 4 jam',
    freelanceEstimateMin: 20000,
    freelanceEstimateMax: 40000,
    iconName: 'Home',
  },
];
