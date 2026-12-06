import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DELIVERY_FEE,
  DEMO_PRESETS,
  INITIAL_INVENTORY,
  INITIAL_MENU,
  INITIAL_ORDERS,
  INITIAL_STAFF,
  ORDER_STEPS,
  PAYMENT_METHODS,
} from '../data/mockData';
import type {
  AddonOption,
  AppView,
  CartItem,
  ErpTab,
  InventoryItem,
  MenuCategory,
  MenuItem,
  Order,
  OrderStatus,
  PriceRangeFilter,
  PromoTag,
  SpiceLevel,
  StaffMember,
} from '../types/redbucket';

const STORAGE_KEY = 'redbucket_app_state_v1';

interface PersistedState {
  menu: MenuItem[];
  orders: Order[];
  inventory: InventoryItem[];
  staff: StaffMember[];
  cart: CartItem[];
  favorites: number[];
  activeOrderId: number | null;
  erpUser: { email: string; role: string } | null;
  erpTab: ErpTab;
  selectedPaymentIndex: number;
}

const getInitialPersistedState = (): PersistedState => {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        const mergedMenu =
          Array.isArray(parsed.menu) && parsed.menu.length
            ? parsed.menu.map((cached) => {
                const seed = INITIAL_MENU.find((m) => m.id === cached.id);
                return seed ? { ...cached, image: seed.image ?? cached.image } : cached;
              })
            : INITIAL_MENU;
        return {
          menu: mergedMenu,
          orders: Array.isArray(parsed.orders) && parsed.orders.length ? parsed.orders : INITIAL_ORDERS,
          inventory:
            Array.isArray(parsed.inventory) && parsed.inventory.length
              ? parsed.inventory
              : INITIAL_INVENTORY,
          staff: Array.isArray(parsed.staff) && parsed.staff.length ? parsed.staff : INITIAL_STAFF,
          cart: Array.isArray(parsed.cart) ? parsed.cart : [],
          favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [1],
          activeOrderId: parsed.activeOrderId ?? INITIAL_ORDERS[0].id,
          erpUser: parsed.erpUser ?? null,
          erpTab: parsed.erpTab ?? 'overview',
          selectedPaymentIndex:
            typeof parsed.selectedPaymentIndex === 'number' ? parsed.selectedPaymentIndex : 0,
        };
      }
    } catch {
      // Fallback to clean seed state if storage is malformed
    }
  }
  return {
    menu: INITIAL_MENU,
    orders: INITIAL_ORDERS,
    inventory: INITIAL_INVENTORY,
    staff: INITIAL_STAFF,
    cart: [],
    favorites: [1],
    activeOrderId: INITIAL_ORDERS[0].id,
    erpUser: null,
    erpTab: 'overview',
    selectedPaymentIndex: 0,
  };
};

interface RedBucketContextValue {
  view: AppView;
  previousView: AppView;
  navigate: (next: AppView) => void;
  goHome: () => void;
  goBack: () => void;

  // Storefront filters & search
  category: MenuCategory;
  setCategory: (cat: MenuCategory) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  priceRange: PriceRangeFilter;
  setPriceRange: (p: PriceRangeFilter) => void;
  minRating: number;
  setMinRating: (r: number) => void;
  resetFilters: () => void;
  filteredMenu: MenuItem[];

  // Catalog & favorites
  menu: MenuItem[];
  favorites: number[];
  toggleFavorite: (id: number) => void;

  // Item customization & cart
  customizingItem: MenuItem | null;
  openItemCustomization: (item: MenuItem) => void;
  closeItemCustomization: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  filterOpen: boolean;
  setFilterOpen: (open: boolean) => void;
  mobileDrawerOpen: boolean;
  setMobileDrawerOpen: (open: boolean) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartTotal: number;
  addToCart: (item: MenuItem, spice: SpiceLevel, addons: AddonOption[], quantity: number) => void;
  quickAddToCart: (item: MenuItem) => void;
  updateCartQuantity: (cartLineId: string, delta: number) => void;
  removeCartLine: (cartLineId: string) => void;

  // Payment & order tracking
  selectedPaymentIndex: number;
  setSelectedPaymentIndex: (idx: number) => void;
  paymentReturnTarget: 'cart' | 'account';
  setPaymentReturnTarget: (target: 'cart' | 'account') => void;
  placeOrder: (customerName?: string) => void;
  orders: Order[];
  activeOrderId: number | null;
  setActiveOrderId: (id: number | null) => void;
  activeOrder: Order | null;

