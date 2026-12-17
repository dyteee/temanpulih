import { RegionSelection } from '../types';

export interface WilayahItem {
  id: string;
  name: string;
}

export const EMPTY_REGION: RegionSelection = {
  provinceId: '',
  provinceName: '',
  regencyId: '',
  regencyName: '',
  districtId: '',
  districtName: '',
  villageId: '',
  villageName: '',
};

const ENDPOINTS = [
  'https://www.emsifa.com/api-wilayah-indonesia/api',
  'https://emsifa.github.io/api-wilayah-indonesia/api',
];

const FALLBACK_PROVINCES: WilayahItem[] = [
  { id: '61', name: 'Kalimantan Barat' },
  { id: '31', name: 'DKI Jakarta' },
  { id: '32', name: 'Jawa Barat' },
  { id: '33', name: 'Jawa Tengah' },
  { id: '34', name: 'DI Yogyakarta' },
  { id: '35', name: 'Jawa Timur' },
  { id: '12', name: 'Sumatera Utara' },
  { id: '13', name: 'Sumatera Barat' },
  { id: '51', name: 'Bali' },
  { id: '63', name: 'Kalimantan Selatan' },
  { id: '64', name: 'Kalimantan Timur' },
  { id: '73', name: 'Sulawesi Selatan' },
  { id: '94', name: 'Papua' },
];

const FALLBACK_KALBAR_REGENCIES: WilayahItem[] = [
  { id: '6104', name: 'Kabupaten Ketapang' },
  { id: '6171', name: 'Kota Pontianak' },
  { id: '6172', name: 'Kota Singkawang' },
  { id: '6101', name: 'Kabupaten Sambas' },
  { id: '6102', name: 'Kabupaten Bengkayang' },
  { id: '6103', name: 'Kabupaten Landak' },
  { id: '6105', name: 'Kabupaten Sanggau' },
  { id: '6107', name: 'Kabupaten Sintang' },
  { id: '6108', name: 'Kabupaten Kapuas Hulu' },
  { id: '6112', name: 'Kabupaten Kubu Raya' },
];

const cache = new Map<string, WilayahItem[]>();

export function formatWilayahName(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((word) => {
      if (word === 'dki') return 'DKI';
      if (word === 'di') return 'DI';
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export function normalizeRegionMatch(val: string | undefined): string {
  if (!val) return '';
  return val
    .toLowerCase()
    .replace(/^(provinsi|kabupaten|kota|kab\.|kecamatan|kec\.|desa|kelurahan|kel\.)\s+/i, '')
    .trim();
}

async function fetchWilayahPath(path: string, fallback: WilayahItem[] = []): Promise<WilayahItem[]> {
  if (cache.has(path)) {
    return cache.get(path)!;
  }

  for (const base of ENDPOINTS) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 7000);
      const res = await fetch(`${base}/${path}`, { signal: controller.signal });
      window.clearTimeout(timer);
      if (!res.ok) continue;
      const raw = (await res.json()) as { id: string; name: string }[];
      const formatted = raw.map((item) => ({
        id: String(item.id),
        name: formatWilayahName(item.name),
      }));
      cache.set(path, formatted);
      return formatted;
    } catch {
    }
  }
  return fallback;
}

export async function fetchProvinces(): Promise<WilayahItem[]> {
  return fetchWilayahPath('provinces.json', FALLBACK_PROVINCES);
}

export async function fetchRegencies(provinceId: string): Promise<WilayahItem[]> {
  if (!provinceId) return [];
  const fb = provinceId === '61' ? FALLBACK_KALBAR_REGENCIES : [];
  return fetchWilayahPath(`regencies/${provinceId}.json`, fb);
}

export async function fetchDistricts(regencyId: string): Promise<WilayahItem[]> {
  if (!regencyId) return [];
  return fetchWilayahPath(`districts/${regencyId}.json`);
}

export async function fetchVillages(districtId: string): Promise<WilayahItem[]> {
  if (!districtId) return [];
  return fetchWilayahPath(`villages/${districtId}.json`);
}
