import React from 'react';
import { ArrowRight, Heart, Plus, Search, SlidersHorizontal, Star } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';
import { FoodVisual } from './FoodVisual';
import type { VisualKind } from '../types/redbucket';

const categoryFallbackKind: Record<string, VisualKind> = {
  All: 'bucket',
  Buckets: 'bucket',
  Burgers: 'burger',
  Snacks: 'tenders',
  Sides: 'fries',
  Drinks: 'cola',
  Desserts: 'sundae',
};

export const MenuSection: React.FC = () => {
  const {
    menu,
    category,
    setCategory,
    searchQuery,
    setSearchQuery,
    priceRange,
    minRating,
    resetFilters,
    filteredMenu,
    favorites,
    toggleFavorite,
    openItemCustomization,
    quickAddToCart,
    setFilterOpen,
    navigate,
  } = useRedBucket();

  const hasActiveFilters =
    category !== 'All' || priceRange !== 'any' || minRating > 0 || searchQuery.trim() !== '';

  const openFilters = () => {
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      setFilterOpen(true);
    } else {
      navigate('filters');
    }
  };

  const getCategoryCount = (catId: string) =>
    catId === 'All' ? menu.length : menu.filter((m) => m.cat === catId).length;

  return (
    <section id="menu-section" className="max-w-7xl mx-auto px-3.5 sm:px-6 min-[860px]:px-8 pt-5 min-[860px]:pt-10">
      {/* Search Bar & Filter Trigger */}
      <div className="max-w-3xl min-[860px]:max-w-none mx-auto flex items-center gap-2 sm:gap-3 lg:gap-4 mb-5 lg:mb-7">
        <label className="flex-1 flex items-center gap-3 bg-white rounded-full px-4 lg:px-5 h-12 lg:h-[52px] shadow-warm border border-[#EFE3D6]/80 focus-within:border-[#C8102E] transition-colors">
          <Search className="w-5 h-5 text-[#6E6A65] shrink-0" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for your favorite bucket, burger, or combo..."
            aria-label="Search menu"
            className="w-full bg-transparent text-sm lg:text-base text-[#1A1A1A] placeholder:text-[#6E6A65] outline-none"
          />
        </label>

        <button
          type="button"
          onClick={openFilters}
          aria-label="Filter menu"
          className={`relative h-12 lg:h-[52px] px-3.5 lg:px-5 rounded-2xl lg:rounded-full bg-white shadow-warm border flex items-center gap-2 text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
            priceRange !== 'any' || minRating > 0
              ? 'border-[#C8102E] text-[#C8102E]'
              : 'border-[#EFE3D6]/80 text-[#1A1A1A] hover:border-[#C8102E]/40'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="hidden sm:inline">Filters</span>
          {(priceRange !== 'any' || minRating > 0) && (
            <span className="w-2 h-2 rounded-full bg-[#C8102E]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile & Tablet Circular Medallion Category Strip */}
      <div className="min-[860px]:hidden max-w-3xl mx-auto">
        <div className="flex items-start sm:justify-between gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className="flex flex-col items-center shrink-0 group cursor-pointer focus-visible:outline-none"
              >
                <div
                  className={`w-[66px] h-[66px] sm:w-[74px] sm:h-[74px] rounded-full p-1 bg-white shadow-warm transition-all ${
                    active
                      ? 'ring-2 ring-[#C8102E] bg-[#FDEBEC] scale-[1.03]'
                      : 'ring-1 ring-[#EFE3D6] group-hover:ring-[#C8102E]/40'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#FFF8F1]">
                    <FoodVisual
                      image={cat.image}
                      visualKind={categoryFallbackKind[cat.id]}
                      alt={cat.label}
                    />
                  </div>
                </div>
                <span
                  className={`mt-1.5 text-xs sm:text-sm transition-colors whitespace-nowrap ${
                    active ? 'font-bold text-[#C8102E]' : 'font-medium text-[#1A1A1A]'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Laptop & PC Polished Category Cards */}
      <div className="hidden min-[860px]:grid grid-cols-7 gap-3">
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`group rounded-2xl p-2.5 border text-left flex flex-col items-center text-center transition-all cursor-pointer ${
                active
                  ? 'bg-[#FDEBEC] border-[#C8102E] shadow-warm'
                  : 'bg-white border-[#EFE3D6] hover:border-[#C8102E]/40 hover:-translate-y-0.5 shadow-warm'
              }`}
            >
              <div
                className={`w-16 h-16 rounded-full p-0.5 mb-2 transition-transform group-hover:scale-105 ${
                  active ? 'ring-2 ring-[#C8102E]' : 'ring-1 ring-[#EFE3D6]'
                }`}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-[#FFF8F1]">
                  <FoodVisual
                    image={cat.image}
                    visualKind={categoryFallbackKind[cat.id]}
                    alt={cat.label}
                  />
                </div>
              </div>
              <span
                className={`text-sm font-bold leading-tight whitespace-nowrap ${
                  active ? 'text-[#C8102E]' : 'text-[#1A1A1A]'
                }`}
              >
                {cat.label}
              </span>
              <span className="text-[11px] text-[#6E6A65] mt-0.5 tabular-nums">
                {getCategoryCount(cat.id)} items
              </span>
            </button>
          );
        })}
      </div>

      {/* Section Heading */}
      <div className="max-w-3xl min-[860px]:max-w-none mx-auto flex items-center justify-between gap-3 mt-6 min-[860px]:mt-8 mb-3 lg:mb-5">
        <div>
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1A1A1A]">
            {category === 'All' && !searchQuery
              ? 'Popular Combos'
              : category === 'All'
                ? 'Search Results'
                : category}
          </h2>
          <p className="hidden min-[860px]:block text-sm text-[#6E6A65] mt-0.5">
            Hand-breaded crisp chicken, fiery zinger stacks, sides, and icy drinks made to order.
          </p>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#C8102E] hover:underline whitespace-nowrap cursor-pointer"
        >
          <span>{hasActiveFilters ? 'Reset & View All' : 'View All'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Menu Cards Grid */}
      {filteredMenu.length === 0 ? (
        <div className="max-w-3xl min-[860px]:max-w-none mx-auto bg-white rounded-3xl p-10 text-center shadow-warm border border-[#EFE3D6]">
          <p className="text-base font-semibold text-[#1A1A1A] mb-1">
            No items match your current filters
          </p>
          <p className="text-sm text-[#6E6A65] mb-5">
            Try clearing your search or widening your price and rating filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-2.5 rounded-full bg-[#C8102E] hover:bg-[#D32F2F] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="max-w-3xl min-[860px]:max-w-none mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {filteredMenu.map((item) => {
            const isFav = favorites.includes(item.id);
            return (
              <article
                key={item.id}
                className={`group relative bg-white rounded-[20px] sm:rounded-[24px] p-2 min-[380px]:p-2.5 sm:p-3 lg:p-3.5 shadow-warm border border-[#EFE3D6] flex flex-col transition-all duration-200 overflow-hidden ${
                  item.available
                    ? 'hover:-translate-y-1 hover:shadow-warm-lg hover:border-[#C8102E]/40'
                    : 'opacity-60'
                }`}
              >
                {/* Media Stage with Floating Badges */}
                <div className="relative w-full aspect-[4/3] rounded-[14px] sm:rounded-[18px] overflow-hidden bg-gradient-to-b from-[#FFF9F2] to-[#FCEEE0] mb-2.5 sm:mb-3">
                  <button
                    type="button"
                    disabled={!item.available}
                    onClick={() => openItemCustomization(item)}
                    aria-label={`Customize ${item.name}`}
                    className="w-full h-full block cursor-pointer disabled:cursor-not-allowed"
                  >
                    <FoodVisual
                      image={item.image}
                      visualKind={item.visualKind}
                      alt={item.name}
                      className="group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>

                  {/* Subtle bottom gradient for badge legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />

                  {/* Top-Left Promo Ribbon or Category */}
                  <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10 max-w-[calc(100%-2.75rem)] pointer-events-none">
                    {item.tag ? (
                      <span
                        className={`inline-flex items-center max-w-full truncate px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[8px] min-[380px]:text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-white shadow-sm ${
                          item.tag === 'POPULAR' ? 'bg-[#F59E0B]' : 'bg-[#C8102E]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    ) : (
                      <span className="inline-flex items-center max-w-full truncate px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-white/90 text-[#1A1A1A] backdrop-blur-sm shadow-sm">
                        {item.cat}
                      </span>
                    )}
                  </div>

                  {/* Top-Right Frosted Favorite Button */}
                  <button
                    type="button"
                    onClick={() => toggleFavorite(item.id)}
                    aria-label={
                      isFav
                        ? `Remove ${item.name} from favorites`
                        : `Save ${item.name} to favorites`
                    }
                    className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-sm shadow-sm flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                        isFav ? 'fill-[#C8102E] text-[#C8102E]' : 'text-[#1A1A1A]'
                      }`}
                    />
                  </button>

                  {/* Bottom-Left Floating Rating Pill */}
                  <div className="absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5 z-10 inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-sm text-[9px] min-[380px]:text-[10px] sm:text-[11px] font-bold text-[#1A1A1A] shadow-sm tabular-nums pointer-events-none">
                    <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#F59E0B] text-[#F59E0B] shrink-0" />
                    <span>{item.rating.toFixed(1)}</span>
                    <span className="text-[#6E6A65] font-medium">({item.reviews}+)</span>
                  </div>
                </div>

                {/* Title & Description */}
                <button
                  type="button"
                  disabled={!item.available}
                  onClick={() => openItemCustomization(item)}
                  className="text-left flex-1 px-0.5 sm:px-1 cursor-pointer disabled:cursor-not-allowed"
                >
                  <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#C8102E] mb-0.5">
                    {item.cat}
                  </div>
                  <h3 className="text-[13px] min-[380px]:text-sm sm:text-[15px] font-bold text-[#1A1A1A] leading-snug line-clamp-2 sm:line-clamp-1 group-hover:text-[#C8102E] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#6E6A65] mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </button>

                {/* Signature Ticket Divider + Price & Quick-Add */}
                <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 px-0.5 sm:px-1 border-t border-dashed border-[#EFE3D6] flex items-center justify-between gap-1.5 sm:gap-2">
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] font-medium text-[#6E6A65] leading-none mb-0.5">
                      Fresh batch
                    </div>
                    <span className="text-sm min-[380px]:text-base sm:text-lg font-bold text-[#1A1A1A] tabular-nums leading-none">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  {item.available ? (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => openItemCustomization(item)}
                        className="hidden sm:inline-flex px-2.5 py-1.5 rounded-full bg-[#FAF6F0] hover:bg-[#FDEBEC] text-[11px] font-bold text-[#1A1A1A] hover:text-[#C8102E] transition-colors cursor-pointer"
                      >
                        Options
                      </button>
                      <button
                        type="button"
                        onClick={() => quickAddToCart(item)}
                        aria-label={`Quick add ${item.name}`}
                        className="w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 sm:w-10 sm:h-10 rounded-full bg-[#C8102E] hover:bg-[#D32F2F] text-white flex items-center justify-center shadow-warm active:scale-90 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-[10px] sm:text-xs font-bold text-[#C8102E] bg-[#FDEBEC] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap shrink-0">
                      Sold out
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
