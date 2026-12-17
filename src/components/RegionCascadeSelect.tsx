import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { RegionSelection } from '../types';
import {
  EMPTY_REGION,
  WilayahItem,
  fetchDistricts,
  fetchProvinces,
  fetchRegencies,
  fetchVillages,
} from '../utils/wilayah';

interface RegionCascadeSelectProps {
  value: RegionSelection;
  onChange: (next: RegionSelection) => void;
  mode: 'form' | 'filter';
  required?: boolean;
}

export const RegionCascadeSelect: React.FC<RegionCascadeSelectProps> = ({
  value,
  onChange,
  mode,
  required = false,
}) => {
  const [provinces, setProvinces] = useState<WilayahItem[]>([]);
  const [regencies, setRegencies] = useState<WilayahItem[]>([]);
  const [districts, setDistricts] = useState<WilayahItem[]>([]);
  const [villages, setVillages] = useState<WilayahItem[]>([]);

  const [loadingProv, setLoadingProv] = useState(false);
  const [loadingReg, setLoadingReg] = useState(false);
  const [loadingDist, setLoadingDist] = useState(false);
  const [loadingVill, setLoadingVill] = useState(false);

  useEffect(() => {
    setLoadingProv(true);
    void fetchProvinces().then((list) => {
      setProvinces(list);
      setLoadingProv(false);
    });
  }, []);

  useEffect(() => {
    if (!value.provinceId) {
      setRegencies([]);
      return;
    }
    setLoadingReg(true);
    void fetchRegencies(value.provinceId).then((list) => {
      setRegencies(list);
      setLoadingReg(false);
    });
  }, [value.provinceId]);

  useEffect(() => {
    if (!value.regencyId) {
      setDistricts([]);
      return;
    }
    setLoadingDist(true);
    void fetchDistricts(value.regencyId).then((list) => {
      setDistricts(list);
      setLoadingDist(false);
    });
  }, [value.regencyId]);

  useEffect(() => {
    if (!value.districtId) {
      setVillages([]);
      return;
    }
    setLoadingVill(true);
    void fetchVillages(value.districtId).then((list) => {
      setVillages(list);
      setLoadingVill(false);
    });
  }, [value.districtId]);

  const handleProvinceChange = (id: string) => {
    const found = provinces.find((p) => p.id === id);
    onChange({
      provinceId: id,
      provinceName: found?.name ?? '',
      regencyId: '',
      regencyName: '',
      districtId: '',
      districtName: '',
      villageId: '',
      villageName: '',
    });
  };

  const handleRegencyChange = (id: string) => {
    const found = regencies.find((r) => r.id === id);
    onChange({
      ...value,
      regencyId: id,
      regencyName: found?.name ?? '',
      districtId: '',
      districtName: '',
      villageId: '',
      villageName: '',
    });
  };

  const handleDistrictChange = (id: string) => {
    const found = districts.find((d) => d.id === id);
    onChange({
      ...value,
      districtId: id,
      districtName: found?.name ?? '',
      villageId: '',
      villageName: '',
    });
  };

  const handleVillageChange = (id: string) => {
    const found = villages.find((v) => v.id === id);
    onChange({
      ...value,
      villageId: id,
      villageName: found?.name ?? '',
    });
  };

  const hasFilter = Boolean(
    value.provinceId || value.regencyId || value.districtId || value.villageId
  );

  const selectClass =
    'min-h-[44px] w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3 text-sm text-[#1E2421] focus:border-[#1F5C4D] focus:outline-none disabled:opacity-55';

  return (
    <div className="space-y-2.5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
            Provinsi {required && '*'}
          </label>
          <select
            required={required}
            value={value.provinceId}
            onChange={(e) => handleProvinceChange(e.target.value)}
            disabled={loadingProv}
            className={selectClass}
          >
            <option value="">
              {loadingProv
                ? 'Memuat provinsi...'
                : mode === 'filter'
                  ? 'Semua Provinsi'
                  : '-- Pilih Provinsi --'}
            </option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
            Kabupaten / Kota {required && '*'}
          </label>
          <select
            required={required}
            value={value.regencyId}
            onChange={(e) => handleRegencyChange(e.target.value)}
            disabled={!value.provinceId || loadingReg}
            className={selectClass}
          >
            <option value="">
              {loadingReg
                ? 'Memuat kabupaten/kota...'
                : !value.provinceId
                  ? 'Pilih provinsi dulu'
                  : mode === 'filter'
                    ? 'Semua Kabupaten / Kota'
                    : '-- Pilih Kabupaten / Kota --'}
            </option>
            {regencies.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
            Kecamatan {required && '*'}
          </label>
          <select
            required={required}
            value={value.districtId}
            onChange={(e) => handleDistrictChange(e.target.value)}
            disabled={!value.regencyId || loadingDist}
            className={selectClass}
          >
            <option value="">
              {loadingDist
                ? 'Memuat kecamatan...'
                : !value.regencyId
                  ? 'Pilih kabupaten/kota dulu'
                  : mode === 'filter'
                    ? 'Semua Kecamatan'
                    : '-- Pilih Kecamatan --'}
            </option>
            {districts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
            Desa / Kelurahan {required && '*'}
          </label>
          <select
            required={required}
            value={value.villageId}
            onChange={(e) => handleVillageChange(e.target.value)}
            disabled={!value.districtId || loadingVill}
            className={selectClass}
          >
            <option value="">
              {loadingVill
                ? 'Memuat desa/kelurahan...'
                : !value.districtId
                  ? 'Pilih kecamatan dulu'
                  : mode === 'filter'
                    ? 'Semua Desa / Kelurahan'
                    : '-- Pilih Desa / Kelurahan --'}
            </option>
            {villages.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mode === 'filter' && hasFilter && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onChange(EMPTY_REGION)}
            className="inline-flex items-center gap-1 rounded-full border border-[#E8E1D5] bg-[#FFFDF9] px-3 py-1 text-[11px] font-semibold text-[#54605B] hover:text-[#1E2421] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" /> Reset Pilihan Wilayah
          </button>
        </div>
      )}
    </div>
  );
};
