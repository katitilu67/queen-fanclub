import { useState, type FormEvent } from 'react';
import { Mail, PenLine, RotateCcw } from 'lucide-react';
import RetroWindow from '@/components/RetroWindow';

const FEEDBACK_MESSAGES = [
  'ERROR 503: El libro de visitas está ocupado escuchando Bohemian Rhapsody.',
  '¡Casi! Tu firma fue enviada a 1998. La recibirás en 3-5 años.',
  'ERROR 2000: El formulario no reconoce los nombres escritos después del milenio.',
  '¡Firma guardada! Probablemente en la libreta equivocada. Gracias por nada.',
];

export default function GuestbookTrap() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [newsletter, setNewsletter] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);

    if (!newsletter) {
      setFeedback('¡FALTA ALGO! Acepta recibir 47 boletines antes de firmar.');
      return;
    }

    setFeedback(FEEDBACK_MESSAGES[(nextAttempt - 1) % FEEDBACK_MESSAGES.length]);
    setMessage('');

    if (nextAttempt % 3 === 0) {
      setName('');
      setNewsletter(false);
    }
  };

  const handleReset = () => {
    setName('');
    setMessage('');
    setNewsletter(false);
    setFeedback('El botón de limpiar borró también tu paciencia.');
  };

  return (
    <RetroWindow title="Libro_de_visitas_Queen.htm - Bloc de notas" icon="info">
      <div className="mb-3 flex items-center gap-2 border-b-2 border-dotted border-[#f48fb1] pb-2">
        <PenLine className="h-5 w-5 text-[#f48fb1]" />
        <div>
          <h2 className="font-bold text-lg uppercase text-[#2874A6]">Libro de visitas</h2>
          <p className="text-[10px] text-[#5dade2]">Firma aquí para ganar un premio que no existe.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3 text-xs text-[#002266]">
        <label className="grid gap-1 font-bold" htmlFor="guest-name">
          Tu nombre de fan:
          <input
            id="guest-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            maxLength={60}
            placeholder="Escribe tu nombre aquí"
            className="win-sunken bg-[#fffdf5] px-2 py-2 font-mono text-xs text-[#002266] placeholder:text-[#5dade2]"
          />
        </label>

        <label className="grid gap-1 font-bold" htmlFor="guest-message">
          Mensaje para Queen:
          <textarea
            id="guest-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            maxLength={240}
            rows={3}
            placeholder="Escribe algo legendario..."
            className="win-sunken resize-none bg-[#fffdf5] px-2 py-2 font-mono text-xs text-[#002266] placeholder:text-[#5dade2]"
          />
        </label>

        <label className="flex items-start gap-2 border-2 border-dashed border-[#85c1e9] bg-[#eaf4fb] p-2 text-[11px]">
          <input
            type="checkbox"
            checked={newsletter}
            onChange={(event) => setNewsletter(event.target.checked)}
            className="mt-0.5 accent-[#f48fb1]"
          />
          <span>
            Acepto recibir el Boletín Real Oficial No Oficial, 47 correos diarios,
            tres cadenas de Queen y noticias sobre el peinado de John Deacon.
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <button type="submit" className="win-btn flex items-center gap-2 font-bold uppercase">
            <Mail className="h-4 w-4" />
            {attempts > 0 ? 'Reintentar firma' : 'Firmar libro'}
          </button>
          <button type="button" onClick={handleReset} className="win-btn flex items-center gap-1 text-[11px]">
            <RotateCcw className="h-3 w-3" /> Limpiar todo
          </button>
          <span className="text-[10px] text-[#c41e5a]">Intentos: {attempts}</span>
        </div>
      </form>

      {feedback && (
        <p className="mt-3 border-2 border-[#f48fb1] bg-[#fff9c4] p-2 text-xs font-bold text-[#c41e5a]">
          {feedback}
        </p>
      )}
    </RetroWindow>
  );
}
