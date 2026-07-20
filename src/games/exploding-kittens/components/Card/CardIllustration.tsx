import React from 'react';
import explodingKittenImg from '../../assets/exploding-kitten.png';
import defuseImg from '../../assets/defuse.png';
import skipImg from '../../assets/skip.png';
import attackImg from '../../assets/attack.png';
import shuffleImg from '../../assets/shuffle.png';
import nopeImg from '../../assets/nope.png';
import seeTheFutureImg from '../../assets/see-the-future.png';
import beardCatImg from '../../assets/beard-cat.png';
import cattermelonImg from '../../assets/cattermelon.png';
import hairyPotatoCatImg from '../../assets/hairy-potato-cat.png';
import tacocatImg from '../../assets/tacocat.png';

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
        <img
          src={explodingKittenImg}
          alt="Exploding Kitten"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
      );

    case 'DEFUSE':
      return (
        <img
          src={defuseImg}
          alt="Defuse"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
      );

    case 'SKIP':
      return (
        <img
          src={skipImg}
          alt="Skip"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
      );

    case 'ATTACK':
      return (
        <img
          src={attackImg}
          alt="Attack"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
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
        <img
          src={shuffleImg}
          alt="Shuffle"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
      );

    case 'SEE_THE_FUTURE':
      return (
        <img
          src={seeTheFutureImg}
          alt="See the Future"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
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
        <img
          src={nopeImg}
          alt="Nope"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
      );

    case 'TACOCAT':
      return (
        <img
          src={tacocatImg}
          alt="Tacocat"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
      );

    case 'BEARD_CAT':
      return (
        <img
          src={beardCatImg}
          alt="Beard Cat"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
      );

    case 'CATTERMELON':
      return (
        <img
          src={cattermelonImg}
          alt="Cattermelon"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
      );

    case 'HAIRY_POTATO_CAT':
      return (
        <img
          src={hairyPotatoCatImg}
          alt="Hairy Potato Cat"
          className={`cardIllustrationSvg ${className}`}
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', borderRadius: '4px' }}
        />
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
