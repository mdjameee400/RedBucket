import type {
  AddonOption,
  DemoPreset,
  HeroSlide,
  InventoryItem,
  MenuCategory,
  MenuItem,
  Order,
  OrderStatus,
  StaffMember,
} from '../types/redbucket';

export const IMG_HERO_BUCKET = '/src/assets/images/hero_chicken_bucket_1796540655865.jpg';
export const IMG_EIGHT_BUCKET = '/src/assets/images/combo_eight_piece_bucket_1796540654458.jpg';
export const IMG_ZINGER_BURGER = '/src/assets/images/combo_zinger_burger_1796540655305.jpg';
export const IMG_FIVE_CRISPY = '/src/assets/images/combo_five_piece_crispy_1796540657793.jpg';
export const IMG_PROMO_FEAST = '/src/assets/images/promo_family_feast_1796540655951.jpg';
export const IMG_CRISPY_TENDERS = '/src/assets/images/snack_crispy_tenders_1796540656318.jpg';
export const IMG_SIDE_FRIES = '/src/assets/images/side_crispy_fries_1796541354543.jpg';
export const IMG_DRINK_COLA = '/src/assets/images/drink_iced_cola_1796541354818.jpg';
export const IMG_DESSERT_SUNDAE = '/src/assets/images/dessert_choco_sundae_1796541355864.jpg';

export const CATEGORIES: {
  id: MenuCategory;
  label: string;
  subtitle: string;
  image?: string;
}[] = [
  { id: 'All', label: 'All', subtitle: 'Full menu', image: IMG_EIGHT_BUCKET },
  { id: 'Buckets', label: 'Buckets', subtitle: 'Party & family feasts', image: IMG_FIVE_CRISPY },
  { id: 'Burgers', label: 'Burgers', subtitle: 'Crunchy brioche stacks', image: IMG_ZINGER_BURGER },
  { id: 'Snacks', label: 'Snacks', subtitle: 'Tenders & popcorn bites', image: IMG_CRISPY_TENDERS },
  { id: 'Sides', label: 'Sides', subtitle: 'Fries & fresh slaw', image: IMG_SIDE_FRIES },
  { id: 'Drinks', label: 'Drinks', subtitle: 'Ice-cold refreshments', image: IMG_DRINK_COLA },
  { id: 'Desserts', label: 'Desserts', subtitle: 'Sweet warm finishes', image: IMG_DESSERT_SUNDAE },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'crispy-juicy',
    kicker: 'LIMITED TIME',
    headlineLines: ['CRISPY.', 'JUICY.', 'IRRESISTIBLE.'],
    subtitle: '100% Real Chicken. Hand-breaded and made fresh always.',
    categoryTarget: 'Buckets',
    image: IMG_HERO_BUCKET,
    badgeText: 'Hot & Crispy Always',
  },
  {
    id: 'bucket-bonanza',
    kicker: 'FAMILY VALUE',
    headlineLines: ['BUCKET', 'BONANZA', 'FEASTS.'],
    subtitle: 'Feed the whole table with 8 or 12 pieces, fries & signature dips.',
    categoryTarget: 'Buckets',
    image: IMG_EIGHT_BUCKET,
    badgeText: 'Save 15% on Family Buckets',
  },
  {
    id: 'zinger-nights',
    kicker: 'CHEF SPECIAL',
    headlineLines: ['ZINGER', 'CRUNCH', 'STACKS.'],
    subtitle: 'Double-dipped spicy fillets on toasted sesame brioche from $8.49.',
    categoryTarget: 'Burgers',
    image: IMG_ZINGER_BURGER,
    badgeText: 'Fresh Off The Fryer',
  },
  {
    id: 'tenders-drop',
    kicker: 'SNACK TIME',
    headlineLines: ['GOLDEN', 'TENDERS', '& DIPS.'],
    subtitle: 'All-white meat strips paired with smoky BBQ and honey mustard.',
    categoryTarget: 'Snacks',
    image: IMG_CRISPY_TENDERS,
    badgeText: 'Made to Order',
  },
];

