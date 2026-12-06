export type MenuCategory =
  | 'All'
  | 'Buckets'
  | 'Burgers'
  | 'Snacks'
  | 'Sides'
  | 'Drinks'
  | 'Desserts';

export type PromoTag = '' | 'BESTSELLER' | 'POPULAR' | 'SAVE 15%';

export type OrderStatus = 'Pending' | 'Preparing' | 'Ready' | 'Delivered';

export type PriceRangeFilter = 'any' | 'under10' | '10to20' | 'over20';

export type SpiceLevel = 'Mild' | 'Hot' | 'Extra hot';

export type AppView =
  | 'home'
  | 'cart'
  | 'track'
  | 'account'
  | 'pay'
  | 'filters'
  | 'item'
  | 'login'
  | 'erp';

export type ErpTab = 'overview' | 'orders' | 'menu' | 'inventory' | 'staff';

export type VisualKind =
  | 'bucket'
  | 'burger'
  | 'tenders'
  | 'fries'
  | 'coleslaw'
  | 'cola'
  | 'sundae'
  | 'pie';

export interface MenuItem {
  id: number;
  name: string;
  cat: Exclude<MenuCategory, 'All'>;
  description: string;
  price: number;
  rating: number;
  reviews: string;
  tag: PromoTag;
  image?: string;
  visualKind: VisualKind;
  available: boolean;
}

export interface AddonOption {
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  menuId: number;
  name: string;
  image?: string;
  visualKind: VisualKind;
  spice: SpiceLevel;
  addons: AddonOption[];
  unitPrice: number;
  quantity: number;
}

export interface OrderLineSummary {
  name: string;
  quantity: number;
  unitPrice: number;
  image?: string;
  visualKind: VisualKind;
  customization?: string;
}

export interface Order {
  id: number;
  customer: string;
  itemsSummary: string;
  lines?: OrderLineSummary[];
  total: number;
  status: OrderStatus;
  channel: 'Delivery' | 'Pickup';
  paymentMethod: string;
  placedAt: string;
}

export interface InventoryItem {
  id: number;
  name: string;
  unit: string;
  quantity: number;
  max: number;
  threshold: number;
  supplier: string;
  supplierStatus: 'Active' | 'Delayed';
}

export interface StaffMember {
  id: number;
  name: string;
  role: string;
  shift: string;
  onShift: boolean;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headlineLines: string[];
  subtitle: string;
  categoryTarget: MenuCategory;
  image: string;
  badgeText: string;
}

export interface DemoPreset {
  roleLabel: string;
  email: string;
  defaultTab: ErpTab;
  description: string;
}
