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
      className="min-[860px]:hidden fixed bottom-2.5 left-1/2 -translate-x-1/2 w-[min(460px,calc(100%-20px))] z-30 bg-white/95 backdrop-blur-md rounded-[26px] shadow-warm-lg border border-[#EFE3D6] grid grid-cols-5 items-end px-2 py-2"
    >
      <button
        type="button"
        onClick={() => navigate('home')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[11px] font-medium cursor-pointer ${
          view === 'home' ? 'text-[#C8102E] font-bold' : 'text-[#6E6A65]'
        }`}
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </button>

      <button
        type="button"
        onClick={jumpToMenu}
        className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[11px] font-medium text-[#6E6A65] cursor-pointer"
      >
        <LayoutGrid className="w-5 h-5" />
        <span>Menu</span>
      </button>

      <button
        type="button"
        onClick={() => navigate('track')}
        aria-label="Orders"
        className="relative -mt-8 flex flex-col items-center justify-center cursor-pointer"
      >
        <span className="w-[64px] h-[64px] rounded-full bg-[#C8102E] text-white flex flex-col items-center justify-center shadow-warm-lg border-4 border-[#FAF6F0]">
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] font-bold leading-tight mt-0.5">Orders</span>
        </span>
        {cartCount > 0 && (
          <span className="absolute -top-0.5 right-3 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F59E0B] text-[#1A1A1A] text-[10px] font-bold flex items-center justify-center tabular-nums">
            {cartCount}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={jumpToOffers}
        className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[11px] font-medium text-[#6E6A65] cursor-pointer"
      >
        <Tag className="w-5 h-5" />
        <span>Offers</span>
      </button>

      <button
        type="button"
        onClick={() => navigate('account')}
        className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] text-[11px] font-medium cursor-pointer ${
          view === 'account' ? 'text-[#C8102E] font-bold' : 'text-[#6E6A65]'
        }`}
      >
        <User className="w-5 h-5" />
        <span>Profile</span>
      </button>
    </nav>
  );
};
