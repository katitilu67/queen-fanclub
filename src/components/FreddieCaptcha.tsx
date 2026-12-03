import { useCallback, useState } from 'react';
import { Check, RefreshCw } from 'lucide-react';
import RetroWindow from '@/components/RetroWindow';
import { playWrong, playClick, playEvilLaugh } from '@/sounds';

interface FreddieCaptchaProps {
  onClose: () => void;
}

const MESSAGES = [
  'Selecciona todas las casillas que contengan a Freddie Mercury',
  'No... esa no era Freddie. Inténtalo de nuevo',
  '¿En serio? Ese era obviamente Brian May',
  'Creíste que era Freddie. Era Roger Taylor con peluca',
  'Sigue intentando. Freddie creería en ti (mentira)',
  'OK esto ya es ridículo. Pero sigue.',
];

const CLOSE_AFTER_FAILS = 4;

function buildGrid(seed: number) {
  return Array.from({ length: 9 }, (_, i) => {
    const r = (seed * (i + 7)) % 4;
    return {
      isFreddie: r === 0,
      color: r === 0 ? '#f8bbd0' : ['#eaf4fb', '#fff9c4', '#f3ecf7'][r - 1],
    };
  });
}

export default function FreddieCaptcha({ onClose }: FreddieCaptchaProps) {
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [verifying, setVerifying] = useState(false);
  const [failCount, setFailCount] = useState(0);
  const [shake, setShake] = useState(false);

  const grid = buildGrid(failCount * 37 + 11);

  const toggleCell = useCallback((idx: number) => {
    playClick();
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  }, []);

  const handleVerify = useCallback(() => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setSelected(new Set());
      setFailCount((f) => f + 1);
      if (failCount + 1 >= CLOSE_AFTER_FAILS) playEvilLaugh();
      else playWrong();
    }, 1200);
  }, [failCount]);

  const handleRefresh = useCallback(() => {
    setSelected(new Set());
    setFailCount((f) => f + 1);
  }, []);

  const canClose = failCount >= CLOSE_AFTER_FAILS;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-[#f8bbd0]/60 p-4">
      <div className={`w-full max-w-sm ${shake ? 'animate-shake' : ''}`}>
        <RetroWindow title="Verificación anti-robot" icon="info">
          <div className="mb-2 flex items-center justify-between text-[11px] text-[#5dade2]">
            <span>Ayuda del sitio</span>
            <span>Intento #{failCount + 1}</span>
          </div>

          <div className="win-sunken mb-3 bg-white p-2">
            <div className="captcha-grid">
              {grid.map((cell, idx) => (
                <div
                  key={idx}
                  onClick={() => toggleCell(idx)}
                  className={`captcha-cell ${selected.has(idx) ? 'selected' : ''}`}
                  style={{ background: cell.color }}
                >
                  {cell.isFreddie && <span className="text-[8px] font-bold leading-none text-[#c41e5a]/60">F?</span>}
                </div>
              ))}
            </div>
          </div>

          <p className="mb-3 flex min-h-[32px] items-center justify-center text-center text-xs text-[#2874A6]">
            {MESSAGES[Math.min(failCount, MESSAGES.length - 1)]}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              title="Refrescar (no ayuda)"
              className="win-btn flex items-center px-2 py-2"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleVerify}
              disabled={verifying || selected.size === 0}
              className="win-btn flex-1 py-2 font-bold"
            >
              {verifying ? 'Verificando...' : canClose ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4" /> Rendirte
                </span>
              ) : 'Verificar'}
            </button>
          </div>

          {canClose && (
            <div className="mt-4 text-center">
              <p className="mb-1 text-[11px] text-[#5dade2]">¿Te rindes? OK, puedes cerrar...</p>
              <button type="button" onClick={onClose} className="text-[11px] text-[#2874A6] underline">
                cerrar este cartel molesto
              </button>
            </div>
          )}
        </RetroWindow>
      </div>
    </div>
  );
}
