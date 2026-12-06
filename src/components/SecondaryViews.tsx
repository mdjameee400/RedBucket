import React from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  HelpCircle,
  Home,
  Info,
  MapPin,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
  User,
  X,
} from 'lucide-react';
import { ORDER_STEPS, PAYMENT_METHODS } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';
import { FoodVisual } from './FoodVisual';
import {
  VectorChannelBadge,
  VectorOrderPipeline,
  VectorTicketIllustration,
} from './VectorOrderArtwork';

export const TrackOrderView: React.FC = () => {
  const { orders, activeOrder, setActiveOrderId, navigate, showToast, erpUser } = useRedBucket();

  if (!activeOrder) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 text-center">
        <h2 className="text-xl font-bold mb-2">No active orders yet</h2>
        <p className="text-sm text-[#6E6A65] mb-6">
          Place an order from the storefront and watch live kitchen progress here.
        </p>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="px-6 py-3 rounded-xl bg-[#C8102E] text-white font-bold text-sm cursor-pointer"
        >
          Order Now
        </button>
      </div>
    );
  }

  const stepIdx = ORDER_STEPS.indexOf(activeOrder.status);
  const statusCopy = [
    {
      subtitle: 'Your order is confirmed and queued in kitchen',
      footer: 'Your order is confirmed and queued for prep.',
      eta: '30–40 min',
    },
    {
      subtitle: 'Your chicken batch is frying fresh right now',
      footer: 'Your order is confirmed and preparing fresh.',
      eta: '20–30 min',
    },
    {
      subtitle: 'Your package is on the way',
      footer: 'Your order is confirmed and in transit.',
      eta: '10–15 min',
    },
    {
      subtitle: 'Your RedBucket meal has arrived',
      footer: 'Order delivered — enjoy every crispy bite!',
      eta: 'Delivered',
    },
  ][stepIdx];

  const trackingCode = `RB-${activeOrder.id}-8492`;

  return (
    <div className="max-w-lg mx-auto px-4 py-6 pb-28 min-[860px]:pb-14">
      <div className="flex items-center justify-between mb-5">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-10 h-10 rounded-xl bg-white shadow-warm flex items-center justify-center text-[#1A1A1A] cursor-pointer"
          aria-label="Back to storefront"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-bold uppercase tracking-wider text-[#6E6A65]">
          Live Tracker
        </span>
        <button
          type="button"
          onClick={() => navigate(erpUser ? 'erp' : 'login')}
          className="text-xs font-bold text-[#C8102E] hover:underline cursor-pointer"
        >
          ERP KDS
        </button>
      </div>

      {/* Order Switcher */}
      {orders.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-3">
          {orders.slice(0, 5).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setActiveOrderId(o.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap cursor-pointer tabular-nums ${
                o.id === activeOrder.id
                  ? 'bg-[#C8102E] border-[#C8102E] text-white'
                  : 'bg-white border-[#EFE3D6] text-[#1A1A1A]'
              }`}
            >
              #{o.id} · {o.status}
            </button>
          ))}
        </div>
      )}

      {/* Clean Centered Order Status Card matching reference mockup */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 shadow-warm border border-[#EFE3D6]">
        {/* Hero Courier Scooter Vector Illustration */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="relative w-28 h-28 mb-4 flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
              <defs>
                <radialGradient id="courierHalo" cx="50%" cy="45%" r="50%">
                  <stop offset="0%" stopColor="#D1FAE5" />
                  <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.65" />
                </radialGradient>
              </defs>
              <circle cx="60" cy="54" r="46" fill="url(#courierHalo)" />
              {/* Scooter wheels */}
              <circle cx="38" cy="91" r="10" fill="#1F2937" />
              <circle cx="38" cy="91" r="4.5" fill="#E5E7EB" />
              <circle cx="80" cy="91" r="10" fill="#1F2937" />
              <circle cx="80" cy="91" r="4.5" fill="#E5E7EB" />
              {/* Scooter body */}
              <path
                d="M32 84 C32 74 44 72 52 76 L68 76 L72 58 L84 58 L87 78 C92 80 94 86 90 88 L35 88 Z"
                fill="#F59E0B"
              />
              <path d="M56 72 L70 72 L72 62 L58 62 Z" fill="#1F2937" rx="3" />
              {/* Delivery Box */}
              <rect x="24" y="48" width="26" height="24" rx="5" fill="#C8102E" />
              <circle cx="37" cy="60" r="6" fill="#FDE68A" />
              <path d="M34.5 60l1.8 1.8 3.2-3.3" stroke="#C8102E" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              {/* Rider torso & legs */}
              <path d="M56 68 L62 84 L54 86 L49 69 Z" fill="#2563EB" />
              <path d="M51 44 C56 42 64 46 66 56 L66 68 L52 68 Z" fill="#C8102E" />
              <path d="M62 50 L75 56" stroke="#C8102E" strokeWidth="5.5" strokeLinecap="round" />
              {/* Rider head & crimson helmet */}
              <circle cx="61" cy="34" r="9.5" fill="#FDE68A" />
              <path d="M51 34 C51 24 71 24 71 34 Z" fill="#C8102E" />
              <rect x="61" y="31" width="11" height="3" rx="1.5" fill="#1F2937" />
              <path d="M55 37 C58 41 64 41 67 37" fill="#93C5FD" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-[#1A1A1A] tracking-tight">Order Status</h1>
          <p className="text-sm text-[#6E6A65] mt-1">{statusCopy.subtitle}</p>
        </div>

        {/* Compact Rounded Item Summary Pills */}
        <div className="space-y-2.5 mb-6">
          {activeOrder.lines && activeOrder.lines.length > 0 ? (
            activeOrder.lines.map((line, i) => (
              <div
                key={i}
                className="flex items-center gap-3.5 rounded-2xl bg-[#F6F5F3] px-3.5 py-3 border border-[#EFE3D6]/70"
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0 shadow-xs">
                  <FoodVisual
                    image={line.image}
                    visualKind={line.visualKind}
                    alt={line.name}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-[#6E6A65]">
                    {line.quantity}× Item
                  </div>
                  <div className="text-sm font-bold text-[#1A1A1A] truncate">{line.name}</div>
                  {line.customization && (
                    <div className="text-[11px] text-[#6E6A65] truncate">
                      Spice / Add-ons: <span className="font-semibold text-[#1A1A1A]">{line.customization}</span>
                    </div>
                  )}
                </div>
                <div className="text-base font-bold text-[#1A1A1A] tabular-nums shrink-0">
                  ${(line.unitPrice * line.quantity).toFixed(2)}
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center gap-3.5 rounded-2xl bg-[#F6F5F3] px-3.5 py-3 border border-[#EFE3D6]/70">
              <VectorTicketIllustration status={activeOrder.status} />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-medium text-[#6E6A65]">{activeOrder.channel}</div>
                <div className="text-sm font-bold text-[#1A1A1A] truncate">
                  {activeOrder.itemsSummary}
                </div>
              </div>
              <div className="text-base font-bold text-[#1A1A1A] tabular-nums shrink-0">
                ${activeOrder.total.toFixed(2)}
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Header + Hairline Divider */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E7E2DA]">
          <h2 className="text-base font-bold text-[#1A1A1A]">Order Summary</h2>
          <VectorChannelBadge channel={activeOrder.channel} />
        </div>

        {/* Two-Column Key-Value Summary Rows */}
        <dl className="space-y-3 text-xs sm:text-sm mb-6">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <dt className="text-[#6E6A65] shrink-0">Order ID</dt>
            <dd className="font-semibold text-[#1A1A1A] font-mono-num">#{activeOrder.id}</dd>
          </div>
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <dt className="text-[#6E6A65] shrink-0">Shipping Address</dt>
            <dd className="font-semibold text-[#1A1A1A] text-right min-w-0">
              25 Maple Street, Springfield
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <dt className="text-[#6E6A65] shrink-0">Tracking ID</dt>
            <dd className="font-semibold text-[#1A1A1A] font-mono-num">{trackingCode}</dd>
          </div>
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <dt className="text-[#6E6A65] shrink-0">Est. Delivery Time</dt>
            <dd className="font-semibold text-[#1A1A1A] tabular-nums text-right min-w-0">
              {activeOrder.placedAt} · {statusCopy.eta}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 sm:gap-4 pt-2 border-t border-dashed border-[#EFE3D6]">
            <dt className="text-[#6E6A65] min-w-0 truncate">Total ({activeOrder.paymentMethod})</dt>
            <dd className="font-bold text-[#C8102E] tabular-nums shrink-0">
              ${activeOrder.total.toFixed(2)}
            </dd>
          </div>
        </dl>

        {/* Synced Progress Pipeline */}
        <div className="mb-6">
          <VectorOrderPipeline status={activeOrder.status} />
        </div>

        {/* Centered Pill Action CTA + Confirmation Caption */}
        <div className="flex flex-col items-center text-center">
          <button
            type="button"
            onClick={() =>
              showToast(`Order #${activeOrder.id}: ${activeOrder.status} (${statusCopy.eta})`)
            }
            className="px-10 h-12 rounded-full bg-[#1A1A1A] hover:bg-[#C8102E] text-white font-bold text-sm shadow-warm transition-colors cursor-pointer"
          >
            Track Order
          </button>
          <p className="text-xs font-medium text-[#1E8E4E] mt-3">{statusCopy.footer}</p>
        </div>
      </div>

      <p className="text-xs text-[#6E6A65] text-center mt-4">
        Status updates automatically whenever staff advance this order in the RedBucket ERP KDS.
      </p>
    </div>
  );
};

export const AccountView: React.FC = () => {
  const { navigate, showToast, setPaymentReturnTarget, resetDemoData, erpUser } = useRedBucket();

  const items = [
    { icon: User, label: 'Personal information', action: () => showToast('Profile details verified') },
    { icon: MapPin, label: 'Saved addresses', action: () => showToast('25 Maple Street set as default') },
    {
      icon: CreditCard,
      label: 'Payment methods',
      action: () => {
        setPaymentReturnTarget('account');
        navigate('pay');
      },
    },
    { icon: FileText, label: 'Order history & tracking', action: () => navigate('track') },
    { icon: Tag, label: 'Promo codes', action: () => showToast('CRISPY30 applied automatically on combos') },
    {
      icon: ShieldCheck,
      label: erpUser ? 'Open Staff ERP Dashboard' : 'Staff / ERP Portal Login',
      action: () => navigate(erpUser ? 'erp' : 'login'),
    },
    { icon: RotateCcw, label: 'Reset Demo Data', action: () => resetDemoData() },
    { icon: HelpCircle, label: 'Help & support', action: () => showToast('Support available daily 10 AM–12 AM') },
    { icon: Info, label: 'About RedBucket', action: () => showToast('RedBucket Ordering & ERP v1.0') },
  ];

  return (
    <div className="max-w-xl mx-auto px-4 py-6 pb-28 min-[860px]:pb-12">
      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-10 h-10 rounded-xl bg-white shadow-warm flex items-center justify-center text-[#1A1A1A] cursor-pointer"
          aria-label="Back to storefront"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-[#1A1A1A]">My Account</h1>
        <span className="w-10" />
      </div>

      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-warm border border-[#EFE3D6] flex items-center gap-3.5 sm:gap-4 mb-5">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FDEBEC] text-[#C8102E] flex items-center justify-center font-display text-xl sm:text-2xl shrink-0">
          CL
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-bold text-[#1A1A1A]">Chicken Lover</h2>
          <p className="text-xs text-[#6E6A65] break-words">
            chicken.lover@redbucket.demo · Gold Crunch Member
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-warm border border-[#EFE3D6] divide-y divide-[#EFE3D6] mb-6">
        {items.map((row) => (
          <button
            key={row.label}
            type="button"
            onClick={row.action}
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#FAF6F0]/70 transition-colors first:rounded-t-3xl last:rounded-b-3xl cursor-pointer"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-[#1A1A1A]">
              <row.icon className="w-5 h-5 text-[#6E6A65]" />
              <span>{row.label}</span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#6E6A65]" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          showToast('Signed out');
          navigate('home');
        }}
        className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm cursor-pointer"
      >
        Sign out
      </button>
    </div>
  );
};

export const PaymentMethodsView: React.FC = () => {
  const {
    selectedPaymentIndex,
    setSelectedPaymentIndex,
    paymentReturnTarget,
    placeOrder,
    navigate,
    cartTotal,
    showToast,
  } = useRedBucket();

  const handleConfirm = () => {
    if (paymentReturnTarget === 'cart') {
      placeOrder('Chicken Lover');
    } else {
      showToast('Payment method saved');
      navigate('account');
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 pb-12 min-[860px]:pb-14">
      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={() => navigate(paymentReturnTarget === 'cart' ? 'cart' : 'account')}
          className="w-10 h-10 rounded-xl bg-white shadow-warm flex items-center justify-center text-[#1A1A1A] cursor-pointer"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-[#1A1A1A]">Payment Methods</h1>
        <span className="w-10" />
      </div>

      <div className="space-y-3 mb-8">
        {PAYMENT_METHODS.map((m, i) => {
          const on = selectedPaymentIndex === i;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedPaymentIndex(i)}
              className={`w-full px-3.5 sm:px-4 py-3.5 sm:py-4 rounded-2xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                on
                  ? 'bg-[#FDEBEC] border-[#C8102E] text-[#1A1A1A] font-semibold'
                  : 'bg-white border-[#EFE3D6] text-[#1A1A1A]'
              }`}
            >
              <span className="flex items-center gap-3 text-xs sm:text-sm min-w-0">
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    on ? 'border-[#C8102E]' : 'border-[#6E6A65]'
                  }`}
                >
                  {on && <span className="w-2 h-2 rounded-full bg-[#C8102E]" />}
                </span>
                <span className="truncate">{m.label}</span>
              </span>
              <span className="text-xs font-bold text-[#6E6A65] shrink-0">{m.tag}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleConfirm}
        className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm tabular-nums cursor-pointer"
      >
        {paymentReturnTarget === 'cart'
          ? `Confirm & Pay · $${cartTotal.toFixed(2)}`
          : 'Save Payment Method'}
      </button>
    </div>
  );
};

export const MobileNavigationDrawer: React.FC = () => {
  const {
    mobileDrawerOpen,
    setMobileDrawerOpen,
    navigate,
    openCart,
    setPaymentReturnTarget,
    resetDemoData,
    erpUser,
  } = useRedBucket();

  if (!mobileDrawerOpen) return null;

  const links = [
    { icon: Home, label: 'Storefront Home', action: () => navigate('home') },
    {
      icon: ShoppingBag,
      label: 'My Cart',
      action: () => {
        setMobileDrawerOpen(false);
        openCart();
      },
    },
    { icon: Truck, label: 'Order Tracking', action: () => navigate('track') },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      action: () => {
        setPaymentReturnTarget('account');
        navigate('pay');
      },
    },
    { icon: User, label: 'My Account', action: () => navigate('account') },
    {
      icon: ShieldCheck,
      label: erpUser ? 'Open ERP Portal' : 'Staff / ERP Login',
      action: () => navigate(erpUser ? 'erp' : 'login'),
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) setMobileDrawerOpen(false);
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile menu"
    >
      <div className="w-[min(320px,84%)] h-full bg-[#FAF6F0] p-5 flex flex-col justify-between gap-6 shadow-2xl overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#EFE3D6]">
            <span className="font-display italic text-3xl text-[#C8102E]">RedBucket</span>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-[#1A1A1A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-3 divide-y divide-[#EFE3D6]">
            {links.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="w-full py-3.5 flex items-center gap-3 text-left text-sm font-semibold text-[#1A1A1A] hover:text-[#C8102E] cursor-pointer"
              >
                <item.icon className="w-4 h-4 text-[#C8102E]" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            resetDemoData();
            setMobileDrawerOpen(false);
          }}
          className="w-full py-3 px-4 rounded-xl bg-white border border-[#EFE3D6] text-xs font-bold text-[#6E6A65] hover:text-[#C8102E] flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Demo Data</span>
        </button>
      </div>
    </div>
  );
};
