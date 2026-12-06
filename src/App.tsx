import React from 'react';
import { RedBucketProvider, useRedBucket } from './context/RedBucketContext';
import { StorefrontHeader } from './components/StorefrontHeader';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { DesktopEditorialSections } from './components/DesktopEditorialSections';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ItemCustomizationPanel } from './components/ItemCustomizationPanel';
import { CartPanel } from './components/CartPanel';
import { FilterModal } from './components/FilterModal';
import {
  AccountView,
  MobileNavigationDrawer,
  PaymentMethodsView,
  TrackOrderView,
} from './components/SecondaryViews';
import { ErpLoginView } from './components/ErpLoginView';
import { ErpDashboard } from './components/ErpDashboard';
import { Preloader } from './components/Preloader';

const RedBucketShell: React.FC = () => {
  const { view, toast } = useRedBucket();

  const renderMainView = () => {
    switch (view) {
      case 'login':
        return <ErpLoginView />;
      case 'erp':
        return <ErpDashboard />;
      case 'item':
        return <ItemCustomizationPanel />;
      case 'cart':
        return <CartPanel />;
      case 'filters':
        return <FilterModal />;
      case 'pay':
        return (
          <>
            <div className="hidden min-[860px]:block">
              <StorefrontHeader />
            </div>
            <PaymentMethodsView />
          </>
        );
      case 'track':
        return (
          <>
            <div className="hidden min-[860px]:block">
              <StorefrontHeader />
            </div>
            <TrackOrderView />
            <MobileBottomNav />
          </>
        );
      case 'account':
        return (
          <>
            <div className="hidden min-[860px]:block">
              <StorefrontHeader />
            </div>
            <AccountView />
            <MobileBottomNav />
          </>
        );
      case 'home':
      default:
        return (
          <div className="min-h-screen bg-[#FAF6F0] pb-28 min-[860px]:pb-12">
            <StorefrontHeader />
            <main>
              <HeroSection />
              <MenuSection />
              <DesktopEditorialSections />
            </main>
            <MobileBottomNav />
          </div>
        );
    }
  };

  return (
    <>
      <Preloader />
      {renderMainView()}
      {view !== 'item' && <ItemCustomizationPanel />}
      {view !== 'cart' && <CartPanel />}
      {view !== 'filters' && <FilterModal />}
      <MobileNavigationDrawer />

      {toast && (
        <div
          role="status"
          className="fixed bottom-24 min-[860px]:bottom-8 left-1/2 -translate-x-1/2 z-[70] max-w-[calc(100vw-2rem)] px-4 sm:px-5 py-2.5 rounded-full bg-[#1A1A1A] text-[#FAF6F0] text-xs sm:text-sm font-semibold shadow-warm-lg text-center"
        >
          {toast}
        </div>
      )}
    </>
  );
};

export default function App() {
  return (
    <RedBucketProvider>
      <RedBucketShell />
    </RedBucketProvider>
  );
}
