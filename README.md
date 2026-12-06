# RedBucket — Food Ordering Storefront & Restaurant ERP

**RedBucket** (*"Crispy. Juicy. Irresistible."*) is a responsive fast-casual food ordering web application paired with a live-synced restaurant ERP portal. Customers can browse buckets, zinger burgers, snacks, sides, drinks, and desserts across mobile, tablet, laptop, and desktop viewports, while restaurant staff manage kitchen queues, menu pricing, inventory, and shift rosters from an integrated operations console.

---

## Web Interface & Responsive Experience

RedBucket adapts its navigation, container behavior, and layout density across viewports while preserving a unified warm cream (`#FAF6F0`) and deep crimson (`#C8102E`) visual system.

### 1. Customer Storefront

- **Mobile & Tablet (`< 860px`)**:
  - App-style header with slide-out navigation drawer trigger, greeting, notification badge, live cart badge, and quick `Staff / ERP Login` button.
  - Carousel hero banner, live search bar with filter trigger, horizontal circular photo category strip (`All`, `Buckets`, `Burgers`, `Snacks`, `Sides`, `Drinks`, `Desserts`), and responsive 2–3 column combo cards with promo tags, favorite toggles, ratings, and instant `+` quick-add buttons.
  - Dedicated full-screen views for **Item Customization**, **My Cart**, **Filters**, **Payment Methods**, **Order Tracking**, and **My Account**.
  - Fixed 5-slot thumb bottom navigation bar (`Home`, `Menu`, raised center `Orders` button, `Offers`, `Profile`).
- **Laptop & Desktop (`>= 860px`)**:
  - Sticky 3-zone top bar (`RedBucket` wordmark, concise section links, and Cart + `Staff / ERP Login` actions) with the mobile bottom bar hidden.
  - Split-screen editorial hero showcase, 7-tile category selector grid, and up to 4-column menu grid.
  - Slide-over drawers for **Item Customization** (spice level, add-ons, quantity stepper) and **My Cart** (itemized lines, payment selector, subtotal/delivery/total), plus a centered **Filters** modal.
  - Editorial brand sections below the catalog: **Exclusive 30% OFF Promo Banner**, **Our Craft & Verified Reviews**, **RedBucket Rewards**, **Neighborhood Locations**, and **Footer** with newsletter sign-up and a **Reset Demo Data** control.

### 2. Staff Login & ERP Portal

- **Role-Based Demo Login (`ErpLoginView`)**:
  - Email/password login form, visual SSO options, and three one-click demo presets:
    - **Store Manager / Admin** (`admin@redbucket.demo`)
    - **Kitchen Display / Chef** (`chef@redbucket.demo`)
    - **Cashier / POS** (`cashier@redbucket.demo`)
- **ERP Dashboard (`ErpDashboard`)**:
  - Permanent **left sidebar navigation** on tablet, laptop, and desktop (`>= 640px`), collapsing into a left slide-out drawer on small phones.
  - **Overview**: Tabular KPI cards (`Daily Orders`, `Gross Revenue`, `Kitchen Queue`, `Avg Prep Time`, `Low-Stock Alerts`), one-click ingredient restock alerts, and vector-styled latest order cards.
  - **Orders & KDS**: Filterable 4-column Kitchen Display System board (`Pending`, `Preparing`, `Ready`, `Delivered`) featuring vector ticket artwork, delivery/pickup channel badges, 4-stage pipeline indicators, and one-click status progression.
  - **Menu & Pricing**: Live inline price editing, promo tag selector (`None`, `BESTSELLER`, `POPULAR`, `SAVE 15%`), and instant availability toggle (`On menu` / `Hidden / Sold out`).
  - **Inventory & Supply**: Ingredient stock bars, reorder thresholds, supplier statuses (`Active` / `Delayed`), and quick restock actions.
  - **Staff & Shifts**: Team roster with role assignments, shift schedules, and interactive on-shift/off-shift toggles.

---

## Web Interface Layout

```text
MOBILE & TABLET (< 860px)                 LAPTOP & PC (>= 860px)
┌───────────────────────────┐             ┌────────────────────────────────────────────────────┐
│ [≡] Hello! RedBucket [🔔][🛍]│             │ RedBucket    Menu  Offers  Craft  Locations  [Cart][ERP]│
│ [Search buckets...]  [⚙] │             ├──────────────────────────┬─────────────────────────┤
│ ┌───────────────────────┐ │             │ CRISPY. JUICY.           │                         │
│ │ CRISPY. JUICY. [Img]  │ │             │ IRRESISTIBLE.            │   [Hero Chicken Bucket] │
│ │ [Order Now →]   ••••  │ │             │ [Order Now →] [Menu]     │                         │
│ └───────────────────────┘ │             ├──────────────────────────┴─────────────────────────┤
│ (All)(Buckets)(Burgers)...│             │ [All] [Buckets] [Burgers] [Snacks] [Sides] [Drinks]│
│ ┌──────────┐ ┌──────────┐ │             │ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐        │
│ │BESTSELLER│ │ POPULAR  │ │             │ │ Combo1 │ │ Combo2 │ │ Combo3 │ │ Combo4 │  [+]   │
│ │  [Photo] │ │  [Photo] │ │             │ └────────┘ └────────┘ └────────┘ └────────┘        │
│ │ $24.99 + │ │ $9.99  + │ │             │ [30% OFF Offer] · [Craft & Reviews] · [Locations]  │
│ └──────────┘ └──────────┘ │             └────────────────────────────────────────────────────┘
│ [Home][Menu](Orders)[Of][Pr]            * Slide-over drawers for Item Customization & Cart *
└───────────────────────────┘

STAFF ERP PORTAL (>= 640px Left Sidebar)
┌──────────────┬───────────────────────────────────────────────────────────────┐
│ RedBucket    │ OVERVIEW / ORDERS & KDS / MENU / INVENTORY / STAFF            │
│──────────────┼───────────────────────────────────────────────────────────────┤
│ • Overview   │ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐       │
│ • Orders KDS │ │ Orders │ │Revenue │ │ Queue  │ │  Prep  │ │ Alerts │       │
│ • Menu/Price │ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘       │
│ • Inventory  │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│ • Staff      │ │ Pending #1042│ │ Preparing    │ │ Ready #1039  │           │
│──────────────│ │ [Vector Card]│ │ [Vector Card]│ │ [Vector Card]│           │
│ Back to Shop │ │ ○──○──○──○   │ │ ●──●──○──○   │ │ ●──●──●──○   │           │
│ Reset Demo   │ └──────────────┘ └──────────────┘ └──────────────┘           │
└──────────────┴───────────────────────────────────────────────────────────────┘
```

