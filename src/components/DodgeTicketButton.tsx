import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Ticket } from 'lucide-react';
import { playClick, playEvilLaugh } from '@/sounds';

interface DodgeTicketButtonProps {
  onSuccess: () => void;
}

type ButtonLabel = 'Comprar Entradas' | '¡AGOTADO!' | '¡ERROR!';

const DODGE_RADIUS = 80;
const DODGE_INTERVAL = 300;
const TAUNTS = ['¡Escápame!', '¡Demasiado lento!', '¡Casi!', '¡No era ese!', '¡Otra vez desde cero!'];

export default function DodgeTicketButton({ onSuccess }: DodgeTicketButtonProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const [label, setLabel] = useState<ButtonLabel>('Comprar Entradas');
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dodgeCount = useRef(0);
  const resetTimer = useRef<number | null>(null);

  const jump = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const maxX = Math.max(60, rect.width / 2 - 70);
    const maxY = Math.max(24, rect.height / 2 - 24);
    const nextX = Math.round((Math.random() * 2 - 1) * maxX);
    const nextY = Math.round((Math.random() * 2 - 1) * maxY);
    const nextCount = dodgeCount.current + 1;

    dodgeCount.current = nextCount;
    setPos({ x: nextX, y: nextY });
    setDodges(nextCount);
    setScale(Math.random() > 0.75 ? 0.65 : 1);

    if (nextCount % 4 === 0) {
      setLabel(Math.random() > 0.5 ? '¡AGOTADO!' : '¡ERROR!');
      playEvilLaugh();
    } else {
      setLabel('Comprar Entradas');
    }

    if (nextCount % 5 === 0) playClick();
  }, []);

  useEffect(() => {
    const interval = window.setInterval(jump, DODGE_INTERVAL);
    return () => window.clearInterval(interval);
  }, [jump]);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const distance = Math.hypot(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2));
    if (distance < DODGE_RADIUS) jump();
  }, [jump]);

  const handleClick = useCallback(() => {
    if (label === 'Comprar Entradas') {
      onSuccess();
      return;
    }

    dodgeCount.current = 0;
    setDodges(0);
    setPos({ x: 0, y: 0 });
    setScale(1);
    setLabel('¡ERROR!');
    playEvilLaugh();

    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setLabel('Comprar Entradas'), 900);
  }, [label, onSuccess]);

  const taunt = dodges === 0 ? null : TAUNTS[Math.min(Math.floor((dodges - 1) / 3), TAUNTS.length - 1)];

  return (
    <div ref={containerRef} className="relative flex h-full w-full items-center justify-center" onMouseMove={handleMouseMove}>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        onMouseEnter={jump}
        onMouseOver={jump}
        className="win-btn absolute flex items-center gap-2 border-2 border-[#f48fb1] px-8 py-3 font-bold text-xl uppercase"
        style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`, transition: 'none' }}
      >
        <Ticket className="h-6 w-6" />
        {label}
      </button>
      {taunt && <p className="absolute bottom-0 font-bold text-xs text-[#e07ba2]">{taunt}</p>}
    </div>
  );
}
