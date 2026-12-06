import React from 'react';
import { Home, LayoutGrid, ShoppingBag, Tag, User } from 'lucide-react';
import { useRedBucket } from '../context/RedBucketContext';

export const MobileBottomNav: React.FC = () => {
  const { view, navigate, cartCount } = useRedBucket();

  const jumpToMenu = () => {
    if (view !== 'home') {
      navigate('home');
      window.setTimeout(() => {
        document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const jumpToOffers = () => {
    if (view !== 'home') {
      navigate('home');
      window.setTimeout(() => {
        document.getElementById('offers-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('offers-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="min-[860px]:hidden fixed bottom-[max(0.625rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 w-[min(460px,calc(100%-16px))] z-30 bg-white/95 backdrop-blur-md rounded-[26px] shadow-warm-lg border border-[#EFE3D6] grid grid-cols-5 items-end px-1.5 min-[380px]:px-2 py-2"
    >
      <button
        type="button"
        onClick={() => navigate('home')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[10px] min-[380px]:text-[11px] font-medium cursor-pointer ${
          view === 'home' ? 'text-[#C8102E] font-bold' : 'text-[#6E6A65]'
        }`}
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </button>

      <button
        type="button"
        onClick={jumpToMenu}
        className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[10px] min-[380px]:text-[11px] font-medium text-[#6E6A65] cursor-pointer"
      >
        <LayoutGrid className="w-5 h-5" />
        <span>Menu</span>
      </button>

      <button
        type="button"
        onClick={() => navigate('track')}
        aria-label="Orders"
        className="-mt-7 min-[380px]:-mt-8 flex flex-col items-center justify-center cursor-pointer"
      >
        <span className="relative w-14 h-14 min-[380px]:w-[64px] min-[380px]:h-[64px] rounded-full bg-[#C8102E] text-white flex flex-col items-center justify-center shadow-warm-lg border-4 border-[#FAF6F0]">
          <ShoppingBag className="w-4 h-4 min-[380px]:w-5 min-[380px]:h-5" />
          <span className="text-[9px] min-[380px]:text-[10px] font-bold leading-tight mt-0.5">Orders</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F59E0B] text-[#1A1A1A] text-[10px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </span>
      </button>

      <button
        type="button"
        onClick={jumpToOffers}
        className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[10px] min-[380px]:text-[11px] font-medium text-[#6E6A65] cursor-pointer"
      >
        <Tag className="w-5 h-5" />
        <span>Offers</span>
      </button>

      <button
        type="button"
        onClick={() => navigate('account')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[10px] min-[380px]:text-[11px] font-medium cursor-pointer ${
          view === 'account' ? 'text-[#C8102E] font-bold' : 'text-[#6E6A65]'
        }`}
      >
        <User className="w-5 h-5" />
        <span>Profile</span>
      </button>
    </nav>
  );
};
