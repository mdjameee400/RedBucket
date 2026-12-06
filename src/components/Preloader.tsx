import React, { useEffect, useState } from 'react';
import { RedBucketEmblem } from './RedBucketLogo';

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
        {/* Custom RedBucket Chicken Bucket Emblem */}
        <div className="rb-preloader-icon">
          <RedBucketEmblem
            variant="hero"
            className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_6px_16px_rgba(0,0,0,0.22)]"
          />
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
