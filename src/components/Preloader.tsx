import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  const dismiss = () => {
    setExiting((prev) => {
      if (prev) return prev;
      return true;
    });
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdMs = reducedMotion ? 600 : 1500;
    const holdTimer = window.setTimeout(() => {
      setExiting(true);
    }, holdMs);

    return () => {
      window.clearTimeout(holdTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!exiting) return;
    document.body.style.overflow = '';
    const exitTimer = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, 380);
    return () => window.clearTimeout(exitTimer);
  }, [exiting, onComplete]);

  if (done) return null;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Skip RedBucket preloader"
      onClick={dismiss}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          e.preventDefault();
          dismiss();
        }
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center text-white select-none cursor-pointer transition-opacity duration-[380ms] ease-out bg-[radial-gradient(circle_at_50%_40%,#D81535_0%,#C8102E_55%,#9D0A22_100%)] ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center justify-center gap-3.5 max-w-sm">
        {/* Serving Cloche Dome Icon with Steam */}
        <div className="rb-preloader-icon">
          <svg
            width="88"
            height="88"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)]"
          >
            {/* Subtle rising steam curl */}
            <path
              d="M40 16C38 12.8 42.5 10.5 40.5 7"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="rb-preloader-steam"
            />
            <path
              d="M46.5 17.5C45.3 15.2 48.2 13.6 47 11.2"
              stroke="#FFFFFF"
              strokeOpacity="0.78"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="rb-preloader-steam"
            />
            {/* Top Cloche Knob */}
            <circle cx="40" cy="23.5" r="4.2" fill="#FFFFFF" />
            {/* Cloche Dome */}
            <path
              d="M14 55C14 39.5 25.6 28 40 28C54.4 28 66 39.5 66 55H14Z"
              fill="#FFFFFF"
            />
            {/* Serving Platter Tray Base */}
            <rect x="8" y="57.5" width="64" height="5.5" rx="2.75" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Brand Wordmark */}
        <div className="rb-preloader-wordmark flex flex-col items-center">
          <span className="font-display italic text-[54px] sm:text-[64px] leading-[0.95] tracking-[0.02em] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.16)]">
            RedBucket
          </span>

          {/* Golden Amber Curved Swash Underline */}
          <div className="mt-1.5 -rotate-3">
            <svg
              width="172"
              height="18"
              viewBox="0 0 172 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="rb-preloader-swash origin-left"
            >
              <path
                d="M4 13.5C50 4.5 114 3.5 168 8.5C120 8.8 60 10.8 10 15.8C6.2 16.2 2.2 14.8 4 13.5Z"
                fill="#F59E0B"
              />
            </svg>
          </div>
        </div>

        {/* Brand Tagline */}
        <p className="rb-preloader-tagline m-0 text-[15px] sm:text-base font-medium tracking-[0.02em] text-white/95">
          Crispy. Juicy. Irresistible.
        </p>
      </div>
    </div>
  );
};
