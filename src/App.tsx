import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { ToastViewport } from './components/ToastViewport';
import { CareWorkspaceModal } from './components/CareWorkspaceModal';
import { SosSafetyModal } from './components/SosSafetyModal';
import { CertificateModal } from './components/CertificateModal';
import { CompanionVerifyModal } from './components/CompanionVerifyModal';
import { HelpGuideModal } from './components/HelpGuideModal';
import { InstallAppModal } from './components/InstallAppModal';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { PatientDashboardPage } from './pages/PatientDashboardPage';
import { CompanionDashboardPage } from './pages/CompanionDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { RequestHelpPage } from './pages/RequestHelpPage';
import { ExploreMatchPage } from './pages/ExploreMatchPage';
import { FamilyDashboardPage } from './pages/FamilyDashboardPage';
import { VolunteerHubPage } from './pages/VolunteerHubPage';
import { PerantauGuidePage } from './pages/PerantauGuidePage';
import { DonationSustPage } from './pages/DonationSustPage';

const AppShell: React.FC = () => {
  const { route, navigate } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-7 pb-10 sm:px-8 sm:pt-10">
        {route === 'home' && <HomePage />}
        {route === 'login' && <LoginPage />}
        {route === 'patient-dashboard' && <PatientDashboardPage />}
        {route === 'companion-dashboard' && <CompanionDashboardPage />}
        {route === 'admin-dashboard' && <AdminDashboardPage />}
        {route === 'request' && <RequestHelpPage />}
        {route === 'explore' && <ExploreMatchPage />}
        {route === 'family' && <FamilyDashboardPage />}
        {route === 'volunteer' && <VolunteerHubPage />}
        {route === 'guide' && <PerantauGuidePage />}
        {route === 'donation' && <DonationSustPage />}
      </main>

      <footer className="border-t border-[#E3E9E6] bg-white pb-24 pt-8 lg:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#4F5E58] sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-[#182420]">
              Teman Pulih · Layanan Pendampingan Pasien Seluruh Indonesia
            </p>
            <p className="mt-0.5">
              Pendampingan masyarakat non-medis untuk pasien perantau · Patuh UU PDP &amp; Escrow
              Aman.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('guide')}
              className="hover:text-[#1D5E4F] cursor-pointer"
            >
              Panduan BPJS
            </button>
            <button
              type="button"
              onClick={() => navigate('donation')}
              className="hover:text-[#1D5E4F] cursor-pointer"
            >
              Donasi Silang
            </button>
          </div>
        </div>
      </footer>

      <CareWorkspaceModal />
      <SosSafetyModal />
      <CertificateModal />
      <CompanionVerifyModal />
      <HelpGuideModal />
      <InstallAppModal />
      <ToastViewport />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