export const INITIAL_MENU: MenuItem[] = [
  {
    id: 1,
    name: '8 Pcs Chicken Bucket',
    cat: 'Buckets',
    description: '8 Pcs RedBucket Crispy Chicken + 2 Large Fries + 2 Dips + 2 Drinks',
    price: 24.99,
    rating: 4.8,
    reviews: '12.5K',
    tag: 'BESTSELLER',
    image: IMG_EIGHT_BUCKET,
    visualKind: 'bucket',
    available: true,
  },
  {
    id: 2,
    name: 'Zinger Burger Combo',
    cat: 'Burgers',
    description: 'Zinger Crispy Fillet Burger + Seasoned Fries + Ice-Cold Cola',
    price: 9.99,
    rating: 4.7,
    reviews: '8.7K',
    tag: 'POPULAR',
    image: IMG_ZINGER_BURGER,
    visualKind: 'burger',
    available: true,
  },
  {
    id: 3,
    name: '5 Pcs Hot & Crispy',
    cat: 'Buckets',
    description: '5 Pcs Spicy Golden Chicken + Large Fries + Signature Dip + Drink',
    price: 15.99,
    rating: 4.6,
    reviews: '6.3K',
    tag: 'SAVE 15%',
    image: IMG_FIVE_CRISPY,
    visualKind: 'bucket',
    available: true,
  },
  {
    id: 4,
    name: 'Family Feast Bucket',
    cat: 'Buckets',
    description: '12 Pcs Crispy Chicken + 4 Regular Sides + 4 Dips + 4 Drinks',
    price: 39.99,
    rating: 4.9,
    reviews: '3.1K',
    tag: 'SAVE 15%',
    image: IMG_HERO_BUCKET,
    visualKind: 'bucket',
    available: true,
  },
  {
    id: 5,
    name: 'Double Stack Burger',
    cat: 'Burgers',
    description: 'Two crunchy chicken fillets, aged cheddar, pickles & house sauce',
    price: 8.49,
    rating: 4.5,
    reviews: '2.2K',
    tag: '',
    image: IMG_ZINGER_BURGER,
    visualKind: 'burger',
    available: true,
  },
  {
    id: 6,
    name: 'Crispy Strips (6 Pcs)',
    cat: 'Snacks',
    description: 'Six golden chicken tenders served with smoky BBQ & honey mustard',
    price: 7.49,
    rating: 4.6,
    reviews: '4.0K',
    tag: 'POPULAR',
    image: IMG_CRISPY_TENDERS,
    visualKind: 'tenders',
    available: true,
  },
  {
    id: 7,
    name: 'Popcorn Chicken Box',
    cat: 'Snacks',
    description: 'Bite-size crunchy chicken nuggets tossed in classic or spicy seasoning',
    price: 5.99,
    rating: 4.4,
    reviews: '1.8K',
    tag: '',
    image: IMG_CRISPY_TENDERS,
    visualKind: 'tenders',
    available: true,
  },
  {
    id: 8,
    name: 'Large Crispy Fries',
    cat: 'Sides',
    description: 'Skin-on golden potato fries with sea salt and savory herb dust',
    price: 3.49,
    rating: 4.5,
    reviews: '9.9K',
    tag: '',
    image: IMG_SIDE_FRIES,
    visualKind: 'fries',
    available: true,
  },
  {
    id: 9,
    name: 'Creamy Coleslaw',
    cat: 'Sides',
    description: 'Crisp shredded cabbage and sweet carrot in tangy buttermilk dressing',
    price: 2.99,
    rating: 4.2,
    reviews: '1.1K',
    tag: '',
    image: IMG_SIDE_FRIES,
    visualKind: 'coleslaw',
    available: true,
  },
  {
    id: 10,
    name: 'Ice-Cold Cola (Large)',
    cat: 'Drinks',
    description: 'Fresh fountain cola poured over crystal ice for the ultimate crunch pairing',
    price: 2.49,
    rating: 4.3,
    reviews: '5.6K',
    tag: '',
    image: IMG_DRINK_COLA,
    visualKind: 'cola',
    available: true,
  },
  {
    id: 11,
    name: 'Hot Fudge Sundae',
    cat: 'Desserts',
    description: 'Velvety vanilla soft serve swirled with warm dark chocolate fudge & nuts',
    price: 3.99,
    rating: 4.7,
    reviews: '2.9K',
    tag: 'BESTSELLER',
    image: IMG_DESSERT_SUNDAE,
    visualKind: 'sundae',
    available: true,
  },
  {
    id: 12,
    name: 'Cinnamon Apple Pie',
    cat: 'Desserts',
    description: 'Warm, flaky golden turnover stuffed with spiced orchard apples',
    price: 2.99,
    rating: 4.4,
    reviews: '1.4K',
    tag: '',
    image: IMG_DESSERT_SUNDAE,
    visualKind: 'pie',
    available: true,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 1042,
    customer: 'Amina R.',
    itemsSummary: '8 Pcs Chicken Bucket, Cola ×2',
    lines: [
      {
        name: '8 Pcs Chicken Bucket',
        quantity: 1,
        unitPrice: 24.99,
        image: IMG_EIGHT_BUCKET,
        visualKind: 'bucket',
        customization: 'Hot',
      },
      {
        name: 'Ice-Cold Cola (Large)',
        quantity: 2,
        unitPrice: 2.49,
        visualKind: 'cola',
      },
    ],
    total: 29.97,
    status: 'Pending',
    channel: 'Delivery',
    paymentMethod: 'Credit card •••• 4242',
    placedAt: '2 mins ago',
  },
  {
    id: 1041,
    customer: 'Walk-in Guest',
    itemsSummary: 'Zinger Burger Combo ×2',
    total: 19.98,
    status: 'Preparing',
    channel: 'Pickup',
    paymentMethod: 'Apple Pay',
    placedAt: '7 mins ago',
  },
  {
    id: 1040,
    customer: 'Tom H.',
    itemsSummary: 'Family Feast Bucket',
    total: 39.99,
    status: 'Preparing',
    channel: 'Delivery',
    paymentMethod: 'PayPal',
    placedAt: '11 mins ago',
  },
  {
    id: 1039,
    customer: 'Lea K.',
    itemsSummary: 'Crispy Strips (6 Pcs), Large Fries',
    total: 10.98,
    status: 'Ready',
    channel: 'Pickup',
    paymentMethod: 'Credit card •••• 4242',
    placedAt: '16 mins ago',
  },
  {
    id: 1038,
    customer: 'Omar S.',
    itemsSummary: '5 Pcs Hot & Crispy',
    total: 15.99,
    status: 'Delivered',
    channel: 'Delivery',
    paymentMethod: 'Cash on delivery',
    placedAt: '28 mins ago',
  },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 1,
    name: 'Marinated Chicken Cuts',
    unit: 'kg',
    quantity: 48,
    max: 120,
    threshold: 40,
    supplier: 'FarmFresh Poultry Co.',
    supplierStatus: 'Active',
  },
  {
    id: 2,
    name: 'Skin-On Fries',
    unit: 'kg',
    quantity: 22,
    max: 80,
    threshold: 30,
    supplier: 'Golden Spud Farms',
    supplierStatus: 'Active',
  },
  {
    id: 3,
    name: 'Sesame Brioche Buns',
    unit: 'pcs',
    quantity: 310,
    max: 600,
    threshold: 150,
    supplier: 'BakeHouse Artisans',
    supplierStatus: 'Active',
  },
  {
    id: 4,
    name: 'Signature Dipping Sauces',
    unit: 'L',
    quantity: 9,
    max: 40,
    threshold: 12,
    supplier: 'Saucery Ltd.',
    supplierStatus: 'Delayed',
  },
  {
    id: 5,
    name: 'Striped Buckets & Cartons',
    unit: 'pcs',
    quantity: 420,
    max: 900,
    threshold: 200,
    supplier: 'PackRight Solutions',
    supplierStatus: 'Active',
  },
  {
    id: 6,
    name: 'Fountain Cola Syrup',
    unit: 'L',
    quantity: 35,
    max: 60,
    threshold: 15,
    supplier: 'FizzCo Beverages',
    supplierStatus: 'Active',
  },
];

