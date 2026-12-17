import React, { useEffect, useRef, useState } from 'react';
import {
  Home,
  HeartHandshake,
  MapPin,
  Award,
  BookOpen,
  HandHeart,
  ShieldAlert,
  Globe,
  Menu,
  X,
  LogIn,
  LogOut,
  LayoutDashboard,
  HelpCircle,
  ChevronDown,
  Navigation,
  Smartphone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LOCALE_TEXT } from '../data/i18n';
import { InterfaceLocale, PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const {
    route,
    navigate,
    locale,
    setLocale,
    currentUser,
    goToMyDashboard,
    logout,
    setSosModalOpen,
    sosActive,
    setHelpGuideOpen,
    locationStatus,
    userLocation,
    requestRealtimeLocation,
    triggerNativeInstall,
  } = useApp();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const logoTapCountRef = useRef(0);
  const logoTapTimerRef = useRef<number | null>(null);
  const t = LOCALE_TEXT[locale];

  useEffect(() => {
    return () => {
      if (logoTapTimerRef.current !== null) {
        window.clearTimeout(logoTapTimerRef.current);
      }
    };
  }, []);

  const handleLogoTap = () => {
    logoTapCountRef.current += 1;
    if (logoTapTimerRef.current !== null) {
      window.clearTimeout(logoTapTimerRef.current);
    }
    if (logoTapCountRef.current >= 5) {
      logoTapCountRef.current = 0;
      setDrawerOpen(false);
      setMoreOpen(false);
      navigate('admin-dashboard');
      return;
    }
    if (logoTapCountRef.current === 1 && route !== 'home') {
      handleNavClick('home');
    }
    logoTapTimerRef.current = window.setTimeout(() => {
      logoTapCountRef.current = 0;
    }, 2500);
  };

  const myDashboardRoute: PageRoute = !currentUser
    ? 'login'
    : currentUser.role === 'pencari'
      ? 'patient-dashboard'
      : currentUser.role === 'keluarga'
        ? 'family'
        : currentUser.role === 'admin'
          ? 'admin-dashboard'
          : 'companion-dashboard';

  const primaryDesktopNav: { id: PageRoute; label: string; icon: React.ReactNode }[] =
    !currentUser
      ? [
          { id: 'home', label: t.navHome, icon: <Home className="h-4 w-4" /> },
          { id: 'login', label: 'Masuk / Daftar', icon: <LogIn className="h-4 w-4" /> },
          { id: 'explore', label: 'Cari Pendamping', icon: <MapPin className="h-4 w-4" /> },
          { id: 'guide', label: 'Panduan & RS', icon: <BookOpen className="h-4 w-4" /> },
          { id: 'donation', label: t.navDonation, icon: <HandHeart className="h-4 w-4" /> },
        ]
      : currentUser.role === 'pencari'
        ? [
            { id: 'home', label: t.navHome, icon: <Home className="h-4 w-4" /> },
            { id: 'patient-dashboard', label: 'Dashboard Pasien', icon: <LayoutDashboard className="h-4 w-4" /> },
            { id: 'explore', label: 'Cari Pendamping', icon: <MapPin className="h-4 w-4" /> },
            { id: 'request', label: t.navRequest, icon: <HeartHandshake className="h-4 w-4" /> },
            { id: 'guide', label: 'Panduan & RS', icon: <BookOpen className="h-4 w-4" /> },
          ]
        : currentUser.role === 'keluarga'
          ? [
              { id: 'home', label: t.navHome, icon: <Home className="h-4 w-4" /> },
              { id: 'family', label: 'Dashboard Keluarga', icon: <LayoutDashboard className="h-4 w-4" /> },
              { id: 'request', label: 'Pesan Keluarga', icon: <HeartHandshake className="h-4 w-4" /> },
              { id: 'explore', label: 'Cari Pendamping', icon: <MapPin className="h-4 w-4" /> },
              { id: 'guide', label: 'Panduan & RS', icon: <BookOpen className="h-4 w-4" /> },
            ]
          : currentUser.role === 'pendamping'
            ? [
                { id: 'home', label: t.navHome, icon: <Home className="h-4 w-4" /> },
                { id: 'companion-dashboard', label: 'Dashboard Pendamping', icon: <LayoutDashboard className="h-4 w-4" /> },
                { id: 'explore', label: 'Papan Tugas & Peta', icon: <MapPin className="h-4 w-4" /> },
                { id: 'volunteer', label: t.navVolunteer, icon: <Award className="h-4 w-4" /> },
                { id: 'guide', label: 'Panduan & RS', icon: <BookOpen className="h-4 w-4" /> },
              ]
            : [
                { id: 'home', label: t.navHome, icon: <Home className="h-4 w-4" /> },
                { id: 'admin-dashboard', label: 'Dashboard Admin', icon: <LayoutDashboard className="h-4 w-4" /> },
                { id: 'explore', label: 'Peta & Data', icon: <MapPin className="h-4 w-4" /> },
                { id: 'guide', label: 'Panduan & RS', icon: <BookOpen className="h-4 w-4" /> },
                { id: 'donation', label: t.navDonation, icon: <HandHeart className="h-4 w-4" /> },
              ];

  const navItems: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    ...primaryDesktopNav,
    ...(primaryDesktopNav.some((i) => i.id === 'donation')
      ? []
      : [{ id: 'donation' as PageRoute, label: t.navDonation, icon: <HandHeart className="h-4 w-4" /> }]),
  ];

  const handleNavClick = (id: PageRoute) => {
    navigate(id);
    setDrawerOpen(false);
    setMoreOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E3E9E6] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-8 sm:py-3">
          <BrandLogo onClick={handleLogoTap} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
            {primaryDesktopNav.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={`${item.id}-${item.label}`}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EAF3F0] font-semibold text-[#1D5E4F]'
                      : 'text-[#4F5E58] hover:bg-[#F0F4F2] hover:text-[#182420]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((p) => !p)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  route === 'volunteer' || route === 'donation'
                    ? 'bg-[#EAF3F0] font-semibold text-[#1D5E4F]'
                    : 'text-[#4F5E58] hover:bg-[#F0F4F2] hover:text-[#182420]'
                }`}
              >
                <span>Lainnya</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {moreOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl border border-[#E3E9E6] bg-white p-2 shadow-lg">
                  <button
                    type="button"
                    onClick={() => handleNavClick('volunteer')}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#182420] hover:bg-[#F0F4F2] cursor-pointer"
                  >
                    <Award className="h-4 w-4 text-[#1D5E4F]" />
                    <span>{t.navVolunteer}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('donation')}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#182420] hover:bg-[#F0F4F2] cursor-pointer"
                  >
                    <HandHeart className="h-4 w-4 text-[#C86443]" />
                    <span>{t.navDonation}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      requestRealtimeLocation();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#182420] hover:bg-[#F0F4F2] cursor-pointer"
                  >
                    <Navigation className="h-4 w-4 text-[#1D5E4F]" />
                    <span className="truncate">
                      {locationStatus === 'granted' && userLocation
                        ? `GPS: ${userLocation.city}`
                        : 'Aktifkan Lokasi GPS'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      void triggerNativeInstall();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#182420] hover:bg-[#F0F4F2] cursor-pointer"
                  >
                    <Smartphone className="h-4 w-4 text-[#1D5E4F]" />
                    <span>Pasang Aplikasi</span>
                  </button>
                  <div className="mt-1.5 border-t border-[#E3E9E6] px-3 pt-2 pb-1">
                    <label className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-[#73827C]">
                      <Globe className="h-3 w-3" /> Bahasa
                    </label>
                    <select
                      aria-label="Pilih bahasa antarmuka"
                      value={locale}
                      onChange={(e) => setLocale(e.target.value as InterfaceLocale)}
                      className="w-full rounded-lg border border-[#E3E9E6] bg-[#F6F8F7] px-2 py-1.5 text-xs font-medium text-[#182420] focus:outline-none cursor-pointer"
                    >
                      <option value="id">ID · Indonesia</option>
                      <option value="melayu_ptk">Melayu PTK</option>
                      <option value="jawa">Basa Jawa</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            {currentUser ? (
              <div className="hidden items-center gap-1 rounded-full border border-[#E3E9E6] bg-[#F6F8F7] p-1 sm:inline-flex">
                <button
                  type="button"
                  onClick={goToMyDashboard}
                  className="rounded-full bg-[#EAF3F0] px-3 py-1 text-xs font-semibold text-[#1D5E4F] cursor-pointer"
                >
                  {currentUser.name.split(' ')[0]}
                </button>
                <button
                  type="button"
                  onClick={logout}
                  title="Keluar Akun"
                  className="rounded-full p-1 text-[#4F5E58] hover:bg-white hover:text-[#B83B3B] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleNavClick('login')}
                className="hidden items-center gap-1.5 rounded-full border border-[#E3E9E6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1D5E4F] hover:bg-[#EAF3F0] sm:inline-flex cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Masuk</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setHelpGuideOpen(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E3E9E6] bg-[#F6F8F7] px-3 py-1.5 text-xs font-medium text-[#182420] hover:bg-[#EAF3F0] hover:text-[#1D5E4F] transition-colors cursor-pointer"
              title="Panduan Cara Pakai"
            >
              <HelpCircle className="h-4 w-4 text-[#1D5E4F]" />
              <span className="hidden sm:inline">Cara Pakai</span>
            </button>

            <button
              type="button"
              onClick={() => setSosModalOpen(true)}
              className={`inline-flex min-h-[38px] items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                sosActive
                  ? 'animate-pulse bg-[#B83B3B] text-white shadow-sm'
                  : 'border border-[#B83B3B]/30 bg-[#FBEAEA] text-[#B83B3B] hover:bg-[#B83B3B] hover:text-white'
              }`}
            >
              <ShieldAlert className="h-4 w-4" />
              <span>SOS</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E9E6] bg-white text-[#182420] lg:hidden cursor-pointer"
              aria-label="Buka menu navigasi"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#182420]/40 backdrop-blur-xs lg:hidden">
          <div className="flex h-full w-[84%] max-w-xs flex-col justify-between border-l border-[#E3E9E6] bg-white p-5 shadow-2xl">
            <div className="space-y-5 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[#E8E1D5] pb-3">
                <BrandLogo compact onClick={() => handleNavClick('home')} />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full p-2 text-[#54605B] hover:bg-[#F2ECE1] cursor-pointer"
                  aria-label="Tutup menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="rounded-2xl border border-[#E8E1D5] bg-[#FFFDF9] p-3.5">
                {currentUser ? (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-[#1E2421]">{currentUser.name}</p>
                    <p className="text-[11px] text-[#54605B]">
                      {currentUser.role === 'pencari'
                        ? 'Pasien Perantau'
                        : currentUser.role === 'keluarga'
                          ? 'Keluarga di Kampung'
                          : currentUser.role === 'admin'
                            ? 'Petugas Internal'
                            : 'Pendamping'}{' '}
                      · {currentUser.city}
                    </p>
                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleNavClick(myDashboardRoute)}
                        className="flex-1 rounded-full bg-[#1F5C4D] py-2 text-xs font-semibold text-white cursor-pointer"
                      >
                        Dashboard
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setDrawerOpen(false);
                        }}
                        className="rounded-full border border-[#E8E1D5] px-3 py-2 text-xs font-semibold text-[#B83B3B] cursor-pointer"
                      >
                        Keluar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNavClick('login')}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1F5C4D] py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    <LogIn className="h-4 w-4" /> Masuk / Daftar Akun
                  </button>
                )}
              </div>

              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    void triggerNativeInstall();
                  }}
                  className="mb-2 flex min-h-[44px] w-full items-center gap-3 rounded-2xl border border-[#C86443]/30 bg-[#FAECE6] px-3.5 text-left text-sm font-semibold text-[#B25335] cursor-pointer"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>Pasang Sebagai Aplikasi di HP</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setHelpGuideOpen(true);
                  }}
                  className="mb-2 flex min-h-[44px] w-full items-center gap-3 rounded-2xl border border-[#1F5C4D]/25 bg-[#E5F0EC] px-3.5 text-left text-sm font-semibold text-[#1F5C4D] cursor-pointer"
                >
                  <HelpCircle className="h-4 w-4" />
                  <span>Bingung? Buka Arahan Cara Pakai</span>
                </button>
                {navItems.map((item) => {
                  const active = route === item.id;
                  return (
                    <button
                      key={`drawer-${item.id}-${item.label}`}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex min-h-[44px] w-full items-center gap-3 rounded-2xl px-3.5 text-left text-sm font-medium cursor-pointer ${
                        active
                          ? 'bg-[#1F5C4D] text-white'
                          : 'text-[#1E2421] hover:bg-[#F2ECE1]'
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#E8E1D5] pt-3">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#54605B]">
                <Globe className="h-3.5 w-3.5 text-[#1F5C4D]" /> Bahasa Antarmuka
              </label>
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value as InterfaceLocale)}
                className="min-h-[42px] w-full rounded-xl border border-[#E8E1D5] bg-[#FFFDF9] px-3 text-xs font-medium text-[#1E2421]"
              >
                <option value="id">Bahasa Indonesia</option>
                <option value="melayu_ptk">Melayu Pontianak</option>
                <option value="jawa">Basa Jawa (Ramah)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Navigasi seluler"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#E3E9E6] bg-white/96 px-1.5 pt-1.5 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 gap-1">
          {[
            { id: 'home' as PageRoute, label: 'Beranda', icon: <Home className="h-4 w-4" /> },
            {
              id: myDashboardRoute,
              label:
                currentUser?.role === 'admin'
                  ? 'Admin'
                  : currentUser
                    ? 'Dashboard'
                    : 'Masuk',
              icon: <LayoutDashboard className="h-4 w-4" />,
            },
            currentUser?.role === 'admin'
              ? {
                  id: 'donation' as PageRoute,
                  label: 'Donasi',
                  icon: <HandHeart className="h-4 w-4" />,
                }
              : {
                  id: 'request' as PageRoute,
                  label: 'Bantuan',
                  icon: <HeartHandshake className="h-4 w-4" />,
                },
            { id: 'explore' as PageRoute, label: 'Peta RS', icon: <MapPin className="h-4 w-4" /> },
          ].map((item) => {
            const active = route === item.id;
            return (
              <button
                key={`bottom-${item.label}`}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  active ? 'bg-[#E5F0EC] text-[#1F5C4D]' : 'text-[#54605B]'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[11px] font-medium text-[#54605B] cursor-pointer"
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </button>
        </div>
      </nav>
    </>
  );
};
