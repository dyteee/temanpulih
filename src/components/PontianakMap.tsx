import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CareRequest, CompanionProfile, Hospital, RealtimeLocation } from '../types';
import { escapeHtml } from '../utils/security';

interface PontianakMapProps {
  hospitals?: Hospital[];
  companions?: CompanionProfile[];
  requests?: CareRequest[];
  userLocation?: RealtimeLocation | null;
  heightClass?: string;
  center?: [number, number];
  zoom?: number;
  onSelectCompanion?: (companion: CompanionProfile) => void;
  onSelectHospital?: (hospital: Hospital) => void;
  onSelectRequest?: (request: CareRequest) => void;
}

export const PontianakMap: React.FC<PontianakMapProps> = ({
  hospitals = [],
  companions = [],
  requests = [],
  userLocation = null,
  heightClass = 'h-[360px]',
  center = [-0.044, 109.344],
  zoom = 13,
  onSelectCompanion,
  onSelectHospital,
  onSelectRequest,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const lastCenterKeyRef = useRef<string>('');

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    lastCenterKeyRef.current = `${center[0].toFixed(3)},${center[1].toFixed(3)},${zoom}`;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const key = `${center[0].toFixed(3)},${center[1].toFixed(3)},${zoom}`;
    if (key !== lastCenterKeyRef.current) {
      lastCenterKeyRef.current = key;
      map.setView(center, zoom, { animate: true });
    }
  }, [center[0], center[1], zoom]);

  useEffect(() => {
    const group = layerGroupRef.current;
    if (!group) return;
    group.clearLayers();

    hospitals.forEach((h) => {
      const icon = L.divIcon({
        className: 'tp-marker-pin',
        html: `<div style="width:32px;height:32px;border-radius:12px;background:#C86443;color:#FAF7F2;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;border:2px solid #FFFDF9;box-shadow:0 6px 14px rgba(30,36,33,0.22);">+</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([h.lat, h.lng], { icon }).addTo(group);
      marker.bindPopup(
        `<div style="min-width:190px">
          <div style="font-size:11px;font-weight:700;color:#C86443;text-transform:uppercase;letter-spacing:0.04em">${escapeHtml(h.type)}${h.distanceKm !== undefined ? ` · ${h.distanceKm} km` : ''}</div>
          <div style="font-size:14px;font-weight:700;color:#1E2421;margin-top:2px">${escapeHtml(h.name)}</div>
          <div style="font-size:12px;color:#54605B;margin-top:4px">${escapeHtml(h.address)}</div>
          <div style="font-size:11px;color:#1F5C4D;font-weight:600;margin-top:6px">${h.igd24Jam ? 'IGD 24 Jam · ' : ''}${escapeHtml(h.bpjsSupport)}</div>
        </div>`
      );
      if (onSelectHospital) {
        marker.on('click', () => onSelectHospital(h));
      }
    });

    companions.forEach((c) => {
      const icon = L.divIcon({
        className: 'tp-marker-pin',
        html: `<div style="width:34px;height:34px;border-radius:999px;background:#1F5C4D;color:#FAF7F2;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;border:2.5px solid #FFFDF9;box-shadow:0 6px 14px rgba(31,92,77,0.28);">${escapeHtml(c.avatarInitials)}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });

      const marker = L.marker([c.lat, c.lng], { icon }).addTo(group);
      marker.bindPopup(
        `<div style="min-width:195px">
          <div style="font-size:11px;font-weight:700;color:#1F5C4D">${c.track === 'relawan' ? 'Relawan Gratis' : 'Freelance Rp 10rb/jam'} · Level ${escapeHtml(c.level)}</div>
          <div style="font-size:14px;font-weight:700;color:#1E2421;margin-top:2px">${escapeHtml(c.name)}</div>
          <div style="font-size:12px;color:#54605B;margin-top:3px">Bahasa: ${escapeHtml(c.languages.join(', '))}</div>
          <div style="font-size:12px;color:#C98A2C;font-weight:600;margin-top:4px">★ ${c.rating} · ${c.completedHours} jam pengabdian</div>
        </div>`
      );
      if (onSelectCompanion) {
        marker.on('click', () => onSelectCompanion(c));
      }
    });

    requests.forEach((req) => {
      const icon = L.divIcon({
        className: 'tp-marker-pin',
        html: `<div style="width:28px;height:28px;border-radius:999px;background:#C98A2C;color:#FFFDF9;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;border:2px solid #FFFDF9;box-shadow:0 0 0 5px rgba(201,138,44,0.25);">●</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker([req.lat + 0.0012, req.lng + 0.0012], { icon }).addTo(group);
      marker.bindPopup(
        `<div style="min-width:195px">
          <div style="font-size:11px;font-weight:700;color:#C98A2C">${escapeHtml(req.trackingCode)} · ${escapeHtml(req.status)}</div>
          <div style="font-size:13px;font-weight:700;color:#1E2421;margin-top:2px">${escapeHtml(req.serviceTitle)}</div>
          <div style="font-size:12px;color:#54605B;margin-top:3px">${escapeHtml(req.hospitalName)}</div>
        </div>`
      );
      if (onSelectRequest) {
        marker.on('click', () => onSelectRequest(req));
      }
    });

    if (userLocation) {
      const userIcon = L.divIcon({
        className: 'tp-marker-pin',
        html: `<div style="width:20px;height:20px;border-radius:999px;background:#2563EB;border:3px solid #FFFDF9;box-shadow:0 0 0 8px rgba(37,99,235,0.22);"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });
      L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
        .addTo(group)
        .bindPopup(
          `<div style="min-width:170px">
            <div style="font-size:11px;font-weight:700;color:#2563EB">LOKASI REAL-TIME ANDA</div>
            <div style="font-size:13px;font-weight:700;color:#1E2421;margin-top:2px">${escapeHtml(userLocation.label)}</div>
            <div style="font-size:11px;color:#54605B;margin-top:3px">Akurasi ±${Math.round(userLocation.accuracy)} m</div>
          </div>`
        );
    }
  }, [hospitals, companions, requests, userLocation?.lat, userLocation?.lng, userLocation?.label]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E8E1D5] bg-[#F2ECE1]">
      <div ref={containerRef} className={`w-full ${heightClass} z-0`} />
      <div className="flex flex-wrap items-center gap-4 border-t border-[#E8E1D5] bg-[#FFFDF9] px-4 py-2.5 text-xs text-[#54605B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-md bg-[#C86443] text-[10px] font-bold text-white">
            +
          </span>
          Rumah Sakit &amp; Puskesmas
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-full bg-[#1F5C4D]" />
          Pendamping Terverifikasi
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-full bg-[#C98A2C]" />
          Permintaan Aktif
        </span>
        {userLocation && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full bg-[#2563EB] ring-2 ring-[#2563EB]/30" />
            Lokasi Anda Saat Ini
          </span>
        )}
      </div>
    </div>
  );
};
