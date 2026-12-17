export type PageRoute =
  | 'home'
  | 'login'
  | 'patient-dashboard'
  | 'family'
  | 'companion-dashboard'
  | 'admin-dashboard'
  | 'request'
  | 'explore'
  | 'volunteer'
  | 'guide'
  | 'donation';

export type CityRegion = string;

export type LocationStatus = 'idle' | 'requesting' | 'granted' | 'denied' | 'unsupported';

export interface RealtimeLocation {
  lat: number;
  lng: number;
  accuracy: number;
  district: string;
  city: string;
  province: string;
  label: string;
  updatedAt: string;
}

export interface RegionSelection {
  provinceId: string;
  provinceName: string;
  regencyId: string;
  regencyName: string;
  districtId: string;
  districtName: string;
  villageId: string;
  villageName: string;
}

export interface AuthUser {
  id: string;
  name: string;
  emailOrPhone: string;
  whatsapp: string;
  role: UserRole;
  province?: string;
  city: CityRegion;
  district?: string;
  village?: string;
  originRegion: string;
  companionId?: string;
  companionTrack?: CompanionTrack;
  companionLevel?: CompanionLevel;
  passwordHash?: string;
}

export type UserRole = 'pencari' | 'pendamping' | 'keluarga' | 'admin';

export type CompanionTrack = 'relawan' | 'freelance';

export type CompanionLevel = 'Baru' | 'Terpercaya' | 'Senior';

export type InterfaceLocale = 'id' | 'melayu_ptk' | 'jawa';

export type UrgencyLevel = 'Terjadwal' | 'Hari Ini' | 'Mendesak';

export type ShiftType = 'Siang' | 'Malam';

export type RequestStatus =
  | 'Menunggu Pendamping'
  | 'Pendamping Menuju Lokasi'
  | 'Sedang Mendampingi'
  | 'Selesai';

export type ServiceId =
  | 'administrasi'
  | 'antar_jemput'
  | 'konsultasi_dokter'
  | 'tebus_obat'
  | 'rawat_inap'
  | 'antar_makanan'
  | 'penerjemah_daerah'
  | 'kabar_keluarga'
  | 'pemulihan_rumah';

export interface ServiceItem {
  id: ServiceId;
  title: string;
  shortTitle: string;
  description: string;
  scopeNotes: string;
  typicalDuration: string;
  freelanceEstimateMin: number;
  freelanceEstimateMax: number;
  requiresSeniorAtNight?: boolean;
  iconName:
    | 'FileText'
    | 'Car'
    | 'Stethoscope'
    | 'Pill'
    | 'BedDouble'
    | 'Utensils'
    | 'Languages'
    | 'MessageCircleHeart'
    | 'Home';
}

export interface Hospital {
  id: string;
  name: string;
  city: CityRegion;
  province?: string;
  type: 'RSUD' | 'RS Swasta' | 'RSIA' | 'RS Pratama' | 'RS Universitas' | 'Puskesmas';
  address: string;
  district: string;
  lat: number;
  lng: number;
  distanceKm?: number;
  source?: 'osm' | 'curated';
  igd24Jam: boolean;
  bpjsSupport: string;
  phone: string;
  notes: string;
}

export interface CompanionProfile {
  id: string;
  name: string;
  track: CompanionTrack;
  level: CompanionLevel;
  verified: boolean;
  whatsapp: string;
  verifications: {
    ktp: boolean;
    selfie: boolean;
    phone: boolean;
    communityRef: string;
  };
  languages: string[];
  province?: string;
  city: CityRegion;
  district: string;
  village?: string;
  lat: number;
  lng: number;
  distanceKm: number;
  rating: number;
  totalReviews: number;
  completedHours: number;
  completedTasks: number;
  points: number;
  hourlyRate?: number;
  bio: string;
  availability: string;
  badges: string[];
  avatarInitials: string;
  avatarTone: 'sage' | 'terracotta' | 'ochre';
}

export interface ProgressUpdate {
  id: string;
  timestamp: string;
  label: string;
  detail: string;
  locationName?: string;
  authorName: string;
}

export interface ChatMessage {
  id: string;
  senderRole: 'pendamping' | 'keluarga' | 'pasien';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface EscrowInfo {
  enabled: boolean;
  baseAmount: number;
  platformFeePercent: number;
  platformFeeAmount: number;
  totalPaid: number;
  status: 'Gratis (Relawan)' | 'Ditahan (Escrow)' | 'Dicairkan ke Pendamping' | 'Disubsidi Donasi Silang';
}

export interface TwoWayReview {
  fromPatientOrFamily?: {
    rating: number;
    comment: string;
    createdAt: string;
  };
  fromCompanion?: {
    rating: number;
    comment: string;
    createdAt: string;
  };
}

export interface CareRequest {
  id: string;
  trackingCode: string;
  ownerUserId?: string;
  serviceId: ServiceId;
  serviceTitle: string;
  orderedForOther: boolean;
  patientName: string;
  patientWhatsapp: string;
  patientOrigin: string;
  ordererName?: string;
  ordererWhatsapp?: string;
  ordererRelation?: string;
  hospitalId: string;
  hospitalName: string;
  city: CityRegion;
  customLocation?: string;
  lat: number;
  lng: number;
  scheduleDate: string;
  scheduleTime: string;
  durationHours: number;
  shift: ShiftType;
  urgency: UrgencyLevel;
  preferredTrack: CompanionTrack;
  useCrossSubsidy: boolean;
  preferredLanguages: string[];
  status: RequestStatus;
  assignedCompanionId?: string;
  assignedCompanionName?: string;
  whatsappDispatchUrl?: string;
  lastCheckIn?: {
    locationName: string;
    time: string;
    lat: number;
    lng: number;
  };
  sensitiveHealthNotes: string;
  pdpConsentGiven: boolean;
  nonMedicalAcknowledged: boolean;
  progressLogs: ProgressUpdate[];
  chatMessages: ChatMessage[];
  escrow: EscrowInfo;
  review: TwoWayReview;
  createdAt: string;
}

export interface CommunityGroup {
  id: string;
  name: string;
  originRegion: string;
  city: string;
  activeVolunteers: number;
  languages: string[];
  coordinatorName: string;
  description: string;
  verifiedPartner: boolean;
}

export interface DonationCampaign {
  id: string;
  title: string;
  beneficiarySummary: string;
  targetAmount: number;
  raisedAmount: number;
  helpedCount: number;
  urgencyTag: string;
}

export interface DonationEntry {
  id: string;
  donorName: string;
  amount: number;
  campaignId: string;
  note: string;
  timeLabel: string;
}

export interface VolunteerBadge {
  id: string;
  name: string;
  description: string;
  requirement: string;
  earned: boolean;
  tone: 'sage' | 'terracotta' | 'ochre';
}

export interface SafetyReport {
  id: string;
  targetName: string;
  category: string;
  description: string;
  actionTaken: 'Dilaporkan' | 'Diblokir & Dilaporkan';
  resolved?: boolean;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'sage' | 'terracotta' | 'ochre' | 'sos';
}
