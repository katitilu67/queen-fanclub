export type ExperienceMode = 'nightmare' | 'good';

interface ModeSwitcherProps {
  mode: ExperienceMode;
  onChange: (mode: ExperienceMode) => void;
}

export default function ModeSwitcher({ mode, onChange }: ModeSwitcherProps) {
  return (
    <div className="fixed left-1/2 top-3 z-[12000] flex w-[calc(100%-1rem)] max-w-2xl -translate-x-1/2 items-center justify-center gap-1 border-2 border-[#2874A6] bg-[#FAF8F5] p-1 text-center shadow-[4px_4px_0_#F48FB1]">
      <span className="hidden px-2 text-[11px] font-bold text-[#002266] sm:inline">Comparar experiencia:</span>
      <button
        type="button"
        aria-pressed={mode === 'nightmare'}
        onClick={() => onChange('nightmare')}
        className={`border-2 px-2 py-1 text-[11px] font-bold transition-none sm:px-3 ${
          mode === 'nightmare'
            ? 'border-[#F48FB1] bg-[#FFF59D] text-[#002266]'
            : 'border-transparent bg-[#FAF8F5] text-[#5D8BAA] hover:border-[#85C1E9]'
        }`}
      >
        Pesadilla de UX (Y2K)
      </button>
      <button
        type="button"
        aria-pressed={mode === 'good'}
        onClick={() => onChange('good')}
        className={`border-2 px-2 py-1 text-[11px] font-bold transition-none sm:px-3 ${
          mode === 'good'
            ? 'border-[#2874A6] bg-[#D6EAF8] text-[#002266]'
            : 'border-transparent bg-[#FAF8F5] text-[#5D8BAA] hover:border-[#85C1E9]'
        }`}
      >
        Buena UX (Usabilidad)
      </button>
    </div>
  );
}
