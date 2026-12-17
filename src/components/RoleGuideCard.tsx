import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

export interface GuideStep {
  number: number;
  title: string;
  detail: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface RoleGuideCardProps {
  roleLabel: string;
  subtitle: string;
  steps: GuideStep[];
}

export const RoleGuideCard: React.FC<RoleGuideCardProps> = ({
  roleLabel,
  subtitle,
  steps,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-2xl border border-[#E3E9E6] bg-white px-4 py-3.5 shadow-[0_2px_10px_-4px_rgba(20,46,39,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F0] text-[#1D5E4F]">
            <HelpCircle className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D5E4F]">
              Panduan Singkat · {roleLabel}
            </p>
            <p className="text-[13px] text-[#4F5E58]">{subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#E3E9E6] bg-[#F6F8F7] px-3.5 py-1.5 text-xs font-semibold text-[#1D5E4F] hover:bg-[#EAF3F0] cursor-pointer"
        >
          {expanded ? (
            <>
              <span>Tutup</span>
              <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              <span>Lihat Panduan</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-[#E3E9E6] bg-[#F6F8F7] p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-num flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1D5E4F] text-xs font-bold text-white">
                    {step.number}
                  </span>
                  <h3 className="text-sm font-semibold text-[#182420]">{step.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5E58]">{step.detail}</p>
              </div>

              {step.actionLabel && step.onAction && (
                <button
                  type="button"
                  onClick={step.onAction}
                  className="mt-3 inline-flex items-center gap-1 self-start text-xs font-semibold text-[#1D5E4F] hover:underline cursor-pointer"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
