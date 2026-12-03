import { useState, useCallback } from 'react';
import { CheckCircle2, XCircle, Trophy, RotateCcw } from 'lucide-react';
import RetroWindow from '@/components/RetroWindow';
import { playWrong, playFanfare, playClick } from '@/sounds';

interface QuizSectionProps {
  onPass: () => void;
}

interface Question {
  q: string;
  options: string[];
  correct: number;
}

const QUESTIONS: Question[] = [
  {
    q: '¿Quién fue el vocalista principal de Queen?',
    options: ['Freddie Mercury', 'Brian May', 'Roger Taylor', 'John Deacon'],
    correct: 0,
  },
  {
    q: '¿En qué año se formó Queen?',
    options: ['1968', '1970', '1973', '1975'],
    correct: 1,
  },
  {
    q: '¿Qué instrumento tocaba Brian May?',
    options: ['Bajo', 'Batería', 'Guitarra', 'Teclados'],
    correct: 2,
  },
  {
    q: '¿Cuál de estos NO es un álbum de Queen?',
    options: ['A Night at the Opera', 'News of the World', 'The Game', 'Abbey Road'],
    correct: 3,
  },
  {
    q: '¿En qué ciudad nació Freddie Mercury?',
    options: ['Londres', 'Zanzíbar', 'Bombay', 'Nueva York'],
    correct: 1,
  },
  {
    q: '¿Qué canción de Queen empieza con un pasaje a capella?',
    options: ['Bohemian Rhapsody', 'We Will Rock You', 'Radio Ga Ga', 'Another One Bites the Dust'],
    correct: 0,
  },
  {
    q: '¿Quién escribió "Another One Bites the Dust"?',
    options: ['Freddie Mercury', 'Brian May', 'John Deacon', 'Roger Taylor'],
    correct: 2,
  },
  {
    q: '¿Qué año se publicó "Bohemian Rhapsody"?',
    options: ['1973', '1975', '1977', '1980'],
    correct: 1,
  },
  {
    q: '¿Cómo se llama el baterista de Queen?',
    options: ['Roger Taylor', 'Keith Moon', 'Ringo Starr', 'Phil Collins'],
    correct: 0,
  },
  {
    q: '¿Qué instrumento NO tocaba Freddie Mercury en vivo habitualmente?',
    options: ['Piano', 'Guitarra acústica', 'Batería', 'Ninguna'],
    correct: 2,
  },
];

export default function QuizSection({ onPass }: QuizSectionProps) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [attempts, setAttempts] = useState(1);
  const [passed, setPassed] = useState(false);
  const [shakeWrong, setShakeWrong] = useState(false);

  const handleAnswer = useCallback((idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);

    if (idx === QUESTIONS[current].correct) {
      playClick();
      setTimeout(() => {
        if (current + 1 >= QUESTIONS.length) {
          setPassed(true);
          playFanfare();
        } else {
          setCurrent((c) => c + 1);
          setSelected(null);
          setShowResult(false);
        }
      }, 600);
    } else {
      playWrong();
      setShakeWrong(true);
      setTimeout(() => {
        setShakeWrong(false);
        setCurrent(0);
        setSelected(null);
        setShowResult(false);
        setAttempts((a) => a + 1);
      }, 1500);
    }
  }, [current, showResult]);

  if (passed) {
    return (
      <RetroWindow title="Acceso concedido - Muro de contención" icon="info">
        <div className="text-center">
          <Trophy className="mx-auto mb-2 h-12 w-12 text-[#f0a830]" />
          <p className="font-bold text-2xl uppercase text-[#2874A6]">¡Eres un verdadero fan!</p>
          <p className="mt-1 text-xs text-[#002266]">Respondiste las {QUESTIONS.length} preguntas correctamente.</p>
          <p className="mb-4 text-[11px] text-[#5dade2]">
            Te tomó {attempts} {attempts === 1 ? 'intento' : 'intentos'}.
          </p>
          <button type="button" onClick={onPass} className="win-btn px-6 py-2 font-bold text-base uppercase">
            Ver las fechas de gira &gt;&gt;
          </button>
        </div>
      </RetroWindow>
    );
  }

  const question = QUESTIONS[current];
  const wrongAnswered = showResult && selected !== question.correct;

  return (
    <div className={shakeWrong ? 'animate-shake' : ''}>
      <RetroWindow title="Muro de contención - Quiz de Queen" icon="sad">
        <div className="mb-3 flex items-start justify-between gap-2">
          <p className="text-[11px] leading-snug text-[#5dade2]">
            Para acceder a la biografía, responde TODO correctamente. Un solo fallo y empiezas de cero.
          </p>
          <div className="shrink-0 text-right text-xs">
            <p className="font-bold text-[#2874A6]">Pregunta {current + 1}/{QUESTIONS.length}</p>
            <p className="text-[#c41e5a]">Intento #{attempts}</p>
          </div>
        </div>

        <div className="win-sunken mb-4 h-4 w-full bg-white p-[2px]">
          <div
            className="h-full bg-[#f48fb1] transition-all duration-300"
            style={{ width: `${(current / QUESTIONS.length) * 100}%` }}
          />
        </div>

        <p className="mb-4 text-base font-bold leading-snug text-[#2874A6]">{question.q}</p>

        <div className="grid gap-2">
          {question.options.map((opt, idx) => {
              let stateClass = 'win-raised hover:bg-[#fff9c4]';
            if (showResult) {
              if (idx === question.correct) stateClass = 'win-sunken bg-[#d4f5d4] text-[#1e7a3c]';
              else if (idx === selected) stateClass = 'win-sunken bg-[#fde7f0] text-[#c41e5a]';
              else stateClass = 'win-sunken bg-[#f5f0ec] text-[#c9a3b8]';
            }
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleAnswer(idx)}
                disabled={showResult}
                className={`flex items-center justify-between px-3 py-2 text-left text-sm font-semibold text-[#002266] ${stateClass}`}
              >
                <span>{opt}</span>
                {showResult && idx === question.correct && <CheckCircle2 className="h-4 w-4 text-[#1e7a3c]" />}
                {showResult && idx === selected && idx !== question.correct && (
                  <XCircle className="h-4 w-4 text-[#c41e5a]" />
                )}
              </button>
            );
          })}
        </div>

        {wrongAnswered && (
          <div className="mt-4 text-center">
            <p className="font-bold text-2xl uppercase text-[#c41e5a] animate-wobble">¡Incorrecto!</p>
            <p className="text-[11px] text-[#5dade2]">Vuelves al principio. Tal cual.</p>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between text-[11px] text-[#5dade2]">
          <span className="flex items-center gap-1">
            <RotateCcw className="h-3 w-3" /> Fallar = reiniciar todo
          </span>
          <span>{attempts > 1 ? '¿A que duele?' : ''}</span>
        </div>
      </RetroWindow>
    </div>
  );
}