export const INITIAL_STAFF: StaffMember[] = [
  { id: 1, name: 'Nadia Rahman', role: 'Store Manager', shift: '08:00 – 16:00', onShift: true },
  { id: 2, name: 'Kabir Ahmed', role: 'Head Chef', shift: '10:00 – 18:00', onShift: true },
  { id: 3, name: 'Sara Chowdhury', role: 'Cashier', shift: '10:00 – 18:00', onShift: true },
  { id: 4, name: 'Imran Hossain', role: 'Fry Cook', shift: '12:00 – 20:00', onShift: false },
  { id: 5, name: 'Mitu Das', role: 'Delivery Lead', shift: '16:00 – 00:00', onShift: false },
  { id: 6, name: 'Rafi Islam', role: 'Cashier', shift: '16:00 – 00:00', onShift: false },
];

export const ADDON_OPTIONS: AddonOption[] = [
  { name: 'No onion', price: 0 },
  { name: 'Extra garlic dip', price: 0.75 },
  { name: 'Aged cheddar slice', price: 1.25 },
  { name: 'Upsize to large fries', price: 1.5 },
];

export const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit card •••• •••• •••• 4242', tag: 'VISA' },
  { id: 'paypal', label: 'PayPal Express', tag: 'PayPal' },
  { id: 'apple', label: 'Apple Pay', tag: 'Apple Pay' },
  { id: 'cod', label: 'Cash on delivery', tag: 'COD' },
];

