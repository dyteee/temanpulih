import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  AuthUser,
  CareRequest,
  CityRegion,
  CommunityGroup,
  CompanionLevel,
  CompanionProfile,
  CompanionTrack,
  DonationCampaign,
  DonationEntry,
  Hospital,
  InterfaceLocale,
  LocationStatus,
  PageRoute,
  RealtimeLocation,
  RequestStatus,
  SafetyReport,
  ServiceId,
  ShiftType,
  ToastMessage,
  UrgencyLevel,
  UserRole,
} from '../types';
import {
  SEED_CAMPAIGNS,
  SEED_COMMUNITIES,
  SEED_COMPANIONS,
  SEED_DONATIONS,
  SEED_REQUESTS,
} from '../data/seedData';
import { TEST_ACCOUNTS, TEST_COMPANION_PROFILE } from '../data/testAccounts';
import { ALL_HOSPITALS } from '../data/hospitals';
import { FREELANCE_RATE_PER_HOUR, SERVICE_CATALOG } from '../data/services';
import { buildCompanionWhatsappUrl, normalizeWhatsappNumber } from '../utils/whatsapp';
import { hashPassword } from '../utils/security';
import {
  fetchNearbyIndonesiaHospitals,
  haversineKm,
  reverseGeocodeIndonesia,
  searchIndonesiaHospitals,
} from '../utils/geo';

interface NewRequestPayload {
  serviceId: ServiceId;
  orderedForOther: boolean;
  patientName: string;
  patientWhatsapp: string;
  patientOrigin: string;
  ordererName?: string;
  ordererWhatsapp?: string;
  ordererRelation?: string;
  hospitalId: string;
  customLocation?: string;
  scheduleDate: string;
  scheduleTime: string;
  durationHours: number;
  shift: ShiftType;
  urgency: UrgencyLevel;
  preferredTrack: CompanionTrack;
  useCrossSubsidy: boolean;
  preferredLanguages: string[];
  sensitiveHealthNotes: string;
  pdpConsentGiven: boolean;
  nonMedicalAcknowledged: boolean;
  selectedCompanionId?: string;
}

interface CompanionVerificationPayload {
  name: string;
  whatsapp: string;
  track: CompanionTrack;
  province?: string;
  city?: CityRegion;
  district: string;
  village?: string;
  languages: string[];
  communityRef: string;
  bio: string;
  hourlyRate?: number;
}

interface AppContextValue {
  route: PageRoute;
  navigate: (next: PageRoute) => void;
  currentUser: AuthUser | null;
  preselectedLoginRole: UserRole;
  setPreselectedLoginRole: (r: UserRole) => void;
  loginWithCredentials: (emailOrPhone: string, password: string, selectedRole: UserRole) => boolean;
  registerAccount: (payload: {
    name: string;
    emailOrPhone: string;
    whatsapp: string;
    password: string;
    role: UserRole;
    province?: string;
    city: CityRegion;
    district?: string;
    village?: string;
    originRegion: string;
    track?: CompanionTrack;
  }) => void;
  logout: () => void;
  goToMyDashboard: () => void;
  preselectedServiceId: ServiceId;
  setPreselectedServiceId: (id: ServiceId) => void;
  preselectedHospitalId: string;
  setPreselectedHospitalId: (id: string) => void;
  preselectedCompanionId: string | null;
  setPreselectedCompanionId: (id: string | null) => void;
  isCompanionBusy: (companionId: string) => boolean;
  locale: InterfaceLocale;
  setLocale: (loc: InterfaceLocale) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  activeCompanionLevel: CompanionLevel;
  setActiveCompanionLevel: (lvl: CompanionLevel) => void;
  activeCompanionVerified: boolean;
  locationStatus: LocationStatus;
  userLocation: RealtimeLocation | null;
  locationError: string | null;
  hospitalsLoading: boolean;
  requestRealtimeLocation: () => void;
  useFallbackLocation: (preset?: {
    lat: number;
    lng: number;
    district: string;
    city: string;
    province: string;
  }) => void;
  manualRefreshLocation: () => void;
  refreshNearbyHospitals: () => Promise<void>;
  searchNationwideHospitals: (query: string) => Promise<Hospital[]>;
  canInstallNative: boolean;
  installModalOpen: boolean;
  setInstallModalOpen: (open: boolean) => void;
  triggerNativeInstall: () => Promise<void>;
  hospitals: Hospital[];
  companions: CompanionProfile[];
  requests: CareRequest[];
  communities: CommunityGroup[];
  campaigns: DonationCampaign[];
  donations: DonationEntry[];
  safetyReports: SafetyReport[];
  activeWorkspaceRequestId: string | null;
  openWorkspace: (requestId: string) => void;
  closeWorkspace: () => void;
  sosModalOpen: boolean;
  setSosModalOpen: (open: boolean) => void;
  sosActive: boolean;
  triggerSos: (note: string) => void;
  clearSos: () => void;
  verifyModalOpen: boolean;
  setVerifyModalOpen: (open: boolean) => void;
  certificateModalOpen: boolean;
  setCertificateModalOpen: (open: boolean) => void;
  helpGuideOpen: boolean;
  setHelpGuideOpen: (open: boolean) => void;
  selectedSubscriptionPlanId: string | null;
  selectSubscriptionPlan: (planId: string, planName: string) => void;
  toasts: ToastMessage[];
  pushToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
  createCareRequest: (payload: NewRequestPayload) => CareRequest;
  claimRequestAsCompanion: (requestId: string, companionId?: string) => boolean;
  addProgressUpdate: (requestId: string, label: string, detail: string, locationName?: string) => void;
  sendChatMessage: (
    requestId: string,
    text: string,
    senderRole: 'pendamping' | 'keluarga' | 'pasien',
    senderName: string
  ) => void;
  completeAndReleaseEscrow: (requestId: string) => void;
  submitTwoWayReview: (
    requestId: string,
    side: 'fromPatientOrFamily' | 'fromCompanion',
    rating: number,
    comment: string
  ) => void;
  donateToCampaign: (campaignId: string, amount: number, donorName: string, note: string) => void;
  registerCommunityGroup: (group: Omit<CommunityGroup, 'id' | 'verifiedPartner'>) => void;
  submitCompanionVerification: (payload: CompanionVerificationPayload) => void;
  submitSafetyReport: (
    targetName: string,
    category: string,
    description: string,
    blockAccount: boolean
  ) => void;
  adminAssignCompanion: (requestId: string, companionId: string) => void;
  adminUpdateRequestStatus: (requestId: string, status: RequestStatus) => void;
  adminDeleteRequest: (requestId: string) => void;
  adminUpdateCompanion: (
    companionId: string,
    patch: { verified?: boolean; level?: CompanionLevel; track?: CompanionTrack }
  ) => void;
  adminDeleteCompanion: (companionId: string) => void;
  adminAddHospital: (payload: Omit<Hospital, 'id'>) => void;
  adminDeleteHospital: (hospitalId: string) => void;
  adminAddCampaign: (
    payload: Omit<DonationCampaign, 'id' | 'raisedAmount' | 'helpedCount'>
  ) => void;
  adminDeleteCampaign: (campaignId: string) => void;
  adminToggleCommunityVerify: (communityId: string) => void;
  adminDeleteCommunity: (communityId: string) => void;
  adminResolveSafetyReport: (reportId: string) => void;
  clearLocalData: () => void;
}

