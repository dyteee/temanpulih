import React from 'react';
import { Award, ShieldCheck, Star, Sparkles, FileCheck2, Heart, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INSPIRATIONAL_STORIES, SEED_BADGES } from '../data/seedData';

export const VolunteerHubPage: React.FC = () => {
  const {
    currentUser,
    companions,
    activeCompanionLevel,
    setActiveCompanionLevel,
    setCertificateModalOpen,
    setVerifyModalOpen,
  } = useApp();

  const currentProfile =
    companions.find((c) => c.id === currentUser?.companionId) ??
    companions.find((c) => c.level === activeCompanionLevel) ??
    companions[0] ?? {
      id: 'empty',
      name: currentUser?.name || 'Belum Ada Relawan Terdaftar',
      level: activeCompanionLevel,
      verifications: { communityRef: 'Silakan daftar & verifikasi sebagai Pendamping' },
      points: 0,
      completedHours: 0,
      rating: 5.0,
      avatarInitials: 'TP',
    };

  const leaderboard = [...companions].sort((a, b) => b.points - a.points);

  const progressPercent =
    activeCompanionLevel === 'Senior' ? 100 : activeCompanionLevel === 'Terpercaya' ? 68 : 28;

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F0EC] px-3 py-1 text-xs font-semibold text-[#1F5C4D]">
            <Award className="h-3.5 w-3.5" /> Gamifikasi &amp; Portofolio Pengabdian
          </span>
          <h1 className="font-display mt-2 text-3xl font-semibold text-[#1E2421]">
            Ruang Relawan &amp; Pendamping
          </h1>
          <p className="mt-1 text-sm text-[#54605B]">
            Kumpulkan poin kebaikan, raih badge kepercayaan, dan cetak sertifikat digital jam
            pengabdian untuk portofolio mahasiswa maupun pelajar.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setVerifyModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E1D5] bg-[#FFFDF9] px-4 py-2.5 text-xs font-semibold text-[#1E2421] hover:bg-[#F2ECE1] cursor-pointer"
          >
            <UserPlus className="h-4 w-4 text-[#C86443]" />
            Daftar / Verifikasi Baru
          </button>
          <button
            type="button"
            onClick={() => setCertificateModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1F5C4D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
          >
            <FileCheck2 className="h-4 w-4" />
            Cetak Sertifikat Digital
          </button>
        </div>
      </div>

      <div className="editorial-card grid gap-6 rounded-3xl p-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1F5C4D] text-base font-bold text-white">
              {currentProfile.avatarInitials}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-semibold text-[#1E2421]">
                  {currentProfile.name}
                </h2>
                <ShieldCheck className="h-5 w-5 text-[#1F5C4D]" />
              </div>
              <p className="text-xs text-[#54605B]">
                {currentProfile.verifications.communityRef} · Level{' '}
                <strong className="text-[#1F5C4D]">{activeCompanionLevel}</strong>
              </p>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1E2421]">
                Progres Level Kepercayaan (Baru → Terpercaya → Senior)
              </span>
              <span className="font-mono-num font-semibold text-[#1F5C4D]">{progressPercent}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F2ECE1]">
              <div
                className="h-full rounded-full bg-[#1F5C4D] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#54605B]">
              <span>
                {activeCompanionLevel === 'Senior'
                  ? 'Terbuka untuk semua layanan termasuk jaga rawat inap malam.'
                  : 'Selesaikan pendampingan & ulasan positif untuk naik ke level Senior.'}
              </span>
              <div className="flex gap-1">
                {(['Baru', 'Terpercaya', 'Senior'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setActiveCompanionLevel(lvl)}
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold cursor-pointer ${
                      activeCompanionLevel === lvl
                        ? 'bg-[#1F5C4D] text-white'
                        : 'bg-[#F2ECE1] text-[#54605B]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 lg:col-span-5">
          <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-4 text-center">
            <p className="font-mono-num text-2xl font-bold text-[#1F5C4D]">
              {currentProfile.points}
            </p>
            <p className="mt-1 text-[11px] text-[#54605B]">Poin Kebaikan</p>
          </div>
          <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-4 text-center">
            <p className="font-mono-num text-2xl font-bold text-[#C86443]">
              {currentProfile.completedHours}
            </p>
            <p className="mt-1 text-[11px] text-[#54605B]">Jam Pengabdian</p>
          </div>
          <div className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-4 text-center">
            <p className="font-mono-num text-2xl font-bold text-[#C98A2C]">
              {currentProfile.rating}
            </p>
            <p className="mt-1 text-[11px] text-[#54605B]">Rating Pasien</p>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#1E2421]">
          Poin &amp; Lencana Pengabdian (Badges)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SEED_BADGES.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-3xl border p-5 ${
                badge.earned
                  ? 'border-[#E8E1D5] bg-[#FFFDF9] shadow-xs'
                  : 'border-dashed border-[#D8CFC0] bg-[#FAF7F2] opacity-80'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                    badge.tone === 'sage'
                      ? 'bg-[#E5F0EC] text-[#1F5C4D]'
                      : badge.tone === 'terracotta'
                        ? 'bg-[#FAECE6] text-[#C86443]'
                        : 'bg-[#FBF2DF] text-[#C98A2C]'
                  }`}
                >
                  <Sparkles className="h-5 w-5" />
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                    badge.earned
                      ? 'bg-[#E5F0EC] text-[#1F5C4D]'
                      : 'bg-[#F2ECE1] text-[#7D8882]'
                  }`}
                >
                  {badge.earned ? 'Diraih' : 'Dalam Proses'}
                </span>
              </div>
              <h3 className="font-display mt-3 text-lg font-semibold text-[#1E2421]">
                {badge.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#54605B]">{badge.description}</p>
              <p className="mt-2 text-[11px] font-medium text-[#7D8882]">{badge.requirement}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="editorial-card rounded-3xl p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-[#1E2421]">
              Papan Apresiasi Bulanan
            </h2>
            <span className="rounded-full bg-[#FBF2DF] px-3 py-1 text-[11px] font-semibold text-[#9E6B1E]">
              Desember 2026
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {leaderboard.length === 0 ? (
              <p className="rounded-2xl bg-[#FAF7F2] p-4 text-center text-xs text-[#54605B]">
                Belum ada relawan terdaftar. Daftar sekarang untuk mulai mengumpulkan jam
                pengabdian.
              </p>
            ) : (
              leaderboard.slice(0, 5).map((person, idx) => (
                <div
                  key={person.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-num flex h-7 w-7 items-center justify-center rounded-full bg-[#1F5C4D] text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#1E2421]">{person.name}</p>
                      <p className="text-[11px] text-[#54605B]">
                        {person.completedHours} jam · Level {person.level}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono-num text-xs font-bold text-[#1F5C4D]">
                      {person.points} pts
                    </p>
                    <p className="inline-flex items-center gap-0.5 text-[11px] text-[#C98A2C]">
                      <Star className="h-3 w-3 fill-[#C98A2C]" /> {person.rating}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="space-y-4 lg:col-span-6">
          <h2 className="font-display text-xl font-semibold text-[#1E2421]">
            Cerita Inspiratif (Dengan Izin Pasien)
          </h2>
          {INSPIRATIONAL_STORIES.length === 0 ? (
            <div className="editorial-card rounded-3xl p-5 text-xs text-[#54605B]">
              Belum ada cerita pasien yang dipublikasikan. Cerita nyata akan tampil di sini setelah
              mendapat izin eksplisit pasien.
            </div>
          ) : (
            INSPIRATIONAL_STORIES.map((story) => (
              <div key={story.id} className="editorial-card rounded-3xl p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C86443]">
                  <Heart className="h-4 w-4" />
                  <span>{story.title}</span>
                </div>
                <p className="mt-2.5 text-xs italic leading-relaxed text-[#1E2421]">{story.quote}</p>
                <div className="mt-3 border-t border-[#E8E1D5] pt-2.5 text-[11px] text-[#54605B]">
                  <p className="font-semibold text-[#1E2421]">{story.author}</p>
                  <p>{story.companion}</p>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
};
