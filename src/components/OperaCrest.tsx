// Escudo ilustrado estilo "A Night at the Opera": leones, fénix y hadas en pastel
export default function OperaCrest({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 200"
      className={className}
      role="img"
      aria-label="Escudo estilo A Night at the Opera"
    >
      {/* Fondo del escudo */}
      <ellipse cx="110" cy="100" rx="100" ry="92" fill="#fdf6f0" stroke="#f48fb1" strokeWidth="3" />
      <ellipse cx="110" cy="100" rx="88" ry="80" fill="#fffdf5" stroke="#85c1e9" strokeWidth="2" />

      {/* Corona superior */}
      <g>
        <path
          d="M75 30 L80 14 L92 26 L100 10 L110 24 L120 10 L128 26 L140 14 L145 30 Z"
          fill="#fff59d"
          stroke="#f0a830"
          strokeWidth="2"
        />
        <circle cx="80" cy="14" r="3" fill="#f48fb1" />
        <circle cx="110" cy="10" r="3" fill="#85c1e9" />
        <circle cx="140" cy="14" r="3" fill="#f48fb1" />
      </g>

      {/* Fénix central (pájaro estilizado) */}
      <g>
        <path
          d="M110 60 Q125 75 118 95 Q112 110 110 125 Q108 110 102 95 Q95 75 110 60 Z"
          fill="#f0a830"
          stroke="#e09628"
          strokeWidth="1.5"
        />
        <path d="M110 65 Q118 78 112 92" fill="none" stroke="#fff59d" strokeWidth="2" />
        <circle cx="110" cy="68" r="3" fill="#fffdf5" />
        {/* Alas izquierda */}
        <path d="M108 78 Q85 70 78 88 Q95 88 106 92 Z" fill="#85c1e9" stroke="#5dade2" strokeWidth="1.5" />
        {/* Alas derecha */}
        <path d="M112 78 Q135 70 142 88 Q125 88 114 92 Z" fill="#85c1e9" stroke="#5dade2" strokeWidth="1.5" />
        {/* Cola del fénix */}
        <path d="M104 120 Q100 140 92 150 M110 122 Q110 145 110 155 M116 120 Q120 140 128 150"
          fill="none" stroke="#f48fb1" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Leones rampantes (izquierda y derecha, simplificados) */}
      <g fill="#f48fb1" stroke="#e07ba2" strokeWidth="1.5">
        <path d="M62 95 Q55 78 68 70 Q60 90 72 95 Q64 100 62 108 Q56 118 60 128 Q66 134 74 130 L70 140 Q58 142 52 132 Q48 118 56 108 Q50 100 54 92 Q58 84 66 82 Z" />
        <path d="M158 95 Q165 78 152 70 Q160 90 148 95 Q156 100 158 108 Q164 118 160 128 Q154 134 146 130 L150 140 Q162 142 168 132 Q172 118 164 108 Q170 100 166 92 Q162 84 154 82 Z" />
      </g>
      <circle cx="66" cy="76" r="2" fill="#1b4f72" />
      <circle cx="154" cy="76" r="2" fill="#1b4f72" />

      {/* Hadas (estrellitas con alas) */}
      <g>
        <g transform="translate(84, 55)">
          <circle cx="0" cy="0" r="4" fill="#85c1e9" />
          <path d="M-2 -3 Q-10 -10 -6 -1 Z M2 -3 Q10 -10 6 -1 Z" fill="#fde7f0" stroke="#85c1e9" strokeWidth="1" />
          <path d="M0 4 L-2 10 M0 4 L2 10" stroke="#85c1e9" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <g transform="translate(136, 55)">
          <circle cx="0" cy="0" r="4" fill="#85c1e9" />
          <path d="M-2 -3 Q-10 -10 -6 -1 Z M2 -3 Q10 -10 6 -1 Z" fill="#fde7f0" stroke="#85c1e9" strokeWidth="1" />
          <path d="M0 4 L-2 10 M0 4 L2 10" stroke="#85c1e9" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Estrellitas decorativas */}
      {[
        [80, 125], [140, 125], [95, 40], [125, 40], [110, 30],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x}, ${y})`}>
          <path
            d="M0 -5 L1.5 -1.5 L5 0 L1.5 1.5 L0 5 L-1.5 1.5 L-5 0 L-1.5 -1.5 Z"
            fill={i % 2 === 0 ? '#fff59d' : '#f8bbd0'}
            stroke="#f0a830"
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* Estandarte inferior */}
      <g>
        <path d="M60 150 Q110 168 160 150 L155 172 Q110 186 65 172 Z" fill="#85c1e9" stroke="#5dade2" strokeWidth="1.5" />
        <text x="110" y="168" textAnchor="middle" fontSize="13" fontFamily="Georgia, serif" fill="#fffdf5" fontStyle="italic">
          Queen
        </text>
      </g>
    </svg>
  );
}
