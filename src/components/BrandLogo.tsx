import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1F5C4D] shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
        <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M11 23C11 16.5 15.8 11.5 23.8 11.5C26.5 11.5 28.8 12.2 30 13.2C30 21 25.3 26.5 18.2 26.5C15.5 26.5 13 25.2 11 23Z"
            fill="#FAF7F2"
            fillOpacity="0.95"
          />
          <path
            d="M10 28.5C13.2 30.8 17.8 31.4 22.5 29.8C26.5 28.4 29.2 25.2 30.5 21.5"
            stroke="#C86443"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="24" cy="17" r="2.2" fill="#1F5C4D" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-tight text-[#1E2421]">
            Teman Pulih
          </span>
          <span className="text-[11px] font-medium tracking-wide text-[#54605B]">
            Pendampingan Perantau
          </span>
        </span>
      )}
    </button>
  );
};
