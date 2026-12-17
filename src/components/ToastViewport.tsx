import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastViewport: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 right-4 z-[90] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      {toasts.map((toast) => {
        const toneMap = {
          sage: {
            bg: 'bg-[#FFFDF9] border-[#1F5C4D]/30',
            icon: <CheckCircle2 className="h-5 w-5 text-[#1F5C4D]" />,
          },
          terracotta: {
            bg: 'bg-[#FFFDF9] border-[#C86443]/40',
            icon: <AlertTriangle className="h-5 w-5 text-[#C86443]" />,
          },
          ochre: {
            bg: 'bg-[#FFFDF9] border-[#C98A2C]/40',
            icon: <Info className="h-5 w-5 text-[#C98A2C]" />,
          },
          sos: {
            bg: 'bg-[#FBEAEA] border-[#B83B3B]/50',
            icon: <AlertTriangle className="h-5 w-5 text-[#B83B3B]" />,
          },
        }[toast.variant];

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 rounded-2xl border p-4 shadow-lg transition-all ${toneMap.bg}`}
          >
            <div className="mt-0.5 shrink-0">{toneMap.icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#1E2421]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs leading-relaxed text-[#54605B]">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 text-[#7D8882] hover:bg-[#F2ECE1] hover:text-[#1E2421] cursor-pointer"
              aria-label="Tutup notifikasi"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
