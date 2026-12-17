import { Hospital } from '../types';

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export async function reverseGeocodeIndonesia(
  lat: number,
  lng: number
): Promise<{ district: string; city: string; province: string; label: string }> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=id`,
      { signal: controller.signal }
    );
    window.clearTimeout(timer);
    if (!res.ok) throw new Error('Reverse geocode failed');
    const data = (await res.json()) as {
      address?: {
        suburb?: string;
        village?: string;
        city_district?: string;
        municipality?: string;
        city?: string;
        town?: string;
        county?: string;
        state?: string;
      };
    };
    const addr = data.address ?? {};
    const district =
      addr.city_district || addr.suburb || addr.village || addr.municipality || 'Sekitar Anda';
    const city = addr.city || addr.county || addr.town || 'Indonesia';
    const province = addr.state || 'Indonesia';
    return {
      district,
      city,
      province,
      label: `${district}, ${city}, ${province}`,
    };
  } catch {
    return {
      district: 'Lokasi Real-Time',
      city: 'Indonesia',
      province: 'Indonesia',
      label: `Koordinat ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
    };
  }
}

function inferHospitalType(name: string): Hospital['type'] {
  const low = name.toLowerCase();
  if (low.includes('rsud') || low.includes('rsup')) return 'RSUD';
  if (low.includes('rsia') || low.includes('ibu dan anak')) return 'RSIA';
  if (low.includes('pratama')) return 'RS Pratama';
  if (low.includes('puskesmas')) return 'Puskesmas';
  if (low.includes('universitas') || low.includes('kampus')) return 'RS Universitas';
  return 'RS Swasta';
}

interface OverpassElement {
  id: number;
  type: string;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

async function queryOverpass(lat: number, lng: number, radiusMeters: number): Promise<OverpassElement[]> {
  const query = `[out:json][timeout:8];(node["amenity"="hospital"](around:${radiusMeters},${lat},${lng});way["amenity"="hospital"](around:${radiusMeters},${lat},${lng});relation["amenity"="hospital"](around:${radiusMeters},${lat},${lng});node["healthcare"="hospital"](around:${radiusMeters},${lat},${lng});way["healthcare"="hospital"](around:${radiusMeters},${lat},${lng}););out center 45;`;

  const endpoints = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter',
  ];

  for (const endpoint of endpoints) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 9000);
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      });
      window.clearTimeout(timer);
      if (!res.ok) continue;
      const json = (await res.json()) as { elements?: OverpassElement[] };
      if (json.elements) return json.elements;
    } catch {
    }
  }
  return [];
}

export async function fetchNearbyIndonesiaHospitals(
  lat: number,
  lng: number,
  fallbackHospitals: Hospital[],
  detectedCity = 'Indonesia',
  detectedProvince = 'Indonesia'
): Promise<Hospital[]> {
  let elements = await queryOverpass(lat, lng, 15000);
  if (elements.length < 3) {
    elements = await queryOverpass(lat, lng, 35000);
  }

  const osmHospitals: Hospital[] = [];
  const seenNames = new Set<string>();

  for (const el of elements) {
    const elLat = el.lat ?? el.center?.lat;
    const elLng = el.lon ?? el.center?.lon;
    const name = el.tags?.name?.trim();
    if (!elLat || !elLng || !name) continue;
    const key = name.toLowerCase();
    if (seenNames.has(key)) continue;
    seenNames.add(key);

    const addrParts = [
      el.tags?.['addr:street'],
      el.tags?.['addr:suburb'] || el.tags?.['addr:district'],
      el.tags?.['addr:city'] || detectedCity,
    ].filter(Boolean);

    osmHospitals.push({
      id: `osm-${el.type}-${el.id}`,
      name,
      city: el.tags?.['addr:city'] || detectedCity,
      province: el.tags?.['addr:state'] || detectedProvince,
      type: inferHospitalType(name),
      address: addrParts.length ? addrParts.join(', ') : `Sekitar ${detectedCity}, ${detectedProvince}`,
      district: el.tags?.['addr:suburb'] || el.tags?.['addr:city'] || detectedCity,
      lat: elLat,
      lng: elLng,
      distanceKm: haversineKm(lat, lng, elLat, elLng),
      source: 'osm',
      igd24Jam: el.tags?.emergency === 'yes' || !name.toLowerCase().includes('puskesmas'),
      bpjsSupport: 'BPJS Kesehatan & Umum (Sesuai Rujukan Faskes)',
      phone: el.tags?.phone || el.tags?.['contact:phone'] || '-',
      notes: 'Data rumah sakit real-time Indonesia sesuai lokasi GPS Anda saat ini.',
    });
  }

  const merged: Hospital[] = [...osmHospitals];
  for (const fb of fallbackHospitals) {
    if (!seenNames.has(fb.name.toLowerCase())) {
      merged.push({
        ...fb,
        distanceKm: haversineKm(lat, lng, fb.lat, fb.lng),
        source: fb.source ?? 'curated',
      });
    }
  }

  return merged.sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
}

export async function searchIndonesiaHospitals(
  query: string,
  userLat?: number,
  userLng?: number
): Promise<Hospital[]> {
  const clean = query.trim();
  if (!clean) return [];
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=id&limit=12&accept-language=id&q=${encodeURIComponent(
        `rumah sakit ${clean}`
      )}`,
      { signal: controller.signal }
    );
    window.clearTimeout(timer);
    if (!res.ok) return [];
    const results = (await res.json()) as {
      place_id: number;
      display_name: string;
      name?: string;
      lat: string;
      lon: string;
    }[];
    return results.map((item) => {
      const lat = Number(item.lat);
      const lng = Number(item.lon);
      const name = item.name || item.display_name.split(',')[0];
      const parts = item.display_name.split(',').map((s) => s.trim());
      return {
        id: `nom-${item.place_id}`,
        name,
        city: parts[2] || parts[1] || 'Indonesia',
        province: parts[parts.length - 2] || 'Indonesia',
        type: inferHospitalType(name),
        address: item.display_name,
        district: parts[1] || 'Indonesia',
        lat,
        lng,
        distanceKm:
          userLat !== undefined && userLng !== undefined
            ? haversineKm(userLat, userLng, lat, lng)
            : undefined,
        source: 'osm',
        igd24Jam: true,
        bpjsSupport: 'BPJS Kesehatan & Umum',
        phone: '-',
        notes: 'Hasil pencarian rumah sakit di seluruh Indonesia.',
      };
    });
  } catch {
    return [];
  }
}
