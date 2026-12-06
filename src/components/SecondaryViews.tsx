import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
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
  UtensilsCrossed,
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
    { title: 'Order received', desc: 'Your order is queued for our kitchen crew.' },
    { title: 'Preparing in kitchen', desc: 'Hand-breading and frying your batch fresh.' },
    { title: 'On the way', desc: 'Hot & crispy courier is heading to your door.' },
    { title: 'Delivered', desc: 'Enjoy your RedBucket meal!' },
  ][stepIdx];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-28 min-[860px]:pb-12">
      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-10 h-10 rounded-xl bg-white shadow-warm flex items-center justify-center text-[#1A1A1A] cursor-pointer"
          aria-label="Back to storefront"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-[#1A1A1A]">Order Tracking</h1>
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

      {/* Vector Status Card */}
      <div className="bg-white rounded-3xl p-6 shadow-warm border border-[#EFE3D6] mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <VectorTicketIllustration status={activeOrder.status} />
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFF1E0] text-[#B45309] text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                {statusCopy.title}
              </span>
              <div className="text-xs font-semibold text-[#6E6A65] mt-1 tabular-nums">
                Order #{activeOrder.id} · {activeOrder.placedAt}
              </div>
            </div>
          </div>
          <VectorChannelBadge channel={activeOrder.channel} />
        </div>
        <p className="text-sm text-[#6E6A65] mb-5">{statusCopy.desc}</p>

        <div className="mb-5">
          <VectorOrderPipeline status={activeOrder.status} />
        </div>

        {/* Visual Stepper */}
        <div className="grid grid-cols-3 gap-2 items-center text-center">
          {[
            { icon: UtensilsCrossed, label: 'Kitchen Prep', active: stepIdx >= 0 },
            { icon: Truck, label: 'On the Way', active: stepIdx >= 2 },
            { icon: CheckCircle2, label: 'Delivered', active: stepIdx >= 3 },
          ].map((st) => (
            <div key={st.label} className="flex flex-col items-center gap-2">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors ${
                  st.active
                    ? 'bg-[#C8102E] border-[#C8102E] text-white shadow-warm'
                    : 'bg-[#FAF6F0] border-[#EFE3D6] text-[#6E6A65]'
                }`}
              >
                <st.icon className="w-5 h-5" />
              </div>
              <span
                className={`text-xs font-semibold ${
                  st.active ? 'text-[#1A1A1A]' : 'text-[#6E6A65]'
                }`}
              >
                {st.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Order Details */}
      <div className="bg-white rounded-3xl p-5 shadow-warm border border-[#EFE3D6] mb-5">
        <h2 className="text-sm font-bold text-[#1A1A1A] mb-3">Order Details</h2>
        {activeOrder.lines ? (
          <div className="divide-y divide-[#EFE3D6]">
            {activeOrder.lines.map((line, i) => (
              <div key={i} className="py-3 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FFF8F1] shrink-0">
                  <FoodVisual
                    image={line.image}
                    visualKind={line.visualKind}
                    alt={line.name}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#1A1A1A] truncate">
                    {line.quantity}× {line.name}
                  </div>
                  {line.customization && (
                    <div className="text-xs text-[#6E6A65]">{line.customization}</div>
                  )}
                </div>
                <div className="text-sm font-bold tabular-nums">
                  ${(line.unitPrice * line.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-between py-2 text-sm">
            <span className="font-medium text-[#1A1A1A]">{activeOrder.itemsSummary}</span>
            <span className="font-bold tabular-nums">${activeOrder.total.toFixed(2)}</span>
          </div>
        )}
        <div className="pt-3 mt-2 border-t border-[#EFE3D6] flex items-center justify-between text-sm font-bold tabular-nums">
          <span>Total Paid ({activeOrder.paymentMethod})</span>
          <span className="text-[#C8102E]">${activeOrder.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Address & ETA */}
      <div className="bg-white rounded-3xl p-5 shadow-warm border border-[#EFE3D6] mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-1">
            Deliver To
          </div>
          <div className="text-sm font-semibold text-[#1A1A1A]">
            25 Maple Street, Springfield 12345
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-1">
            Estimated Time
          </div>
          <div className="text-sm font-bold text-[#1E8E4E]">
            {stepIdx >= 3 ? 'Arrived' : '25–35 min'}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => showToast('Live courier map preview active')}
        className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm cursor-pointer"
      >
        Watch Live on Map
      </button>
      <p className="text-xs text-[#6E6A65] text-center mt-3">
        Status updates in real time whenever staff advance this order in the RedBucket ERP KDS.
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
    <div className="max-w-xl mx-auto px-4 py-6 pb-28 lg:pb-12">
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

      <div className="bg-white rounded-3xl p-5 shadow-warm border border-[#EFE3D6] flex items-center gap-4 mb-5">
        <div className="w-16 h-16 rounded-full bg-[#FDEBEC] text-[#C8102E] flex items-center justify-center font-display text-2xl shrink-0">
          CL
        </div>
        <div>
          <h2 className="text-base font-bold text-[#1A1A1A]">Chicken Lover</h2>
          <p className="text-xs text-[#6E6A65]">chicken.lover@redbucket.demo · Gold Crunch Member</p>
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
    <div className="max-w-xl mx-auto px-4 py-6 pb-28">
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
              className={`w-full px-4 py-4 rounded-2xl border flex items-center justify-between text-left transition-colors cursor-pointer ${
                on
                  ? 'bg-[#FDEBEC] border-[#C8102E] text-[#1A1A1A] font-semibold'
                  : 'bg-white border-[#EFE3D6] text-[#1A1A1A]'
              }`}
            >
              <span className="flex items-center gap-3 text-sm">
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    on ? 'border-[#C8102E]' : 'border-[#6E6A65]'
                  }`}
                >
                  {on && <span className="w-2 h-2 rounded-full bg-[#C8102E]" />}
                </span>
                <span>{m.label}</span>
              </span>
              <span className="text-xs font-bold text-[#6E6A65]">{m.tag}</span>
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
      <div className="w-[min(320px,84%)] h-full bg-[#FAF6F0] p-5 flex flex-col justify-between shadow-2xl">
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
