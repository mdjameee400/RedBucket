import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, Star, X } from 'lucide-react';
import { ADDON_OPTIONS } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';
import type { AddonOption, SpiceLevel } from '../types/redbucket';
import { FoodVisual } from './FoodVisual';

const SPICE_LEVELS: SpiceLevel[] = ['Mild', 'Hot', 'Extra hot'];

export const ItemCustomizationPanel: React.FC = () => {
  const {
    view,
    customizingItem,
    closeItemCustomization,
    favorites,
    toggleFavorite,
    addToCart,
  } = useRedBucket();

  const [spice, setSpice] = useState<SpiceLevel>('Hot');
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSpice('Hot');
    setSelectedAddons([]);
    setQuantity(1);
  }, [customizingItem?.id]);

  useEffect(() => {
    if (!customizingItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeItemCustomization();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [customizingItem, closeItemCustomization]);

  if (!customizingItem) return null;

  const isMobileFullView = view === 'item';
  const isFav = favorites.includes(customizingItem.id);
  const addonSum = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const totalPrice = (customizingItem.price + addonSum) * quantity;

  const toggleAddon = (opt: AddonOption) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.name === opt.name)
        ? prev.filter((a) => a.name !== opt.name)
        : [...prev, opt]
    );
  };

  const handleConfirm = () => {
    addToCart(customizingItem, spice, selectedAddons, quantity);
  };

  const bodyContent = (
    <div className="flex flex-col h-full min-h-0">
      {/* Hero Media Header */}
      <div className="relative h-40 min-[400px]:h-52 sm:h-60 max-h-[34dvh] bg-[#2F060B] shrink-0">
        <FoodVisual
          image={customizingItem.image}
          visualKind={customizingItem.visualKind}
          alt={customizingItem.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25 pointer-events-none" />

        <button
          type="button"
          onClick={closeItemCustomization}
          aria-label="Close item customization"
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm cursor-pointer"
        >
          {isMobileFullView ? <ArrowLeft className="w-5 h-5" /> : <X className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={() => toggleFavorite(customizingItem.id)}
          aria-label="Toggle favorite"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-sm cursor-pointer"
        >
          <Heart className={`w-5 h-5 ${isFav ? 'fill-[#C8102E] text-[#C8102E]' : 'text-white'}`} />
        </button>
      </div>

      {/* Scrollable Options */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#FAF6F0]">
        <div className="flex items-start justify-between gap-3">
          <div>
            {customizingItem.tag && (
              <span className="inline-block mb-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#C8102E] text-white">
                {customizingItem.tag}
              </span>
            )}
            <h2 className="text-xl font-bold text-[#1A1A1A] leading-tight">
              {customizingItem.name}
            </h2>
          </div>
          <div className="text-xl font-bold text-[#C8102E] tabular-nums shrink-0">
            ${customizingItem.price.toFixed(2)}
          </div>
        </div>

        <p className="text-sm text-[#6E6A65] mt-2 leading-relaxed">
          {customizingItem.description}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-[#6E6A65] mt-2.5 tabular-nums">
          <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
          <span className="font-bold text-[#1A1A1A]">{customizingItem.rating.toFixed(1)}</span>
          <span>({customizingItem.reviews}+ reviews)</span>
        </div>

        {/* Spice Level */}
        <div className="mt-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-2.5">
            Spice Level
          </h3>
          <div className="flex flex-wrap gap-2">
            {SPICE_LEVELS.map((level) => {
              const active = spice === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSpice(level)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C8102E] border-[#C8102E] text-white'
                      : 'bg-white border-[#EFE3D6] text-[#1A1A1A] hover:border-[#C8102E]/40'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Add-ons */}
        <div className="mt-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-2.5">
            Customize &amp; Add-ons
          </h3>
          <div className="space-y-2">
            {ADDON_OPTIONS.map((opt) => {
              const checked = selectedAddons.some((a) => a.name === opt.name);
              return (
                <button
                  key={opt.name}
                  type="button"
                  onClick={() => toggleAddon(opt)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    checked
                      ? 'bg-[#FDEBEC] border-[#C8102E] text-[#1A1A1A]'
                      : 'bg-white border-[#EFE3D6] text-[#1A1A1A] hover:border-[#C8102E]/30'
                  }`}
                >
                  <span className="text-sm font-medium">
                    {opt.name}
                    {opt.price > 0 && (
                      <span className="ml-1.5 text-xs text-[#6E6A65] tabular-nums">
                        +${opt.price.toFixed(2)}
                      </span>
                    )}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                      checked
                        ? 'bg-[#C8102E] border-[#C8102E] text-white'
                        : 'border-[#6E6A65]/40 bg-white'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sticky Action Footer */}
      <div className="p-3.5 sm:p-5 bg-white border-t border-[#EFE3D6] flex items-center gap-2.5 sm:gap-3 shrink-0 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center gap-1.5 sm:gap-2 bg-[#FAF6F0] rounded-xl p-1 border border-[#EFE3D6] shrink-0">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 rounded-lg bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FDEBEC] cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-6 sm:w-7 text-center text-sm font-bold tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 rounded-lg bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FDEBEC] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          className="flex-1 min-w-0 min-h-[48px] py-2 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-xs min-[360px]:text-sm px-3 sm:px-4 flex items-center justify-center transition-colors tabular-nums cursor-pointer whitespace-nowrap"
        >
          Add to cart · ${totalPrice.toFixed(2)}
        </button>
      </div>
    </div>
  );

  if (isMobileFullView) {
    return (
      <div className="h-[100dvh] min-h-screen bg-[#FAF6F0] flex flex-col max-w-xl mx-auto overflow-hidden">
        {bodyContent}
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeItemCustomization();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Customize ${customizingItem.name}`}
    >
      <div className="w-full max-w-md h-full bg-[#FAF6F0] shadow-2xl overflow-hidden flex flex-col">
        {bodyContent}
      </div>
    </div>
  );
};
