import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import CascadePopup, { type CascadeEntry } from '@/components/CascadePopup';
import RetroWindow from '@/components/RetroWindow';
import { playEvilLaugh, playFanfare, playTick, playWindowsError } from '@/sounds';

interface WelcomePopupProps {
  onProceed: () => void;
}

const MAX_CASCADE = 24;

export default function WelcomePopup({ onProceed }: WelcomePopupProps) {
  const [count, setCount] = useState(5);
  const [cascade, setCascade] = useState<CascadeEntry[]>([]);
  const [shake, setShake] = useState(false);
  const [closed, setClosed] = useState(false);
  const nextId = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      playTick();
      setCount((c) => c + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const spawnCascade = useCallback((amount: number, replaceId?: number) => {
    setCascade((prev) => {
      const remaining = replaceId === undefined ? prev : prev.filter((e) => e.id !== replaceId);
      if (remaining.length >= MAX_CASCADE) return remaining;
      const added = Array.from({ length: amount }, () => ({
        id: nextId.current++,
        x: 20 + Math.random() * 60,
        y: 25 + Math.random() * 50,
      }));
      return [...remaining, ...added];
    });
    playWindowsError();
  }, []);

  const dismissCascade = useCallback((id: number) => spawnCascade(2, id), [spawnCascade]);

  const handleFakeClose = useCallback(() => {
    playEvilLaugh();
    setShake(true);
    setTimeout(() => setShake(false), 500);
    spawnCascade(2);
  }, [spawnCascade]);

  const handleRealClose = useCallback(() => {
    setClosed(true);
    playFanfare();
    setTimeout(onProceed, 900);
  }, [onProceed]);

  return (
    <>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#f8bbd0]/60 p-4">
        <div className={`w-full max-w-md ${shake ? 'animate-shake' : ''}`}>
          <RetroWindow
            title="Mensaje del sistema - Fanclub de Queen"
            icon="info"
            endAdornment={
              <button
                type="button"
                onClick={handleFakeClose}
                aria-label="Cerrar"
                className="win-btn flex h-[16px] w-[22px] items-center justify-center bg-[#f48fb1] px-0 text-white"
              >
                <X className="h-3.5 w-3.5" strokeWidth={4} />
              </button>
            }
          >
            <button
              type="button"
              onClick={handleRealClose}
              aria-label="Cerrar de verdad"
              className="absolute left-[2px] top-[2px] h-[4px] w-[4px] bg-[#e07ba2]/70"
            />

            <p className="text-sm font-bold">¡Bienvenido al Fanclub Oficial (no oficial) de Queen!</p>
            <p className="mt-1 text-xs">Eres el visitante número 7.832.491.003</p>

            <div className="win-sunken my-3 bg-[#fff9c4] p-3 text-center">
              <p className="text-[10px] uppercase tracking-widest text-[#5dade2]">
                Tu oferta especial termina en
              </p>
              <p className="font-bold text-6xl leading-none tabular-nums text-[#e07ba2] animate-pastel-text">{count}</p>
              <p className="mt-1 text-[10px] text-[#2874A6]">
                {count > 5 ? '(sí, subiendo. no es un error.)' : 'segundos...'}
              </p>
            </div>

            <div className="mb-3 flex items-center gap-2 border-2 border-[#f48fb1] bg-[#fde7f0] p-2 text-xs font-bold text-[#2874A6]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              ¡TOUR IMPOSIBLE DE QUEEN! COMPRA ENTRADAS AQUÍ
            </div>

            <button
              type="button"
              onClick={handleFakeClose}
              className="win-btn w-full py-2 font-bold text-lg uppercase tracking-wide"
            >
              ¡Sí, quiero unirme YA! &gt;&gt;
            </button>

            <p className="mt-2 text-[10px] leading-snug text-[#5dade2]">
              Al hacer clic aceptas recibir 47 boletines diarios, 3 llamadas de ventas y la maldición de
              Brian May. No hay botón de desuscripción.
            </p>
          </RetroWindow>
        </div>
      </div>

      {cascade.map((entry) => (
        <CascadePopup key={entry.id} entry={entry} onDismiss={() => dismissCascade(entry.id)} />
      ))}

      {closed && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-[#fff9c4] animate-flash-bg">
          <p className="px-4 text-center font-bold text-4xl uppercase text-[#2874A6]" style={{ textShadow: '2px 2px 0 #f8bbd0' }}>
            ¡Lo lograste!
            <br />
            <span className="text-2xl">eres un verdadero fan...</span>
          </p>
        </div>
      )}
    </>
  );
}
