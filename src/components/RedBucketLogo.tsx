import React from 'react';

export type RedBucketLogoVariant = 'light' | 'dark' | 'hero';
export type RedBucketLogoSize = 'sm' | 'md' | 'lg' | 'xl';

interface RedBucketLogoProps {
  variant?: RedBucketLogoVariant;
  size?: RedBucketLogoSize;
  subtitle?: string;
  showSwash?: boolean;
  onClick?: () => void;
  className?: string;
}

const SIZE_MAP: Record<
  RedBucketLogoSize,
  {
    icon: string;
    text: string;
    swash: string;
    gap: string;
    subtitle: string;
  }
> = {
  sm: {
    icon: 'w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 sm:w-10 sm:h-10',
    text: 'text-[22px] min-[380px]:text-[26px] sm:text-[29px]',
    swash: 'w-20 min-[380px]:w-24 sm:w-28 h-2.5',
    gap: 'gap-1.5 sm:gap-2',
    subtitle: 'text-[10px] min-[380px]:text-[11px]',
  },
  md: {
    icon: 'w-9 h-9 lg:w-10 lg:h-10',
    text: 'text-2xl lg:text-[30px]',
    swash: 'w-24 lg:w-28 h-2.5',
    gap: 'gap-2',
    subtitle: 'text-[11px]',
  },
  lg: {
    icon: 'w-11 h-11',
    text: 'text-3xl',
    swash: 'w-28 h-3',
    gap: 'gap-2.5',
    subtitle: 'text-xs',
  },
  xl: {
    icon: 'w-20 h-20 sm:w-24 sm:h-24',
    text: 'text-[48px] sm:text-[60px]',
    swash: 'w-40 sm:w-48 h-4',
    gap: 'gap-3',
    subtitle: 'text-sm',
  },
};

export const RedBucketEmblem: React.FC<{
  variant?: RedBucketLogoVariant;
  className?: string;
}> = ({ variant = 'light', className = 'w-10 h-10' }) => {
  const isHero = variant === 'hero';
  const bodyFill = isHero ? '#FFFFFF' : '#C8102E';
  const stripeFill = isHero ? '#C8102E' : '#FFFFFF';
  const rimFill = isHero ? '#FAF6F0' : '#FFFFFF';
  const outlineStroke = variant === 'dark' ? '#FFFFFF' : isHero ? '#8E0E1E' : '#1A1A1A';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} shrink-0 drop-shadow-[0_3px_8px_rgba(0,0,0,0.16)]`}
    >
      <g transform="rotate(-6 32 34)">
        {/* Crispy golden chicken pieces peeking out of the bucket */}
        <path
          d="M17 25 C15 17 22 12 28 16 C30 10 39 10 42 16 C48 13 52 19 48 25 Z"
          fill="#F59E0B"
          stroke={outlineStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="18" r="4.5" fill="#FBBF24" />
        <circle cx="35" cy="15" r="5" fill="#FBBF24" />
        <circle cx="43" cy="19" r="4" fill="#D97706" />
        <path
          d="M22 17 Q24 14.5 27 16 M33 13.5 Q35.5 11.5 38 13.5"
          stroke="#FEF3C7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Tapered bucket body */}
        <path
          d="M13 26 L51 26 L45.5 54 C45 56.8 42.8 58.5 40 58.5 L24 58.5 C21.2 58.5 19 56.8 18.5 54 Z"
          fill={bodyFill}
          stroke={outlineStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Signature vertical bucket stripes */}
        <path d="M21 27.5 L26 27.5 L27.2 57.5 L22.8 57.5 Z" fill={stripeFill} opacity="0.95" />
        <path d="M38 27.5 L43 27.5 L41.2 57.5 L36.8 57.5 Z" fill={stripeFill} opacity="0.95" />

        {/* Center golden crunch badge */}
        <circle
          cx="32"
          cy="43"
          r="5.5"
          fill="#F59E0B"
          stroke={bodyFill}
          strokeWidth="1.5"
        />
        <path
          d="M32 39.8 L32.9 41.8 L35 42.1 L33.4 43.5 L33.8 45.6 L32 44.5 L30.2 45.6 L30.6 43.5 L29 42.1 L31.1 41.8 Z"
          fill={isHero ? '#FFFFFF' : '#1A1A1A'}
        />

        {/* Crisp bucket rim */}
        <rect
          x="10.5"
          y="22.5"
          width="43"
          height="6.2"
          rx="3.1"
          fill={rimFill}
          stroke={outlineStroke}
          strokeWidth="2"
        />
      </g>
    </svg>
  );
};

export const RedBucketLogo: React.FC<RedBucketLogoProps> = ({
  variant = 'light',
  size = 'md',
  subtitle,
  showSwash = true,
  onClick,
  className = '',
}) => {
  const s = SIZE_MAP[size];
  const isStacked = size === 'xl';

  const redTextColor =
    variant === 'light'
      ? 'text-[#1A1A1A]'
      : 'text-white';
  const bucketTextColor =
    variant === 'light'
      ? 'text-[#C8102E]'
      : variant === 'dark'
        ? 'text-[#F59E0B]'
        : 'text-white';
  const subtitleColor =
    variant === 'light' ? 'text-[#6E6A65]' : 'text-white/75';

  const inner = (
    <span
      className={`inline-flex ${
        isStacked ? 'flex-col items-center text-center' : 'items-center text-left'
      } ${s.gap} max-w-full ${className}`}
    >
      <RedBucketEmblem variant={variant} className={s.icon} />

      <span className={`inline-flex flex-col ${isStacked ? 'items-center' : 'items-start'} min-w-0`}>
        <span
          className={`font-display italic ${s.text} leading-[0.92] tracking-[0.015em] whitespace-nowrap inline-flex items-baseline`}
        >
          <span className={redTextColor}>Red</span>
          <span className={bucketTextColor}>Bucket</span>
        </span>

        {showSwash && (
          <svg
            viewBox="0 0 172 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`${s.swash} -mt-0.5 -rotate-2 origin-left shrink-0`}
          >
            <path
              d="M4 13.5C50 4.5 114 3.5 168 8.5C120 8.8 60 10.8 10 15.8C6.2 16.2 2.2 14.8 4 13.5Z"
              fill="#F59E0B"
            />
          </svg>
        )}

        {subtitle && (
          <span className={`${s.subtitle} ${subtitleColor} font-sans not-italic truncate max-w-full mt-0.5`}>
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="RedBucket — Go to Home"
        className="group inline-flex items-center max-w-full min-w-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] rounded-xl transition-transform active:scale-[0.98]"
      >
        {inner}
      </button>
    );
  }

  return inner;
};
