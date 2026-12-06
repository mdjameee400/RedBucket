import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Bell, LogIn, Menu, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useRedBucket } from '../context/RedBucketContext';

export const StorefrontHeader: React.FC = () => {
  const {
    view,
    cartCount,
    openCart,
    navigate,
    setMobileDrawerOpen,
    showToast,
    orders,
    erpUser,
  } = useRedBucket();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeQueueCount = orders.filter(
    (o) => o.status === 'Pending' || o.status === 'Preparing'
  ).length;

  const scrollToSection = (id: string) => {
    if (view !== 'home') {
      navigate('home');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="w-full min-[860px]:sticky min-[860px]:top-0 z-40">
      {/* Desktop & Laptop 3-Zone Top Bar */}
      <div
        className={`hidden min-[860px]:block transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-[#E5D5C3] shadow-warm'
            : 'bg-[#FAF6F0]/90 backdrop-blur-sm border-[#EFE3D6]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display italic text-2xl lg:text-3xl text-[#C8102E] tracking-wide whitespace-nowrap shrink-0 cursor-pointer"
          >
            RedBucket
          </button>

          {/* Zone 2: Concise Nav Links */}
          <nav aria-label="Primary" className="flex items-center gap-4 lg:gap-7 text-xs lg:text-sm font-semibold text-[#1A1A1A]">
            <button
              type="button"
              onClick={() => scrollToSection('menu-section')}
              className="hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('offers-section')}
              className="hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Offers
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('story-section')}
              className="hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Our Craft
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('locations-section')}
              className="hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Locations
            </button>
            <button
              type="button"
              onClick={() => navigate('track')}
              className="hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Track Order
            </button>
          </nav>

          {/* Zone 3: Action Cluster */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative min-h-[42px] px-3.5 rounded-xl bg-white border border-[#EFE3D6] hover:border-[#C8102E]/40 flex items-center gap-2 text-sm font-semibold text-[#1A1A1A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#C8102E]" />
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-[#C8102E] text-white tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="drop-shadow-[0_4px_10px_rgba(200,16,46,0.18)] shrink-0">
              <button
                type="button"
                onClick={() => navigate(erpUser ? 'erp' : 'login')}
                className="group min-h-[42px] pl-3.5 pr-3 py-2 bg-[#1A1A1A] hover:bg-[#C8102E] text-white text-sm font-semibold flex items-center gap-2.5 transition-colors duration-200 whitespace-nowrap cursor-pointer [clip-path:polygon(10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%,0_10px)]"
              >
                <span className="w-5 h-5 bg-[#C8102E] group-hover:bg-[#F59E0B] group-hover:text-[#1A1A1A] text-white flex items-center justify-center transition-colors [clip-path:polygon(4px_0,100%_0,100%_calc(100%-4px),calc(100%-4px)_100%,0_100%,0_4px)]">
                  {erpUser ? (
                    <ShieldCheck className="w-3.5 h-3.5" />
                  ) : (
                    <LogIn className="w-3.5 h-3.5" />
                  )}
                </span>
                <span>{erpUser ? 'Open ERP' : 'Login'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Top App Header */}
      <div className="min-[860px]:hidden px-3.5 sm:px-6 pt-3 pb-1 max-w-3xl mx-auto">
        <div className="flex justify-end mb-2">
          <div className="drop-shadow-[0_4px_10px_rgba(26,26,26,0.16)]">
            <button
              type="button"
              onClick={() => navigate(erpUser ? 'erp' : 'login')}
              className="group inline-flex items-center gap-2 pl-2.5 pr-3 py-1.5 bg-[#1A1A1A] hover:bg-[#C8102E] text-white text-xs font-bold tracking-wide transition-all duration-200 active:scale-95 whitespace-nowrap cursor-pointer [clip-path:polygon(8px_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%,0_8px)]"
            >
              <span className="w-4 h-4 bg-[#C8102E] group-hover:bg-[#F59E0B] group-hover:text-[#1A1A1A] text-white flex items-center justify-center transition-colors [clip-path:polygon(3px_0,100%_0,100%_calc(100%-3px),calc(100%-3px)_100%,0_100%,0_3px)]">
                {erpUser ? (
                  <ShieldCheck className="w-2.5 h-2.5" />
                ) : (
                  <LogIn className="w-2.5 h-2.5" />
                )}
              </span>
              <span>{erpUser ? 'ERP Portal' : 'Login'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B] group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 min-[380px]:gap-3">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 min-[380px]:w-11 min-[380px]:h-11 sm:w-12 sm:h-12 rounded-2xl bg-white shadow-warm flex items-center justify-center shrink-0 text-[#1A1A1A] active:scale-95 transition-transform cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1 min-w-0">
            <div className="font-display italic text-[24px] min-[380px]:text-[28px] sm:text-[30px] leading-none text-[#C8102E] tracking-wide truncate">
              RedBucket
            </div>
            <div className="text-[10px] min-[380px]:text-[11px] text-[#6E6A65] truncate mt-0.5">
              Hot, crispy &amp; made fresh always.
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              showToast(
                activeQueueCount > 0
                  ? `${activeQueueCount} kitchen order${activeQueueCount > 1 ? 's' : ''} currently active`
                  : 'All caught up — no new notifications'
              )
            }
            aria-label="Notifications"
            className="relative w-10 h-10 min-[380px]:w-11 min-[380px]:h-11 sm:w-12 sm:h-12 rounded-2xl bg-white shadow-warm flex items-center justify-center shrink-0 text-[#1A1A1A] active:scale-95 transition-transform cursor-pointer"
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8102E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {Math.max(1, activeQueueCount)}
            </span>
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping cart"
            className="relative w-10 h-10 min-[380px]:w-11 min-[380px]:h-11 sm:w-12 sm:h-12 rounded-2xl bg-white shadow-warm flex items-center justify-center shrink-0 text-[#1A1A1A] active:scale-95 transition-transform cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8102E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