export const DEMO_PRESETS: DemoPreset[] = [
  {
    roleLabel: 'Store Manager / Admin',
    email: 'admin@redbucket.demo',
    defaultTab: 'overview',
    description: 'Full access to KPIs, KDS, menu pricing, inventory & shifts',
  },
  {
    roleLabel: 'Kitchen Display / Chef',
    email: 'chef@redbucket.demo',
    defaultTab: 'orders',
    description: 'Live KDS queue, prep timers & stock alerts',
  },
  {
    roleLabel: 'Cashier / POS',
    email: 'cashier@redbucket.demo',
    defaultTab: 'orders',
    description: 'Pickup handoff, menu status & payment summary',
  },
];

export const ORDER_STEPS: OrderStatus[] = ['Pending', 'Preparing', 'Ready', 'Delivered'];

export const STORE_LOCATIONS = [
  {
    name: 'Downtown Kitchen',
    address: '214 Crimson Ave, Suite 100',
    hours: 'Open 10:30 AM – 11:30 PM',
    prep: '12 min avg pickup',
  },
  {
    name: 'Westside Drive-Thru',
    address: '890 Oakwood Blvd',
    hours: 'Open 10:00 AM – 12:00 AM',
    prep: '10 min avg pickup',
  },
  {
    name: 'University Square',
    address: '45 Campus Walk',
    hours: 'Open 11:00 AM – 01:00 AM',
    prep: '15 min avg pickup',
  },
];

export const REVIEWS = [
  {
    quote:
      'The 8-piece RedBucket stays crackling crisp even after a 20-minute delivery. The garlic dip is unbeatable.',
    author: 'Jessica M.',
    city: 'Downtown Regular',
    rating: 5,
  },
  {
    quote:
      'Ordered the Zinger Burger Combo for the whole office—piping hot, zero sogginess, and live tracking was spot on.',
    author: 'Marcus T.',
    city: 'Verified Order',
    rating: 5,
  },
  {
    quote:
      'Best late-night fried chicken tenders in town. Love customizing extra-hot spice right in the drawer.',
    author: 'Elena K.',
    city: 'Westside Pickup',
    rating: 5,
  },
];

export const DELIVERY_FEE = 2.99;
