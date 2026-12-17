import React, { useState } from 'react';
import {
  BookOpen,
  Building2,
  Users,
  Phone,
  CheckCircle2,
  PlusCircle,
  Search,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PERANTAU_GUIDES } from '../data/hospitals';
import { AVAILABLE_REGIONAL_LANGUAGES } from '../data/i18n';
import { CityRegion } from '../types';

export const PerantauGuidePage: React.FC = () => {
  const {
    hospitals,
    communities,
    registerCommunityGroup,
    setPreselectedHospitalId,
    navigate,
    userLocation,
    locationStatus,
    requestRealtimeLocation,
  } = useApp();

  const [hospitalQuery, setHospitalQuery] = useState('');
  const [cityFilter, setCityFilter] = useState<'Semua' | CityRegion>('Semua');
  const [showGroupForm, setShowGroupForm] = useState(false);

  const [groupName, setGroupName] = useState('');
  const [originRegion, setOriginRegion] = useState('');
  const [city, setCity] = useState('Pontianak');
  const [coordinatorName, setCoordinatorName] = useState('');
  const [activeVolunteers, setActiveVolunteers] = useState(10);
  const [groupDesc, setGroupDesc] = useState('');
  const [groupLangs, setGroupLangs] = useState<string[]>(['Bahasa Indonesia']);

  const filteredHospitals = hospitals.filter((h) => {
    const matchCity = cityFilter === 'Semua' || h.city === cityFilter;
    const q = hospitalQuery.toLowerCase();
    const matchQuery =
      !q ||
      h.name.toLowerCase().includes(q) ||
      h.district.toLowerCase().includes(q) ||
      h.address.toLowerCase().includes(q);
    return matchCity && matchQuery;
  });

  const handleGroupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim() || !coordinatorName.trim()) return;
    registerCommunityGroup({
      name: groupName.trim(),
      originRegion: originRegion.trim() || 'Lintas Daerah',
      city,
      coordinatorName: coordinatorName.trim(),
      activeVolunteers,
      languages: groupLangs,
      description:
        groupDesc.trim() ||
        'Paguyuban perantau yang siap membantu pendampingan sosial dan bahasa daerah.',
    });
    setGroupName('');
    setOriginRegion('');
    setCoordinatorName('');
    setGroupDesc('');
    setShowGroupForm(false);
  };

  return (
    <div className="space-y-10 pb-16">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F0EC] px-3 py-1 text-xs font-semibold text-[#1F5C4D]">
          <BookOpen className="h-3.5 w-3.5" /> Fitur Khas Perantau
        </span>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#1E2421]">
          Panduan Mandiri &amp; Komunitas Paguyuban
        </h1>
        <p className="mt-1 text-sm text-[#54605B]">
          Bekal praktis memakai BPJS di luar daerah, daftar RS &amp; Puskesmas di Pontianak, serta
          jaringan paguyuban perantau yang saling menjaga.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#1E2421]">
          Panduan Mandiri Pasien Perantau
        </h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {PERANTAU_GUIDES.map((guide) => (
            <div key={guide.id} className="editorial-card flex flex-col justify-between rounded-3xl p-5">
              <div>
                <span className="rounded-full bg-[#FAECE6] px-2.5 py-1 text-[11px] font-semibold text-[#B25335]">
                  {guide.tag}
                </span>
                <h3 className="font-display mt-3 text-lg font-semibold text-[#1E2421]">
                  {guide.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#54605B]">{guide.summary}</p>
                <ul className="mt-3 space-y-2 text-xs text-[#1E2421]">
                  {guide.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F5C4D]" />
                      <span className="leading-relaxed text-[#54605B]">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 rounded-2xl bg-[#F2ECE1] p-3 text-[11px] text-[#54605B]">
                <strong className="text-[#1E2421]">Tips:</strong> {guide.tip}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#C86443]" />
            <h2 className="font-display text-xl font-semibold text-[#1E2421] sm:text-2xl">
              Direktori RS &amp; Puskesmas Seluruh Indonesia
            </h2>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
            {locationStatus !== 'granted' ? (
              <button
                type="button"
                onClick={requestRealtimeLocation}
                className="rounded-full bg-[#1F5C4D] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Aktifkan GPS untuk RS Terdekat
              </button>
            ) : (
              <span className="rounded-full bg-[#E5F0EC] px-3 py-1.5 text-xs font-semibold text-[#1F5C4D]">
                Terdekat dari {userLocation?.city}
              </span>
            )}
            <div className="flex rounded-full border border-[#E8E1D5] bg-[#FFFDF9] p-1">
              {(['Semua', 'Ketapang', 'Pontianak'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCityFilter(c)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                    cityFilter === c ? 'bg-[#1F5C4D] text-white' : 'text-[#54605B]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7D8882]" />
              <input
                type="text"
                value={hospitalQuery}
                onChange={(e) => setHospitalQuery(e.target.value)}
                placeholder="Cari RS atau kecamatan..."
                className="min-h-[40px] w-full rounded-full border border-[#E8E1D5] bg-[#FFFDF9] py-2 pl-9 pr-4 text-xs focus:border-[#1F5C4D] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredHospitals.map((h) => (
            <div key={h.id} className="editorial-card flex flex-col justify-between rounded-3xl p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1F5C4D]">
                    {h.type}
                  </span>
                  {h.igd24Jam && (
                    <span className="rounded-full bg-[#FBEAEA] px-2.5 py-0.5 text-[10px] font-semibold text-[#B83B3B]">
                      IGD 24 Jam
                    </span>
                  )}
                </div>
                <h3 className="font-display mt-3 text-lg font-semibold text-[#1E2421]">
                  {h.name}
                </h3>
                <p className="mt-1 text-xs text-[#54605B]">{h.address}</p>
                <p className="mt-2 text-xs font-medium text-[#1F5C4D]">{h.bpjsSupport}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#54605B]">{h.notes}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E8E1D5] pt-3 text-xs">
                <span className="inline-flex items-center gap-1 font-mono-num text-[#54605B]">
                  <Phone className="h-3.5 w-3.5" /> {h.phone}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPreselectedHospitalId(h.id);
                    navigate('request');
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[#1F5C4D] hover:underline cursor-pointer"
                >
                  Minta Teman ke Sini <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1E2421]">
              Komunitas Daerah (Paguyuban Perantau)
            </h2>
            <p className="text-xs text-[#54605B]">
              Paguyuban warga Jawa, Madura, Dayak, Bugis, dan satgas kampus dapat mendaftar sebagai
              relawan kelompok.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowGroupForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C86443] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#B25335] cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            Daftar Relawan Kelompok
          </button>
        </div>

        {showGroupForm && (
          <form
            onSubmit={handleGroupSubmit}
            className="editorial-card space-y-3 rounded-3xl p-5 text-xs"
          >
            <h3 className="font-display text-base font-semibold text-[#1E2421]">
              Daftarkan Paguyuban / Komunitas Kampus
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="Nama Paguyuban / UKM Kampus"
                className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2"
              />
              <input
                type="text"
                value={originRegion}
                onChange={(e) => setOriginRegion(e.target.value)}
                placeholder="Asal Daerah (mis. Sambas / Jawa Timur)"
                className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2"
              />
              <input
                type="text"
                required
                value={coordinatorName}
                onChange={(e) => setCoordinatorName(e.target.value)}
                placeholder="Nama Koordinator"
                className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Kota Tujuan"
                  className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2"
                />
                <input
                  type="number"
                  min={2}
                  value={activeVolunteers}
                  onChange={(e) => setActiveVolunteers(Number(e.target.value))}
                  placeholder="Jumlah Relawan"
                  className="rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 py-2"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_REGIONAL_LANGUAGES.map((lang) => {
                const active = groupLangs.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() =>
                      setGroupLangs((prev) =>
                        prev.includes(lang) ? prev.filter((x) => x !== lang) : [...prev, lang]
                      )
                    }
                    className={`rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer ${
                      active ? 'bg-[#1F5C4D] text-white' : 'bg-[#F2ECE1] text-[#54605B]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
            <textarea
              rows={2}
              value={groupDesc}
              onChange={(e) => setGroupDesc(e.target.value)}
              placeholder="Fokus bantuan komunitas..."
              className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] p-3"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowGroupForm(false)}
                className="rounded-full border border-[#E8E1D5] px-4 py-2 font-semibold text-[#54605B] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#1F5C4D] px-5 py-2 font-semibold text-white cursor-pointer"
              >
                Simpan &amp; Gabung
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {communities.map((comm) => (
            <div key={comm.id} className="editorial-card rounded-3xl p-5">
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FAECE6] text-[#C86443]">
                  <Users className="h-5 w-5" />
                </span>
                <span className="font-mono-num rounded-full bg-[#E5F0EC] px-2.5 py-1 text-[11px] font-semibold text-[#1F5C4D]">
                  {comm.activeVolunteers} Relawan
                </span>
              </div>
              <h3 className="font-display mt-3 text-lg font-semibold text-[#1E2421]">
                {comm.name}
              </h3>
              <p className="text-[11px] font-medium text-[#C86443]">
                Asal: {comm.originRegion} · {comm.city}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#54605B]">{comm.description}</p>
              <div className="mt-3 border-t border-[#E8E1D5] pt-3 text-[11px] text-[#54605B]">
                <p>
                  <strong>Bahasa:</strong> {comm.languages.join(', ')}
                </p>
                <p>
                  <strong>Koordinator:</strong> {comm.coordinatorName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
