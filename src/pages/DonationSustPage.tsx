import React, { useState } from 'react';
import { HandHeart, ShieldCheck, Building2, CheckCircle2, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FAMILY_SUBSCRIPTION_PLANS } from '../data/seedData';

export const DonationSustPage: React.FC = () => {
  const {
    campaigns,
    donations,
    donateToCampaign,
    selectedSubscriptionPlanId,
    selectSubscriptionPlan,
  } = useApp();

  const [selectedCampaignId, setSelectedCampaignId] = useState(campaigns[0]?.id ?? '');
  const [amount, setAmount] = useState(75000);
  const [donorName, setDonorName] = useState('');
  const [note, setNote] = useState('');

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCampaignId || amount < 10000) return;
    donateToCampaign(selectedCampaignId, amount, donorName, note);
    setDonorName('');
    setNote('');
  };

  return (
    <div className="space-y-10 pb-16">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAECE6] px-3 py-1 text-xs font-semibold text-[#B25335]">
          <HandHeart className="h-3.5 w-3.5" /> Gotong Royong &amp; Keberlanjutan
        </span>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#1E2421]">
          Donasi Silang &amp; Model Keberlanjutan
        </h1>
        <p className="mt-1 text-sm text-[#54605B]">
          Donatur dapat mensubsidi biaya pendampingan pasien perantau yang tidak mampu, sementara
          layanan relawan tetap 100% gratis.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-[#1E2421]">
            Program Donasi Silang Aktif
          </h2>
          {campaigns.length === 0 ? (
            <div className="editorial-card rounded-3xl p-6 text-xs text-[#54605B]">
              Belum ada program donasi silang yang sedang dibuka saat ini.
            </div>
          ) : (
            campaigns.map((camp) => {
            const pct = Math.min(100, Math.round((camp.raisedAmount / camp.targetAmount) * 100));
            const selected = camp.id === selectedCampaignId;
            return (
              <div
                key={camp.id}
                onClick={() => setSelectedCampaignId(camp.id)}
                className={`editorial-card cursor-pointer rounded-3xl p-5 transition-all ${
                  selected ? 'border-[#1F5C4D] ring-1 ring-[#1F5C4D]/30' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E5F0EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1F5C4D]">
                    {camp.urgencyTag}
                  </span>
                  <span className="font-mono-num text-xs font-semibold text-[#C86443]">
                    {camp.helpedCount} pasien terbantu
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-lg font-semibold text-[#1E2421]">
                  {camp.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#54605B]">
                  {camp.beneficiarySummary}
                </p>

                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span className="font-mono-num font-bold text-[#1F5C4D]">
                      Rp {camp.raisedAmount.toLocaleString('id-ID')}
                    </span>
                    <span className="font-mono-num text-[#7D8882]">
                      Target Rp {camp.targetAmount.toLocaleString('id-ID')} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F2ECE1]">
                    <div
                      className="h-full rounded-full bg-[#1F5C4D] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })
          )}
        </div>

        <div className="space-y-5 lg:col-span-5">
          <form onSubmit={handleDonate} className="editorial-card space-y-4 rounded-3xl p-5 sm:p-6">
            <h3 className="font-display text-xl font-semibold text-[#1E2421]">
              Salurkan Subsidi Silang
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {[50000, 75000, 150000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`font-mono-num rounded-2xl border py-2.5 text-xs font-semibold cursor-pointer ${
                    amount === preset
                      ? 'border-[#1F5C4D] bg-[#E5F0EC] text-[#1F5C4D]'
                      : 'border-[#E8E1D5] bg-[#FAF7F2] text-[#54605B]'
                  }`}
                >
                  Rp {(preset / 1000).toFixed(0)}rb
                </button>
              ))}
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1E2421]">
                Nominal Donasi (Rp)
              </label>
              <input
                type="number"
                min={10000}
                step={5000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="font-mono-num w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-xs font-semibold text-[#1E2421]"
              />
            </div>
            <input
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Nama Anda (atau kosongkan untuk Sahabat Baik)"
              className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] px-3.5 py-2.5 text-xs"
            />
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Doa atau pesan penyemangat untuk pasien perantau..."
              className="w-full rounded-xl border border-[#E8E1D5] bg-[#FAF7F2] p-3 text-xs"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F5C4D] py-3 text-xs font-semibold text-white hover:bg-[#16463A] cursor-pointer"
            >
              <Heart className="h-4 w-4" />
              Kirim Subsidi Donasi
            </button>
          </form>

          <div className="editorial-card rounded-3xl p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#7D8882]">
              Catatan Donasi Terbaru
            </h4>
            <div className="mt-3 space-y-2.5">
              {donations.slice(0, 4).map((d) => (
                <div
                  key={d.id}
                  className="rounded-2xl border border-[#E8E1D5] bg-[#FAF7F2] p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1E2421]">{d.donorName}</span>
                    <span className="font-mono-num font-bold text-[#1F5C4D]">
                      Rp {d.amount.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#54605B]">“{d.note}”</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#1E2421]">
            Paket Langganan Keluarga &amp; Pilar Keberlanjutan
          </h2>
          <p className="text-xs text-[#54605B]">
            Platform bertahan tanpa membebani relawan melalui fee kecil 5–10% pada tugas freelance,
            langganan keluarga rutin, dan kemitraan CSR/kampus.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {FAMILY_SUBSCRIPTION_PLANS.map((plan) => {
            const active = selectedSubscriptionPlanId === plan.id;
            return (
              <div key={plan.id} className="editorial-card flex flex-col justify-between rounded-3xl p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#1E2421]">
                      {plan.name}
                    </h3>
                    <div className="text-right">
                      <span className="font-mono-num text-xl font-bold text-[#1F5C4D]">
                        Rp {plan.price.toLocaleString('id-ID')}
                      </span>
                      <span className="text-xs text-[#7D8882]">{plan.period}</span>
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs text-[#54605B]">{plan.description}</p>
                  <ul className="mt-4 space-y-2 text-xs text-[#1E2421]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C4D]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => selectSubscriptionPlan(plan.id, plan.name)}
                  className={`mt-5 w-full rounded-full py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E5F0EC] text-[#1F5C4D]'
                      : 'bg-[#1F5C4D] text-white hover:bg-[#16463A]'
                  }`}
                >
                  {active ? '✓ Paket Aktif (Simulasi)' : 'Pilih Paket Keluarga'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: <ShieldCheck className="h-5 w-5 text-[#1F5C4D]" />,
              title: 'Fee Freelance 5–10%',
              desc: 'Hanya dikenakan pada tugas pendamping freelance berbayar untuk biaya server, escrow, & verifikasi. Relawan tetap 0%.',
            },
            {
              icon: <Building2 className="h-5 w-5 text-[#C86443]" />,
              title: 'Kemitraan RS & Puskesmas',
              desc: 'Kolaborasi meja informasi pasien perantau di RSUD dr. Soedarso dan FKTP sekitar kampus.',
            },
            {
              icon: <HandHeart className="h-5 w-5 text-[#C98A2C]" />,
              title: 'Kampus (KKN/Magang) & CSR',
              desc: 'Integrasi jam pengabdian mahasiswa KKN Tematik serta dukungan dana sosial perusahaan & yayasan.',
            },
          ].map((item) => (
            <div key={item.title} className="editorial-card-soft rounded-3xl p-5">
              {item.icon}
              <h4 className="mt-3 text-sm font-semibold text-[#1E2421]">{item.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#54605B]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
