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
    <section id="menu-section" className="max-w-7xl mx-auto px-4 min-[860px]:px-8 pt-5 min-[860px]:pt-10">
      {/* Search Bar & Filter Trigger */}
      <div className="max-w-3xl min-[860px]:max-w-none mx-auto flex items-center gap-2.5 lg:gap-4 mb-5 lg:mb-7">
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
        <div className="flex items-start gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2">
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
      <div className="max-w-3xl min-[860px]:max-w-none mx-auto flex items-center justify-between mt-6 min-[860px]:mt-8 mb-3 lg:mb-5">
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
        <div className="max-w-3xl min-[860px]:max-w-none mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {filteredMenu.map((item) => {
            const isFav = favorites.includes(item.id);
            return (
              <article
                key={item.id}
                className={`group relative bg-white rounded-2xl lg:rounded-3xl p-2.5 sm:p-3 lg:p-4 shadow-warm border border-[#EFE3D6]/80 flex flex-col transition-transform duration-150 ${
                  item.available ? 'hover:-translate-y-0.5 hover:border-[#C8102E]/35' : 'opacity-60'
                }`}
              >
                {/* Top-Left Promo Tag & Top-Right Favorite */}
                <div className="flex items-center justify-between gap-2 mb-2 min-h-[26px]">
                  {item.tag ? (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wide uppercase text-white ${
                        item.tag === 'POPULAR' ? 'bg-[#F59E0B]' : 'bg-[#C8102E]'
                      }`}
                    >
                      {item.tag}
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-[#6E6A65]">{item.cat}</span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleFavorite(item.id)}
                    aria-label={isFav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#6E6A65] hover:bg-[#FAF6F0] transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isFav ? 'fill-[#C8102E] text-[#C8102E]' : 'text-[#6E6A65]'
                      }`}
                    />
                  </button>
                </div>

                {/* Clickable Visual Frame */}
                <button
                  type="button"
                  disabled={!item.available}
                  onClick={() => openItemCustomization(item)}
                  aria-label={`Customize ${item.name}`}
                  className="relative w-full aspect-[4/3] rounded-xl lg:rounded-2xl overflow-hidden bg-[#FFF8F1] mb-3 cursor-pointer disabled:cursor-not-allowed"
                >
                  <FoodVisual
                    image={item.image}
                    visualKind={item.visualKind}
                    alt={item.name}
                    className="group-hover:scale-105 transition-transform duration-200"
                  />
                </button>

                {/* Title & Description */}
                <button
                  type="button"
                  disabled={!item.available}
                  onClick={() => openItemCustomization(item)}
                  className="text-left flex-1 cursor-pointer disabled:cursor-not-allowed"
                >
                  <h3 className="text-xs sm:text-sm lg:text-base font-bold text-[#1A1A1A] leading-snug line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#6E6A65] mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </button>

                {/* Rating */}
                <div className="flex items-center gap-1 text-[11px] sm:text-xs text-[#6E6A65] mt-2.5 tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B] shrink-0" />
                  <span className="font-semibold text-[#1A1A1A]">{item.rating.toFixed(1)}</span>
                  <span>({item.reviews}+)</span>
                </div>

                {/* Price & Quick Add */}
                <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#FAF6F0]">
                  <span className="text-base sm:text-lg font-bold text-[#1A1A1A] tabular-nums">
                    ${item.price.toFixed(2)}
                  </span>

                  {item.available ? (
                    <button
                      type="button"
                      onClick={() => quickAddToCart(item)}
                      aria-label={`Quick add ${item.name}`}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#C8102E] hover:bg-[#D32F2F] text-white flex items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-[#C8102E] bg-[#FDEBEC] px-2.5 py-1 rounded-full">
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
