import React from 'react';

interface CardIllustrationProps {
  type: string;
  className?: string;
}

export default function CardIllustration({ type, className = '' }: CardIllustrationProps) {
  const svgProps = {
    className: `cardIllustrationSvg ${className}`,
    viewBox: '0 0 100 100',
    width: '100%',
    height: '100%',
    style: { display: 'block' }
  };

  switch (type) {
    case 'EXPLODING_KITTEN':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#ffebee" />
          <path d="M 50,15 L 60,35 L 82,30 L 68,48 L 85,68 L 58,64 L 50,85 L 42,64 L 15,68 L 32,48 L 18,30 L 40,35 Z" fill="#ff7043" />
          <path d="M 50,22 L 57,38 L 74,34 L 63,48 L 76,64 L 56,60 L 50,77 L 44,60 L 24,64 L 37,48 L 26,34 L 43,38 Z" fill="#ffca28" />
          <circle cx="42" cy="58" r="16" fill="#263238" />
          <rect x="40" y="39" width="4" height="4" fill="#37474f" />
          <path d="M 42,39 Q 46,30 55,32 T 62,25" fill="none" stroke="#cfd8dc" strokeWidth="2.5" />
          <path d="M 62,25 L 66,21 M 62,25 L 58,21 M 62,25 L 66,29 M 62,25 L 58,29" stroke="#ff8f00" strokeWidth="2" />
          <circle cx="50" cy="56" r="8" fill="#fff" />
          <circle cx="47" cy="55" r="1" fill="#000" />
          <circle cx="53" cy="55" r="1" fill="#000" />
          <path d="M 48,58 Q 50,60 52,58" fill="none" stroke="#e91e63" strokeWidth="1" />
          <path d="M 42,48 L 44,42 L 48,49 M 58,48 L 56,42 L 52,49" fill="#fff" stroke="#37474f" strokeWidth="1" />
        </svg>
      );

    case 'DEFUSE':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#e8f5e9" />
          <path d="M 28,68 C 22,60 30,30 46,26 C 62,22 74,44 68,64 C 62,80 34,76 28,68 Z" fill="#4caf50" stroke="#1b5e20" strokeWidth="2" />
          <path d="M 32,64 C 28,58 35,38 46,34 C 57,30 65,48 61,62 C 57,74 36,70 32,64 Z" fill="#81c784" />
          <circle cx="34" cy="42" r="1.5" fill="#2e7d32" />
          <circle cx="30" cy="52" r="1.5" fill="#2e7d32" />
          <circle cx="44" cy="62" r="1.5" fill="#2e7d32" />
          <circle cx="58" cy="42" r="1.5" fill="#2e7d32" />
          <circle cx="40" cy="46" r="3.5" fill="#fff" stroke="#1b5e20" strokeWidth="1.5" />
          <circle cx="50" cy="44" r="3.5" fill="#fff" stroke="#1b5e20" strokeWidth="1.5" />
          <circle cx="40" cy="46" r="1.5" fill="#000" />
          <circle cx="50" cy="44" r="1.5" fill="#000" />
          <circle cx="35" cy="50" r="2.5" fill="#ff8a80" opacity="0.6" />
          <circle cx="55" cy="48" r="2.5" fill="#ff8a80" opacity="0.6" />
          <path d="M 43,51 Q 45,55 47,51" fill="none" stroke="#1b5e20" strokeWidth="2" strokeLinecap="round" />
          <path d="M 68,64 Q 78,66 75,50" fill="none" stroke="#d32f2f" strokeWidth="2" />
          <path d="M 75,50 L 78,44 M 75,50 L 72,44" stroke="#d32f2f" strokeWidth="2" />
        </svg>
      );

    case 'SKIP':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#e3f2fd" />
          <path d="M 24,62 C 20,62 16,56 18,50 C 16,42 22,34 30,36 C 36,28 48,28 54,34 C 62,30 72,36 72,44 C 78,46 80,54 76,60 C 74,64 68,64 66,62 Z" fill="#ffffff" />
          <path d="M 32,54 C 32,46 44,42 52,48 C 58,52 62,60 54,64 C 46,68 32,62 32,54 Z" fill="#cfd8dc" stroke="#455a64" strokeWidth="1.5" />
          <path d="M 40,54 C 40,50 48,48 52,52 C 54,54 54,58 50,60" fill="#b0bec5" />
          <path d="M 34,48 L 30,42 L 38,46 Z" fill="#cfd8dc" stroke="#455a64" strokeWidth="1.5" />
          <path d="M 42,48 L 44,42 L 46,47 Z" fill="#cfd8dc" stroke="#455a64" strokeWidth="1.5" />
          <path d="M 33,52 L 36,52 M 43,51 L 46,51" stroke="#455a64" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 54,64 Q 62,66 60,56" fill="none" stroke="#455a64" strokeWidth="2.5" strokeLinecap="round" />
          <text x="64" y="34" fontSize={10} fontWeight="bold" fill="#1e88e5" fontFamily="sans-serif">Z</text>
          <text x="70" y="27" fontSize={7} fontWeight="bold" fill="#1e88e5" fontFamily="sans-serif">z</text>
        </svg>
      );

    case 'ATTACK':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#fff3e0" />
          <path d="M 15,25 L 85,75 M 25,15 L 95,65 M 5,35 L 75,85" stroke="#ffe082" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
          <g transform="translate(10, 10) rotate(-15)">
            <path d="M 20,40 C 20,25 35,20 45,30 C 55,40 50,55 35,55 C 25,55 20,48 20,40 Z" fill="#90a4ae" stroke="#37474f" strokeWidth="2" />
            <circle cx="28" cy="34" r="4" fill="#ff8a80" />
            <circle cx="38" cy="32" r="4" fill="#ff8a80" />
            <circle cx="46" cy="38" r="4" fill="#ff8a80" />
            <circle cx="36" cy="46" r="7" fill="#ff8a80" />
            <path d="M 28,30 L 28,24 M 38,28 L 38,22 M 48,34 L 54,30" stroke="#cfd8dc" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g transform="translate(30, 25) rotate(-15)">
            <path d="M 20,40 C 20,25 35,20 45,30 C 55,40 50,55 35,55 C 25,55 20,48 20,40 Z" fill="#90a4ae" stroke="#37474f" strokeWidth="2" />
            <circle cx="28" cy="34" r="4" fill="#ff8a80" />
            <circle cx="38" cy="32" r="4" fill="#ff8a80" />
            <circle cx="46" cy="38" r="4" fill="#ff8a80" />
            <circle cx="36" cy="46" r="7" fill="#ff8a80" />
            <path d="M 28,30 L 28,24 M 38,28 L 38,22 M 48,34 L 54,30" stroke="#cfd8dc" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'FAVOR':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#fffde7" />
          <rect x="36" y="44" width="28" height="28" fill="#ab47bc" rx="3" stroke="#4a148c" strokeWidth="2" />
          <rect x="47" y="44" width="6" height="28" fill="#ffd54f" />
          <rect x="36" y="55" width="28" height="6" fill="#ffd54f" />
          <path d="M 50,44 C 44,38 42,44 50,44 C 58,44 56,38 50,44" fill="#ffd54f" stroke="#ff8f00" strokeWidth="1.5" />
          <path d="M 50,72 Q 40,82 50,90 Q 60,82 50,72" fill="#ffb74d" stroke="#e65100" strokeWidth="1.5" />
          <circle cx="50" cy="82" r="3" fill="#ff8a80" />
          <circle cx="45" cy="78" r="1.5" fill="#ff8a80" />
          <circle cx="55" cy="78" r="1.5" fill="#ff8a80" />
        </svg>
      );

    case 'SHUFFLE':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#e8f8f5" />
          <g transform="translate(50,50)">
            <rect x="-12" y="-30" width="24" height="36" fill="#fff" stroke="#333" strokeWidth="1.5" rx="2" transform="rotate(-30)" />
            <rect x="-12" y="-30" width="24" height="36" fill="#fff" stroke="#333" strokeWidth="1.5" rx="2" transform="rotate(30)" />
            <rect x="-12" y="-30" width="24" height="36" fill="#d3584f" stroke="#333" strokeWidth="1.5" rx="2" transform="rotate(0)" />
            <path d="M -25,12 A 28,28 0 0,1 -10,-28" fill="none" stroke="#009688" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 25,-12 A 28,28 0 0,1 10,28" fill="none" stroke="#009688" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M -10,-28 L -15,-24 M -10,-28 L -8,-22" stroke="#009688" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 10,28 L 15,24 M 10,28 L 8,22" stroke="#009688" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'SEE_THE_FUTURE':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#f3e5f5" />
          <path d="M 35,74 L 65,74 L 58,64 L 42,64 Z" fill="#b0bec5" stroke="#37474f" strokeWidth="2" />
          <circle cx="50" cy="48" r="22" fill="#80deea" stroke="#00838f" strokeWidth="2" />
          <path d="M 38,38 A 16,16 0 0,1 62,38" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <circle cx="42" cy="42" r="3" fill="#fff" opacity="0.8" />
          <path d="M 40,48 Q 50,40 60,48 Q 50,56 40,48 Z" fill="#fff" stroke="#00838f" strokeWidth="1.5" />
          <circle cx="50" cy="48" r="4" fill="#ab47bc" />
          <path d="M 22,60 C 22,50 34,44 40,52" fill="none" stroke="#ffb74d" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'REVERSE':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#f3e5f5" />
          <path d="M 30,50 A 20,20 0 1,1 70,50 A 20,20 0 1,1 30,50" fill="none" stroke="#ab47bc" strokeWidth="4" strokeDasharray="6 3" strokeLinecap="round" />
          <path d="M 30,50 L 22,42 M 30,50 L 38,42" stroke="#ab47bc" strokeWidth="4" strokeLinecap="round" />
          <path d="M 70,50 L 62,58 M 70,50 L 78,58" stroke="#ab47bc" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'NOPE':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#eceff1" />
          <circle cx="50" cy="50" r="32" fill="#d32f2f" stroke="#9a0007" strokeWidth="3" />
          <line x1="28" y1="28" x2="72" y2="72" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <g transform="translate(18, 52) scale(0.6)">
            <circle cx="50" cy="50" r="24" fill="#fff" stroke="#37474f" strokeWidth="3" />
            <path d="M 34,42 L 28,34 L 40,38 Z M 66,42 L 72,34 L 60,38 Z" fill="#fff" stroke="#37474f" strokeWidth="3" />
            <circle cx="42" cy="46" r="3.5" fill="#3f51b5" />
            <circle cx="58" cy="46" r="3.5" fill="#3f51b5" />
            <path d="M 40,42 L 45,44 M 60,42 L 55,44" stroke="#000" strokeWidth="2" />
            <polygon points="50,52 46,48 54,48" fill="#e91e63" />
            <path d="M 46,58 Q 50,55 54,58" fill="none" stroke="#37474f" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'TACOCAT':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#fce4ec" />
          <path d="M 22,60 C 22,35 78,35 78,60 Z" fill="#ffd54f" stroke="#ffb300" strokeWidth="2.5" />
          <path d="M 26,50 Q 32,45 38,52 Q 44,45 50,52 Q 56,45 62,52 Q 68,45 74,50" fill="none" stroke="#4caf50" strokeWidth={6} strokeLinecap="round" />
          <circle cx="34" cy="46" r="4" fill="#e53935" />
          <circle cx="66" cy="46" r="4" fill="#e53935" />
          <circle cx="50" cy="44" r="14" fill="#fff" stroke="#37474f" strokeWidth="2" />
          <path d="M 38,36 L 36,22 L 44,28 Z M 62,36 L 64,22 L 56,28 Z" fill="#fff" stroke="#37474f" strokeWidth="2" />
          <circle cx="45" cy="42" r="2" fill="#000" />
          <circle cx="55" cy="42" r="2" fill="#000" />
          <polygon points="50,46 48,44 52,44" fill="#ff8a80" />
          <path d="M 47,49 Q 50,51 53,49" fill="none" stroke="#000" strokeWidth="1.5" />
          <path d="M 34,44 L 26,44 M 34,48 L 26,50 M 66,44 L 74,44 M 66,48 L 74,50" stroke="#37474f" strokeWidth={1} />
        </svg>
      );

    case 'BEARD_CAT':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#e0f2f1" />
          <path d="M 30,36 L 24,18 L 38,28 Z M 70,36 L 76,18 L 62,28 Z" fill="#b0bec5" stroke="#37474f" strokeWidth="2" />
          <path d="M 32,34 L 28,22 L 36,28 Z M 68,34 L 72,22 L 64,28 Z" fill="#ff8a80" />
          <circle cx="50" cy="44" r="22" fill="#b0bec5" stroke="#37474f" strokeWidth="2" />
          <circle cx="42" cy="40" r="2.5" fill="#000" />
          <circle cx="58" cy="40" r="2.5" fill="#000" />
          <polygon points="50,46 47,43 53,43" fill="#ff8a80" />
          <path d="M 32,48 C 30,68 34,84 50,84 C 66,84 70,68 68,48 C 64,54 58,52 50,52 C 42,52 36,54 32,48 Z" fill="#8d6e63" stroke="#4e342e" strokeWidth="2" />
          <path d="M 40,60 L 42,76 M 50,60 L 50,80 M 60,60 L 58,76" stroke="#4e342e" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'CATTERMELON':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#fff3e0" />
          <path d="M 20,54 C 20,78 80,78 80,54 Z" fill="#2e7d32" stroke="#1b5e20" strokeWidth="2" />
          <path d="M 25,54 C 25,73 75,73 75,54 Z" fill="#a5d6a7" />
          <path d="M 28,54 C 28,69 72,69 72,54 Z" fill="#ff5252" />
          <circle cx="38" cy="58" r="1.5" fill="#212121" />
          <circle cx="50" cy="62" r="1.5" fill="#212121" />
          <circle cx="62" cy="58" r="1.5" fill="#212121" />
          <path d="M 28,54 L 20,44 L 34,48 Z" fill="#2e7d32" stroke="#1b5e20" strokeWidth="2" />
          <path d="M 72,54 L 80,44 L 66,48 Z" fill="#2e7d32" stroke="#1b5e20" strokeWidth="2" />
          <circle cx="44" cy="50" r="1.5" fill="#fff" />
          <circle cx="56" cy="50" r="1.5" fill="#fff" />
          <path d="M 48,52 Q 50,54 52,52" fill="none" stroke="#fff" strokeWidth={1} />
          <path d="M 22,52 L 14,50 M 22,55 L 14,55 M 78,52 L 86,50 M 78,55 L 86,55" stroke="#1b5e20" strokeWidth={1} />
        </svg>
      );

    case 'HAIRY_POTATO_CAT':
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#efebe9" />
          <path d="M 30,50 C 30,34 40,28 50,28 C 60,28 70,34 70,50 C 70,66 60,72 50,72 C 40,72 30,66 30,50 Z" fill="#a1887f" stroke="#4e342e" strokeWidth="2.5" />
          <path d="M 35,32 L 32,22 L 42,28 Z M 65,32 L 68,22 L 58,28 Z" fill="#a1887f" stroke="#4e342e" strokeWidth="2.5" />
          <path d="M 37,31 L 35,25 L 41,28 Z M 63,31 L 65,25 L 59,28 Z" fill="#ff8a80" />
          <circle cx="44" cy="44" r={5} fill="#fff" stroke="#333" strokeWidth="1.5" />
          <circle cx="56" cy="44" r={5} fill="#fff" stroke="#333" strokeWidth="1.5" />
          <circle cx="45" cy="45" r="2.5" fill="#000" />
          <circle cx="55" cy="43" r="2.5" fill="#000" />
          <polygon points="50,49 48,47 52,47" fill="#ff8a80" />
          <path d="M 47,52 Q 50,54 53,52" fill="none" stroke="#4e342e" strokeWidth={2} strokeLinecap="round" />
          <circle cx="34" cy="64" r={4} fill="#8d6e63" stroke="#4e342e" strokeWidth="1.5" />
          <circle cx="66" cy="64" r={4} fill="#8d6e63" stroke="#4e342e" strokeWidth="1.5" />
          <path d="M 30,44 L 22,42 M 30,48 L 20,48 M 30,54 L 22,56 M 70,44 L 78,42 M 70,48 L 80,48 M 70,54 L 78,56" stroke="#4e342e" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 50,28 L 50,20 M 42,29 L 38,22 M 58,29 L 62,22" stroke="#4e342e" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg {...svgProps}>
          <circle cx="50" cy="50" r="44" fill="#eceff1" />
          <text x="50" y="55" textAnchor="middle" fontSize={16} fontWeight="bold" fill="#37474f" fontFamily="sans-serif">?</text>
        </svg>
      );
  }
}
