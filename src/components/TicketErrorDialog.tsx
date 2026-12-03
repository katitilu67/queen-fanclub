import { useEffect } from 'react';
import RetroWindow from '@/components/RetroWindow';
import { playWindowsError } from '@/sounds';

interface TicketErrorDialogProps {
  onClose: () => void;
}

export default function TicketErrorDialog({ onClose }: TicketErrorDialogProps) {
  useEffect(() => {
    playWindowsError();
  }, []);

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center bg-[#f8bbd0]/60 p-4">
      <div className="w-full max-w-sm animate-shake">
        <RetroWindow title="Error del sistema" icon="error" onClose={onClose}>
          <p className="font-bold text-[#c41e5a]">Error 404: Tu paciencia no fue encontrada</p>
          <p className="mt-2 text-xs text-[#5dade2]">
            La entrada se descargó en tu carpeta de descargas. Ábrela con cuidado.
          </p>
          <div className="mt-4 flex justify-end">
            <button type="button" onClick={onClose} className="win-btn min-w-[76px]">
              Aceptar
            </button>
          </div>
        </RetroWindow>
      </div>
    </div>
  );
}
