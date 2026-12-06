import React, { useEffect } from 'react';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { DELIVERY_FEE, PAYMENT_METHODS } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';
import { FoodVisual } from './FoodVisual';

export const CartPanel: React.FC = () => {
  const {
    view,
    cartOpen,
    closeCart,
    cart,
    cartSubtotal,
    cartTotal,
    updateCartQuantity,
    removeCartLine,
    selectedPaymentIndex,
    setSelectedPaymentIndex,
    placeOrder,
    navigate,
  } = useRedBucket();

  const isMobileFullView = view === 'cart';

  useEffect(() => {
    if (!isMobileFullView && !cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileFullView, cartOpen, closeCart]);

  if (!isMobileFullView && !cartOpen) return null;

  const content = (
    <div className="flex flex-col h-full min-h-0 bg-[#FAF6F0]">
      {/* Header */}
      <div className="px-4 sm:px-5 py-3.5 sm:py-4 bg-white border-b border-[#EFE3D6] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-10 h-10 rounded-xl bg-[#FAF6F0] flex items-center justify-center text-[#1A1A1A] hover:bg-[#EFE3D6] cursor-pointer"
          >
            {isMobileFullView ? <ArrowLeft className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </button>
          <div>
            <h2 className="text-lg font-bold text-[#1A1A1A]">My Cart</h2>
            <p className="text-xs text-[#6E6A65]">
              {cart.length
                ? `${cart.reduce((s, c) => s + c.quantity, 0)} item(s) ready for the kitchen`
                : 'No items yet'}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center shadow-warm border border-[#EFE3D6] mt-6">
            <div className="w-14 h-14 rounded-2xl bg-[#FAF6F0] text-[#C8102E] flex items-center justify-center mx-auto mb-3">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-[#1A1A1A] mb-1">Your cart is empty</h3>
            <p className="text-sm text-[#6E6A65] mb-5">
              Add a crispy chicken bucket or zinger combo to get started.
            </p>
            <button
              type="button"
              onClick={() => {
                closeCart();
                navigate('home');
              }}
              className="px-6 py-3 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white text-sm font-bold cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl shadow-warm border border-[#EFE3D6] divide-y divide-[#EFE3D6]">
              {cart.map((line) => (
                <div key={line.id} className="p-3 sm:p-4 flex items-center gap-3 sm:gap-3.5">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-[#FFF8F1] shrink-0">
                    <FoodVisual
                      image={line.image}
                      visualKind={line.visualKind}
                      alt={line.name}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-[#1A1A1A] truncate">{line.name}</h3>
                    <p className="text-xs text-[#6E6A65] truncate mt-0.5">
                      {line.spice}
                      {line.addons.length > 0 &&
                        ` · ${line.addons.map((a) => a.name).join(', ')}`}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(line.id, -1)}
                        aria-label={`Decrease quantity of ${line.name}`}
                        className="w-7 h-7 rounded-lg border border-[#EFE3D6] bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FAF6F0] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold tabular-nums w-5 text-center">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(line.id, 1)}
                        aria-label={`Increase quantity of ${line.name}`}
                        className="w-7 h-7 rounded-lg border border-[#EFE3D6] bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FAF6F0] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right shrink-0 flex flex-col items-end justify-between self-stretch">
                    <span className="text-sm font-bold text-[#1A1A1A] tabular-nums">
                      ${(line.unitPrice * line.quantity).toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCartLine(line.id)}
                      aria-label={`Remove ${line.name}`}
                      className="p-1.5 text-[#6E6A65] hover:text-[#C8102E] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Selector */}
            <div className="bg-white rounded-2xl p-4 shadow-warm border border-[#EFE3D6]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E6A65] mb-2.5">
                Payment Method
              </h3>
              <div className="space-y-2">
                {PAYMENT_METHODS.map((method, idx) => {
                  const selected = selectedPaymentIndex === idx;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setSelectedPaymentIndex(idx)}
                      className={`w-full flex items-center justify-between gap-2 px-3 sm:px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FDEBEC] border-[#C8102E] text-[#1A1A1A] font-semibold'
                          : 'bg-[#FAF6F0]/60 border-[#EFE3D6] text-[#1A1A1A]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            selected ? 'border-[#C8102E]' : 'border-[#6E6A65]'
                          }`}
                        >
                          {selected && <span className="w-2 h-2 rounded-full bg-[#C8102E]" />}
                        </span>
                        <span className="truncate">{method.label}</span>
                      </span>
                      <span className="text-xs font-bold text-[#6E6A65] shrink-0">{method.tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order Totals */}
            <div className="bg-white rounded-2xl p-4 shadow-warm border border-[#EFE3D6] space-y-2 text-sm tabular-nums">
              <div className="flex justify-between text-[#6E6A65]">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#6E6A65]">
                <span>Delivery fee</span>
                <span>${DELIVERY_FEE.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-[#EFE3D6] flex justify-between text-base font-bold text-[#1A1A1A]">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer CTA */}
      {cart.length > 0 && (
        <div className="p-4 sm:p-5 bg-white border-t border-[#EFE3D6] shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => placeOrder('Chicken Lover')}
            className="w-full h-12 rounded-xl bg-[#C8102E] hover:bg-[#D32F2F] text-white font-bold text-sm transition-colors tabular-nums cursor-pointer"
          >
            Place Order · ${cartTotal.toFixed(2)}
          </button>
        </div>
      )}
    </div>
  );

  if (isMobileFullView) {
    return (
      <div className="h-[100dvh] min-h-screen bg-[#FAF6F0] max-w-xl mx-auto overflow-hidden flex flex-col">
        {content}
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="w-full max-w-md h-full bg-[#FAF6F0] shadow-2xl overflow-hidden flex flex-col">
        {content}
      </div>
    </div>
  );
};
