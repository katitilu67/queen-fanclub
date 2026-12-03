import { useState } from 'react';
import { Music, Crown, Guitar, Mic2, Disc3 } from 'lucide-react';
import RetroWindow from '@/components/RetroWindow';

const MEMBERS = [
  { name: 'Freddie Mercury', role: 'Voz, Piano', icon: Mic2, border: 'border-[#f48fb1]', bg: 'bg-[#fde7f0]', text: 'text-[#c41e5a]' },
  { name: 'Brian May', role: 'Guitarra', icon: Guitar, border: 'border-[#85c1e9]', bg: 'bg-[#eaf4fb]', text: 'text-[#2874A6]' },
  { name: 'Roger Taylor', role: 'Batería', icon: Music, border: 'border-[#f0a830]', bg: 'bg-[#fff9c4]', text: 'text-[#b07818]' },
  { name: 'John Deacon', role: 'Bajo', icon: Disc3, border: 'border-[#f48fb1]', bg: 'bg-[#fde7f0]', text: 'text-[#c41e5a]' },
];

// Enlaces desordenados estilo 2000s
const LINKS = ['Fotos exclusivas', 'Letras (incompletas)', 'Wallpapers 800x600', 'Libro de visitas', 'Anillo de blogs Queen', 'Contador de visitas'];

const LINK_COLORS = ['text-[#2874A6]', 'text-[#c41e5a]', 'text-[#b07818]', 'text-[#5dade2]'];
const LINK_OFFSETS = ['', 'ml-4', 'ml-8', 'ml-2', 'ml-6', 'ml-1'];

export default function BioSection() {
  const [showFull, setShowFull] = useState(false);

  return (
    <RetroWindow title="Biografía de Queen - Bloc de notas">
      <div className="mb-4 flex items-center gap-3">
        <Crown className="h-7 w-7 text-[#f0a830]" />
        <h2 className="font-bold text-2xl uppercase text-[#2874A6]" style={{ textShadow: '1px 1px 0 #f8bbd0' }}>
          La Biografía
        </h2>
      </div>

      {/* Tarjetas de integrantes con bordes pastel alternados */}
      <div className="mb-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        {MEMBERS.map((member) => (
          <div key={member.name} className={`win-raised border-2 ${member.border} ${member.bg} p-3 text-center`}>
            <member.icon className={`mx-auto mb-1 h-7 w-7 ${member.text}`} />
            <p className="text-xs font-bold text-[#002266]">{member.name}</p>
            <p className="text-[11px] text-[#5dade2]">{member.role}</p>
          </div>
        ))}
      </div>

      {/* Enlaces desordenados */}
      <div className="win-sunken mb-4 bg-[#fffdf5] p-3">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-[#5dade2]">~*~ Sección de enlaces ~*~</p>
        <ul className="space-y-1">
          {LINKS.map((link, i) => (
            <li key={link} className={`text-xs underline ${LINK_COLORS[i % LINK_COLORS.length]} ${LINK_OFFSETS[i]}`}>
              <span className="cursor-pointer hover:text-[#f48fb1]">» {link}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="win-sunken space-y-3 bg-[#fffdf5] p-4 text-sm leading-relaxed text-[#002266]">
        <p>
          Queen se formó en Londres en 1970. La banda revolucionó el rock con su estilo teatral, armonías
          complejas y la inigualable voz de Freddie Mercury. Álbumes como "A Night at the Opera" y canciones
          como "Bohemian Rhapsody" cambiaron para siempre la historia de la música.
        </p>
        <p>
          Su actuación en el Live Aid de 1985 es considerada una de las mejores presentaciones en vivo de
          todos los tiempos. Queen continúa siendo una de las bandas más influyentes...
        </p>

        {!showFull && (
          <button type="button" onClick={() => setShowFull(true)} className="win-btn text-xs">
            Leer más &gt;&gt;
          </button>
        )}

        {showFull && (
          <>
            <p className="text-[#5dade2]">
              ...pero para leer el resto necesitas responder el quiz de abajo. Sí, el que te hace empezar de
              cero si fallas una. Es la ley de este fanclub.
            </p>
            <p className="text-xs italic text-[#f48fb1]">
              "Somos los campeones, amigo. Pero primero, el quiz." (Probablemente Freddie)
            </p>
          </>
        )}
      </div>
    </RetroWindow>
  );
}
