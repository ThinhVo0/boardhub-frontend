import React from 'react';

interface PlayerAvatarProps {
  name: string;
  isBot: boolean;
  status: string;
}

export default function PlayerAvatar({ name, isBot, status }: PlayerAvatarProps) {
  const isDead = status === 'DEAD';
  const skinColor = '#ffdfca';
  const cheekColor = '#ffb3a7';
  
  if (isBot) {
    return (
      <svg className={`avatarSvg ${isDead ? 'dead' : ''}`} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#f44336" stroke="#fff" strokeWidth="3" />
        <path d="M 18,50 A 32,32 0 0,1 82,50" fill="#fbc02d" />
        <circle cx="20" cy="55" r="8" fill={skinColor} />
        <circle cx="80" cy="55" r="8" fill={skinColor} />
        <circle cx="50" cy="55" r="28" fill={skinColor} />
        <path d="M 22,46 C 30,30 45,34 50,42 C 55,34 70,30 78,46 C 75,25 25,25 22,46 Z" fill="#fbc02d" />
        <circle cx="42" cy="52" r="4" fill="#333" />
        <circle cx="58" cy="52" r="4" fill="#333" />
        <circle cx="36" cy="58" r="4" fill={cheekColor} opacity="0.6" />
        <circle cx="64" cy="58" r="4" fill={cheekColor} opacity="0.6" />
        <circle cx="50" cy="56" r="2.5" fill="#e0a080" />
        <path d="M 45,63 Q 50,68 55,63" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  } else {
    return (
      <svg className={`avatarSvg ${isDead ? 'dead' : ''}`} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#00bcd4" stroke="#fff" strokeWidth="3" />
        <path d="M 18,50 A 32,32 0 0,1 82,50" fill="#37474f" />
        <circle cx="20" cy="55" r="8" fill={skinColor} />
        <circle cx="80" cy="55" r="8" fill={skinColor} />
        <circle cx="50" cy="55" r="28" fill={skinColor} />
        <path d="M 22,46 C 30,28 45,32 50,40 C 55,32 70,28 78,46 C 75,25 25,25 22,46 Z" fill="#37474f" />
        <circle cx="42" cy="52" r="4" fill="#333" />
        <circle cx="58" cy="52" r="4" fill="#333" />
        <circle cx="36" cy="58" r="4" fill={cheekColor} opacity="0.6" />
        <circle cx="64" cy="58" r="4" fill={cheekColor} opacity="0.6" />
        <circle cx="50" cy="56" r="2.5" fill="#e0a080" />
        <path d="M 45,62 Q 50,67 55,62" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
}
