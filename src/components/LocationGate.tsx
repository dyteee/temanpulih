import React from 'react';
import { MapPin, Navigation, ShieldAlert, Loader2, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface LocationGateProps {
  mode: 'cari-pendamping' | 'jadi-pendamping' | 'minta-bantuan';
  children: React.ReactNode;
}

export const LocationGate: React.FC<LocationGateProps> = ({ mode, children }) => {
  const {
    locationStatus,
    userLocation,
    locationError,
    requestRealtimeLocation,
    useFallbackLocation,
  } = useApp();

  if (locationStatus === 'granted' && userLocation) {
    return <>{children}</>;
  }

  const copy =
    mode === 'jadi-pendamping'
      ? {
          title: 'Aktifkan Lokasi Real-Time untuk Menjadi Pendamping',
          desc: 'Demi keamanan pasien dan akurasi penugasan di seluruh Indonesia, Anda wajib mengaktifkan GPS real-time sebelum mengambil tugas atau mendaftar sebagai pendamping.',
        }
      : mode === 'minta-bantuan'
        ? {
            title: 'Aktifkan Lokasi Real-Time untuk Daftar RS & Pendamping',
            desc: 'Sistem akan memuat seluruh rumah sakit di Indonesia yang terdekat dengan posisi Anda saat ini dan mencocokkan pendamping yang tersedia.',
          }
        : {
            title: 'Aktifkan Lokasi Real-Time untuk Mencari Pendamping',
            desc: 'Anda tidak dapat mencari atau memilih pendamping sebelum mengaktifkan lokasi GPS real-time. Daftar rumah sakit seluruh Indonesia akan otomatis menyesuaikan posisi Anda.',
          };

  return (
    <div className="mx-auto max-w-2xl py-6 pb-20">
      <div className="editorial-card space-y-5 rounded-3xl p-6 text-center sm:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E5F0EC] text-[#1F5C4D]">
          {locationStatus === 'requesting' ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
            <Navigation className="h-8 w-8" />
          )}
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAECE6] px-3 py-1 text-xs font-semibold text-[#B25335]">
            <MapPin className="h-3.5 w-3.5" /> Lokasi GPS Real-Time Wajib Aktif
          </span>
          <h1 className="font-display text-2xl font-semibold text-[#1E2421] sm:text-3xl">
            {copy.title}
          </h1>
          <p className="mx-auto max-w-lg text-xs leading-relaxed text-[#54605B] sm:text-sm">
            {copy.desc}
          </p>
        </div>

        {locationError && (
          <div className="rounded-2xl border border-[#B83B3B]/35 bg-[#FBEAEA] p-4 text-left text-xs text-[#B83B3B]">
            <p className="flex items-center gap-1.5 font-bold">
              <ShieldAlert className="h-4 w-4 shrink-0" /> Izin Lokasi Diperlukan
            </p>
            <p className="mt-1 leading-relaxed">{locationError}</p>
            <p className="mt-2 text-[11px] text-[#54605B]">
              <strong>Cara mengaktifkan:</strong> Klik ikon gembok/lokasi di sebelah kiri alamat
              browser → pilih <strong>Izinkan (Allow)</strong> pada Lokasi/GPS → lalu klik tombol
              di bawah ini.
            </p>
          </div>
        )}

        <div className="flex flex-col items-center justify-center gap-2.5 pt-1 sm:flex-row">
          <button
            type="button"
            disabled={locationStatus === 'requesting'}
            onClick={requestRealtimeLocation}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1F5C4D] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#16463A] disabled:opacity-60 sm:w-auto cursor-pointer"
          >
            {locationStatus === 'requesting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Mengambil Lokasi Real-Time...</span>
              </>
            ) : locationStatus === 'denied' ? (
              <>
                <RefreshCw className="h-4 w-4" />
                <span>Coba Aktifkan Lokasi Lagi</span>
              </>
            ) : (
              <>
                <Navigation className="h-4 w-4" />
                <span>Aktifkan Lokasi Real-Time Sekarang</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-2 border-t border-[#E3E9E6] pt-4">
          <p className="text-xs text-[#54605B]">
            Tidak bisa mengaktifkan GPS di perangkat ini? Pilih lokasi uji coba:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              {
                label: 'Pontianak',
                preset: {
                  lat: -0.0263,
                  lng: 109.3425,
                  district: 'Pontianak Tenggara',
                  city: 'Kota Pontianak',
                  province: 'Kalimantan Barat',
                },
              },
              {
                label: 'Ketapang',
                preset: {
                  lat: -1.836,
                  lng: 109.974,
                  district: 'Delta Pawan',
                  city: 'Kabupaten Ketapang',
                  province: 'Kalimantan Barat',
                },
              },
              {
                label: 'Semarang',
                preset: {
                  lat: -7.0521,
                  lng: 110.4355,
                  district: 'Tembalang',
                  city: 'Kota Semarang',
                  province: 'Jawa Tengah',
                },
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => useFallbackLocation(item.preset)}
                className="rounded-full border border-[#DCE5E1] bg-[#F6F8F7] px-3.5 py-1.5 text-xs font-semibold text-[#1F5C4D] hover:bg-[#E5F0EC] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[11px] text-[#7D8882]">
          Data koordinat hanya digunakan untuk memuat rumah sakit terdekat di Indonesia &amp;
          mencocokkan pendamping di sekitar Anda (patuh UU PDP).
        </p>
      </div>
    </div>
  );
};
