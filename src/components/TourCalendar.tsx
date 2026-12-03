import { useCallback, useEffect, useState } from 'react';
import { HelpCircle, MapPin, CalendarX2 } from 'lucide-react';
import RetroWindow from '@/components/RetroWindow';
import DodgeTicketButton from '@/components/DodgeTicketButton';
import TicketErrorDialog from '@/components/TicketErrorDialog';
import FreddieCaptcha from '@/components/FreddieCaptcha';
import { ABSURD_DATE_FORMATS, TOUR_STOPS } from '@/data/tourDates';
import { downloadFakeTicket } from '@/lib/fakeTicket';
import { playClick, playTick } from '@/sounds';

interface TourDay {
  day: number;
  city: string;
  venue: string;
  absurdDate: string;
  x: number;
  y: number;
  rotation: number;
}

// Day numbers form a permutation of 1..28 (11 is coprime with 28), so every date is unique
const TOUR_DAYS: TourDay[] = TOUR_STOPS.map((stop, i) => {
  const day = ((i * 11) % 28) + 1;
  return {
    ...stop,
    day,
    absurdDate: ABSURD_DATE_FORMATS[i % ABSURD_DATE_FORMATS.length](day * (i + 1)),
    x: 6 + ((i * 47 + 11) % 84),
    y: 8 + ((i * 29 + 7) % 78),
    rotation: ((i * 23) % 24) - 12,
  };
});

// Paletas pastel alternadas para las fichas de fecha
const TILE_STYLES = [
  'bg-[#fde7f0] border-[#f48fb1]',
  'bg-[#eaf4fb] border-[#85c1e9]',
  'bg-[#fff9c4] border-[#f0a830]',
];

// Años que cambian solos mientras miras
const CHAOS_YEARS = [1973, 1985, 3007, 1969, 2026, 1492, 2077, 1975];

function ChaoticYear() {
  const [yearIdx, setYearIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      playTick();
      setYearIdx((i) => (i + 1) % CHAOS_YEARS.length);
    }, 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="animate-year-flicker text-[#c41e5a]">
      {CHAOS_YEARS[yearIdx]}
    </span>
  );
}

// Slider que se mueve solo y con inercia traicionera
function ChaosSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  useEffect(() => {
    const drift = setInterval(() => {
      onChange(Math.max(0, Math.min(27, value + (Math.random() > 0.5 ? 3 : -3))));
    }, 2000);
    return () => clearInterval(drift);
  }, [value, onChange]);

  return (
    <input
      type="range"
      min={0}
      max={27}
      value={value}
      onChange={(e) => onChange(Number(e.target.value) + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 2 : -2) : 0))}
      className="chaos-slider w-64"
      aria-label="Selector de fecha (traicionero)"
    />
  );
}

export default function TourCalendar() {
  const [hovered, setHovered] = useState<TourDay | null>(null);
  const [captchaOpen, setCaptchaOpen] = useState(false);
  const [ticketError, setTicketError] = useState(false);
  const [sliderValue, setSliderValue] = useState(0);

  const handleTicketClick = useCallback(() => {
    downloadFakeTicket();
    setTicketError(true);
  }, []);

  const sliderDay = sliderValue + 1;

  return (
    <section className="space-y-4">
      <div className="text-center">
        <h2 className="font-bold text-3xl uppercase text-[#2874A6]" style={{ textShadow: '2px 2px 0 #f8bbd0' }}>
          Gira Imposible
        </h2>
        <p className="mt-1 text-sm text-[#5dade2]">
          Año del tour: <ChaoticYear /> ~*~ Las fechas están por ahí... búscalas ~*~
        </p>
      </div>

      <RetroWindow
        title="Calendario_Gira - Explorador"
        endAdornment={
          <button
            type="button"
            onClick={() => {
              playClick();
              setCaptchaOpen(true);
            }}
            className="win-btn flex items-center gap-1 px-1.5 py-0 text-[10px]"
          >
            <HelpCircle className="h-3 w-3" /> ¿Ayuda?
          </button>
        }
      >
        {/* Tabla retro con el selector ingobernable */}
        <div className="win-sunken mb-3 flex flex-wrap items-center justify-center gap-3 bg-[#fffdf5] p-3 text-xs">
          <CalendarX2 className="h-4 w-4 text-[#f48fb1]" />
          <span className="font-bold text-[#2874A6]">Elige tu día ({sliderDay}):</span>
          <ChaosSlider value={sliderValue} onChange={setSliderValue} />
          <span className="text-[#c41e5a]">(el slider se mueve solo, buena suerte)</span>
        </div>

        <div
          className="win-sunken relative h-[560px] overflow-hidden bg-[#fdf6f0] md:h-[640px]"
          style={{
            backgroundImage:
              'radial-gradient(#f8bbd088 1.5px, transparent 1.5px), repeating-linear-gradient(45deg, #fff9c488 0 2px, transparent 2px 24px)',
            backgroundSize: '18px 18px, auto',
          }}
        >
          {TOUR_DAYS.map((td, i) => (
            <button
              type="button"
              key={td.day}
              onMouseEnter={() => setHovered(td)}
              onFocus={() => setHovered(td)}
              onClick={() => setHovered(td)}
              className={`absolute w-20 border-2 p-1.5 text-center text-[#002266] shadow-[3px_3px_0_#f8bbd0] hover:scale-110 transition-transform ${TILE_STYLES[i % TILE_STYLES.length]}`}
              style={{
                left: `${td.x}%`,
                top: `${td.y}%`,
                transform: `translate(-50%, -50%) rotate(${td.rotation}deg)`,
              }}
            >
              <span className="block font-bold text-2xl leading-none">{td.day}</span>
              <span className="block truncate text-[9px] font-bold uppercase">{td.city}</span>
            </button>
          ))}

          <div className="win-raised absolute bottom-3 left-1/2 z-30 w-[92%] max-w-md -translate-x-1/2 p-3">
            {hovered ? (
              <>
                <p className="font-bold text-xl uppercase text-[#2874A6]">Día {hovered.day}</p>
                <p className="flex items-center gap-1 text-xs font-bold text-[#002266]">
                  <MapPin className="h-3 w-3 text-[#f48fb1]" /> {hovered.city} — {hovered.venue}
                </p>
                <p className="mt-1 text-xs italic text-[#5dade2]">{hovered.absurdDate}</p>
              </>
            ) : (
              <p className="text-xs text-[#5dade2]">Pasa el mouse sobre una fecha (si logras encontrarla).</p>
            )}
          </div>
        </div>
      </RetroWindow>

      <div className="relative flex h-32 items-center justify-center">
        <DodgeTicketButton onSuccess={handleTicketClick} />
      </div>

      <p className="text-center text-xs text-[#f48fb1]">
        ~*~ Las entradas cuestan 3 riñones y una promesa de fidelidad eterna ~*~
      </p>

      {ticketError && <TicketErrorDialog onClose={() => setTicketError(false)} />}
      {captchaOpen && <FreddieCaptcha onClose={() => setCaptchaOpen(false)} />}
    </section>
  );
}
