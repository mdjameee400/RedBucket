# RedBucket — Food Ordering Storefront & Restaurant ERP

**RedBucket** (*"Crispy. Juicy. Irresistible."*) is a full-featured, responsive fast-casual food ordering storefront paired with an integrated **Restaurant ERP & Kitchen Display System (KDS)** portal. Built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**, every customer checkout action and staff kitchen update synchronizes in real time through a unified persistent client-side state engine.

![React](https://img.shields.io/badge/React-19-1A1A1A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-1A1A1A?style=flat-square&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-8-1A1A1A?style=flat-square&logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-1A1A1A?style=flat-square&logo=tailwindcss&logoColor=06B6D4)

---

## Table of Contents

- [Key Highlights](#-key-highlights)
- [Web Interface & UI Showcase](#-web-interface--ui-showcase)
  - [Design System & Visual Tokens](#design-system--visual-tokens)
  - [Customer Storefront Views](#1-customer-storefront-views)
  - [Staff Login & ERP Console Views](#2-staff-login--erp-console-views)
  - [Layout Blueprints Across Devices](#layout-blueprints-across-devices)
  - [Responsive Breakpoint Matrix](#responsive-breakpoint-matrix)
- [System & Component Architecture](#-system--component-architecture)
  - [Application Architecture](#application-architecture)
  - [Real-Time Order & Menu Sync Lifecycle](#real-time-order--menu-lifecycle)
  - [Project Directory & Module Map](#project-directory--module-map)
- [Tech Stack & Build Pipeline](#-tech-stack--build-pipeline)
- [Getting Started](#-getting-started)
- [Demo Accounts](#-demo-accounts)
- [Future Goals & Enhancement Roadmap](#-future-goals--enhancement-roadmap)

---

## Key Highlights

- **Dual-Experience Platform**: Seamlessly switches between a high-conversion **Customer Ordering Storefront** and an operational **Staff ERP & KDS Portal**.
- **True End-to-End Responsiveness**: Engineered for narrow phones (`320px+`), standard smartphones (`375px–430px`), tablets (`640px–859px`), laptops (`860px–1279px`), and widescreen desktops (`1280px+`) with zero horizontal overflow, adaptive drawer-to-fullscreen transitions on resize, and safe-area inset support.
- **Instant Storefront ↔ Kitchen Sync**: Orders placed at checkout immediately appear in the ERP **Orders & KDS** board (`Pending`), and advancing tickets (`Pending → Preparing → Ready → Delivered`) updates the customer's **Live Order Tracker** in real time.
- **Live Menu & Stock Governance**: Updating prices, promo tags (`BESTSELLER`, `POPULAR`, `SAVE 15%`), or `Sold out` toggles in the ERP reflects immediately on storefront cards and cart totals.
- **Bespoke Vector Artwork + Studio Visuals**: Combines studio food photography with SVG fallback illustrations (`FoodVisual`) and custom order ticket/pipeline vector graphics (`VectorOrderArtwork`).

---

## Web Interface & UI Showcase

### Design System & Visual Tokens

| Token / Element | Value / Family | Role in UI |
| :--- | :--- | :--- |
| **Canvas (`--rb-canvas`)** | `#FAF6F0` | Warm cream primary background across storefront and ERP |
| **Warm Surface (`--rb-soft`)** | `#FFF4EA` / `#FCEFE7` | KDS board columns, alert panels, and secondary card tints |
| **Primary Brand (`--rb-red`)** | `#C8102E` | Primary CTAs, active tabs, promo ribbons, brand wordmark |
| **Accent Amber (`--rb-amber`)** | `#F59E0B` | Star ratings, ERP dark-sidebar wordmark, popular badges |
| **Success (`--rb-ok`)** | `#1E8E4E` | Healthy stock bars, active shifts, delivered order states |
| **Ink & Line** | `#1A1A1A` / `#EFE3D6` | High-contrast typography and warm hairline card borders |
| **Display Font** | `Anton` | Hero headlines, section titles, KPI & promo callouts |
| **Body & Numeric Fonts** | `DM Sans` + `JetBrains Mono` | Clean UI copy and `tabular-nums` aligned pricing/KPIs |

### 1. Customer Storefront Views

- **Adaptive Navigation (`StorefrontHeader` & `MobileBottomNav`)**:
  - **Desktop / Laptop (`>= 860px`)**: Sticky translucent 3-zone navbar (`RedBucket` wordmark, smooth-scrolling section links `Menu`, `Offers`, `Our Craft`, `Locations`, `Track Order`, plus `Cart` badge and `Staff / ERP Login` CTA).
  - **Mobile / Tablet (`< 860px`)**: App-style top bar with slide-out `MobileNavigationDrawer` trigger, kitchen notification bell, live cart counter, and fixed 5-slot thumb-friendly bottom dock (`Home`, `Menu`, raised center `Orders` circle, `Offers`, `Profile`).
- **Editorial Hero (`HeroSection`)**:
  - **4-Slide Interactive Showcase** (`CRISPY. JUICY. IRRESISTIBLE.`, `BUCKET BONANZA FEASTS.`, `ZINGER CRUNCH STACKS.`, `GOLDEN TENDERS & DIPS.`) transitioning smoothly between a split-screen dark crimson showcase on desktop and a compact gradient banner on mobile/tablet.
- **Live Search, Filters & Menu Catalog (`MenuSection`, `FilterModal`)**:
  - Real-time search across item names, descriptions, and categories, paired with a filter trigger (price ranges `Under $10`, `$10–$20`, `Over $20` and minimum star ratings `3+`, `4+`, `4.5+`).
  - Circular photo category strip (`All`, `Buckets`, `Burgers`, `Snacks`, `Sides`, `Drinks`, `Desserts`) on `< 860px` and a 7-tile item-counted category grid on `>= 860px`.
  - Responsive 2-to-4 column combo cards with floating promo ribbons, favorite heart toggles, star ratings, `Options` customization trigger, and instant `+` quick-add.
- **Item Customization & Checkout (`ItemCustomizationPanel`, `CartPanel`, `PaymentMethodsView`)**:
  - Opens as a right-hand **slide-over drawer** on `>= 768px` and automatically adapts to a **full-height (`100dvh`) native-feeling screen** with pinned bottom action bars on `< 768px` (even if the user resizes or rotates mid-flow).
  - Supports spice selection (`Mild`, `Hot`, `Extra hot`), priced add-ons (`No onion`, `Extra garlic dip`, `Aged cheddar slice`, `Upsize to large fries`), quantity steppers, and payment method selection (`VISA`, `PayPal`, `Apple Pay`, `COD`).
- **Live Order Tracker & Account (`TrackOrderView`, `AccountView`)**:
  - Centered order status card featuring a bespoke SVG courier scooter illustration, itemized order pills with customization summaries, order switcher tabs, key-value delivery metadata, and a 4-stage progress pipeline (`Pending → Preparing → Ready → Delivered`).
- **Brand Storytelling & Footer (`DesktopEditorialSections`)**:
  - Responsive across all viewports: **Up to 30% OFF** promo banner, **Our Craft** (`18 HR` marinade, `100%` fresh cuts, `12 MIN` prep), **What Guests Say** verified reviews, **RedBucket Rewards** perks grid, **Find a RedBucket** store cards, and dark **Footer** with newsletter signup and **Reset Demo Data**.

### 2. Staff Login & ERP Console Views

- **Role-Based Staff Portal (`ErpLoginView`)**:
  - Split brand showcase on desktop, clean card on mobile/tablet, credential form, visual SSO buttons (`Apple`, `Google`, `Magic Link`), and **3 one-click demo role presets**.
- **Operations Dashboard (`ErpDashboard`)**:
  - Persistent dark charcoal left sidebar (`>= 640px`) and slide-out mobile drawer (`< 640px`):
    - **Overview**: KPI cards (`Daily Orders`, `Gross Revenue`, `Kitchen Queue`, `Avg Prep Time`, `Low-Stock Alerts`), one-click ingredient restock alerts, and latest order ticket cards with mini vector pipelines.
    - **Orders & KDS**: Status filter pills (`All`, `Pending`, `Preparing`, `Ready`, `Delivered`) and responsive Kitchen Display columns (`1 col` on mobile/tablet, `2 cols` at `lg`, `4 cols` at `xl`) with channel badges (`Delivery` / `Pickup`) and one-click stage advancement.
    - **Menu & Pricing**: Live inline price inputs, promo tag selectors, and `On menu` / `Sold out` availability toggles—rendered as **stacked edit cards on mobile (`< 768px`)** and a **data table on `>= 768px`**.
    - **Inventory & Supply**: Visual stock capacity bars, reorder threshold alerts, supplier status badges (`Active` / `Delayed`), and `+ Restock` actions—adapting cleanly between **mobile cards** and **desktop table**.
    - **Staff & Shifts**: Team roster with role titles, monospace shift schedules, and interactive `On shift` / `Off shift` toggles.

### Layout Blueprints Across Devices

```text
MOBILE (320px–639px)                         DESKTOP & LAPTOP (>= 860px)
┌────────────────────────────┐               ┌─────────────────────────────────────────────────────────┐
│ [≡] RedBucket      [🔔][🛍] │               │ RedBucket    Menu  Offers  Craft  Locations  [Cart][ERP] │
│ [Search buckets...]   [⚙]  │               ├────────────────────────────┬────────────────────────────┤
│ ┌────────────────────────┐ │               │ CRISPY. JUICY.             │                            │
│ │ CRISPY. JUICY.   [Img] │ │               │ IRRESISTIBLE.              │    [Hero Chicken Bucket]   │
│ │ [Order Now →]     •••• │ │               │ [Order Now →] [Full Menu]  │     [Double-Dipped Card]   │
│ └────────────────────────┘ │               ├────────────────────────────┴────────────────────────────┤
│ (All)(Buckets)(Burgers)... │               │ [All] [Buckets] [Burgers] [Snacks] [Sides] [Drinks] [De]│
│ ┌──────────┐ ┌──────────┐  │               │ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐         │
│ │BESTSELLER│ │ POPULAR  │  │               │ │ Combo 1 │ │ Combo 2 │ │ Combo 3 │ │ Combo 4 │   [+]   │
│ │  [Photo] │ │  [Photo] │  │               │ └─────────┘ └─────────┘ └─────────┘ └─────────┘         │
│ │ $24.99 + │ │ $9.99  + │  │               │ [30% OFF] · [Our Craft & Reviews] · [Rewards] · [Footer]│
│ └──────────┘ └──────────┘  │               └─────────────────────────────────────────────────────────┘
│ [Home][Menu](Orders)[Of][Pr│               * Slide-over drawers for Customization & Cart; centered Filter *
└────────────────────────────┘

STAFF ERP PORTAL (Sidebar >= 640px · Drawer < 640px)
┌────────────────┬───────────────────────────────────────────────────────────────┐
│ RedBucket ERP  │ OVERVIEW / ORDERS & KDS / MENU / INVENTORY / STAFF & SHIFTS   │
├────────────────┼───────────────────────────────────────────────────────────────┤
│ • Overview     │ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐        │
│ • Orders KDS   │ │ Orders │ │Revenue │ │ Queue  │ │  Prep  │ │ Alerts │        │
│ • Menu/Pricing │ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘        │
│ • Inventory    │ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐      │
│ • Staff/Shifts │ │ Pending #1042  │ │ Preparing #1041│ │ Ready #1039    │      │
├────────────────┤ │ [Ticket Card]  │ │ [Ticket Card]  │ │ [Ticket Card]  │      │
│ Back to Shop   │ │ ●───○───○───○  │ │ ●───●───○───○  │ │ ●───●───●───○  │      │
│ Reset Demo     │ └────────────────┘ └────────────────┘ └────────────────┘      │
└────────────────┴───────────────────────────────────────────────────────────────┘
```

### Responsive Breakpoint Matrix

| Viewport Tier | Width Range | Storefront Adaptation | Overlays & Subviews | ERP Portal Adaptation |
| :--- | :--- | :--- | :--- | :--- |
| **Narrow Phone** | `320px – 374px` | Compact `40px` icon buttons, `2-col` cards with non-overlapping tags, stacked footer | `100dvh` full-screen panels with pinned safe-area CTA bar | Slide-out sidebar drawer, `2-col` KPI cards, stacked card views for Menu/Inventory/Staff |
| **Standard Phone** | `375px – 639px` | Full `2-col` catalog grid, scrollable category medallions, floating `MobileBottomNav` | Full-screen `Item`, `Cart`, `Filters` (`MobileBottomNav` hidden on checkout) | Mobile top bar + drawer, `1-col` KDS stack, mobile-friendly form cards |
| **Tablet** | `640px – 859px` | `3-col` menu grid, evenly distributed categories, `2-col` editorial/location cards | Slide-over drawers (`>= 768px`) or full-screen (`< 768px`) synced on resize | Permanent left sidebar (`224px–256px`), `2-col` Overview KPIs (`md`), table view for Staff |
| **Laptop** | `860px – 1279px` | Sticky 3-zone navbar, split hero, `7-tile` categories, `3–4 col` menu grid | Right slide-over drawers (`Item`, `Cart`) & centered `FilterModal` with `Esc` close | `256px` sidebar, `3-col` KPIs (`lg`), `2-col` KDS board (`lg`), full ERP tables |
| **Desktop** | `1280px+` | `max-w-7xl` layout, `4-col` menu grid, full split Craft/Reviews & 4-card Rewards | Full slide-over drawers & desktop header on all secondary views | `5-col` Overview KPIs (`xl`), full `4-col` KDS Kanban board (`xl`) |

---

## System & Component Architecture

### Application Architecture

All storefront and ERP modules share a single reactive context (`RedBucketContext`) persisted to `localStorage` (`redbucket_app_state_v1`). Viewport changes across `768px` automatically synchronize modal/drawer states with full-screen mobile views so no state is lost on device rotation.

```mermaid
flowchart TD
    User([Customer / Staff User]) --> App[App.tsx · RedBucketShell]
    App --> Context[(RedBucketContext\nReact Context + localStorage)]

    subgraph Storefront ["Customer Storefront"]
        Header[StorefrontHeader\nSticky Nav / App Header]
        Hero[HeroSection\n4-Slide Carousel / Split Hero]
        Menu[MenuSection\nSearch, Categories, 2-4 Col Grid]
        Editorial[DesktopEditorialSections\nOffers, Craft, Rewards, Locations, Footer]
        BottomNav[MobileBottomNav\n5-Slot Thumb Dock]
        Overlays[Adaptive Overlays\nItemCustomizationPanel · CartPanel · FilterModal]
        SubViews[SecondaryViews\nTrackOrderView · AccountView · PaymentMethodsView]
    end

    subgraph ERP ["Restaurant ERP Portal"]
        Login[ErpLoginView\nCredentials & 3 Demo Presets]
        Dash[ErpDashboard\nSidebar / Mobile Drawer]
        Overview[Overview\nKPIs, Low-Stock & Latest Orders]
        KDS[Orders & KDS\n4-Stage Kanban Board]
        Pricing[Menu & Pricing\nLive Price, Tag & Stock Sync]
        Inventory[Inventory & Staff\nStock Bars & Shift Toggles]
    end

    Context <--> Storefront
    Context <--> ERP
    Dash --> Overview
    Dash --> KDS
    Dash --> Pricing
    Dash --> Inventory
```

### Real-Time Order & Menu Sync Lifecycle

```mermaid
sequenceDiagram
    actor Customer
    participant Store as Storefront (Menu & Cart)
    participant Ctx as RedBucketContext + localStorage
    participant KDS as ERP Dashboard (Orders & KDS)
    actor Kitchen as Kitchen / Manager

    Kitchen->>KDS: Edit price, promo tag, or Sold Out toggle
    KDS->>Ctx: updateMenuPrice / updateMenuTag / toggleMenuAvailability
    Ctx-->>Store: Catalog & Cart prices update immediately

    Customer->>Store: Customize spice & add-ons -> Place Order
    Store->>Ctx: placeOrder() -> creates Order (status: Pending)
    Ctx-->>Store: Clears cart & opens TrackOrderView (#id)
    Ctx-->>KDS: Appears immediately in Pending KDS column

    Kitchen->>KDS: Click "-> Preparing" -> "-> Ready" -> "-> Delivered"
    KDS->>Ctx: advanceOrderStatus(orderId)
    Ctx-->>Store: TrackOrderView pipeline & ETA update live
```

### Project Directory & Module Map

```text
RedBucket/
├── index.html                        # Entry HTML, OG/Twitter metadata, Google Fonts (Anton, DM Sans, JetBrains Mono)
├── package.json                      # Scripts & dependencies (React 19, Vite 8, Tailwind v4, Lucide, Express, @google/genai)
├── tsconfig.json                     # Strict TypeScript configuration
├── vite.config.ts                    # Vite config + copy-unbundled-src-assets build plugin
├── vercel.json                       # Vercel SPA rewrites excluding /src/assets/ and /assets/
├── .env.example                      # Environment variable template (GEMINI_API_KEY, APP_URL)
├── metadata.json                     # App metadata & capability declarations
└── src/
    ├── main.tsx                      # React 19 mount + third-party browser extension error guard
    ├── App.tsx                       # Root RedBucketShell router, overlay mounting & responsive toast
    ├── index.css                     # Tailwind v4 import, CSS custom properties, typography & overflow-x: clip
    ├── types/
    │   └── redbucket.ts              # Shared TypeScript interfaces (MenuItem, CartItem, Order, InventoryItem, StaffMember)
    ├── data/
    │   └── mockData.ts               # Seed catalog (12 items), orders, inventory, staff, locations, reviews & presets
    ├── context/
    │   └── RedBucketContext.tsx      # Centralized state, memoized filters, checkout, ERP mutations & localStorage sync
    ├── assets/images/                # Studio food photography (.jpg) for buckets, burgers, tenders, sides, drinks & sundaes
    └── components/
        ├── StorefrontHeader.tsx      # 3-zone desktop sticky header & mobile/tablet app bar
        ├── HeroSection.tsx           # 4-slide hero showcase (split desktop / gradient mobile card)
        ├── MenuSection.tsx           # Live search, filter trigger, category strip/grid & combo cards
        ├── DesktopEditorialSections.tsx # Responsive 30% Offer banner, Craft, Reviews, Rewards, Locations & Footer
        ├── MobileBottomNav.tsx       # Floating 5-slot thumb bar with safe-area padding & raised Orders button
        ├── ItemCustomizationPanel.tsx # Spice level, add-ons & quantity stepper (drawer on >=768px / full screen <768px)
        ├── CartPanel.tsx             # Line-item cart, payment selector & order placement
        ├── FilterModal.tsx           # Category, price range & rating filter modal/screen
        ├── SecondaryViews.tsx        # TrackOrderView (courier SVG), AccountView, PaymentMethodsView & MobileNavigationDrawer
        ├── ErpLoginView.tsx          # Staff login form, SSO buttons & 3 one-click demo role cards
        ├── ErpDashboard.tsx          # Responsive 5-tab ERP console (Overview, KDS, Menu, Inventory, Staff)
        ├── FoodVisual.tsx            # Studio food photo renderer with custom SVG illustrations on error/fallback
        └── VectorOrderArtwork.tsx    # Custom SVG delivery/pickup badges, ticket icons & 4-step order pipelines
```

---

## Tech Stack & Build Pipeline

- **UI & State**: React 19, TypeScript, React Context API (`RedBucketContext`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), CSS custom properties, `tabular-nums` financial/KPI typography
- **Icons & Visuals**: `lucide-react` + bespoke SVG vector artwork (`VectorOrderArtwork`, `FoodVisual`) + studio food photography
- **Bundler & Hosting**: Vite 8 with custom `copy-unbundled-src-assets` production hook ensuring `/src/assets/images/*` URLs resolve cleanly in `dist/`, configured for Vercel via `vercel.json`.

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure optional environment variables (if enabling server-side Gemini features)
cp .env.example .env

# 3. Start the development server (http://localhost:3000)
npm run dev

# 4. Run TypeScript type-checking
npm run lint

# 5. Build the production bundle
npm run build

# 6. Preview the production build locally
npm run preview
```

---

## Demo Accounts

Click **Staff / ERP Login** in the storefront header (or footer) and use any one-click preset:

| Role | Email | Default Landing Tab | Capabilities |
| :--- | :--- | :--- | :--- |
| **Store Manager / Admin** | `admin@redbucket.demo` | `Overview` | Full KPIs, KDS, menu pricing, inventory restocking & staff roster |
| **Kitchen Display / Chef** | `chef@redbucket.demo` | `Orders & KDS` | Live KDS ticket queue, prep progression & low-stock alerts |
| **Cashier / POS** | `cashier@redbucket.demo` | `Orders & KDS` | Pickup handoff, order status & menu availability |

> Use **Reset Demo Data** (available in the Footer, Account view, Mobile Drawer, and ERP Sidebar) at any time to restore `localStorage` back to clean seed data.

---

## Future Goals & Enhancement Roadmap

RedBucket is currently structured as a high-speed client-side prototype with `localStorage` persistence and includes `express` and `@google/genai` in its dependency footprint. Below is what can be built next to take it to production scale:

### Phase 1 — Real Backend, Database & Multi-Tab Sync
- **PostgreSQL / Supabase Backend**: Replace `localStorage` persistence with a relational schema (`menu_items`, `orders`, `order_lines`, `inventory`, `staff_shifts`, `locations`) and Row-Level Security (RLS) separating customer reads/writes from staff ERP mutations.
- **WebSockets / Realtime KDS**: Stream new storefront orders directly to kitchen displays in `< 200ms` with audible kitchen chime alerts and `BroadcastChannel` / server-sent events across devices.
- **Real Authentication & RBAC**: Replace demo presets with JWT/session auth (email/password + OAuth SSO) enforcing strict role permissions (e.g., Chefs cannot edit menu pricing; Cashiers cannot edit staff payroll/shifts).

### Phase 2 — Payments, POS & Kitchen Operations
- **Live Payment Gateways**: Integrate **Stripe**, **Apple Pay / Google Pay**, or regional gateways (**SSLCommerz / bKash / Nagad**) with server-side webhook verification before dispatching orders to `Pending`.
- **Thermal Kitchen Ticket & Receipt Printing**: Add ESC/POS / browser print stylesheets for 80mm kitchen prep tickets and customer pickup receipts.
- **Automatic Inventory Deduction**: Automatically decrement ingredient weights/units (chicken cuts, fries, brioche buns, packaging cartons) whenever an order transitions from `Pending → Preparing`, triggering real-time `Sold out` lockouts if stock hits zero.
- **Multi-Branch Store Routing**: Let customers choose between *Downtown Kitchen*, *Westside Drive-Thru*, and *University Square* with branch-specific menus, prep times, and isolated KDS queues.

### Phase 3 — AI Intelligence & Customer Growth (`@google/genai`)
- **AI Combo & Upsell Assistant**: Leverage `@google/genai` (already configured in `package.json` and `.env.example`) on an Express backend route to recommend personalized bucket combos, spice pairings, and drink/dessert upsells based on cart contents or group size.
- **Demand & Restock Forecasting**: Analyze historical order velocity in the ERP Overview to predict peak-hour chicken batch prep quantities and warn managers before ingredients run dry.
- **Interactive Rewards & Promo Engine**: Turn the *RedBucket Rewards* strip into a live loyalty ledger with redeemable points (`10 pts / $1`), birthday vouchers, and dynamic coupon code validation (`CRISPY30`).

### Phase 4 — Delivery Tracking, PWA & Quality Assurance
- **Live Courier Map & ETA**: Replace the static address/ETA preview in `TrackOrderView` with an interactive Mapbox/Leaflet rider tracker and SMS/Web Push status notifications.
- **Offline-First PWA**: Add a service worker and web app manifest so customers can browse the menu offline and install RedBucket on iOS/Android home screens.
- **Automated Test Suite**: Add **Vitest + React Testing Library** unit tests for `RedBucketContext` state transitions (cart math, KDS status progression, inventory restock) and **Playwright** E2E responsive regression tests across `320px`, `375px`, `768px`, and `1280px` viewports.
