import React, { useState } from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';

export const HeroSection: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const { setCategory } = useRedBucket();
  const slide = HERO_SLIDES[slideIndex];

  const handleOrderNow = () => {
    setCategory(slide.categoryTarget);
    const el = document.getElementById('menu-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="max-w-7xl mx-auto px-3.5 sm:px-6 min-[860px]:px-8 pt-3 min-[860px]:pt-8">
      {/* Desktop & Laptop Split Editorial Hero */}
      <div className="hidden min-[860px]:grid min-[860px]:grid-cols-12 gap-6 lg:gap-8 items-stretch rounded-3xl overflow-hidden bg-gradient-to-br from-[#8F0E1E] via-[#6B0814] to-[#2F0308] text-white shadow-warm-lg">
        <div className="min-[860px]:col-span-6 p-7 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FCD34D] mb-4">
              {slide.kicker} · {slide.badgeText}
            </div>
            <h1 className="font-display text-[44px] lg:text-6xl xl:text-7xl leading-[0.95] uppercase text-balance mb-5">
              {slide.headlineLines.map((line, idx) => (
                <span key={idx} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="text-sm lg:text-base text-white/85 max-w-md leading-relaxed mb-8">
              {slide.subtitle}
            </p>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleOrderNow}
                className="inline-flex items-center gap-3 bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm pl-6 pr-2 py-2 rounded-full border border-white/25 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Order Now</span>
                <span className="w-8 h-8 rounded-full bg-white text-[#C8102E] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/20 transition-colors cursor-pointer whitespace-nowrap"
              >
                View Full Menu
              </button>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-white/15 flex items-center justify-between gap-4">
            <div className="text-xs text-white/80">
              <span className="font-bold text-white">4.8 ★</span> · Loved by 35,000+ chicken lovers
            </div>
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIndex}
                  aria-label={`Show slide ${idx + 1}: ${s.kicker}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex ? 'w-7 bg-[#F59E0B]' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="min-[860px]:col-span-6 relative min-h-[380px] lg:min-h-[420px]">
          <img
            src={slide.image}
            alt={slide.headlineLines.join(' ')}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#5D0611]/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 right-6 max-w-[230px] rounded-2xl bg-[#FAF6F0] text-[#1A1A1A] p-4 shadow-warm-lg">
            <div className="flex items-center gap-2 text-[#C8102E] font-bold text-xs mb-1">
              <Flame className="w-4 h-4" />
              <span>Double-Dipped Crunch</span>
            </div>
            <p className="text-xs text-[#6E6A65] leading-relaxed">
              Hand-breaded in small batches every 15 minutes for unmistakable golden crunch.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Hero Card */}
      <div className="min-[860px]:hidden max-w-3xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#5A0711] via-[#8E0E1E] to-[#3B040B] text-white min-h-[240px] sm:min-h-[276px] shadow-warm-lg">
          <img
            src={slide.image}
            alt={slide.headlineLines.join(' ')}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-right opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3D040A] via-[#6B0814]/90 sm:via-[#6B0814]/85 to-transparent" />

          <div className="relative z-10 p-5 sm:p-8 pb-11 sm:pb-12 max-w-[80%] min-[400px]:max-w-[70%] sm:max-w-[56%]">
            <div className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-white/90">
              {slide.kicker}
            </div>
            <h1 className="font-display text-[28px] min-[375px]:text-[33px] sm:text-[44px] leading-[0.96] uppercase mt-1.5 mb-2.5 text-balance">
              {slide.headlineLines.map((line, idx) => (
                <span key={idx} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="text-xs sm:text-sm text-white/90 leading-snug mb-4 max-w-[240px]">
              {slide.subtitle}
            </p>
            <button
              type="button"
              onClick={handleOrderNow}
              className="inline-flex items-center gap-2.5 bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-xs sm:text-sm pl-4 pr-1.5 py-1.5 rounded-full border border-white/25 transition-colors cursor-pointer"
            >
              <span>Order Now</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#C8102E] flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5 z-10">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === slideIndex
                    ? 'w-5 bg-[#C8102E] ring-1 ring-white'
                    : 'w-2 bg-white/55'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
