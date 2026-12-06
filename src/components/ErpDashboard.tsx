import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  ChefHat,
  ClipboardList,
  LogOut,
  Menu,
  Package,
  Plus,
  RotateCcw,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { ORDER_STEPS } from '../data/mockData';
import { useRedBucket } from '../context/RedBucketContext';
import type { ErpTab, OrderStatus, PromoTag } from '../types/redbucket';
import { FoodVisual } from './FoodVisual';
import {
  VectorChannelBadge,
  VectorOrderPipeline,
  VectorTicketIllustration,
} from './VectorOrderArtwork';

const ERP_TABS: { id: ErpTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'orders', label: 'Orders & KDS', icon: ChefHat },
  { id: 'menu', label: 'Menu & Pricing', icon: ClipboardList },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'staff', label: 'Staff & Shifts', icon: Users },
];

export const ErpDashboard: React.FC = () => {
  const {
    erpUser,
    erpTab,
    setErpTab,
    logoutErp,
    navigate,
    orders,
    advanceOrderStatus,
    menu,
    updateMenuPrice,
    updateMenuTag,
    toggleMenuAvailability,
    inventory,
    restockInventory,
    staff,
    toggleStaffShift,
    resetDemoData,
  } = useRedBucket();

  const [orderFilter, setOrderFilter] = useState<'All' | OrderStatus>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const lowStockItems = inventory.filter((i) => i.quantity < i.threshold);
  const activeKitchenCount = orders.filter(
    (o) => o.status === 'Pending' || o.status === 'Preparing'
  ).length;
  const grossRevenue = orders.reduce((sum, o) => sum + o.total, 0) + 1840;
  const dailyOrdersCount = orders.length + 127;

  const sidebarContent = (onItemClick?: () => void) => (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="font-display italic text-3xl text-[#F59E0B] leading-none">
              RedBucket
            </div>
            <div className="text-[11px] text-white/60 mt-1">Operations &amp; Kitchen ERP</div>
          </div>
          {onItemClick && (
            <button
              type="button"
              onClick={onItemClick}
              aria-label="Close ERP navigation"
              className="sm:hidden w-9 h-9 rounded-xl bg-white/10 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav aria-label="ERP modules" className="flex flex-col gap-1.5">
          {ERP_TABS.map((tab) => {
            const active = erpTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setErpTab(tab.id);
                  onItemClick?.();
                }}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-left whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C8102E] text-white'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-1.5 pt-6 border-t border-white/10">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" />
          <span>Back to Storefront</span>
        </button>
        <button
          type="button"
          onClick={resetDemoData}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 shrink-0" />
          <span>Reset Demo Data</span>
        </button>
        <button
          type="button"
          onClick={logoutErp}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#FCA5A5] hover:bg-white/10 cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col sm:flex-row">
      {/* Left Sidebar (Always on Left for Tablet, Laptop & PC: sm+ >= 640px) */}
      <aside className="hidden sm:flex bg-[#1A1A1A] text-[#FAF6F0] sm:w-56 md:w-64 sm:h-screen sm:sticky sm:top-0 p-4 md:p-5 flex-col shrink-0">
        {sidebarContent()}
      </aside>

      {/* Mobile Compact Header + Left Slide-Out Drawer (< 640px) */}
      <div className="sm:hidden bg-[#1A1A1A] text-[#FAF6F0] px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open ERP sidebar menu"
            className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <div className="font-display italic text-2xl text-[#F59E0B] leading-none">
              RedBucket
            </div>
            <div className="text-[11px] text-white/65">
              {ERP_TABS.find((t) => t.id === erpTab)?.label}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="px-3 py-1.5 rounded-lg bg-[#C8102E] text-xs font-bold text-white cursor-pointer"
        >
          Storefront
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          className="sm:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="ERP Navigation Drawer"
        >
          <div className="w-[min(16rem,84%)] h-full bg-[#1A1A1A] text-[#FAF6F0] p-5 shadow-2xl overflow-y-auto">
            {sidebarContent(() => setMobileMenuOpen(false))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-3.5 sm:p-6 lg:p-8 max-w-7xl">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-[#EFE3D6]">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-4xl uppercase text-[#1A1A1A]">
              {ERP_TABS.find((t) => t.id === erpTab)?.label}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6A65] mt-0.5 break-words">
              Signed in as <span className="font-semibold text-[#1A1A1A]">{erpUser?.role}</span> (
              {erpUser?.email})
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-4 py-2 rounded-xl bg-white border border-[#EFE3D6] text-xs font-bold text-[#1A1A1A] hover:border-[#C8102E] whitespace-nowrap cursor-pointer"
            >
              View Live Storefront →
            </button>
          </div>
        </header>

        {/* TAB 1: OVERVIEW */}
        {erpTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 tabular-nums">
              <div className="bg-white rounded-2xl p-3.5 sm:p-5 shadow-warm border border-[#EFE3D6]">
                <div className="text-[11px] sm:text-xs font-medium text-[#6E6A65]">Daily Orders</div>
                <div className="text-lg min-[380px]:text-xl lg:text-2xl font-bold text-[#1A1A1A] mt-1 font-mono-num">
                  {dailyOrdersCount}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-3.5 sm:p-5 shadow-warm border border-[#EFE3D6]">
                <div className="text-[11px] sm:text-xs font-medium text-[#6E6A65]">Gross Revenue</div>
                <div className="text-lg min-[380px]:text-xl lg:text-2xl font-bold text-[#1A1A1A] mt-1 font-mono-num">
                  ${grossRevenue.toFixed(2)}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-3.5 sm:p-5 shadow-warm border border-[#EFE3D6]">
                <div className="text-[11px] sm:text-xs font-medium text-[#6E6A65]">Kitchen Queue</div>
                <div className="text-lg min-[380px]:text-xl lg:text-2xl font-bold text-[#1A1A1A] mt-1 font-mono-num">
                  {activeKitchenCount}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-3.5 sm:p-5 shadow-warm border border-[#EFE3D6]">
                <div className="text-[11px] sm:text-xs font-medium text-[#6E6A65]">Avg Prep Time</div>
                <div className="text-lg min-[380px]:text-xl lg:text-2xl font-bold text-[#1E8E4E] mt-1 font-mono-num">
                  11 min
                </div>
              </div>
              <div className="col-span-2 lg:col-span-1 bg-white rounded-2xl p-3.5 sm:p-5 shadow-warm border border-[#EFE3D6]">
                <div className="text-[11px] sm:text-xs font-medium text-[#6E6A65]">Low-Stock Alerts</div>
                <div className="text-lg min-[380px]:text-xl lg:text-2xl font-bold text-[#C8102E] mt-1 font-mono-num">
                  {lowStockItems.length}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
              {/* Low Stock Alerts */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-warm border border-[#EFE3D6]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-sm sm:text-base font-bold text-[#1A1A1A]">
                    Low-Stock Ingredient Alerts
                  </h2>
                  <button
                    type="button"
                    onClick={() => setErpTab('inventory')}
                    className="text-xs font-bold text-[#C8102E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Manage Inventory →
                  </button>
                </div>

                {lowStockItems.length === 0 ? (
                  <p className="text-sm text-[#1E8E4E] font-medium">
                    All kitchen ingredients are above reorder thresholds.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {lowStockItems.map((inv) => (
                      <div
                        key={inv.id}
                        className="p-3.5 rounded-xl bg-[#FFF4EA] border border-[#EFE3D6] flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <AlertTriangle className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#1A1A1A]">{inv.name}</div>
                            <div className="text-xs text-[#6E6A65] tabular-nums">
                              {inv.quantity} {inv.unit} left (reorder at {inv.threshold} {inv.unit})
                              · {inv.supplier}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => restockInventory(inv.id, 25)}
                          className="self-start min-[420px]:self-auto px-3 py-1.5 rounded-lg bg-[#C8102E] text-white text-xs font-bold shrink-0 cursor-pointer"
                        >
                          + Restock
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Latest Incoming Orders with Vector Cards */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-warm border border-[#EFE3D6]">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h2 className="text-sm sm:text-base font-bold text-[#1A1A1A]">
                    Latest Storefront Orders
                  </h2>
                  <button
                    type="button"
                    onClick={() => setErpTab('orders')}
                    className="text-xs font-bold text-[#C8102E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open KDS Board →
                  </button>
                </div>

                <div className="space-y-3">
                  {orders.slice(0, 4).map((o) => (
                    <div
                      key={o.id}
                      className="rounded-2xl p-3 sm:p-3.5 bg-[#FAF6F0]/65 border border-[#EFE3D6] flex items-center gap-2.5 sm:gap-3.5"
                    >
                      <div className="hidden min-[380px]:block shrink-0">
                        <VectorTicketIllustration status={o.status} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-bold text-[#1A1A1A] tabular-nums truncate">
                            #{o.id} · {o.customer}
                          </span>
                          <span className="text-sm font-bold text-[#1A1A1A] tabular-nums shrink-0">
                            ${o.total.toFixed(2)}
                          </span>
                        </div>
                        <div className="text-xs text-[#6E6A65] truncate mb-2">
                          {o.itemsSummary}
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex-1 min-w-[110px] max-w-[160px]">
                            <VectorOrderPipeline status={o.status} />
                          </div>
                          <VectorChannelBadge channel={o.channel} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS & KDS */}
        {erpTab === 'orders' && (
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {(['All', ...ORDER_STEPS] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setOrderFilter(status)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer ${
                    orderFilter === status
                      ? 'bg-[#C8102E] border-[#C8102E] text-white'
                      : 'bg-white border-[#EFE3D6] text-[#1A1A1A]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              {ORDER_STEPS.filter((st) => orderFilter === 'All' || orderFilter === st).map(
                (columnStatus) => {
                  const colOrders = orders.filter((o) => o.status === columnStatus);
                  const nextIdx = ORDER_STEPS.indexOf(columnStatus) + 1;
                  const nextLabel = ORDER_STEPS[nextIdx];

                  return (
                    <div
                      key={columnStatus}
                      className="rounded-2xl bg-[#FFF4EA] border border-[#EFE3D6] p-3 sm:p-3.5 min-h-[220px] xl:min-h-[260px]"
                    >
                      <div className="flex items-center justify-between px-1 mb-3">
                        <h3 className="text-sm font-bold text-[#1A1A1A]">{columnStatus}</h3>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white text-[#6E6A65] tabular-nums">
                          {colOrders.length}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {colOrders.length === 0 ? (
                          <div className="rounded-xl border border-dashed border-[#EFE3D6] p-4 text-center text-xs text-[#6E6A65]">
                            No {columnStatus.toLowerCase()} orders
                          </div>
                        ) : (
                          colOrders.map((order) => (
                            <div
                              key={order.id}
                              className="bg-white rounded-2xl p-3.5 shadow-warm border border-[#EFE3D6] flex flex-col gap-3"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0 flex-1">
                                  <div className="xl:hidden 2xl:block shrink-0">
                                    <VectorTicketIllustration status={order.status} />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="text-sm font-bold text-[#1A1A1A] tabular-nums truncate">
                                      #{order.id}
                                    </div>
                                    <div className="text-xs font-medium text-[#6E6A65] truncate">
                                      {order.customer} · {order.placedAt}
                                    </div>
                                  </div>
                                </div>
                                <VectorChannelBadge channel={order.channel} />
                              </div>

                              <p className="text-xs text-[#1A1A1A] bg-[#FAF6F0] rounded-xl px-3 py-2 border border-[#EFE3D6]/70 leading-relaxed">
                                {order.itemsSummary}
                              </p>

                              <VectorOrderPipeline status={order.status} />

                              <div className="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-[#EFE3D6]">
                                <span className="text-sm font-bold text-[#1A1A1A] tabular-nums">
                                  ${order.total.toFixed(2)}
                                </span>
                                {nextLabel ? (
                                  <button
                                    type="button"
                                    onClick={() => advanceOrderStatus(order.id)}
                                    className="px-3.5 py-1.5 rounded-full bg-[#C8102E] hover:bg-[#D32F2F] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                                  >
                                    → {nextLabel}
                                  </button>
                                ) : (
                                  <span className="px-2.5 py-1 rounded-full bg-[#E6F4EA] text-[#1E8E4E] text-xs font-bold whitespace-nowrap">
                                    Completed
                                  </span>
                                )}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        )}

        {/* TAB 3: MENU & PRICING */}
        {erpTab === 'menu' && (
          <div className="bg-white rounded-2xl shadow-warm border border-[#EFE3D6] overflow-hidden">
            <div className="px-4 sm:px-5 py-3.5 bg-[#FFF4EA] border-b border-[#EFE3D6] text-xs text-[#6E6A65]">
              Edits to pricing, promo badges, or availability sync immediately with the customer
              storefront.
            </div>

            {/* Mobile & Small Tablet Card View (< 768px) */}
            <div className="md:hidden divide-y divide-[#EFE3D6]">
              {menu.map((item) => (
                <div key={item.id} className="p-4 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-lg overflow-hidden bg-[#FFF8F1] shrink-0">
                        <FoodVisual
                          image={item.image}
                          visualKind={item.visualKind}
                          alt={item.name}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#1A1A1A] truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-[#6E6A65]">{item.cat}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleMenuAvailability(item.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        item.available
                          ? 'bg-[#E6F4EA] text-[#1E8E4E]'
                          : 'bg-[#FDEBEC] text-[#C8102E]'
                      }`}
                    >
                      {item.available ? 'On menu' : 'Sold out'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block">
                      <span className="block text-[11px] font-semibold text-[#6E6A65] mb-1">
                        Price ($)
                      </span>
                      <input
                        type="number"
                        step="0.01"
                        min="0.50"
                        value={item.price}
                        aria-label={`Price for ${item.name}`}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          if (!Number.isNaN(val)) updateMenuPrice(item.id, val);
                        }}
                        className="w-full px-3 py-2 rounded-lg border border-[#EFE3D6] bg-[#FAF6F0] text-sm font-bold tabular-nums outline-none focus:border-[#C8102E]"
                      />
                    </label>

                    <label className="block">
                      <span className="block text-[11px] font-semibold text-[#6E6A65] mb-1">
                        Promo Tag
                      </span>
                      <select
                        value={item.tag}
                        aria-label={`Promo tag for ${item.name}`}
                        onChange={(e) => updateMenuTag(item.id, e.target.value as PromoTag)}
                        className="w-full px-2.5 py-2 rounded-lg border border-[#EFE3D6] bg-[#FAF6F0] text-xs font-semibold outline-none focus:border-[#C8102E] h-[38px]"
                      >
                        <option value="">None</option>
                        <option value="BESTSELLER">BESTSELLER</option>
                        <option value="POPULAR">POPULAR</option>
                        <option value="SAVE 15%">SAVE 15%</option>
                      </select>
                    </label>
                  </div>
                </div>
              ))}
            </div>

            {/* Tablet & Desktop Table View (>= 768px) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFE3D6] text-xs uppercase tracking-wider text-[#6E6A65]">
                    <th className="py-3 px-4">Item</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price ($)</th>
                    <th className="py-3 px-4">Promo Tag</th>
                    <th className="py-3 px-4">Storefront Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE3D6] text-sm">
                  {menu.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAF6F0]/50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#FFF8F1] shrink-0">
                            <FoodVisual
                              image={item.image}
                              visualKind={item.visualKind}
                              alt={item.name}
                            />
                          </div>
                          <span className="font-semibold text-[#1A1A1A]">{item.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[#6E6A65]">{item.cat}</td>
                      <td className="py-3 px-4">
                        <input
                          key={`${item.id}-${item.price}`}
                          type="number"
                          step="0.01"
                          min="0.50"
                          defaultValue={item.price.toFixed(2)}
                          aria-label={`Price for ${item.name}`}
                          onBlur={(e) => {
                            const val = parseFloat(e.target.value);
                            if (!Number.isNaN(val) && Math.abs(val - item.price) > 0.001) {
                              updateMenuPrice(item.id, val);
                            } else {
                              e.target.value = item.price.toFixed(2);
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              (e.target as HTMLInputElement).blur();
                            }
                          }}
                          className="w-24 px-2.5 py-1.5 rounded-lg border border-[#EFE3D6] bg-[#FAF6F0] text-sm font-bold tabular-nums outline-none focus:border-[#C8102E]"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={item.tag}
                          aria-label={`Promo tag for ${item.name}`}
                          onChange={(e) => updateMenuTag(item.id, e.target.value as PromoTag)}
                          className="px-2.5 py-1.5 rounded-lg border border-[#EFE3D6] bg-[#FAF6F0] text-xs font-semibold outline-none focus:border-[#C8102E]"
                        >
                          <option value="">None</option>
                          <option value="BESTSELLER">BESTSELLER</option>
                          <option value="POPULAR">POPULAR</option>
                          <option value="SAVE 15%">SAVE 15%</option>
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => toggleMenuAvailability(item.id)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            item.available
                              ? 'bg-[#E6F4EA] text-[#1E8E4E]'
                              : 'bg-[#FDEBEC] text-[#C8102E]'
                          }`}
                        >
                          {item.available ? 'On menu' : 'Hidden / Sold out'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: INVENTORY & SUPPLY */}
        {erpTab === 'inventory' && (
          <div className="bg-white rounded-2xl shadow-warm border border-[#EFE3D6] overflow-hidden">
            {/* Mobile & Small Tablet Card View (< 768px) */}
            <div className="md:hidden divide-y divide-[#EFE3D6]">
              {inventory.map((inv) => {
                const isLow = inv.quantity < inv.threshold;
                const pct = Math.min(100, Math.round((inv.quantity / inv.max) * 100));
                return (
                  <div key={inv.id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#1A1A1A]">{inv.name}</div>
                        <div className="text-xs text-[#6E6A65] mt-0.5">
                          {inv.supplier} · Reorder at {inv.threshold} {inv.unit}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => restockInventory(inv.id, 30)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF6F0] hover:bg-[#FDEBEC] border border-[#EFE3D6] text-xs font-bold text-[#C8102E] shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Restock</span>
                      </button>
                    </div>

                    <div className="h-2 w-full rounded-full bg-[#EFE3D6] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isLow ? 'bg-[#C8102E]' : 'bg-[#1E8E4E]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#1A1A1A] tabular-nums">
                        {inv.quantity} / {inv.max} {inv.unit}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            inv.supplierStatus === 'Active'
                              ? 'bg-[#E6F4EA] text-[#1E8E4E]'
                              : 'bg-[#FFF1E0] text-[#B45309]'
                          }`}
                        >
                          {inv.supplierStatus}
                        </span>
                        {isLow && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FDEBEC] text-[#C8102E]">
                            Reorder
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tablet & Desktop Table View (>= 768px) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFE3D6] text-xs uppercase tracking-wider text-[#6E6A65]">
                    <th className="py-3.5 px-4">Ingredient</th>
                    <th className="py-3.5 px-4">Stock</th>
                    <th className="py-3.5 px-4">Capacity Level</th>
                    <th className="py-3.5 px-4">Reorder Threshold</th>
                    <th className="py-3.5 px-4">Supplier</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE3D6] text-sm">
                  {inventory.map((inv) => {
                    const isLow = inv.quantity < inv.threshold;
                    const pct = Math.min(100, Math.round((inv.quantity / inv.max) * 100));
                    return (
                      <tr key={inv.id} className="hover:bg-[#FAF6F0]/50">
                        <td className="py-3.5 px-4 font-semibold text-[#1A1A1A]">{inv.name}</td>
                        <td className="py-3.5 px-4 font-bold tabular-nums">
                          {inv.quantity} {inv.unit}
                        </td>
                        <td className="py-3.5 px-4 min-w-[140px]">
                          <div className="h-2.5 w-full rounded-full bg-[#EFE3D6] overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                isLow ? 'bg-[#C8102E]' : 'bg-[#1E8E4E]'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-[#6E6A65] tabular-nums">
                          {inv.threshold} {inv.unit}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="text-[#1A1A1A] mr-2">{inv.supplier}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                              inv.supplierStatus === 'Active'
                                ? 'bg-[#E6F4EA] text-[#1E8E4E]'
                                : 'bg-[#FFF1E0] text-[#B45309]'
                            }`}
                          >
                            {inv.supplierStatus}
                          </span>
                          {isLow && (
                            <span className="ml-1.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FDEBEC] text-[#C8102E]">
                              Reorder
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => restockInventory(inv.id, 30)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF6F0] hover:bg-[#FDEBEC] border border-[#EFE3D6] text-xs font-bold text-[#C8102E] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Restock</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: STAFF & SHIFTS */}
        {erpTab === 'staff' && (
          <div className="bg-white rounded-2xl shadow-warm border border-[#EFE3D6] overflow-hidden">
            {/* Mobile Card View (< 640px) */}
            <div className="sm:hidden divide-y divide-[#EFE3D6]">
              {staff.map((member) => (
                <div key={member.id} className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#1A1A1A] truncate">
                      {member.name}
                    </div>
                    <div className="text-xs text-[#6E6A65] mt-0.5">{member.role}</div>
                    <div className="text-xs font-mono-num text-[#1A1A1A] mt-1">{member.shift}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleStaffShift(member.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer ${
                      member.onShift
                        ? 'bg-[#E6F4EA] text-[#1E8E4E]'
                        : 'bg-[#FFF1E0] text-[#B45309]'
                    }`}
                  >
                    {member.onShift ? 'On shift' : 'Off shift'}
                  </button>
                </div>
              ))}
            </div>

            {/* Tablet & Desktop Table View (>= 640px) */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFE3D6] text-xs uppercase tracking-wider text-[#6E6A65]">
                    <th className="py-3.5 px-4">Team Member</th>
                    <th className="py-3.5 px-4">Role</th>
                    <th className="py-3.5 px-4">Shift Schedule</th>
                    <th className="py-3.5 px-4">Shift Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE3D6] text-sm">
                  {staff.map((member) => (
                    <tr key={member.id} className="hover:bg-[#FAF6F0]/50">
                      <td className="py-3.5 px-4 font-semibold text-[#1A1A1A]">{member.name}</td>
                      <td className="py-3.5 px-4 text-[#6E6A65]">{member.role}</td>
                      <td className="py-3.5 px-4 font-mono-num text-xs text-[#1A1A1A]">
                        {member.shift}
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => toggleStaffShift(member.id)}
                          className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer ${
                            member.onShift
                              ? 'bg-[#E6F4EA] text-[#1E8E4E]'
                              : 'bg-[#FFF1E0] text-[#B45309]'
                          }`}
                        >
                          {member.onShift ? 'On shift' : 'Off shift'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
