import type { ReactNode } from 'react';
import { X } from 'lucide-react';

type RetroIconKind = 'error' | 'sad' | 'info';

interface RetroWindowProps {
  title: string;
  icon?: RetroIconKind;
  onClose?: () => void;
  endAdornment?: ReactNode;
  className?: string;
  children: ReactNode;
}

export default function RetroWindow({
  title,
  icon,
  onClose,
  endAdornment,
  className = '',
  children,
}: RetroWindowProps) {
  return (
    <div className={`relative win-raised p-[3px] text-[13px] shadow-[6px_6px_0_#f8bbd0] ${className}`}>
      <div className="win-titlebar flex items-center justify-between gap-2 px-1.5 py-[3px] text-xs font-bold">
        <span className="truncate">{title}</span>
        <div className="flex shrink-0 items-center gap-1">
          {endAdornment}
          <span className="win-btn flex h-[16px] w-[18px] items-center justify-center px-0 text-[11px] font-bold" aria-hidden="true">_</span>
          <span className="win-btn flex h-[16px] w-[18px] items-center justify-center px-0 text-[10px] font-bold" aria-hidden="true">□</span>
          {onClose && (
            <button type="button" onClick={onClose} aria-label="Cerrar ventana" className="win-btn flex h-[16px] w-[18px] items-center justify-center bg-[#f48fb1] px-0">
              <X className="h-2.5 w-2.5" strokeWidth={4} />
            </button>
          )}
        </div>
      </div>
      <div className="flex gap-3 p-3">
        {icon && <RetroIcon kind={icon} />}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

function RetroIcon({ kind }: { kind: RetroIconKind }) {
  if (kind === 'error') {
    return (
      <svg viewBox="0 0 32 32" className="h-10 w-10 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="#f48fb1" stroke="#002266" strokeWidth="1.5" />
        <path d="M10 10L22 22M22 10L10 22" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'sad') {
    return (
      <svg viewBox="0 0 32 32" className="h-10 w-10 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="#fff59d" stroke="#002266" strokeWidth="1.5" />
        <circle cx="11" cy="12" r="2" fill="#002266" />
        <circle cx="21" cy="12" r="2" fill="#002266" />
        <path d="M10 22Q16 17 22 22" stroke="#002266" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M9 14L12 16M23 14L20 16" stroke="#2874A6" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className="h-10 w-10 shrink-0" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="#85c1e9" stroke="#002266" strokeWidth="1.5" />
      <circle cx="16" cy="9" r="2" fill="#fff" />
      <rect x="14.2" y="13" width="3.6" height="10" fill="#fff" />
    </svg>
  );
}
