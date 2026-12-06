import React, { useEffect, useState } from 'react';
import type { VisualKind } from '../types/redbucket';

interface FoodVisualProps {
  image?: string;
  visualKind: VisualKind;
  alt: string;
  className?: string;
}

const IllustratedFood: React.FC<{ kind: VisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'fries':
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full p-3" aria-hidden="true">
          <defs>
            <linearGradient id="fryGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <g>
            <rect x="48" y="18" width="10" height="52" rx="4" fill="url(#fryGrad)" transform="rotate(-10 53 44)" />
            <rect x="61" y="12" width="10" height="58" rx="4" fill="url(#fryGrad)" transform="rotate(-3 66 41)" />
            <rect x="75" y="10" width="11" height="60" rx="4" fill="#FBBF24" />
            <rect x="89" y="14" width="10" height="55" rx="4" fill="url(#fryGrad)" transform="rotate(5 94 41)" />
            <rect x="101" y="20" width="10" height="48" rx="4" fill="url(#fryGrad)" transform="rotate(12 106 44)" />
            <path d="M44 52 L116 52 L106 106 C105 110 101 112 97 112 L63 112 C59 112 55 110 54 106 Z" fill="#C8102E" />
            <path d="M58 52 L68 52 L66 112 L59 112 Z" fill="#FFFFFF" opacity="0.92" />
            <path d="M77 52 L87 52 L86 112 L78 112 Z" fill="#FFFFFF" opacity="0.92" />
            <path d="M96 52 L106 52 L102 112 L95 112 Z" fill="#FFFFFF" opacity="0.92" />
            <ellipse cx="80" cy="84" rx="14" ry="10" fill="#FFFFFF" />
            <circle cx="80" cy="84" r="5" fill="#C8102E" />
          </g>
        </svg>
      );
    case 'coleslaw':
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full p-3" aria-hidden="true">
          <ellipse cx="80" cy="64" rx="46" ry="26" fill="#FEF3C7" />
          <path d="M42 62 C55 42 105 42 118 62 C102 74 58 74 42 62 Z" fill="#A7F3D0" />
          <path d="M52 58 Q70 46 86 58 T112 56" stroke="#F97316" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M50 64 Q74 54 96 64" stroke="#65A30D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M36 66 L124 66 L112 102 C109 107 104 109 98 109 L62 109 C56 109 51 107 48 102 Z" fill="#C8102E" />
          <rect x="34" y="62" width="92" height="8" rx="4" fill="#FFFFFF" />
        </svg>
      );
    case 'cola':
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full p-3" aria-hidden="true">
          <rect x="86" y="8" width="6" height="32" rx="3" fill="#1A1A1A" transform="rotate(14 89 24)" />
          <path d="M56 30 L104 30 L96 108 C95 111 92 113 89 113 L71 113 C68 113 65 111 64 108 Z" fill="#3B1410" />
          <path d="M59 42 L101 42 L98 76 L62 76 Z" fill="#C8102E" opacity="0.9" />
          <ellipse cx="80" cy="30" rx="26" ry="7" fill="#FFFFFF" stroke="#E5DDD3" strokeWidth="2" />
          <rect x="65" y="34" width="11" height="10" rx="2" fill="#FDE68A" opacity="0.5" transform="rotate(-12 70 39)" />
          <rect x="82" y="35" width="11" height="10" rx="2" fill="#FDE68A" opacity="0.45" transform="rotate(10 87 40)" />
          <circle cx="72" cy="59" r="3" fill="#FFFFFF" opacity="0.8" />
          <circle cx="88" cy="64" r="2.5" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );
    case 'sundae':
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full p-3" aria-hidden="true">
          <path d="M58 58 C54 44 66 36 80 34 C94 36 106 44 102 58 Z" fill="#FFFDF9" stroke="#EFE3D6" strokeWidth="1.5" />
          <path d="M64 40 C66 26 92 24 94 38 C98 44 96 52 80 52 C64 52 60 44 64 40 Z" fill="#FFFBEB" />
          <path d="M72 24 C78 16 88 22 86 30" stroke="#78350F" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M64 42 Q76 54 88 42 Q94 52 98 56" stroke="#5B2C16" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="80" cy="20" r="5" fill="#C8102E" />
          <path d="M54 58 L106 58 L98 106 C97 110 93 112 89 112 L71 112 C67 112 63 110 62 106 Z" fill="#C8102E" />
          <rect x="52" y="54" width="56" height="8" rx="4" fill="#FFFFFF" />
        </svg>
      );
    case 'pie':
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full p-3" aria-hidden="true">
          <rect x="34" y="42" width="92" height="44" rx="14" fill="#D97706" transform="rotate(-6 80 64)" />
          <rect x="38" y="46" width="84" height="36" rx="11" fill="#F59E0B" transform="rotate(-6 80 64)" />
          <path d="M54 56 L66 64 M76 52 L88 60 M98 48 L110 56" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M36 68 L120 58 L122 88 C122 93 118 97 113 98 L45 106 C40 107 36 103 36 98 Z" fill="#C8102E" />
          <rect x="58" y="76" width="44" height="10" rx="5" fill="#FFFFFF" transform="rotate(-6 80 81)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full p-3" aria-hidden="true">
          <circle cx="62" cy="48" r="18" fill="#D97706" />
          <circle cx="84" cy="42" r="20" fill="#F59E0B" />
          <circle cx="98" cy="52" r="16" fill="#B45309" />
          <path d="M48 58 L112 58 L102 108 L58 108 Z" fill="#C8102E" />
          <rect x="68" y="58" width="10" height="50" fill="#FFFFFF" />
          <rect x="86" y="58" width="10" height="50" fill="#FFFFFF" />
        </svg>
      );
  }
};

export const FoodVisual: React.FC<FoodVisualProps> = ({
  image,
  visualKind,
  alt,
  className = '',
}) => {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [image]);

  if (image && !errored) {
    return (
      <img
        src={image}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FFF8F1] to-[#FCEFE7] ${className}`}
    >
      <IllustratedFood kind={visualKind} />
    </div>
  );
};