const STORAGE_KEY = 'teman_pulih_state_prod_v1';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'login',
  'patient-dashboard',
  'family',
  'companion-dashboard',
  'admin-dashboard',
  'request',
  'explore',
  'volunteer',
  'guide',
  'donation',
];

function parseHashToRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  if (!raw || raw === '') return 'home';
  const mapped: Record<string, PageRoute> = {
    home: 'home',
    login: 'login',
    masuk: 'login',
    'dashboard-pasien': 'patient-dashboard',
    'patient-dashboard': 'patient-dashboard',
    'dashboard-keluarga': 'family',
    'pantau-keluarga': 'family',
    family: 'family',
    'dashboard-pendamping': 'companion-dashboard',
    'companion-dashboard': 'companion-dashboard',
    'dashboard-admin': 'admin-dashboard',
    'admin-dashboard': 'admin-dashboard',
    admin: 'admin-dashboard',
    'minta-bantuan': 'request',
    request: 'request',
    'peta-pendamping': 'explore',
    explore: 'explore',
    relawan: 'volunteer',
    volunteer: 'volunteer',
    'panduan-perantau': 'guide',
    guide: 'guide',
    donasi: 'donation',
    donation: 'donation',
  };
  return mapped[raw] ?? 'home';
}

function routeToHash(route: PageRoute): string {
  const map: Record<PageRoute, string> = {
    home: '#/',
    login: '#/login',
    'patient-dashboard': '#/dashboard-pasien',
    family: '#/dashboard-keluarga',
    'companion-dashboard': '#/dashboard-pendamping',
    'admin-dashboard': '#/dashboard-admin',
    request: '#/minta-bantuan',
    explore: '#/peta-pendamping',
    volunteer: '#/relawan',
    guide: '#/panduan-perantau',
    donation: '#/donasi',
  };
  return map[route];
}

function dashboardForRole(role: UserRole): PageRoute {
  if (role === 'pencari') return 'patient-dashboard';
  if (role === 'keluarga') return 'family';
  if (role === 'admin') return 'admin-dashboard';
  return 'companion-dashboard';
}

