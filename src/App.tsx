import { useState } from 'react';
import WelcomePopup from '@/components/WelcomePopup';
import Header, { BottomMarquee, TopMarquee } from '@/components/Header';
import QuizSection from '@/components/QuizSection';
import TourCalendar from '@/components/TourCalendar';
import BioSection from '@/components/BioSection';
import GuestbookTrap from '@/components/GuestbookTrap';
import GoodUxView from '@/components/GoodUxView';
import ModeSwitcher, { type ExperienceMode } from '@/components/ModeSwitcher';

export default function App() {
  const [mode, setMode] = useState<ExperienceMode>('nightmare');

  return (
    <>
      <ModeSwitcher mode={mode} onChange={setMode} />
      {mode === 'good' ? <GoodUxView /> : <NightmareExperience />}
    </>
  );
}

function NightmareExperience() {
  const [entered, setEntered] = useState(false);
  const [quizPassed, setQuizPassed] = useState(false);

  return (
    <div className="min-h-screen pb-10 pt-20">
      <TopMarquee />

      <div className="main-box mx-auto mt-4 w-[850px] max-w-[95vw] p-1">
        <Header />

        <main className="space-y-6 px-6 pb-8 pt-2">
          {!entered ? (
            <>
              <LandingContent />
              <WelcomePopup onProceed={() => setEntered(true)} />
            </>
          ) : (
            <>
              <div className="pt-2 text-center">
                <h2 className="text-3xl font-bold uppercase text-[#e07ba2]" style={{ textShadow: '2px 2px 0 #fff9c4' }}>
                  Sobreviviste al anuncio
                </h2>
                <p className="mt-2 text-xs text-[#5dade2]">~*~ ahora sobrevive al resto del sitio ~*~</p>
              </div>

              <BioSection />

              <div className="scroll-mt-32">
                {!quizPassed && (
                  <div className="mb-4 text-center">
                    <p className="mt-2 text-sm font-bold text-[#2874A6]">Para ver las giras, primero supera el muro de contención</p>
                  </div>
                )}
                <QuizSection onPass={() => setQuizPassed(true)} />
              </div>

              {quizPassed && (
                <div className="border-t-2 border-dashed border-[#85c1e9] pt-6">
                  <TourCalendar />
                </div>
              )}

              <GuestbookTrap />
            </>
          )}

          <footer className="border-t-2 border-dotted border-[#f48fb1] pt-6 text-center">
            <p className="text-xs font-bold text-[#2874A6]">Queen Fanclub — Equipo: Belén Guzmán y Damaris Laura — 2026</p>
            <p className="mt-2 text-[11px] text-[#5dade2]">Sitio aprobado por nadie, optimizado para Internet Explorer y condenado a no cargar bien.</p>
            <p className="mt-1 text-[10px] text-[#f48fb1]">Gracias por sufrir nuestra experiencia. No hay desuscripción ni botón de salida.</p>
          </footer>
        </main>
      </div>

      <BottomMarquee />
    </div>
  );
}

function LandingContent() {
  return (
    <div className="px-4 py-6 text-center">
      <h2 className="text-3xl font-bold uppercase text-[#2874A6]" style={{ textShadow: '2px 2px 0 #f8bbd0' }}>Portal de fans</h2>
      <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#002266]">El fanclub más espectacular, molesto y pastel del mundo. Bienvenido a la experiencia definitiva ~*~</p>

      <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
        {[
          { label: 'Fans', value: '9.9M' },
          { label: 'Conciertos', value: '847' },
          { label: 'Anuncios', value: '∞' },
        ].map((stat) => (
          <div key={stat.label} className="win-raised p-3 text-center">
            <p className="text-3xl font-bold text-[#e07ba2]">{stat.value}</p>
            <p className="text-[10px] uppercase tracking-wide text-[#5dade2]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-[#2874A6]">Para entrar al fanclub, cierra el anuncio de bienvenida...</p>
        <p className="mt-1 text-[10px] text-[#f48fb1]">(pista: la X grande no funciona)</p>
      </div>
    </div>
  );
}
