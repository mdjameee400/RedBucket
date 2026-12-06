import React, { useEffect } from 'react';
import { ArrowLeft, Star, X } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';
import type { PriceRangeFilter } from '../types/redbucket';

const PRICE_RANGES: { id: PriceRangeFilter; label: string }[] = [
  { id: 'under10', label: 'Under $10' },
  { id: '10to20', label: '$10 – $20' },
  { id: 'over20', label: 'Over $20' },
];

export const FilterModal: React.FC = () => {
  const {
    view,
    goBack,
    filterOpen,
    setFilterOpen,
    category,
    setCategory,
    priceRange,
    setPriceRange,
    minRating,
    setMinRating,
    resetFilters,
    filteredMenu,
  } = useRedBucket();

  const isMobileFullView = view === 'filters';

  const close = () => {
    setFilterOpen(false);
    if (isMobileFullView) goBack();
  };

  useEffect(() => {
    if (!isMobileFullView && !filterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileFullView, filterOpen]);

  if (!isMobileFullView && !filterOpen) return null;

  const inner = (
    <div className="flex flex-col flex-1 min-h-0 bg-[#FAF6F0]">
      <div className="px-4 sm:px-5 py-3.5 sm:py-4 bg-white border-b border-[#EFE3D6] flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={close}
          aria-label="Close filters"
          className="w-10 h-10 rounded-xl bg-[#FAF6F0] flex items-center justify-center text-[#1A1A1A] cursor-pointer"
        >
          {isMobileFullView ? <ArrowLeft className="w-5 h-5" /> : <X className="w-5 h-5" />}
        </button>
        <h2 className="text-base font-bold text-[#1A1A1A]">Filters</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-bold text-[#C8102E] hover:underline cursor-pointer"
        >
          Reset
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-3">
            Category
          </h3>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C8102E] border-[#C8102E] text-white'
                      : 'bg-white border-[#EFE3D6] text-[#1A1A1A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-3">
            Price Range
          </h3>
          <div className="space-y-2">
            {PRICE_RANGES.map((range) => {
              const active = priceRange === range.id;
              return (
                <button
                  key={range.id}
                  type="button"
                  onClick={() => setPriceRange(active ? 'any' : range.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FDEBEC] border-[#C8102E] text-[#1A1A1A] font-semibold'
                      : 'bg-white border-[#EFE3D6] text-[#1A1A1A]'
                  }`}
                >
                  <span>{range.label}</span>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      active ? 'border-[#C8102E]' : 'border-[#6E6A65]'
                    }`}
                  >
                    {active && <span className="w-2 h-2 rounded-full bg-[#C8102E]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-3">
            Minimum Rating
          </h3>
          <div className="flex flex-wrap gap-2">
            {[3, 4, 4.5].map((r) => {
              const active = minRating === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setMinRating(active ? 0 : r)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C8102E] border-[#C8102E] text-white'
                      : 'bg-white border-[#EFE3D6] text-[#1A1A1A]'
                  }`}
                >
                  <Star
                    className={`w-3.5 h-3.5 ${
                      active ? 'fill-white text-white' : 'fill-[#F59E0B] text-[#F59E0B]'
                    }`}
                  />
                  <span>{r}+</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 bg-white border-t border-[#EFE3D6] shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={close}
          className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm cursor-pointer tabular-nums"
        >
          See results ({filteredMenu.length})
        </button>
      </div>
    </div>
  );

  if (isMobileFullView) {
    return (
      <div className="h-[100dvh] min-h-screen bg-[#FAF6F0] max-w-xl mx-auto flex flex-col overflow-hidden">
        {inner}
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Filter menu items"
    >
      <div className="w-full max-w-md max-h-[88dvh] rounded-3xl overflow-hidden shadow-2xl border border-[#EFE3D6] flex flex-col">
        {inner}
      </div>
    </div>
  );
};
