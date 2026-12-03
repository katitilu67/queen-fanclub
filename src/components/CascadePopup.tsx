import RetroWindow from '@/components/RetroWindow';

export interface CascadeEntry {
  id: number;
  x: number;
  y: number;
}

interface CascadePopupProps {
  entry: CascadeEntry;
  onDismiss: () => void;
}

const MESSAGES = [
  'Se ha producido un error al intentar cerrar esta ventana.',
  '¿Seguro que quieres cerrarla? Freddie se entristece.',
  'Error fatal: tu fidelidad a Queen ha sido puesta en cuarentena.',
  'Esta oferta está ocupada siendo legendaria. Inténtalo más tarde.',
  'ERROR 0x000QUEEN: demasiados fans detectados en esta sesión.',
  'Brian May te está mirando. No puedes cerrarme.',
  'Esta ventana no responde. Espera por favor... (sigue sin responder)',
];

export default function CascadePopup({ entry, onDismiss }: CascadePopupProps) {
  const message = MESSAGES[entry.id % MESSAGES.length];

  return (
    <div
      className="fixed z-[10000] w-72 max-w-[calc(100vw-2rem)]"
      style={{ left: `${entry.x}%`, top: `${entry.y}%`, transform: 'translate(-50%, -50%)' }}
    >
      <RetroWindow title="Error de Windows" icon="sad" onClose={onDismiss}>
        <p className="text-xs leading-snug">{message}</p>
        <div className="mt-3 flex justify-end gap-2">
          <button type="button" onClick={onDismiss} className="win-btn min-w-[76px]">
            Aceptar
          </button>
          <button type="button" onClick={onDismiss} className="win-btn min-w-[76px]">
            Cancelar
          </button>
        </div>
      </RetroWindow>
    </div>
  );
}
