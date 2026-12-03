import { CalendarDays, CheckCircle2, ChevronRight, Mail, MapPin, ShieldCheck, Users } from 'lucide-react';

const MEMBERS = [
  { name: 'Freddie Mercury', role: 'Voz principal y piano', detail: 'Una de las voces más carismáticas de la historia del rock.' },
  { name: 'Brian May', role: 'Guitarra y voz', detail: 'Guitarrista, compositor y creador de la Red Special.' },
  { name: 'Roger Taylor', role: 'Batería y voz', detail: 'Baterista y compositor de grandes himnos de Queen.' },
  { name: 'John Deacon', role: 'Bajo', detail: 'Bajista y autor de Another One Bites the Dust.' },
];

const TOUR_DATES = [
  { date: '12 de junio de 2026', city: 'Londres', venue: 'Wembley Stadium' },
  { date: '20 de junio de 2026', city: 'Buenos Aires', venue: 'Estadio Monumental' },
  { date: '4 de julio de 2026', city: 'Tokio', venue: 'Budokan Hall' },
  { date: '18 de julio de 2026', city: 'Nueva York', venue: 'Madison Square Garden' },
];

export default function GoodUxView() {
  return (
    <div className="min-h-screen bg-[#eef7fc] px-4 pb-12 pt-20 text-[#002266]">
      <div className="mx-auto max-w-5xl border-2 border-[#85C1E9] bg-[#FAF8F5] shadow-[8px_8px_0_#F48FB1]">
        <header className="border-b-4 border-[#F48FB1] bg-[#fffdf5] px-6 py-8 md:px-10">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-center">
            <img
              src="./queen.jpg"
              alt="Escudo y portada de A Night At The Opera de Queen"
              className="h-40 w-40 border-2 border-[#85C1E9] object-cover object-top shadow-[4px_4px_0_#FFF176]"
            />
            <div className="flex-1 text-center md:text-left">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2874A6]">Modo buena UX</p>
              <h1 className="font-script overflow-visible px-[30px] py-[15px] text-6xl leading-[1.4] text-[#2874A6] md:px-0 md:text-7xl" style={{ textShadow: '2px 2px 0 #F8BBD0' }}>
                Queen Fanclub
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#31577a]">
                Una experiencia clara para conocer la música, los integrantes y las fechas de Queen sin ventanas que huyan ni formularios tramposos.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                <a href="#integrantes" className="border-2 border-[#2874A6] bg-[#2874A6] px-4 py-2 text-sm font-bold text-white shadow-[4px_4px_0_#F48FB1] hover:bg-[#1f5f8d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002266]">
                  Conocer integrantes
                </a>
                <a href="#giras" className="border-2 border-[#F48FB1] bg-[#FFF59D] px-4 py-2 text-sm font-bold text-[#002266] shadow-[4px_4px_0_#85C1E9] hover:bg-[#FFF9C4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002266]">
                  Ver fechas de gira
                </a>
              </div>
            </div>
          </div>
        </header>

        <nav aria-label="Navegación principal" className="border-b-2 border-[#85C1E9] bg-[#D6EAF8] px-6 py-3 md:px-10">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
            <li><a className="underline decoration-[#F48FB1] underline-offset-4 hover:text-[#c41e5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#002266]" href="#biografia">Biografía</a></li>
            <li><a className="underline decoration-[#F48FB1] underline-offset-4 hover:text-[#c41e5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#002266]" href="#integrantes">Integrantes</a></li>
            <li><a className="underline decoration-[#F48FB1] underline-offset-4 hover:text-[#c41e5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#002266]" href="#giras">El tour</a></li>
            <li><a className="underline decoration-[#F48FB1] underline-offset-4 hover:text-[#c41e5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#002266]" href="#trivia">Trivia</a></li>
          </ul>
        </nav>

        <main className="space-y-10 px-6 py-8 md:px-10">
          <section id="biografia" aria-labelledby="biografia-titulo" className="grid gap-6 md:grid-cols-[1.4fr_0.8fr]">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#c41e5a]">Historia de la banda</p>
              <h2 id="biografia-titulo" className="text-3xl font-bold text-[#2874A6]">Biografía de Queen</h2>
              <p className="mt-4 text-sm leading-7 text-[#31577a]">
                Queen nació en Londres en 1970 y construyó una identidad única combinando rock, teatralidad y armonías vocales. La banda alcanzó una audiencia mundial con álbumes como A Night at the Opera y canciones como Bohemian Rhapsody.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#31577a]">
                Esta sección resume la información esencial. Puedes avanzar a tu ritmo y volver a cualquier apartado usando la navegación superior.
              </p>
            </div>
            <aside className="border-2 border-[#85C1E9] bg-[#EAF4FB] p-4" aria-label="Resumen de Queen">
              <div className="flex items-center gap-2 text-sm font-bold text-[#2874A6]"><ShieldCheck className="h-5 w-5" /> Información clara</div>
              <ul className="mt-4 space-y-3 text-sm text-[#31577a]">
                <li><strong>Formación:</strong> Londres, 1970</li>
                <li><strong>Estilo:</strong> Rock, pop y teatro</li>
                <li><strong>Álbum destacado:</strong> A Night at the Opera</li>
              </ul>
            </aside>
          </section>

          <section id="integrantes" aria-labelledby="integrantes-titulo">
            <div className="flex items-center gap-2">
              <Users className="h-6 w-6 text-[#F48FB1]" />
              <h2 id="integrantes-titulo" className="text-3xl font-bold text-[#2874A6]">Integrantes</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {MEMBERS.map((member) => (
                <article key={member.name} className="border-2 border-[#F8BBD0] bg-[#FFFDF5] p-4 shadow-[4px_4px_0_#D6EAF8]">
                  <h3 className="text-lg font-bold text-[#002266]">{member.name}</h3>
                  <p className="mt-1 text-sm font-bold text-[#c41e5a]">{member.role}</p>
                  <p className="mt-3 text-sm leading-6 text-[#31577a]">{member.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="giras" aria-labelledby="giras-titulo">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-6 w-6 text-[#F0A830]" />
              <div>
                <h2 id="giras-titulo" className="text-3xl font-bold text-[#2874A6]">Fechas de gira</h2>
                <p className="mt-1 text-sm text-[#31577a]">Selecciona una fecha para consultar la ciudad y el recinto.</p>
              </div>
            </div>
            <div className="mt-5 overflow-x-auto border-2 border-[#85C1E9]">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead className="bg-[#D6EAF8] text-[#002266]">
                  <tr>
                    <th scope="col" className="border-b-2 border-[#85C1E9] px-4 py-3">Fecha</th>
                    <th scope="col" className="border-b-2 border-[#85C1E9] px-4 py-3">Ciudad</th>
                    <th scope="col" className="border-b-2 border-[#85C1E9] px-4 py-3">Recinto</th>
                    <th scope="col" className="border-b-2 border-[#85C1E9] px-4 py-3"><span className="sr-only">Acción</span></th>
                  </tr>
                </thead>
                <tbody>
                  {TOUR_DATES.map((tour) => (
                    <tr key={tour.date + tour.city} className="odd:bg-[#fffdf5] even:bg-[#FFF9C4]">
                      <td className="border-b border-[#F8BBD0] px-4 py-3 font-bold">{tour.date}</td>
                      <td className="border-b border-[#F8BBD0] px-4 py-3">{tour.city}</td>
                      <td className="border-b border-[#F8BBD0] px-4 py-3">{tour.venue}</td>
                      <td className="border-b border-[#F8BBD0] px-4 py-3"><button type="button" className="font-bold text-[#2874A6] underline hover:text-[#c41e5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#002266]">Ver detalles</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="trivia" aria-labelledby="trivia-titulo" className="border-2 border-[#F48FB1] bg-[#FDE7F0] p-5">
            <h2 id="trivia-titulo" className="text-2xl font-bold text-[#2874A6]">Trivia rápida</h2>
            <details className="mt-4 border-2 border-[#F8BBD0] bg-[#FFFDF5] p-3">
              <summary className="cursor-pointer font-bold text-[#002266]">¿Quién escribió “Another One Bites the Dust”?</summary>
              <p className="mt-3 flex items-center gap-2 text-sm text-[#31577a]"><CheckCircle2 className="h-4 w-4 text-[#2f8f55]" /> John Deacon.</p>
            </details>
            <a href="#integrantes" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#2874A6] underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#002266]">Volver a integrantes <ChevronRight className="h-4 w-4" /></a>
          </section>

          <section aria-labelledby="contacto-titulo" className="border-t-2 border-dashed border-[#85C1E9] pt-6">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-[#F48FB1]" />
              <h2 id="contacto-titulo" className="text-2xl font-bold text-[#2874A6]">Contacto del club</h2>
            </div>
            <p className="mt-2 text-sm leading-6 text-[#31577a]">¿Tienes una pregunta? Escribe al equipo y recibirás una respuesta clara, sin ventanas emergentes ni botones que escapen.</p>
            <button type="button" className="mt-4 border-2 border-[#2874A6] bg-[#2874A6] px-4 py-2 text-sm font-bold text-white shadow-[4px_4px_0_#F48FB1] hover:bg-[#1f5f8d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002266]">Enviar consulta</button>
          </section>
        </main>

        <footer className="border-t-4 border-[#F48FB1] bg-[#FFF9C4] px-6 py-6 text-center md:px-10">
          <p className="text-sm font-bold text-[#2874A6]">Queen Fanclub — Equipo: Belén Guzmán y Damaris Laura — 2026</p>
          <p className="mt-2 text-xs text-[#31577a]">Una experiencia usable, legible y sin trucos para disfrutar a Queen.</p>
        </footer>
      </div>
    </div>
  );
}