  // ERP state & actions
  erpUser: { email: string; role: string } | null;
  erpTab: ErpTab;
  setErpTab: (tab: ErpTab) => void;
  loginErp: (presetIndex?: number, customEmail?: string) => void;
  logoutErp: () => void;
  advanceOrderStatus: (orderId: number) => void;
  setOrderStatus: (orderId: number, status: OrderStatus) => void;
  updateMenuPrice: (menuId: number, price: number) => void;
  updateMenuTag: (menuId: number, tag: PromoTag) => void;
  toggleMenuAvailability: (menuId: number) => void;
  restockInventory: (invId: number, amount: number) => void;
  toggleStaffShift: (staffId: number) => void;
  inventory: InventoryItem[];
  staff: StaffMember[];

  // Toast & reset
  toast: string | null;
  showToast: (msg: string) => void;
  resetDemoData: () => void;
}

const RedBucketContext = createContext<RedBucketContextValue | null>(null);

export const RedBucketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persisted, setPersisted] = useState<PersistedState>(getInitialPersistedState);
  const [view, setView] = useState<AppView>('home');
  const [previousView, setPreviousView] = useState<AppView>('home');

  const [category, setCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('any');
  const [minRating, setMinRating] = useState<number>(0);

  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [paymentReturnTarget, setPaymentReturnTarget] = useState<'cart' | 'account'>('account');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore quota errors
    }
  }, [persisted]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Keep adaptive mobile-full-view vs desktop-drawer/modal synchronized on resize/orientation change
  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 768;
      if (desktop) {
        if (view === 'item') {
          setView('home');
        } else if (view === 'cart') {
          setCartOpen(true);
          setView('home');
        } else if (view === 'filters') {
          setFilterOpen(true);
          setView('home');
        }
      } else if (view === 'home') {
        if (customizingItem) {
          setView('item');
        } else if (cartOpen) {
          setCartOpen(false);
          setView('cart');
        } else if (filterOpen) {
          setFilterOpen(false);
          setView('filters');
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [view, customizingItem, cartOpen, filterOpen]);

  const showToast = (msg: string) => setToast(msg);

  const isTabletOrDesktop = () =>
    typeof window !== 'undefined' && window.innerWidth >= 768;

  const navigate = (next: AppView) => {
    if (next === 'erp' && !persisted.erpUser) {
      setPreviousView(view);
      setView('login');
      setMobileDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (next !== view) {
      setPreviousView(view);
      setView(next);
    }
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setCustomizingItem(null);
    setCartOpen(false);
    setFilterOpen(false);
    setMobileDrawerOpen(false);
    if (view !== 'home') {
      setPreviousView(view);
      setView('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    const target = previousView === view ? 'home' : previousView;
    setView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return persisted.menu.filter((item) => {
      const catMatch = category === 'All' || item.cat === category;
      const ratingMatch = item.rating >= minRating;
      const priceMatch =
        priceRange === 'any' ||
        (priceRange === 'under10' && item.price < 10) ||
        (priceRange === '10to20' && item.price >= 10 && item.price <= 20) ||
        (priceRange === 'over20' && item.price > 20);
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q);
      return catMatch && ratingMatch && priceMatch && queryMatch;
    });
  }, [persisted.menu, category, minRating, priceRange, searchQuery]);

  const resetFilters = () => {
    setCategory('All');
    setPriceRange('any');
    setMinRating(0);
    setSearchQuery('');
  };

  const toggleFavorite = (id: number) => {
    setPersisted((prev) => {
      const exists = prev.favorites.includes(id);
      const favorites = exists
        ? prev.favorites.filter((f) => f !== id)
        : [...prev.favorites, id];
      return { ...prev, favorites };
    });
  };

  const openItemCustomization = (item: MenuItem) => {
    if (!item.available) return;
    setCustomizingItem(item);
    if (!isTabletOrDesktop()) {
      navigate('item');
    }
  };

  const closeItemCustomization = () => {
    setCustomizingItem(null);
    if (view === 'item') {
      setView('home');
    }
  };

  const openCart = () => {
    if (isTabletOrDesktop()) {
      setCartOpen(true);
    } else {
      navigate('cart');
    }
  };

  const closeCart = () => {
    setCartOpen(false);
    if (view === 'cart') {
      setView('home');
    }
  };

  const addToCart = (
    item: MenuItem,
    spice: SpiceLevel,
    addons: AddonOption[],
    quantity: number
  ) => {
    const addonTotal = addons.reduce((acc, a) => acc + a.price, 0);
    const unitPrice = Number((item.price + addonTotal).toFixed(2));
    const addonKey = addons
      .map((a) => a.name)
      .sort()
      .join('|');
    const lineId = `${item.id}::${spice}::${addonKey}`;

    setPersisted((prev) => {
      const existing = prev.cart.find((c) => c.id === lineId);
      const cart = existing
        ? prev.cart.map((c) =>
            c.id === lineId ? { ...c, quantity: c.quantity + quantity } : c
          )
        : [
            ...prev.cart,
            {
              id: lineId,
              menuId: item.id,
              name: item.name,
              image: item.image,
              visualKind: item.visualKind,
              spice,
              addons,
              unitPrice,
              quantity,
            },
          ];
      return { ...prev, cart };
    });

    setCustomizingItem(null);
    if (view === 'item') {
      setView('home');
    }
    showToast(`${item.name} added to cart`);
  };

  const quickAddToCart = (item: MenuItem) => {
    if (!item.available) return;
    addToCart(item, 'Hot', [], 1);
  };

  const updateCartQuantity = (cartLineId: string, delta: number) => {
    setPersisted((prev) => {
      const cart = prev.cart
        .map((c) =>
          c.id === cartLineId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0);
      return { ...prev, cart };
    });
  };

  const removeCartLine = (cartLineId: string) => {
    setPersisted((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.id !== cartLineId),
    }));
  };

  const cartCount = useMemo(
    () => persisted.cart.reduce((sum, item) => sum + item.quantity, 0),
    [persisted.cart]
  );

  const cartSubtotal = useMemo(
    () =>
      Number(
        persisted.cart
          .reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
          .toFixed(2)
      ),
    [persisted.cart]
  );

  const cartTotal = useMemo(
    () => (persisted.cart.length ? Number((cartSubtotal + DELIVERY_FEE).toFixed(2)) : 0),
    [persisted.cart.length, cartSubtotal]
  );

  const placeOrder = (customerName = 'Chicken Lover') => {
    if (!persisted.cart.length) return;
    const nextId =
      persisted.orders.reduce((maxId, o) => Math.max(maxId, o.id), 1042) + 1;
    const summary = persisted.cart
      .map((c) => `${c.name} ×${c.quantity}`)
      .join(', ');
    const paymentLabel =
      PAYMENT_METHODS[persisted.selectedPaymentIndex]?.label ?? 'Credit card';

    const newOrder: Order = {
      id: nextId,
      customer: customerName,
      itemsSummary: summary,
      lines: persisted.cart.map((c) => ({
        name: c.name,
        quantity: c.quantity,
        unitPrice: c.unitPrice,
        image: c.image,
        visualKind: c.visualKind,
        customization:
          c.addons.length > 0
            ? `${c.spice} · ${c.addons.map((a) => a.name).join(', ')}`
            : c.spice,
      })),
      total: cartTotal,
      status: 'Pending',
      channel: 'Delivery',
      paymentMethod: paymentLabel,
      placedAt: 'Just now',
    };

    setPersisted((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      cart: [],
      activeOrderId: nextId,
    }));

    setCartOpen(false);
    setPreviousView('home');
    setView('track');
    showToast(`Order #${nextId} placed!`);
  };

  const activeOrder = useMemo(() => {
    if (!persisted.orders.length) return null;
    return (
      persisted.orders.find((o) => o.id === persisted.activeOrderId) ??
      persisted.orders[0]
    );
  }, [persisted.orders, persisted.activeOrderId]);

  const loginErp = (presetIndex = 0, customEmail?: string) => {
    const preset = DEMO_PRESETS[presetIndex] ?? DEMO_PRESETS[0];
    const email = customEmail?.trim() || preset.email;
    const role = customEmail?.trim() ? 'Store Staff' : preset.roleLabel;

    setPersisted((prev) => ({
      ...prev,
      erpUser: { email, role },
      erpTab: preset.defaultTab,
    }));
    setView('erp');
    showToast(`Signed in as ${role}`);
  };

  const logoutErp = () => {
    setPersisted((prev) => ({ ...prev, erpUser: null }));
    setView('login');
    showToast('Signed out of RedBucket ERP');
  };

  const advanceOrderStatus = (orderId: number) => {
    setPersisted((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => {
        if (o.id !== orderId) return o;
        const idx = ORDER_STEPS.indexOf(o.status);
        const nextStatus = ORDER_STEPS[Math.min(ORDER_STEPS.length - 1, idx + 1)];
        return { ...o, status: nextStatus };
      }),
    }));
    showToast(`Order #${orderId} updated`);
  };

  const setOrderStatus = (orderId: number, status: OrderStatus) => {
    setPersisted((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  };

  const updateMenuPrice = (menuId: number, price: number) => {
    const clean = Math.max(0.5, Number(price.toFixed(2)));
    setPersisted((prev) => ({
      ...prev,
      menu: prev.menu.map((m) => (m.id === menuId ? { ...m, price: clean } : m)),
    }));
    showToast('Menu price updated');
  };

  const updateMenuTag = (menuId: number, tag: PromoTag) => {
    setPersisted((prev) => ({
      ...prev,
      menu: prev.menu.map((m) => (m.id === menuId ? { ...m, tag } : m)),
    }));
    showToast('Promo tag updated');
  };

  const toggleMenuAvailability = (menuId: number) => {
    setPersisted((prev) => ({
      ...prev,
      menu: prev.menu.map((m) =>
        m.id === menuId ? { ...m, available: !m.available } : m
      ),
    }));
  };

  const restockInventory = (invId: number, amount: number) => {
    setPersisted((prev) => ({
      ...prev,
      inventory: prev.inventory.map((inv) =>
        inv.id === invId
          ? {
              ...inv,
              quantity: Math.min(inv.max, inv.quantity + amount),
              supplierStatus: 'Active',
            }
          : inv
      ),
    }));
    showToast('Inventory restocked');
  };

  const toggleStaffShift = (staffId: number) => {
    setPersisted((prev) => ({
      ...prev,
      staff: prev.staff.map((s) =>
        s.id === staffId ? { ...s, onShift: !s.onShift } : s
      ),
    }));
  };

  const resetDemoData = () => {
    const fresh: PersistedState = {
      menu: INITIAL_MENU,
      orders: INITIAL_ORDERS,
      inventory: INITIAL_INVENTORY,
      staff: INITIAL_STAFF,
      cart: [],
      favorites: [1],
      activeOrderId: INITIAL_ORDERS[0].id,
      erpUser: persisted.erpUser,
      erpTab: persisted.erpTab,
      selectedPaymentIndex: 0,
    };
    setPersisted(fresh);
    resetFilters();
    showToast('Demo data reset to defaults');
  };

  return (
    <RedBucketContext.Provider
      value={{
        view,
        previousView,
        navigate,
        goHome,
        goBack,
        category,
        setCategory,
        searchQuery,
        setSearchQuery,
        priceRange,
        setPriceRange,
        minRating,
        setMinRating,
        resetFilters,
        filteredMenu,
        menu: persisted.menu,
        favorites: persisted.favorites,
        toggleFavorite,
        customizingItem,
        openItemCustomization,
        closeItemCustomization,
        cartOpen,
        openCart,
        closeCart,
        filterOpen,
        setFilterOpen,
        mobileDrawerOpen,
        setMobileDrawerOpen,
        cart: persisted.cart,
        cartCount,
        cartSubtotal,
        cartTotal,
        addToCart,
        quickAddToCart,
        updateCartQuantity,
        removeCartLine,
        selectedPaymentIndex: persisted.selectedPaymentIndex,
        setSelectedPaymentIndex: (idx) =>
          setPersisted((prev) => ({ ...prev, selectedPaymentIndex: idx })),
        paymentReturnTarget,
        setPaymentReturnTarget,
        placeOrder,
        orders: persisted.orders,
        activeOrderId: persisted.activeOrderId,
        setActiveOrderId: (id) =>
          setPersisted((prev) => ({ ...prev, activeOrderId: id })),
        activeOrder,
        erpUser: persisted.erpUser,
        erpTab: persisted.erpTab,
        setErpTab: (tab) => setPersisted((prev) => ({ ...prev, erpTab: tab })),
        loginErp,
        logoutErp,
        advanceOrderStatus,
        setOrderStatus,
        updateMenuPrice,
        updateMenuTag,
        toggleMenuAvailability,
        restockInventory,
        toggleStaffShift,
        inventory: persisted.inventory,
        staff: persisted.staff,
        toast,
        showToast,
        resetDemoData,
      }}
    >
      {children}
    </RedBucketContext.Provider>
  );
};

export const useRedBucket = () => {
  const ctx = useContext(RedBucketContext);
  if (!ctx) throw new Error('useRedBucket must be used within RedBucketProvider');
  return ctx;
};
