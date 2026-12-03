import { ArrowLeft, ArrowRight, Home, RefreshCw, Square, Sparkles } from 'lucide-react';

const MENU_ITEMS = ['Inicio', 'Bio', 'Giras', 'Tienda', 'Foro', 'Chat', 'Ayuda'];

const TOOLBAR_ITEMS = [
  { label: 'Atrás', icon: ArrowLeft },
  { label: 'Adelante', icon: ArrowRight },
  { label: 'Detener', icon: Square },
  { label: 'Actualizar', icon: RefreshCw },
  { label: 'Inicio', icon: Home },
];

const MARQUEE_TOP =
  '★ ¡BIENVENIDO AL FANCLUB MÁS LINDO Y MOLESTO DEL MUNDO! ★ LAS ENTRADAS SE AGOTAN EN 0 SEGUNDOS ★ FREDDIE MERCURY TE ESTÁ OBSERVANDO (CON CARIÑO PASTEL) ★ NO HAY BOTÓN DE DESUSCRIPCIÓN ★ ';

const MARQUEE_BOTTOM =
  '♪ SOMOS LOS CAMPEONES, AMIGO ♪ ESTE SITIO ES ÓPTIMO EN INTERNET EXPLORER 6 ♪ FIRMA NUESTRO LIBRO DE VISITAS ♪ MEJOR VISTO A 800x600 ♪ WEBCAM DE BRIAN MAY PRÓXIMAMENTE ♪ ';

// Botones desalineados estilo 2000s
const OFFSETS = ['translate-y-0', 'translate-y-2', '-translate-y-1', 'translate-y-1', '-translate-y-2', 'translate-y-3', '-translate-y-0.5'];

export default function Header() {
  return (
    <header className="relative z-[100]">
      {/* Escudo real del álbum + título caligráfico */}
      <div className="flex flex-col items-center pt-6 pb-3 text-center">
        <div className="h-48 w-56 overflow-hidden rounded-[48%] border-2 border-[#85c1e9] bg-[#fffdf5] shadow-[4px_4px_0_#f8bbd0]">
          <img
            src="/queen%20copy.jpg"
            alt="Escudo de Queen de la portada de A Night At The Opera"
            className="h-auto w-full"
          />
        </div>
        <h1 className="font-script mt-1 overflow-visible px-[30px] py-[15px] text-6xl leading-[1.4] text-[#2874A6] md:text-7xl"
          style={{ textShadow: '2px 2px 0 #f8bbd0, -1px -1px 0 #fff9c4' }}>
          Queen Fanclub
        </h1>
        <p className="mt-1 flex items-center gap-1 text-[11px] italic text-[#5dade2]">
          <Sparkles className="h-3 w-3" />
          ~*~ mejor visto con Internet Explorer ~*~
          <Sparkles className="h-3 w-3" />
        </p>
      </div>

      {/* Menú desalineado estilo 2000s */}
      <nav className="flex flex-wrap items-center justify-center gap-2 px-4 py-2">
        {MENU_ITEMS.map((item, i) => (
          <button
            key={item}
            type="button"
            className={`win-btn px-4 py-1 font-bold ${OFFSETS[i % OFFSETS.length]}`}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Barra de herramientas tipo navegador */}
      <div className="win-raised mx-auto flex w-[95%] flex-wrap items-center gap-1 px-2 py-1">
        {TOOLBAR_ITEMS.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="win-btn flex min-w-[52px] flex-col items-center px-2 py-0.5 text-[10px] leading-tight"
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
        <div className="ml-auto flex min-w-[180px] flex-1 items-center gap-2 pr-1 text-xs">
          <span className="shrink-0">Dirección:</span>
          <div className="win-sunken flex-1 truncate bg-white px-2 py-0.5 font-mono text-[11px] text-[#2874A6]">
            http://www.queen-fanclub-oficial-no-oficial.geocities.com/
          </div>
        </div>
      </div>
    </header>
  );
}

// Marquesina superior (fondo amarillo clarito, borde azul)
export function TopMarquee() {
  return (
    <div className="overflow-hidden border-y-2 border-[#5dade2] bg-[#FFF9C4] py-1">
      <div className="animate-marquee flex w-max text-sm font-bold text-[#002266]">
        <span className="pr-8">{MARQUEE_TOP}</span>
        <span className="pr-8">{MARQUEE_TOP}</span>
      </div>
    </div>
  );
}

// Marquesina inferior, más lenta
export function BottomMarquee() {
  return (
    <div className="overflow-hidden border-y-2 border-[#f48fb1] bg-[#FFF9C4] py-1">
      <div className="animate-marquee-slow flex w-max text-sm font-bold text-[#e07ba2]">
        <span className="pr-8">{MARQUEE_BOTTOM}</span>
        <span className="pr-8">{MARQUEE_BOTTOM}</span>
      </div>
    </div>
  );
}