---

## System & Component Architecture

All customer and staff views share a single persistent client-side state store (`RedBucketContext`) backed by `localStorage` (`redbucket_app_state_v1`), enabling real-time synchronization between customer checkout and kitchen operations without a backend server.

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                 RedBucketContext (React Context + localStorage)              │
│   Menu Catalog · Cart Lines · Orders (KDS) · Inventory · Staff · ERP Auth    │
└──────────────────────┬───────────────────────────────────┬───────────────────┘
                       │                                   │
                       ▼                                   ▼
┌─────────────────────────────────────────┐ ┌──────────────────────────────────┐
│        Customer Storefront Shell        │ │       RedBucket ERP Portal       │
│                                         │ │                                  │
│  StorefrontHeader                       │ │  ErpLoginView                    │
│  ├─ Desktop 3-zone sticky navbar        │ │  └─ Credentials + 3 Demo Presets │
│  └─ Mobile/Tablet app bar + drawer      │ │                                  │
│                                         │ │  ErpDashboard                    │
│  Main Landing Flow                      │ │  ├─ Left Sidebar / Mobile Drawer │
│  ├─ HeroSection (Carousel / Split Hero) │ │  ├─ Overview KPIs & Alerts       │
│  ├─ MenuSection (Search, Cats, Grid)    │ │  ├─ Orders & KDS Board           │
│  └─ DesktopEditorialSections            │ │  ├─ Menu & Pricing Sync Table    │
│                                         │ │  ├─ Inventory & Restock Table    │
│  Adaptive Overlays & Sub-Views          │ │  └─ Staff & Shifts Roster        │
│  ├─ ItemCustomizationPanel (Drawer/Page)│ └──────────────────────────────────┘
│  ├─ CartPanel (Drawer/Page)             │
│  ├─ FilterModal (Modal/Page)            │
│  └─ SecondaryViews (Track, Account, Pay)│
└─────────────────────────────────────────┘
```

### Real-Time State Sync Flows

1. **Order Placement → Kitchen Display → Customer Tracker**:
   - Confirming an order in `CartPanel` or `PaymentMethodsView` creates a new `Pending` order in `RedBucketContext`, clears the cart, and opens `TrackOrderView`.
   - Advancing that order across `Pending → Preparing → Ready → Delivered` in `ErpDashboard` (`Orders & KDS`) immediately updates the progress pipeline and status copy in `TrackOrderView`.
2. **Menu Management → Live Catalog**:
   - Editing an item's price, promo badge, or availability in `ErpDashboard` (`Menu & Pricing`) updates `MenuSection` and `CartPanel` immediately.
3. **Persistence & Reset**:
   - Changes persist across page reloads via `localStorage`, with smart catalog image merging on hydration and a one-click **Reset Demo Data** action available in the footer, account view, mobile drawer, and ERP sidebar.

### Key Directories & Modules

- `src/types/redbucket.ts` — Shared TypeScript interfaces for menu items, cart lines, orders, inventory, staff, and navigation views.
- `src/data/mockData.ts` — Initial catalog, orders, inventory, staff roster, hero slides, store locations, and static image paths.
- `src/context/RedBucketContext.tsx` — Centralized state provider, filter memoization, cart/checkout logic, ERP mutations, and `localStorage` persistence.
- `src/components/FoodVisual.tsx` — Studio food photography renderer with SVG fallback illustrations.
- `src/components/VectorOrderArtwork.tsx` — Bespoke SVG vector ticket illustrations, delivery/pickup channel badges, and 4-step order pipelines.
- `src/components/` — Modular UI components (`StorefrontHeader`, `HeroSection`, `MenuSection`, `DesktopEditorialSections`, `MobileBottomNav`, `ItemCustomizationPanel`, `CartPanel`, `FilterModal`, `SecondaryViews`, `ErpLoginView`, `ErpDashboard`).
- `src/assets/images/` — Generated studio photography assets for hero banners, chicken buckets, burgers, tenders, sides, drinks, and desserts.
- `src/main.tsx` — React 19 entry point with global guard isolating third-party browser extension errors.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with `Anton`, `DM Sans`, and `JetBrains Mono` typography
- **Icons & Visuals**: `lucide-react` + bespoke SVG vector artwork + studio food photography

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server on http://localhost:3000
npm run dev

# Type-check the project
npm run lint

# Build production bundle
npm run build
```