function formatNowWIB(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}.${mm} WIB`;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

interface PersistedSlice {
  currentUser: AuthUser | null;
  registeredUsers: AuthUser[];
  locale: InterfaceLocale;
  role: UserRole;
  activeCompanionLevel: CompanionLevel;
  activeCompanionVerified: boolean;
  hospitals: Hospital[];
  companions: CompanionProfile[];
  requests: CareRequest[];
  communities: CommunityGroup[];
  campaigns: DonationCampaign[];
  donations: DonationEntry[];
  safetyReports: SafetyReport[];
  selectedSubscriptionPlanId: string | null;
}

function ensureTestCompanion(list: CompanionProfile[]): CompanionProfile[] {
  if (list.some((c) => c.id === TEST_COMPANION_PROFILE.id)) {
    return list.map((c) =>
      c.id === TEST_COMPANION_PROFILE.id
        ? {
            ...c,
            name: TEST_COMPANION_PROFILE.name,
            avatarInitials: TEST_COMPANION_PROFILE.avatarInitials,
          }
        : c
    );
  }
  return [...list, TEST_COMPANION_PROFILE];
}

function refreshTestUser(user: AuthUser | null): AuthUser | null {
  if (!user) return null;
  const testEntry = TEST_ACCOUNTS.find((entry) => entry.user.id === user.id);
  return testEntry ? { ...user, name: testEntry.user.name } : user;
}

function loadInitialSlice(): PersistedSlice {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedSlice>;
      return {
        currentUser: refreshTestUser(parsed.currentUser ?? null),
        registeredUsers: parsed.registeredUsers ?? [],
        locale: parsed.locale ?? 'id',
        role: parsed.role ?? 'keluarga',
        activeCompanionLevel: parsed.activeCompanionLevel ?? 'Senior',
        activeCompanionVerified: parsed.activeCompanionVerified ?? true,
        hospitals: parsed.hospitals?.length ? parsed.hospitals : ALL_HOSPITALS,
        companions: ensureTestCompanion(
          parsed.companions?.length ? parsed.companions : SEED_COMPANIONS
        ),
        requests: parsed.requests?.length ? parsed.requests : SEED_REQUESTS,
        communities: parsed.communities?.length ? parsed.communities : SEED_COMMUNITIES,
        campaigns: parsed.campaigns?.length ? parsed.campaigns : SEED_CAMPAIGNS,
        donations: parsed.donations?.length ? parsed.donations : SEED_DONATIONS,
        safetyReports: parsed.safetyReports ?? [],
        selectedSubscriptionPlanId: parsed.selectedSubscriptionPlanId ?? null,
      };
    }
  } catch {
  }
  return {
    currentUser: null,
    registeredUsers: [],
    locale: 'id',
    role: 'keluarga',
    activeCompanionLevel: 'Senior',
    activeCompanionVerified: true,
    hospitals: ALL_HOSPITALS,
    companions: ensureTestCompanion(SEED_COMPANIONS),
    requests: SEED_REQUESTS,
    communities: SEED_COMMUNITIES,
    campaigns: SEED_CAMPAIGNS,
    donations: SEED_DONATIONS,
    safetyReports: [],
    selectedSubscriptionPlanId: null,
  };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = loadInitialSlice();

  const [route, setRoute] = useState<PageRoute>(() => parseHashToRoute());
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(initial.currentUser);
  const [registeredUsers, setRegisteredUsers] = useState<AuthUser[]>(initial.registeredUsers);
  const [preselectedLoginRole, setPreselectedLoginRole] = useState<UserRole>('pencari');
  const [preselectedServiceId, setPreselectedServiceId] = useState<ServiceId>('konsultasi_dokter');
  const [preselectedHospitalId, setPreselectedHospitalId] = useState<string>('rsud-agoesdjam');
  const [preselectedCompanionId, setPreselectedCompanionId] = useState<string | null>(null);
  const [locale, setLocale] = useState<InterfaceLocale>(initial.locale);
  const [role, setRole] = useState<UserRole>(initial.role);
  const [activeCompanionLevel, setActiveCompanionLevel] = useState<CompanionLevel>(
    initial.activeCompanionLevel
  );
  const [activeCompanionVerified, setActiveCompanionVerified] = useState<boolean>(
    initial.activeCompanionVerified
  );
  const [hospitals, setHospitals] = useState<Hospital[]>(initial.hospitals);
  const [companions, setCompanions] = useState<CompanionProfile[]>(initial.companions);
  const [requests, setRequests] = useState<CareRequest[]>(initial.requests);
  const [communities, setCommunities] = useState<CommunityGroup[]>(initial.communities);
  const [campaigns, setCampaigns] = useState<DonationCampaign[]>(initial.campaigns);
  const [donations, setDonations] = useState<DonationEntry[]>(initial.donations);
  const [safetyReports, setSafetyReports] = useState<SafetyReport[]>(initial.safetyReports);
  const [selectedSubscriptionPlanId, setSelectedSubscriptionPlanId] = useState<string | null>(
    initial.selectedSubscriptionPlanId
  );

  const [activeWorkspaceRequestId, setActiveWorkspaceRequestId] = useState<string | null>(null);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);
  const [helpGuideOpen, setHelpGuideOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<{
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
  } | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const STABLE_LOC_KEY = 'teman_pulih_stable_loc';
  const loadStableLoc = (): RealtimeLocation | null => {
    try {
      const raw = sessionStorage.getItem(STABLE_LOC_KEY);
      return raw ? (JSON.parse(raw) as RealtimeLocation) : null;
    } catch {
      return null;
    }
  };

  const initialStableLoc = loadStableLoc();
  const [locationStatus, setLocationStatus] = useState<LocationStatus>(
    initialStableLoc ? 'granted' : 'idle'
  );
  const [userLocation, setUserLocation] = useState<RealtimeLocation | null>(initialStableLoc);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [hospitalsLoading, setHospitalsLoading] = useState(false);
  const watchIdRef = useRef<number | null>(null);
  const lastFetchedCoordsRef = useRef<{ lat: number; lng: number } | null>(
    initialStableLoc ? { lat: initialStableLoc.lat, lng: initialStableLoc.lng } : null
  );
  const lockedLocationRef = useRef<RealtimeLocation | null>(initialStableLoc);
  const bestAccuracyRef = useRef<number>(initialStableLoc?.accuracy ?? Infinity);

  const syncLocationData = async (
    lat: number,
    lng: number,
    accuracy: number,
    forceAccept = false
  ) => {
    if (!forceAccept && lockedLocationRef.current) {
      const jumpKm = haversineKm(
        lockedLocationRef.current.lat,
        lockedLocationRef.current.lng,
        lat,
        lng
      );
      if (accuracy > 3000 && bestAccuracyRef.current < accuracy) {
        return;
      }
      if (jumpKm > 25 && accuracy > 300) {
        return;
      }
    }

    if (accuracy < bestAccuracyRef.current || forceAccept) {
      bestAccuracyRef.current = accuracy;
    }

    const movedKm = lastFetchedCoordsRef.current
      ? haversineKm(lastFetchedCoordsRef.current.lat, lastFetchedCoordsRef.current.lng, lat, lng)
      : 999;

    const nowTime = formatNowWIB();
    const provisional: RealtimeLocation = {
      lat,
      lng,
      accuracy,
      district: lockedLocationRef.current?.district ?? 'Mendeteksi wilayah...',
      city: lockedLocationRef.current?.city ?? 'Indonesia',
      province: lockedLocationRef.current?.province ?? 'Indonesia',
      label: lockedLocationRef.current?.label ?? `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      updatedAt: nowTime,
    };
    setUserLocation(provisional);

    if (!forceAccept && movedKm < 0.8 && lockedLocationRef.current) return;
    lastFetchedCoordsRef.current = { lat, lng };
    setHospitalsLoading(true);

    const geo = await reverseGeocodeIndonesia(lat, lng);
    const confirmedLoc: RealtimeLocation = {
      lat,
      lng,
      accuracy,
      district: geo.district,
      city: geo.city,
      province: geo.province,
      label: geo.label,
      updatedAt: formatNowWIB(),
    };
    lockedLocationRef.current = confirmedLoc;
    setUserLocation(confirmedLoc);
    try {
      sessionStorage.setItem(STABLE_LOC_KEY, JSON.stringify(confirmedLoc));
    } catch {
    }

    const nearbyHospitals = await fetchNearbyIndonesiaHospitals(
      lat,
      lng,
      ALL_HOSPITALS,
      geo.city,
      geo.province
    );
    setHospitals(nearbyHospitals);
    if (nearbyHospitals[0]) {
      setPreselectedHospitalId(nearbyHospitals[0].id);
    }

    setCompanions((prev) =>
      prev
        .map((c) => ({
          ...c,
          distanceKm: haversineKm(lat, lng, c.lat, c.lng),
        }))
        .sort((a, b) => a.distanceKm - b.distanceKm)
    );

    setHospitalsLoading(false);
  };

  const requestRealtimeLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocationStatus('unsupported');
      setLocationError('Perangkat atau browser ini tidak mendukung GPS real-time.');
      return;
    }

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    setLocationStatus('requesting');
    setLocationError(null);

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setLocationStatus('granted');
        setLocationError(null);
        void syncLocationData(
          pos.coords.latitude,
          pos.coords.longitude,
          pos.coords.accuracy
        );
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setLocationStatus('denied');
          setLocationError(
            'Izin lokasi ditolak. Aktifkan izin Lokasi/GPS di pengaturan browser Anda agar dapat mencari atau menjadi pendamping.'
          );
        } else {
          setLocationStatus('denied');
          setLocationError(
            'Gagal mendapatkan sinyal GPS real-time. Pastikan GPS perangkat aktif dan coba lagi.'
          );
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 15000,
      }
    );
  };

  const useFallbackLocation = (preset?: {
    lat: number;
    lng: number;
    district: string;
    city: string;
    province: string;
  }) => {
    if (watchIdRef.current !== null && 'geolocation' in navigator) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    const chosen = preset ?? {
      lat: -0.0263,
      lng: 109.3425,
      district: 'Pontianak Tenggara',
      city: 'Kota Pontianak',
      province: 'Kalimantan Barat',
    };

    const confirmedLoc: RealtimeLocation = {
      lat: chosen.lat,
      lng: chosen.lng,
      accuracy: 100,
      district: chosen.district,
      city: chosen.city,
      province: chosen.province,
      label: `${chosen.district}, ${chosen.city}, ${chosen.province}`,
      updatedAt: formatNowWIB(),
    };

    lockedLocationRef.current = confirmedLoc;
    bestAccuracyRef.current = 100;
    lastFetchedCoordsRef.current = { lat: chosen.lat, lng: chosen.lng };
    setLocationStatus('granted');
    setLocationError(null);
    setUserLocation(confirmedLoc);

    try {
      sessionStorage.setItem(STABLE_LOC_KEY, JSON.stringify(confirmedLoc));
    } catch {
    }

    setCompanions((prev) =>
      prev
        .map((c) => ({
          ...c,
          distanceKm: haversineKm(chosen.lat, chosen.lng, c.lat, c.lng),
        }))
        .sort((a, b) => a.distanceKm - b.distanceKm)
    );

    void (async () => {
      setHospitalsLoading(true);
      try {
        const nearby = await fetchNearbyIndonesiaHospitals(
          chosen.lat,
          chosen.lng,
          ALL_HOSPITALS,
          chosen.city,
          chosen.province
        );
        setHospitals(nearby);
        if (nearby[0]) {
          setPreselectedHospitalId(nearby[0].id);
        }
      } finally {
        setHospitalsLoading(false);
      }
    })();

    pushToast(
      'Lokasi Uji Coba Aktif',
      `Menggunakan wilayah ${chosen.city}, ${chosen.province}. Anda tetap bisa beralih ke GPS kapan saja.`,
      'sage'
    );
  };

  const manualRefreshLocation = () => {
    if (!('geolocation' in navigator)) return;
    bestAccuracyRef.current = Infinity;
    lastFetchedCoordsRef.current = null;
    lockedLocationRef.current = null;
    setHospitalsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationStatus('granted');
        void syncLocationData(
          pos.coords.latitude,
          pos.coords.longitude,
          pos.coords.accuracy,
          true
        );
        pushToast('Lokasi GPS Diperbarui', 'Daftar rumah sakit disesuaikan dengan posisi terbaru.', 'sage');
      },
      () => {
        setHospitalsLoading(false);
        requestRealtimeLocation();
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
    );
  };

  const refreshNearbyHospitals = async () => {
    if (!userLocation) {
      requestRealtimeLocation();
      return;
    }
    lastFetchedCoordsRef.current = null;
    await syncLocationData(userLocation.lat, userLocation.lng, userLocation.accuracy, true);
    pushToast(
      'Daftar RS Diperbarui',
      `Menampilkan rumah sakit terdekat di sekitar ${userLocation.city}.`,
      'sage'
    );
  };

  const searchNationwideHospitals = async (query: string): Promise<Hospital[]> => {
    return searchIndonesiaHospitals(query, userLocation?.lat, userLocation?.lng);
  };

  const triggerNativeInstall = async () => {
    if (!deferredInstallPrompt) {
      setInstallModalOpen(true);
      return;
    }
    await deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredInstallPrompt(null);
      setInstallModalOpen(false);
      pushToast('Aplikasi Teman Pulih Terpasang', 'Anda dapat membukanya langsung dari layar utama.', 'sage');
    }
  };

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(
        e as unknown as {
          prompt: () => Promise<void>;
          userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
        }
      );
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);

    if ('permissions' in navigator && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((perm) => {
          if (perm.state === 'granted') {
            requestRealtimeLocation();
          }
        })
        .catch(() => undefined);
    }
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      if (watchIdRef.current !== null && 'geolocation' in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToRoute();
      if (VALID_ROUTES.includes(next)) {
        setRoute(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const payload: PersistedSlice = {
      currentUser,
      registeredUsers,
      locale,
      role,
      activeCompanionLevel,
      activeCompanionVerified,
      hospitals,
      companions,
      requests,
      communities,
      campaigns,
      donations,
      safetyReports,
      selectedSubscriptionPlanId,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
    }
  }, [
    currentUser,
    registeredUsers,
    locale,
    role,
    activeCompanionLevel,
    activeCompanionVerified,
    hospitals,
    companions,
    requests,
    communities,
    campaigns,
    donations,
    safetyReports,
    selectedSubscriptionPlanId,
  ]);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.location.hash = routeToHash(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loginWithCredentials = (
    emailOrPhone: string,
    password: string,
    selectedRole: UserRole
  ): boolean => {
    const cleanContact = emailOrPhone.trim();
    if (!cleanContact) return false;
    const normalizedInput = normalizeWhatsappNumber(cleanContact);
    const matchedRegistered = registeredUsers.find(
      (u) =>
        u.role === selectedRole &&
        (u.emailOrPhone.toLowerCase() === cleanContact.toLowerCase() ||
          (normalizedInput && u.whatsapp === normalizedInput))
    );

    let user: AuthUser | undefined = matchedRegistered;

    if (matchedRegistered) {
      const cleanPassword = password.trim();
      if (matchedRegistered.passwordHash) {
        const expectedHash = hashPassword(cleanPassword, matchedRegistered.emailOrPhone);
        if (expectedHash !== matchedRegistered.passwordHash) {
          pushToast('Kata Sandi Salah', 'Periksa kembali kata sandi akun Anda.', 'terracotta');
          return false;
        }
      } else if (cleanPassword.length < 6) {
        pushToast('Kata Sandi Salah', 'Periksa kembali kata sandi akun Anda.', 'terracotta');
        return false;
      }
    }

    if (!user) {
      const matchedTest = TEST_ACCOUNTS.find(
        (entry) =>
          entry.user.role === selectedRole &&
          (entry.user.emailOrPhone.toLowerCase() === cleanContact.toLowerCase() ||
            (normalizedInput && entry.user.whatsapp === normalizedInput))
      );

      if (matchedTest) {
        if (password.trim() !== matchedTest.password) {
          pushToast('Kata Sandi Salah', 'Periksa kembali kata sandi akun Anda.', 'terracotta');
          return false;
        }
        user =
          selectedRole === 'admin'
            ? { ...matchedTest.user, city: userLocation?.city || matchedTest.user.city }
            : matchedTest.user;
      }
    }

    if (!user) {
      if (selectedRole === 'admin') {
        pushToast(
          'Akses Ditolak',
          'Email atau kata sandi petugas tidak valid.',
          'terracotta'
        );
      } else {
        pushToast(
          'Akun Belum Terdaftar',
          'Silakan pilih tab "Daftar Baru" untuk mendaftarkan akun Anda terlebih dahulu.',
          'terracotta'
        );
      }
      return false;
    }

    setCurrentUser(user);
    setRole(user.role);
    if (user.companionLevel) {
      setActiveCompanionLevel(user.companionLevel);
    }
    pushToast(`Selamat datang, ${user.name}`, 'Anda diarahkan ke dashboard khusus peran Anda.', 'sage');
    navigate(dashboardForRole(user.role));
    return true;
  };

  const registerAccount = (payload: {
    name: string;
    emailOrPhone: string;
    whatsapp: string;
    password: string;
    role: UserRole;
    province?: string;
    city: CityRegion;
    district?: string;
    village?: string;
    originRegion: string;
    track?: CompanionTrack;
  }) => {
    if (payload.role === 'admin') {
      pushToast(
        'Akses Ditolak',
        'Akun petugas tidak dapat didaftarkan melalui halaman publik.',
        'terracotta'
      );
      return;
    }
    const cleanPassword = payload.password.trim();
    if (cleanPassword.length < 6) {
      pushToast('Kata Sandi Terlalu Pendek', 'Kata sandi minimal 6 karakter.', 'terracotta');
      return;
    }
    const cleanContact = payload.emailOrPhone.trim();
    const normalizedWa = normalizeWhatsappNumber(payload.whatsapp || cleanContact);
    const duplicateExists =
      registeredUsers.some(
        (u) =>
          u.role === payload.role &&
          (u.emailOrPhone.toLowerCase() === cleanContact.toLowerCase() ||
            (normalizedWa && u.whatsapp === normalizedWa))
      ) ||
      TEST_ACCOUNTS.some(
        (entry) =>
          entry.user.role === payload.role &&
          (entry.user.emailOrPhone.toLowerCase() === cleanContact.toLowerCase() ||
            (normalizedWa && entry.user.whatsapp === normalizedWa))
      );
    if (duplicateExists) {
      pushToast(
        'Akun Sudah Terdaftar',
        'Email atau nomor HP ini sudah terdaftar pada peran tersebut. Silakan masuk.',
        'terracotta'
      );
      return;
    }
    const cleanName = payload.name.trim();
    const resolvedProvince = payload.province || userLocation?.province || 'Indonesia';
    const resolvedCity = payload.city || userLocation?.city || 'Indonesia';
    const resolvedDistrict = payload.district || userLocation?.district || resolvedCity;
    const resolvedVillage = payload.village || '';
    let companionId: string | undefined;

    if (payload.role === 'pendamping') {
      companionId = `comp-${Date.now()}`;
      const track: CompanionTrack = payload.track ?? 'relawan';
      const initials = cleanName
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() || '')
        .join('');
      const compLat = userLocation?.lat ?? (resolvedCity === 'Ketapang' ? -1.836 : -0.047);
      const compLng = userLocation?.lng ?? (resolvedCity === 'Ketapang' ? 109.974 : 109.342);

      const newComp: CompanionProfile = {
        id: companionId,
        name: cleanName,
        track,
        level: 'Baru',
        verified: true,
        whatsapp: normalizedWa,
        verifications: {
          ktp: true,
          selfie: true,
          phone: true,
          communityRef: `Pendamping Terdaftar (${resolvedCity})`,
        },
        languages: ['Bahasa Indonesia'],
        province: resolvedProvince,
        city: resolvedCity,
        district: resolvedDistrict,
        village: resolvedVillage || undefined,
        lat: compLat,
        lng: compLng,
        distanceKm: 0.2,
        rating: 5.0,
        totalReviews: 0,
        completedHours: 0,
        completedTasks: 0,
        points: 50,
        hourlyRate: track === 'freelance' ? FREELANCE_RATE_PER_HOUR : undefined,
        bio: `Pendamping ${track === 'relawan' ? 'Relawan Gratis' : 'Freelance Rp 10.000/jam'} di ${resolvedVillage ? `${resolvedVillage}, ` : ''}${resolvedDistrict}, ${resolvedCity}. Siap membantu pasien dengan amanah.`,
        availability: 'Aktif · Tersedia Sekarang',
        badges: ['Sahabat Pulih'],
        avatarInitials: initials || 'TP',
        avatarTone: track === 'relawan' ? 'sage' : 'terracotta',
      };
      setCompanions((prev) => [newComp, ...prev]);
    }

    const newUser: AuthUser = {
      id: `user-${Date.now()}`,
      name: cleanName,
      emailOrPhone: payload.emailOrPhone.trim(),
      whatsapp: normalizedWa,
      role: payload.role,
      province: resolvedProvince,
      city: resolvedCity,
      district: resolvedDistrict,
      village: resolvedVillage || undefined,
      originRegion: payload.originRegion.trim() || `${resolvedDistrict}, ${resolvedCity}`,
      companionId,
      companionTrack: payload.role === 'pendamping' ? payload.track ?? 'relawan' : undefined,
      companionLevel: payload.role === 'pendamping' ? 'Baru' : undefined,
      passwordHash: hashPassword(cleanPassword, cleanContact),
    };
    setRegisteredUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    setRole(newUser.role);
    if (newUser.role === 'pendamping') {
      setActiveCompanionVerified(true);
      setActiveCompanionLevel('Baru');
    }
    pushToast(
      `Akun ${newUser.name} Berhasil Dibuat`,
      payload.role === 'pendamping'
        ? 'Profil pendamping Anda sudah aktif dan langsung muncul di daftar pilihan pasien.'
        : `Dashboard ${newUser.role === 'pencari' ? 'Pasien' : 'Keluarga'} siap digunakan.`,
      'sage'
    );
    navigate(dashboardForRole(newUser.role));
  };

  const logout = () => {
    setCurrentUser(null);
    pushToast('Berhasil Keluar', 'Anda dapat masuk kembali dengan peran berbeda kapan saja.', 'sage');
    navigate('login');
  };

  const goToMyDashboard = () => {
    if (!currentUser) {
      navigate('login');
      return;
    }
    navigate(dashboardForRole(currentUser.role));
  };

  const pushToast = (
    title: string,
    description?: string,
    variant: ToastMessage['variant'] = 'sage'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const openWorkspace = (requestId: string) => {
    setActiveWorkspaceRequestId(requestId);
  };

  const closeWorkspace = () => {
    setActiveWorkspaceRequestId(null);
  };

  const triggerSos = (note: string) => {
    setSosActive(true);
    pushToast(
      'Sinyal Darurat SOS Terkirim',
      `Lokasi terakhir dibagikan ke tim keamanan Teman Pulih & kontak keluarga. Catatan: ${note || 'Butuh bantuan segera'}`,
      'sos'
    );
  };

  const clearSos = () => {
    setSosActive(false);
    pushToast('Status SOS Dinonaktifkan', 'Situasi telah ditandai aman.', 'sage');
  };

  const isCompanionBusy = (companionId: string): boolean => {
    return requests.some(
      (r) => r.assignedCompanionId === companionId && r.status !== 'Selesai'
    );
  };

  const createCareRequest = (payload: NewRequestPayload): CareRequest => {
    const service = SERVICE_CATALOG.find((s) => s.id === payload.serviceId) ?? SERVICE_CATALOG[0];
    const hospital =
      hospitals.find((h) => h.id === payload.hospitalId) ?? hospitals[0];
    const codeNum = Math.floor(1000 + Math.random() * 8999);
    const prefix = hospital.city === 'Ketapang' ? 'TP-KTP' : 'TP-PTK';
    const trackingCode = `${prefix}-${codeNum}`;

    const durationHours = Math.max(1, payload.durationHours || 2);
    let chosenCompanion = payload.selectedCompanionId
      ? companions.find((c) => c.id === payload.selectedCompanionId)
      : undefined;

    if (chosenCompanion && isCompanionBusy(chosenCompanion.id)) {
      pushToast(
        `${chosenCompanion.name} Sedang Mendampingi`,
        'Pendamping tersebut sedang menangani pasien lain dan tidak bisa dipilih hingga selesai.',
        'terracotta'
      );
      chosenCompanion = undefined;
    }

    if (
      chosenCompanion &&
      service.id === 'rawat_inap' &&
      payload.shift === 'Malam' &&
      chosenCompanion.level !== 'Senior'
    ) {
      pushToast(
        'Khusus Level Senior',
        `${chosenCompanion.name} berlevel ${chosenCompanion.level}. Shift rawat inap malam hanya untuk level Senior.`,
        'terracotta'
      );
      chosenCompanion = undefined;
    }

    const effectiveTrack = chosenCompanion ? chosenCompanion.track : payload.preferredTrack;
    const isFreelance = effectiveTrack === 'freelance' && !payload.useCrossSubsidy;
    const baseAmount = isFreelance ? durationHours * FREELANCE_RATE_PER_HOUR : 0;
    const feePercent = isFreelance ? 7 : 0;
    const feeAmount = isFreelance ? Math.round((baseAmount * feePercent) / 100) : 0;

    const newReq: CareRequest = {
      id: `req-${Date.now()}`,
      trackingCode,
      ownerUserId: currentUser?.id,
      serviceId: service.id,
      serviceTitle: service.title,
      orderedForOther: payload.orderedForOther,
      patientName: payload.patientName,
      patientWhatsapp: normalizeWhatsappNumber(payload.patientWhatsapp),
      patientOrigin: payload.patientOrigin,
      ordererName: payload.ordererName,
      ordererWhatsapp: payload.ordererWhatsapp
        ? normalizeWhatsappNumber(payload.ordererWhatsapp)
        : undefined,
      ordererRelation: payload.ordererRelation,
      hospitalId: hospital.id,
      hospitalName: hospital.name,
      city: hospital.city,
      customLocation: payload.customLocation,
      lat: hospital.lat,
      lng: hospital.lng,
      scheduleDate: payload.scheduleDate,
      scheduleTime: payload.scheduleTime,
      durationHours,
      shift: payload.shift,
      urgency: payload.urgency,
      preferredTrack: effectiveTrack,
      useCrossSubsidy: payload.useCrossSubsidy,
      preferredLanguages: payload.preferredLanguages.length
        ? payload.preferredLanguages
        : ['Bahasa Indonesia'],
      status: chosenCompanion ? 'Pendamping Menuju Lokasi' : 'Menunggu Pendamping',
      assignedCompanionId: chosenCompanion?.id,
      assignedCompanionName: chosenCompanion?.name,
      sensitiveHealthNotes: payload.sensitiveHealthNotes,
      pdpConsentGiven: payload.pdpConsentGiven,
      nonMedicalAcknowledged: payload.nonMedicalAcknowledged,
      progressLogs: [
        {
          id: `log-${Date.now()}`,
          timestamp: formatNowWIB(),
          label: chosenCompanion
            ? `Permintaan dikirim langsung ke ${chosenCompanion.name}`
            : payload.orderedForOther
              ? `Permintaan dibuat oleh ${payload.ordererName || 'Keluarga'}`
              : 'Permintaan pendampingan dibuat',
          detail: chosenCompanion
            ? `Pasien menghubungi ${chosenCompanion.name} via WhatsApp. Pendamping terkunci untuk tugas ini hingga selesai.`
            : payload.useCrossSubsidy
              ? 'Diajukan dengan subsidi Donasi Silang. Notifikasi dikirim ke relawan terdekat.'
              : isFreelance
                ? `Dana escrow Rp ${(baseAmount + feeAmount).toLocaleString('id-ID')} (${durationHours} jam × Rp 10.000) diamankan.`
                : 'Notifikasi matching dikirim ke relawan terverifikasi di sekitar lokasi.',
          authorName: 'Sistem Teman Pulih',
        },
      ],
      chatMessages: [],
      escrow: {
        enabled: isFreelance,
        baseAmount,
        platformFeePercent: feePercent,
        platformFeeAmount: feeAmount,
        totalPaid: isFreelance ? baseAmount + feeAmount : 0,
        status: payload.useCrossSubsidy
          ? 'Disubsidi Donasi Silang'
          : isFreelance
            ? 'Ditahan (Escrow)'
            : 'Gratis (Relawan)',
      },
      review: {},
      createdAt: new Date().toISOString(),
    };

    if (chosenCompanion) {
      newReq.whatsappDispatchUrl = buildCompanionWhatsappUrl(chosenCompanion, newReq);
    }

    setRequests((prev) => [newReq, ...prev]);
    setPreselectedCompanionId(null);
    pushToast(
      chosenCompanion
        ? `Terhubung ke ${chosenCompanion.name}`
        : `Permintaan ${trackingCode} Terkirim`,
      chosenCompanion
        ? `Pesan WhatsApp berisi data pasien siap dikirim ke ${chosenCompanion.name}.`
        : `Pendamping terdekat di sekitar ${hospital.district} sedang dicocokkan.`,
      'sage'
    );
    return newReq;
  };

  const claimRequestAsCompanion = (requestId: string, companionId?: string): boolean => {
    const targetReq = requests.find((r) => r.id === requestId);
    if (!targetReq) return false;

    const companion =
      companions.find((c) => c.id === companionId) ??
      companions.find((c) => c.level === activeCompanionLevel) ??
      companions[0];

    const effectiveLevel = companionId ? companion.level : activeCompanionLevel;

    if (isCompanionBusy(companion.id)) {
      pushToast(
        'Sedang Mendampingi Pasien Lain',
        `${companion.name} harus menyelesaikan tugas aktif saat ini sebelum mengambil pasien baru.`,
        'terracotta'
      );
      return false;
    }

    if (
      targetReq.serviceId === 'rawat_inap' &&
      targetReq.shift === 'Malam' &&
      effectiveLevel !== 'Senior'
    ) {
      pushToast(
        'Khusus Pendamping Level Senior',
        `Tugas Rawat Inap Shift Malam hanya dapat diambil oleh pendamping level Senior. Level Anda saat ini: ${effectiveLevel}.`,
        'terracotta'
      );
      return false;
    }

    setRequests((prev) =>
      prev.map((req) => {
        if (req.id !== requestId) return req;
        return {
          ...req,
          status: 'Pendamping Menuju Lokasi',
          assignedCompanionId: companion.id,
          assignedCompanionName: companion.name,
          lastCheckIn: {
            locationName: `Berangkat menuju ${req.hospitalName}`,
            time: formatNowWIB(),
            lat: req.lat,
            lng: req.lng,
          },
          progressLogs: [
            ...req.progressLogs,
            {
              id: `log-${Date.now()}`,
              timestamp: formatNowWIB(),
              label: `${companion.name} (${effectiveLevel}) menerima tugas`,
              detail: 'Pendamping terverifikasi sedang bersiap menuju titik temu.',
              locationName: companion.district,
              authorName: companion.name,
            },
          ],
        };
      })
    );

    pushToast(
      'Tugas Berhasil Diambil',
      `Anda terhubung dengan ${targetReq.patientName} (${targetReq.trackingCode}).`,
      'sage'
    );
    return true;
  };

  const addProgressUpdate = (
    requestId: string,
    label: string,
    detail: string,
    locationName?: string
  ) => {
    const nowLabel = formatNowWIB();
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id !== requestId) return req;
        const author = req.assignedCompanionName || 'Pendamping Teman Pulih';
        return {
          ...req,
          status: req.status === 'Menunggu Pendamping' ? 'Sedang Mendampingi' : 'Sedang Mendampingi',
          lastCheckIn: locationName
            ? {
                locationName,
                time: nowLabel,
                lat: req.lat,
                lng: req.lng,
              }
            : req.lastCheckIn,
          progressLogs: [
            ...req.progressLogs,
            {
              id: `log-${Date.now()}`,
              timestamp: nowLabel,
              label,
              detail,
              locationName,
              authorName: author,
            },
          ],
        };
      })
    );
    pushToast('Laporan Progres Terkirim', 'Keluarga dan pasien dapat melihat pembaruan secara real-time.', 'sage');
  };

  const sendChatMessage = (
    requestId: string,
    text: string,
    senderRole: 'pendamping' | 'keluarga' | 'pasien',
    senderName: string
  ) => {
    if (!text.trim()) return;
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id !== requestId) return req;
        return {
          ...req,
          chatMessages: [
            ...req.chatMessages,
            {
              id: `chat-${Date.now()}`,
              senderRole,
              senderName,
              text: text.trim(),
              timestamp: formatNowWIB(),
            },
          ],
        };
      })
    );
  };

  const completeAndReleaseEscrow = (requestId: string) => {
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id !== requestId) return req;
        const nextEscrowStatus = req.escrow.enabled
          ? 'Dicairkan ke Pendamping'
          : req.escrow.status;
        return {
          ...req,
          status: 'Selesai',
          escrow: {
            ...req.escrow,
            status: nextEscrowStatus,
          },
          progressLogs: [
            ...req.progressLogs,
            {
              id: `log-${Date.now()}`,
              timestamp: formatNowWIB(),
              label: 'Pendampingan Selesai & Terverifikasi',
              detail: req.escrow.enabled
                ? `Dana escrow Rp ${req.escrow.baseAmount.toLocaleString('id-ID')} dicairkan ke pendamping.`
                : 'Tugas relawan selesai dengan baik. Jam pengabdian tercatat otomatis.',
              authorName: 'Sistem Teman Pulih',
            },
          ],
        };
      })
    );
    pushToast(
      'Pendampingan Ditandai Selesai',
      'Escrow/jam pengabdian telah diperbarui. Silakan isi ulasan dua arah.',
      'ochre'
    );
  };

  const submitTwoWayReview = (
    requestId: string,
    side: 'fromPatientOrFamily' | 'fromCompanion',
    rating: number,
    comment: string
  ) => {
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id !== requestId) return req;
        return {
          ...req,
          review: {
            ...req.review,
            [side]: {
              rating,
              comment,
              createdAt: formatNowWIB(),
            },
          },
        };
      })
    );
    pushToast('Ulasan Dua Arah Tersimpan', 'Terima kasih telah menjaga ekosistem saling percaya.', 'sage');
  };

  const donateToCampaign = (
    campaignId: string,
    amount: number,
    donorName: string,
    note: string
  ) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === campaignId
          ? {
              ...c,
              raisedAmount: c.raisedAmount + amount,
              helpedCount: c.helpedCount + (amount >= 75000 ? 1 : 0),
            }
          : c
      )
    );
    setDonations((prev) => [
      {
        id: `don-${Date.now()}`,
        donorName: donorName.trim() || 'Sahabat Baik',
        amount,
        campaignId,
        note: note.trim() || 'Semoga cepat pulih untuk saudara perantau.',
        timeLabel: 'Baru saja',
      },
      ...prev,
    ]);
    pushToast(
      'Donasi Silang Diterima',
      `Terima kasih! Rp ${amount.toLocaleString('id-ID')} tercatat transparan di buku kas.`,
      'sage'
    );
  };

  const registerCommunityGroup = (group: Omit<CommunityGroup, 'id' | 'verifiedPartner'>) => {
    const newGroup: CommunityGroup = {
      ...group,
      id: `comm-${Date.now()}`,
      verifiedPartner: true,
    };
    setCommunities((prev) => [newGroup, ...prev]);
    pushToast(
      'Paguyuban Terdaftar',
      `${group.name} kini aktif sebagai jaringan relawan kelompok di ${group.city}.`,
      'sage'
    );
  };

  const submitCompanionVerification = (payload: CompanionVerificationPayload) => {
    const initials = payload.name
      .split(' ')
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    const resolvedCity: CityRegion = payload.city ?? userLocation?.city ?? 'Indonesia';
    const newComp: CompanionProfile = {
      id: `comp-${Date.now()}`,
      name: payload.name,
      track: payload.track,
      level: 'Baru',
      verified: true,
      whatsapp: normalizeWhatsappNumber(payload.whatsapp),
      verifications: {
        ktp: true,
        selfie: true,
        phone: true,
        communityRef: payload.communityRef,
      },
      languages: payload.languages.length ? payload.languages : ['Bahasa Indonesia'],
      province: payload.province || userLocation?.province,
      city: resolvedCity,
      district: payload.district || userLocation?.district || resolvedCity,
      village: payload.village,
      lat: userLocation?.lat ?? (resolvedCity === 'Ketapang' ? -1.836 : -0.047),
      lng: userLocation?.lng ?? (resolvedCity === 'Ketapang' ? 109.974 : 109.342),
      distanceKm: 0.2,
      rating: 5.0,
      totalReviews: 0,
      completedHours: 0,
      completedTasks: 0,
      points: 50,
      hourlyRate: payload.track === 'freelance' ? payload.hourlyRate ?? FREELANCE_RATE_PER_HOUR : undefined,
      bio: payload.bio,
      availability: 'Aktif · Tersedia Sekarang',
      badges: ['Sahabat Pulih'],
      avatarInitials: initials || 'TP',
      avatarTone: payload.track === 'relawan' ? 'sage' : 'terracotta',
    };
    setCompanions((prev) => [newComp, ...prev]);
    if (currentUser && currentUser.role === 'pendamping') {
      setCurrentUser({
        ...currentUser,
        name: newComp.name,
        whatsapp: newComp.whatsapp,
        companionId: newComp.id,
        companionTrack: newComp.track,
        companionLevel: 'Baru',
      });
    }
    setActiveCompanionVerified(true);
    setActiveCompanionLevel('Baru');
    setRole('pendamping');
    pushToast(
      'Verifikasi Identitas Berhasil',
      `${payload.name} terdaftar sebagai Pendamping Terverifikasi (Level Baru).`,
      'sage'
    );
  };

  const submitSafetyReport = (
    targetName: string,
    category: string,
    description: string,
    blockAccount: boolean
  ) => {
    const report: SafetyReport = {
      id: `rep-${Date.now()}`,
      targetName,
      category,
      description,
      actionTaken: blockAccount ? 'Diblokir & Dilaporkan' : 'Dilaporkan',
      createdAt: formatNowWIB(),
    };
    setSafetyReports((prev) => [report, ...prev]);
    pushToast(
      blockAccount ? 'Akun Diblokir & Laporan Masuk' : 'Laporan Keamanan Diterima',
      'Tim moderasi Teman Pulih segera menindaklanjuti demi keselamatan pasien.',
      'terracotta'
    );
  };

  const selectSubscriptionPlan = (planId: string, planName: string) => {
    setSelectedSubscriptionPlanId(planId);
    pushToast(
      `${planName} Dipilih`,
      'Simulasi langganan keluarga aktif. Keluarga dapat memesan pendampingan rutin kapan saja.',
      'ochre'
    );
  };

  const adminAssignCompanion = (requestId: string, companionId: string) => {
    const comp = companions.find((c) => c.id === companionId);
    if (!comp) return;
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              assignedCompanionId: comp.id,
              assignedCompanionName: comp.name,
              status:
                req.status === 'Menunggu Pendamping' ? 'Pendamping Menuju Lokasi' : req.status,
              progressLogs: [
                ...req.progressLogs,
                {
                  id: `log-adm-${Date.now()}`,
                  timestamp: formatNowWIB(),
                  label: `Penugasan Admin: ${comp.name}`,
                  detail: `Admin menugaskan ${comp.name} (${comp.level}) untuk mendampingi pasien.`,
                  authorName: 'Admin Teman Pulih',
                },
              ],
            }
          : req
      )
    );
    pushToast('Pendamping Ditugaskan', `${comp.name} kini menangani permintaan ini.`, 'sage');
  };

  const adminUpdateRequestStatus = (requestId: string, status: RequestStatus) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === requestId ? { ...req, status } : req))
    );
    pushToast('Status Tugas Diperbarui', `Status berubah menjadi "${status}".`, 'sage');
  };

  const adminDeleteRequest = (requestId: string) => {
    setRequests((prev) => prev.filter((req) => req.id !== requestId));
    pushToast('Permintaan Dihapus', 'Data permintaan telah dihapus dari sistem.', 'terracotta');
  };

  const adminUpdateCompanion = (
    companionId: string,
    patch: { verified?: boolean; level?: CompanionLevel; track?: CompanionTrack }
  ) => {
    setCompanions((prev) =>
      prev.map((c) => (c.id === companionId ? { ...c, ...patch } : c))
    );
    pushToast('Profil Pendamping Diperbarui', 'Perubahan verifikasi/level langsung aktif.', 'sage');
  };

  const adminDeleteCompanion = (companionId: string) => {
    setCompanions((prev) => prev.filter((c) => c.id !== companionId));
    pushToast('Pendamping Dihapus', 'Akun pendamping dihapus dari daftar aktif.', 'terracotta');
  };

  const adminAddHospital = (payload: Omit<Hospital, 'id'>) => {
    const newHosp: Hospital = {
      ...payload,
      id: `hosp-${Date.now()}`,
    };
    setHospitals((prev) => [newHosp, ...prev]);
    pushToast('Fasilitas Kesehatan Ditambahkan', `${newHosp.name} kini tampil di Peta & Form.`, 'sage');
  };

  const adminDeleteHospital = (hospitalId: string) => {
    setHospitals((prev) => prev.filter((h) => h.id !== hospitalId));
    pushToast('Rumah Sakit Dihapus', 'Daftar fasilitas kesehatan telah diperbarui.', 'terracotta');
  };

  const adminAddCampaign = (
    payload: Omit<DonationCampaign, 'id' | 'raisedAmount' | 'helpedCount'>
  ) => {
    const newCamp: DonationCampaign = {
      ...payload,
      id: `camp-${Date.now()}`,
      raisedAmount: 0,
      helpedCount: 0,
    };
    setCampaigns((prev) => [newCamp, ...prev]);
    pushToast('Kampanye Donasi Ditambahkan', `${newCamp.title} kini aktif.`, 'sage');
  };

  const adminDeleteCampaign = (campaignId: string) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== campaignId));
    pushToast('Kampanye Dihapus', 'Program donasi silang telah dihapus.', 'terracotta');
  };

  const adminToggleCommunityVerify = (communityId: string) => {
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === communityId ? { ...c, verifiedPartner: !c.verifiedPartner } : c
      )
    );
    pushToast('Status Paguyuban Diperbarui', 'Status mitra komunitas berhasil diubah.', 'sage');
  };

  const adminDeleteCommunity = (communityId: string) => {
    setCommunities((prev) => prev.filter((c) => c.id !== communityId));
    pushToast('Komunitas Dihapus', 'Data paguyuban dihapus dari direktori.', 'terracotta');
  };

  const adminResolveSafetyReport = (reportId: string) => {
    setSafetyReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, resolved: true } : r))
    );
    pushToast('Laporan Ditandai Selesai', 'Moderasi keamanan telah diselesaikan.', 'sage');
  };

  const clearLocalData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHospitals(ALL_HOSPITALS);
    setCompanions(ensureTestCompanion([]));
    setRequests([]);
    setCommunities([]);
    setCampaigns([]);
    setDonations([]);
    setSafetyReports([]);
    setSelectedSubscriptionPlanId(null);
    setRegisteredUsers([]);
    setCurrentUser(null);
    pushToast('Data Lokal Dibersihkan', 'Seluruh data tersimpan telah dihapus.', 'sage');
  };

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        currentUser,
        preselectedLoginRole,
        setPreselectedLoginRole,
        loginWithCredentials,
        registerAccount,
        logout,
        goToMyDashboard,
        preselectedServiceId,
        setPreselectedServiceId,
        preselectedHospitalId,
        setPreselectedHospitalId,
        preselectedCompanionId,
        setPreselectedCompanionId,
        isCompanionBusy,
        locale,
        setLocale,
        role,
        setRole,
        activeCompanionLevel,
        setActiveCompanionLevel,
        activeCompanionVerified,
        locationStatus,
        userLocation,
        locationError,
        hospitalsLoading,
        requestRealtimeLocation,
        useFallbackLocation,
        manualRefreshLocation,
        refreshNearbyHospitals,
        searchNationwideHospitals,
        canInstallNative: Boolean(deferredInstallPrompt),
        installModalOpen,
        setInstallModalOpen,
        triggerNativeInstall,
        hospitals,
        companions,
        requests,
        communities,
        campaigns,
        donations,
        safetyReports,
        activeWorkspaceRequestId,
        openWorkspace,
        closeWorkspace,
        sosModalOpen,
        setSosModalOpen,
        sosActive,
        triggerSos,
        clearSos,
        verifyModalOpen,
        setVerifyModalOpen,
        certificateModalOpen,
        setCertificateModalOpen,
        helpGuideOpen,
        setHelpGuideOpen,
        selectedSubscriptionPlanId,
        selectSubscriptionPlan,
        toasts,
        pushToast,
        dismissToast,
        createCareRequest,
        claimRequestAsCompanion,
        addProgressUpdate,
        sendChatMessage,
        completeAndReleaseEscrow,
        submitTwoWayReview,
        donateToCampaign,
        registerCommunityGroup,
        submitCompanionVerification,
        submitSafetyReport,
        adminAssignCompanion,
        adminUpdateRequestStatus,
        adminDeleteRequest,
        adminUpdateCompanion,
        adminDeleteCompanion,
        adminAddHospital,
        adminDeleteHospital,
        adminAddCampaign,
        adminDeleteCampaign,
        adminToggleCommunityVerify,
        adminDeleteCommunity,
        adminResolveSafetyReport,
        clearLocalData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
