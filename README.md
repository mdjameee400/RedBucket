<div align="center">

<img src="docs/media/hero.svg" alt="RedBucket — Crispy. Juicy. Irresistible. Storefront &amp; Restaurant ERP" width="100%"/>

<br/>

![React](https://img.shields.io/badge/React-19-1A1A1A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-1A1A1A?style=flat-square&logo=typescript&logoColor=3178C6)
![Vite](https://img.shields.io/badge/Vite-8.3-1A1A1A?style=flat-square&logo=vite&logoColor=646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-1A1A1A?style=flat-square&logo=tailwindcss&logoColor=06B6D4)
![Lucide](https://img.shields.io/badge/Icons-Lucide_React-C8102E?style=flat-square)
![Sync](https://img.shields.io/badge/State-Storefront_%E2%86%94_KDS_Live_Sync-1E8E4E?style=flat-square)
![Responsive](https://img.shields.io/badge/Viewports-320px_%E2%86%92_1280px%2B-F59E0B?style=flat-square)

**Fast-casual food ordering storefront paired with an integrated Restaurant ERP &amp; Kitchen Display System (KDS).**<br/>
Every customer checkout, spice customization, menu price edit, and kitchen ticket stage<br/>
synchronizes in real time inside a unified **React 19 + TypeScript** workspace.

<sub>Brand splash preloader · Custom bucket emblem · Adaptive 320px–1280px+ layouts · Instant KDS synchronization</sub>

[**🎬 Showcase**](#-see-it-in-action) · [**⚡ Quick Start**](#-quick-start) · [**🧭 Views**](#-storefront--erp-views) · [**🧱 Architecture**](#-project-architecture) · [**📱 Breakpoints**](#-responsive-breakpoint-matrix) · [**🔑 Demo Accounts**](#-demo-accounts) · [**🚀 Roadmap**](#-future-goals--enhancement-roadmap)

</div>

---

## 🎬 See it in action

<div align="center">

<img src="docs/media/tour.svg" alt="Animated journey tour across Storefront, Customization &amp; Checkout, Live Tracking, and Staff ERP &amp; KDS" width="100%"/>

<sub>End-to-end flow: crimson splash preloader → storefront browsing &amp; filters → spice/add-on checkout → live courier tracker → 5-tab ERP &amp; KDS console</sub>

</div>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/media/sync.svg" alt="Animated bidirectional sync between Customer Storefront and ERP KDS" width="100%"/>
      <p align="center"><b>🔄 Storefront ↔ Kitchen Sync</b><br/><sub>Customer orders hit KDS <code>Pending</code> immediately; menu prices, tags &amp; <code>Sold out</code> toggles reflect live</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/media/responsive.svg" alt="Responsive layouts across desktop, tablet, and phone viewports" width="100%"/>
      <p align="center"><b>📱 Built for Every Screen</b><br/><sub>Sticky navbar &amp; slide-over drawers on desktop; 5-slot thumb dock &amp; full-height checkout on phones</sub></p>
    </td>
  </tr>
</table>

<details>
<summary><b>📐 Device layout blueprints (click to expand)</b></summary>
<br/>

```text
MOBILE (320px–639px)                         DESKTOP & LAPTOP (>= 860px)
┌────────────────────────────┐               ┌──────────────────────────────────────────────────────────┐
│                  [↗ Login] │               │ RedBucket    Menu  Offers  Craft  Locations  [Cart][Login] │
│ [≡] RedBucket      [🔔][🛍] │               ├────────────────────────────┬─────────────────────────────┤
│ [Search buckets...]   [⚙]  │               │ CRISPY. JUICY.             │                             │
│ ┌────────────────────────┐ │               │ IRRESISTIBLE.              │     [Hero Chicken Bucket]   │
│ │ CRISPY. JUICY.   [Img] │ │               │ [Order Now →] [Full Menu]  │      [Double-Dipped Card]   │
│ │ [Order Now →]     •••• │ │               ├────────────────────────────┴─────────────────────────────┤
│ └────────────────────────┘ │               │ [All] [Buckets] [Burgers] [Snacks] [Sides] [Drinks] [Des]│
│ (All)(Buckets)(Burgers)... │               │ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐          │
│ ┌──────────┐ ┌──────────┐  │               │ │ Combo 1 │ │ Combo 2 │ │ Combo 3 │ │ Combo 4 │   [+]    │
│ │BESTSELLER│ │ POPULAR  │  │               │ └─────────┘ └─────────┘ └─────────┘ └─────────┘          │
│ │  [Photo] │ │  [Photo] │  │               │ [30% OFF] · [Our Craft & Reviews] · [Rewards] · [Footer] │
│ │ $24.99 + │ │ $9.99  + │  │               └──────────────────────────────────────────────────────────┘
│ └──────────┘ └──────────┘  │               * Slide-over drawers for Customization & Cart; centered Filter*
│ [Home][Menu](Orders)[Of][Pr│
└────────────────────────────┘

STAFF ERP PORTAL (Sidebar >= 640px · Slide-Out Drawer < 640px)
┌────────────────┬───────────────────────────────────────────────────────────────┐
│ RedBucket      │ OVERVIEW / ORDERS & KDS / MENU / INVENTORY / STAFF & SHIFTS   │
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

</details>

---

## 📑 Table of Contents

- [🎬 See it in action](#-see-it-in-action)
- [✨ Features at a Glance](#-features-at-a-glance)
- [⚡ Quick Start](#-quick-start)
- [🧭 Storefront & ERP Views](#-storefront--erp-views)
- [📱 Responsive Breakpoint Matrix](#-responsive-breakpoint-matrix)
- [🧱 Project Architecture](#-project-architecture)
- [🎨 Design System & Tech Stack](#-design-system--tech-stack)
- [🔐 Security, Persistence & Environment](#-security-persistence--environment)
- [🔑 Demo Accounts](#-demo-accounts)
- [🩺 Troubleshooting](#-troubleshooting)
- [🚀 Future Goals & Enhancement Roadmap](#-future-goals--enhancement-roadmap)
- [📌 Status](#-status)

---

## ✨ Features at a Glance

<div align="center">

| 12 items | 7 categories | 4 KDS stages | 3 branches | 3 staff presets | 5 ERP tabs |
|:---:|:---:|:---:|:---:|:---:|:---:|
| Buckets, burgers, sides &amp; sweets | Instant filter &amp; live search | Pending → Delivered sync | Downtown · Westside · Univ | Manager · Chef · Cashier | Full operations console |

</div>

| Capability | What It Delivers |
|---|---|
| 🔥 **Brand Splash Preloader** | Full-screen radial crimson (`#C8102E`) splash featuring the custom chicken bucket emblem (`RedBucketEmblem`), golden swash underline, body scroll lock, reduced-motion timing, and click/keyboard skip |
| 🛍️ **Storefront Catalog &amp; Search** | 4-slide hero showcase, live keyword search across names/descriptions/categories, price-range &amp; rating filters (`Under $10`, `$10–$20`, `Over $20`, `3+`/`4+`/`4.5+` stars), favorites, and promo ribbons |
| 🌶️ **Customization &amp; Checkout** | Spice selector (`Mild`, `Hot`, `Extra hot`), priced add-ons (`No onion`, `Extra garlic dip`, `Aged cheddar slice`, `Upsize to large fries`), quantity steppers, and payment selection (`VISA`, `PayPal`, `Apple Pay`, `COD`) |
| 🛵 **Live Order Tracker** | Courier scooter vector graphic, multi-order switcher pills, itemized customization summaries, and a 4-stage pipeline (`Pending → Preparing → Ready → Delivered`) driven by KDS updates |
| 👨‍🍳 **Orders &amp; KDS Kanban** | Channel badges (`Delivery` / `Pickup`), status filter pills, custom ticket illustrations (`VectorOrderArtwork`), and one-click stage advancement |
| 🏷️ **Live Menu &amp; Stock Governance** | Inline price updates (commit on blur/Enter), promo badge selectors (`BESTSELLER`, `POPULAR`, `SAVE 15%`), and `On menu` / `Sold out` toggles synced straight to storefront cards |
| 📦 **Inventory &amp; Shift Roster** | Capacity progress bars, reorder threshold warnings, supplier status badges (`Active` / `Delayed`), `+ Restock` actions, and live `On shift` / `Off shift` toggles |
| 🔀 **Seamless Resize Continuity** | Resizing across `768px` automatically translates `Item`, `Cart`, and `Filters` between desktop slide-over drawers/modals and full-height mobile views without losing state |

---

## ⚡ Quick Start

**Requirements:** **Node.js 20+** and **npm** (or Bun). Works completely offline out of the box—no external database or API keys required to run the storefront and ERP demo.

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure environment template if adding server-side AI features
cp .env.example .env

# 3. Start the Vite development server on http://localhost:3000
npm run dev

# 4. Run strict TypeScript type-checking
npm run lint

# 5. Build the production bundle (copies src/assets into dist/)
npm run build

# 6. Preview the production bundle locally
npm run preview
```

<p align="center"><img src="docs/media/diagrams/quickstart.svg" alt="Quick start: npm install, optional .env setup, npm run dev on port 3000, npm run lint, and npm run build" width="100%"/></p>

<details>
<summary><b>Diagram source (Mermaid)</b></summary>

```mermaid
flowchart LR
    A[npm install / npm ci] --> B[".env.example → .env<br/>(Optional)"]
    B --> C["npm run dev<br/>Vite :3000"]
    C --> D["npm run lint<br/>tsc --noEmit"]
    D --> E["npm run build<br/>dist/ + src/assets copy"]
```

</details>

---

## 🧭 Storefront &amp; ERP Views

### 1. Customer Storefront Surfaces

| View / Component | Surface &amp; Trigger | Purpose &amp; Key Interactions |
|---|---|---|
| ✨ **Preloader** | Initial mount overlay | `1.5s` crimson radial splash (`600ms` on `prefers-reduced-motion`) with `RedBucketEmblem`, italic wordmark, golden swash, and click/Enter/Space/Escape skip |
| 🧭 **Adaptive Navigation** | `StorefrontHeader` &amp; `MobileBottomNav` | Sticky 3-zone bar (`>= 860px`) with `RedBucketLogo`, smooth-scroll links, live Cart badge, and chamfered dark-to-crimson `Login` button; below `860px`: drawer button, notification bell, Cart counter, and 5-slot thumb dock (`Home`, `Menu`, raised `Orders`, `Offers`, `Profile`) |
| 🎯 **Editorial Hero** | `HeroSection` | Interactive 4-slide campaign carousel (`CRISPY. JUICY. IRRESISTIBLE.`, `BUCKET BONANZA FEASTS.`, `ZINGER CRUNCH STACKS.`, `GOLDEN TENDERS & DIPS.`) adapting from split-screen showcase to compact mobile card |
| 🍗 **Menu &amp; Filters** | `MenuSection` &amp; `FilterModal` | Live search bar, circular category strip (`< 860px`) / 7-tile item-counted grid (`>= 860px`), heart favorites, `Options` drawer trigger, and instant `+` quick-add |
| 🛒 **Customize, Cart &amp; Pay** | `ItemCustomizationPanel`, `CartPanel`, `PaymentMethodsView` | Slide-over drawers (`>= 768px`) / `100dvh` screens (`< 768px`), spice &amp; add-on math, `$2.99` delivery fee calculation, and 4 payment methods |
| 📍 **Tracker, Account &amp; Story** | `TrackOrderView`, `AccountView`, `DesktopEditorialSections` | Courier scooter tracker, order history switcher, `30% OFF` promo banner, `Our Craft` stats (`18 HR`, `100%`, `12 MIN`), guest reviews, `RedBucket Rewards`, 3 store locations, newsletter, and `Reset Demo Data` |

### 2. Staff Login &amp; ERP Console

| Module | Access / Tab | Purpose &amp; Key Interactions |
|---|---|---|
| 🔐 **Staff Login Card** | Chamfered `Login` button (`ErpLoginView`) | Centered single-card portal with `Back to Storefront` header, 3 interactive role selector cards (`Manager`, `Chef / KDS`, `Cashier`), password visibility toggle, inline validation, 1-click quick entry, Apple/Google workspace chooser, and 6-digit demo verification flow (`482910`) |
| 📊 **Overview** | `Overview` tab | 5 KPI cards (`Daily Orders`, `Gross Revenue`, `Kitchen Queue`, `Avg Prep Time`, `Low-Stock Alerts`), low-stock ingredient quick-restock cards, and latest order feeds with `VectorOrderPipeline` |
| 👨‍🍳 **Orders &amp; KDS** | `Orders & KDS` tab | Status filter pills (`All`, `Pending`, `Preparing`, `Ready`, `Delivered`) and responsive Kanban columns (`1 col` mobile/tablet, `2 cols` at `lg`, `4 cols` at `xl`) with one-click ticket advancement |
| 🏷️ **Menu &amp; Pricing** | `Menu & Pricing` tab | Inline price editors (blur/Enter commit on desktop table), promo tag dropdowns, and `On menu` / `Sold out` toggles—stacked cards on `< 768px`, full table on `>= 768px` |
| 📦 **Inventory** | `Inventory` tab | Stock progress bars, reorder thresholds, supplier badges (`Active` / `Delayed`), and `+30` restock actions across mobile cards and desktop table |
| 👥 **Staff &amp; Shifts** | `Staff & Shifts` tab | 6-member store roster (`Store Manager`, `Head Chef`, `Cashier`, `Fry Cook`, `Delivery Lead`), shift schedules, and interactive `On shift` / `Off shift` toggles |

---

## 📱 Responsive Breakpoint Matrix

| Viewport Tier | Width Range | Storefront Adaptation | Overlays &amp; Subviews | ERP Portal Adaptation |
| :--- | :--- | :--- | :--- | :--- |
| **Narrow Phone** | `320px – 374px` | Compact `40px` icon controls, `2-col` cards with clean promo tags | `100dvh` full-screen panels with pinned safe-area CTA bar | Slide-out sidebar drawer, `2-col` KPI cards, stacked card views |
| **Standard Phone** | `375px – 639px` | Full `2-col` catalog grid, scrollable category medallions, floating `MobileBottomNav` | Full-screen `Item`, `Cart`, `Filters` (`MobileBottomNav` hidden in checkout) | Sticky mobile ERP bar + drawer, `1-col` KDS stack, mobile edit cards |
| **Tablet** | `640px – 859px` | `3-col` menu grid, evenly distributed categories, `2-col` offer/location layouts | Syncs drawer/modal (`>= 768px`) ↔ full-screen (`< 768px`) on resize | Permanent dark left sidebar (`w-56`–`w-64`), `2-col` KPIs, Staff table |
| **Laptop** | `860px – 1279px` | Sticky 3-zone navbar, split hero, `7-tile` categories, `3–4 col` menu grid | Right slide-over drawers (`Item`, `Cart`) &amp; centered `FilterModal` (`Esc` close) | `256px` sidebar, `3-col` KPIs (`lg`), `2-col` KDS Kanban (`lg`), full tables |
| **Desktop** | `1280px+` | `max-w-7xl` layout, `4-col` menu grid, split Craft/Reviews &amp; 4-card Rewards | Full slide-over drawers &amp; desktop header across secondary views | `5-col` Overview KPIs (`xl`), full `4-col` KDS Kanban board (`xl`) |

---

## 🧱 Project Architecture

<p align="center"><img src="docs/media/diagrams/architecture.svg" alt="Architecture diagram: App.tsx RedBucketShell connecting Customer Storefront and Staff ERP Portal through RedBucketContext and localStorage" width="100%"/></p>

<details>
<summary><b>Diagram source &amp; real-time sync sequence (Mermaid + Plain Text)</b></summary>
<br/>

```mermaid
flowchart TD
    User([Customer / Staff User]) --> App[App.tsx · RedBucketShell]
    App --> Pre[Preloader.tsx · Brand Splash]
    App --> Context[(RedBucketContext\nReact Context + localStorage)]

    subgraph Storefront ["Customer Storefront"]
        Header[StorefrontHeader\nChamfered Login · Cart · Nav]
        Hero[HeroSection\n4-Slide Carousel / Split Hero]
        Menu[MenuSection\nSearch, Categories, 2-4 Col Grid]
        Editorial[DesktopEditorialSections\nOffers, Craft, Rewards, Locations, Footer]
        BottomNav[MobileBottomNav\n5-Slot Thumb Dock]
        Overlays[Adaptive Overlays\nItemCustomizationPanel · CartPanel · FilterModal]
        SubViews[SecondaryViews\nTrackOrderView · AccountView · PaymentMethodsView]
    end

    subgraph ERP ["Staff Login & ERP Console"]
        Login[ErpLoginView\nRole Presets · 6-Digit Code · SSO Chooser]
        Dash[ErpDashboard\nSidebar / Mobile Drawer]
        Overview[Overview · KPIs & Alerts]
        KDS[Orders & KDS · 4-Stage Kanban]
        Pricing[Menu & Pricing · Live Sync]
        Inventory[Inventory & Staff · Stock & Shifts]
    end

    Context <--> Storefront
    Context <--> ERP
    Dash --> Overview
    Dash --> KDS
    Dash --> Pricing
    Dash --> Inventory
```

```mermaid
sequenceDiagram
    actor Customer
    participant Store as Storefront (Menu & Cart)
    participant Ctx as RedBucketContext + localStorage
    participant KDS as ERP Dashboard (Orders & KDS)
    actor Kitchen as Kitchen / Manager

    Kitchen->>KDS: Edit price, promo tag, or Sold Out toggle
    KDS->>Ctx: updateMenuPrice / updateMenuTag / toggleMenuAvailability
    Ctx-->>Store: Catalog & Cart reflect changes immediately

    Customer->>Store: Customize spice & add-ons -> Confirm & Pay
    Store->>Ctx: placeOrder() -> creates Order (status: Pending)
    Ctx-->>Store: Clears cart & opens TrackOrderView (#id)
    Ctx-->>KDS: Appears immediately in Pending KDS column

    Kitchen->>KDS: Click "-> Preparing" -> "-> Ready" -> "-> Delivered"
    KDS->>Ctx: advanceOrderStatus(orderId)
    Ctx-->>Store: TrackOrderView pipeline & ETA update live
```

```text
┌────────────────────────────────────────────────────────────────────────┐
│                       App.tsx · RedBucketShell                         │
│           Preloader (1.5s) · Adaptive View Switcher · Toast            │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│             RedBucketContext · Unified Reactive State Engine           │
│   localStorage ("redbucket_app_state_v1") + Seed Data (mockData.ts)    │
└─────────────────┬────────────────────────────────────┬─────────────────┘
                  │                                    │
                  ▼                                    ▼
┌──────────────────────────────────┐ ┌───────────────────────────────────┐
│        Customer Storefront       │ │      Staff Login & ERP Portal     │
│ • StorefrontHeader & BottomNav   │ │ • ErpLoginView (Presets/OTP/SSO)  │
│ • HeroSection (4-Slide Showcase) │ │ • Overview KPIs & Stock Alerts    │
│ • MenuSection + FilterModal      │ │ • Orders & KDS Kanban Pipeline    │
│ • ItemCustomization + CartPanel  │ │ • Menu & Pricing Live Sync        │
│ • TrackOrderView + Editorial     │ │ • Inventory & Staff Shift Roster  │
└──────────────────────────────────┘ └───────────────────────────────────┘
```

</details>

<details>
<summary><b>📂 Project directory &amp; module map (click to expand)</b></summary>
<br/>

```text
RedBucket/
├── index.html                           # Entry HTML, fonts (Anton, DM Sans, JetBrains Mono), inline SVG favicon, extension error guard
├── package.json                         # Scripts & dependencies (React 19, Vite 8.3, Tailwind CSS v4, Lucide, Express, @google/genai)
├── tsconfig.json                        # Strict TypeScript compiler configuration
├── vite.config.ts                       # Vite config + copy-unbundled-src-assets build plugin
├── vercel.json                          # Vercel SPA rewrites excluding /src/assets/ and /assets/
├── .env.example                         # Environment template (GEMINI_API_KEY, APP_URL)
├── metadata.json                        # App metadata & capability declarations
├── docs/
│   └── media/                           # Animated README hero, tour, sync, responsive & diagram SVGs
│       ├── hero.svg                     #   Crimson & golden amber split animated hero banner
│       ├── tour.svg                     #   Four-stage interactive journey tour visual
│       ├── sync.svg                     #   Bidirectional Storefront ↔ KDS sync graphic
│       ├── responsive.svg               #   Multi-viewport adaptive showcase graphic
│       └── diagrams/
│           ├── quickstart.svg           #   Animated 5-step install/dev/build pipeline diagram
│           └── architecture.svg         #   Animated system architecture diagram
└── src/
    ├── main.tsx                         # React 19 mount + third-party browser extension error filter
    ├── App.tsx                          # Root RedBucketShell router, Preloader mount & toast banner
    ├── index.css                        # Tailwind v4 import, CSS tokens, preloader animations & overflow-x clip
    ├── types/
    │   └── redbucket.ts                 # Shared TypeScript interfaces (MenuItem, CartItem, Order, InventoryItem, StaffMember)
    ├── data/
    │   └── mockData.ts                  # Seed catalog (12 items), initial orders, inventory, staff, locations, reviews & presets
    ├── context/
    │   └── RedBucketContext.tsx         # Centralized state, memoized filters, checkout, ERP mutations & localStorage persistence
    ├── assets/images/                   # Studio food photography (.jpg) for buckets, burgers, tenders, fries, cola & sundae
    └── components/
        ├── RedBucketLogo.tsx            # Reusable custom striped bucket emblem (RedBucketEmblem) & italic wordmark + golden swash
        ├── Preloader.tsx                # 1.5s crimson splash preloader with reduced-motion handling & click/key skip
        ├── StorefrontHeader.tsx         # 3-zone desktop sticky header & mobile bar featuring geometric chamfered Login CTA
        ├── HeroSection.tsx              # 4-slide hero showcase (split desktop / compact gradient mobile banner)
        ├── MenuSection.tsx              # Live search, filter trigger, category strip/grid & combo cards
        ├── DesktopEditorialSections.tsx # Responsive 30% Offer banner, Our Craft, Reviews, Rewards, Locations & Footer
        ├── MobileBottomNav.tsx          # Floating 5-slot thumb bar with safe-area padding & raised Orders button
        ├── ItemCustomizationPanel.tsx   # Spice level, add-ons & quantity stepper (drawer >=768px / full screen <768px)
        ├── CartPanel.tsx                # Line-item cart, payment summary & checkout handoff
        ├── FilterModal.tsx              # Category, price range & rating filter dialog/screen
        ├── SecondaryViews.tsx           # TrackOrderView (courier scooter SVG), AccountView, PaymentMethodsView & MobileDrawer
        ├── ErpLoginView.tsx             # Single-card staff login: role presets, 6-digit code, Apple/Google chooser & 1-click entry
        ├── ErpDashboard.tsx             # Responsive 5-tab ERP console (Overview, KDS, Menu, Inventory, Staff)
        ├── FoodVisual.tsx               # Studio food photo renderer with custom SVG fallbacks & prop-change error reset
        └── VectorOrderArtwork.tsx       # Custom SVG delivery/pickup badges, ticket icons & 4-step order pipelines
```

</details>

---

## 🎨 Design System &amp; Tech Stack

### Visual Tokens &amp; Typography

| Token / Element | Value / Family | Role in UI |
| :--- | :--- | :--- |
| **Canvas (`--rb-canvas`)** | `#FAF6F0` | Warm cream primary background across storefront and ERP |
| **Warm Surface (`--rb-soft`)** | `#FFF4EA` / `#FCEFE7` | KDS Kanban columns, promo tint panels, and alert surfaces |
| **Primary Crimson (`--rb-red`)** | `#C8102E` | Preloader backdrop, primary CTAs, promo ribbons, active states |
| **Golden Amber (`--rb-amber`)** | `#F59E0B` | Curved brand swash, star ratings, ERP dark-sidebar highlights |
| **Success Green (`--rb-ok`)** | `#1E8E4E` | Healthy inventory meters, active staff shifts, delivered orders |
| **Ink &amp; Hairline Border** | `#1A1A1A` / `#EFE3D6` | High-contrast charcoal UI frames and crisp warm card dividers |
| **Display &amp; Body Fonts** | `Anton` · `DM Sans` · `JetBrains Mono` | Bold condensed hero headlines paired with `tabular-nums` prices &amp; KPIs |

### Core Stack

- **Framework &amp; Language**: **React 19** with strict **TypeScript** and centralized React Context state (`RedBucketContext`).
- **Styling &amp; Iconography**: **Tailwind CSS v4** (`@tailwindcss/vite`), semantic CSS custom properties, `lucide-react` icons, and bespoke SVG modules (`RedBucketLogo`, `FoodVisual`, `VectorOrderArtwork`).
- **Build &amp; Asset Pipeline**: **Vite 8.3** with the custom `copy-unbundled-src-assets` close-bundle plugin guaranteeing root-relative `/src/assets/images/*` URLs resolve in production `dist/` builds alongside `vercel.json` static hosting rewrites.

---

## 🔐 Security, Persistence &amp; Environment

> [!NOTE]
> **Client-Side Demo Architecture:** RedBucket currently operates as a self-contained client-side application persisting catalog, cart, order queue, inventory, and shift state locally in `localStorage` (`redbucket_app_state_v1`). No real payment charges or external database writes occur.

| Boundary / Guard | Implementation |
| :--- | :--- |
| **State Persistence** | Serialized safely inside `RedBucketContext.tsx` under `redbucket_app_state_v1` with corrupted-JSON fallback to seed defaults in `mockData.ts` |
| **Secret Hygiene** | `.env`, `.env.local`, and `.env.*.local` are git-ignored; `.env.example` documents optional server-side `GEMINI_API_KEY` and `APP_URL` without exposing secrets in client bundles |
| **Browser Extension Noise Guard** | Capture-phase `error` and `unhandledrejection` listeners in both `index.html` and `src/main.tsx` filter unrelated third-party extension errors (such as injected `MetaMask` provider failures) before they disrupt the UI |
| **Menu Image Resilience** | `FoodVisual.tsx` resets error state dynamically on `image` updates and seamlessly renders custom vector illustrations if a media asset is unavailable |

---

## 🔑 Demo Accounts

Click the **Login** button in the Storefront Header (or Mobile Drawer / Account / Footer) to access `ErpLoginView`. Choose a role preset card, sign in with the 6-digit demo code (`482910`), or launch with 1 click:

| Role Preset | Demo Email | Default Landing Tab | Unlocked Capabilities |
| :--- | :--- | :--- | :--- |
| **Store Manager / Admin** | `admin@redbucket.demo` | `Overview` | Full KPIs, KDS Kanban, live menu pricing/tags, inventory restocking &amp; staff shifts |
| **Kitchen Display / Chef** | `chef@redbucket.demo` | `Orders & KDS` | Live KDS ticket queue progression &amp; low-stock ingredient awareness |
| **Cashier / POS** | `cashier@redbucket.demo` | `Orders & KDS` | Pickup handoff updates, order summary checks &amp; menu availability |

> [!TIP]
> Use **Reset Demo Data** (available in the Storefront Footer, Account view, Mobile Drawer, and ERP Sidebar) at any time to restore catalog prices, orders, inventory bars, and shifts back to clean seed defaults.

---

## 🩺 Troubleshooting

| Issue | Solution |
| :--- | :--- |
| **`npm install` fails with `ERESOLVE` on `esbuild`** | Ensure `package-lock.json` stays synced (`esbuild@^0.28.0` for Vite 8.3 &amp; `tsx`), or run a clean install with `npm ci` |
| **Food photos work in `dev` but 404 in `dist/`** | Keep the `copy-unbundled-src-assets` plugin inside `vite.config.ts` and asset exclusions intact in `vercel.json` |
| **Port `3000` is already in use** | Run Vite on an alternate port via `npx vite --port=3005 --host=0.0.0.0` |
| **Third-party MetaMask extension errors in console** | Already mitigated by the early capture-phase extension guard in `index.html` `<head>` and `src/main.tsx` |
| **Old demo orders or modified prices stuck in browser** | Click **Reset Demo Data** in the Footer, Account screen, Mobile Drawer, or ERP Sidebar (or clear `redbucket_app_state_v1` in DevTools) |

---

## 🚀 Future Goals &amp; Enhancement Roadmap

RedBucket includes `express` and `@google/genai` in its dependency footprint alongside `localStorage` persistence—ready to scale through four production milestones:

- **Phase 1 — Persistent Backend, Realtime KDS &amp; RBAC**: Replace `localStorage` with PostgreSQL/Supabase tables (`menu_items`, `orders`, `inventory`, `staff_shifts`), add WebSocket/SSE live KDS chimes (`< 200ms`), and enforce strict server-side JWT/OAuth role access checks.
- **Phase 2 — Payments, Thermal Receipts &amp; Auto-Inventory**: Integrate live checkout providers (Stripe, Apple Pay / Google Pay, regional gateways), ESC/POS 80mm kitchen ticket printing, automatic ingredient stock deduction upon `Pending → Preparing`, and multi-branch KDS routing.
- **Phase 3 — AI Merchandising &amp; Demand Forecasting (`@google/genai`)**: Server-side Express `/api/*` combo recommendations tailored to cart contents, batch-prep demand forecasting in the ERP Overview, and redeemable loyalty points (`10 pts / $1`) with coupon validation (`CRISPY30`).
- **Phase 4 — Live Delivery Map, PWA &amp; E2E Quality Assurance**: Interactive courier ETA map in `TrackOrderView`, offline-capable installable PWA manifest/service worker, **Vitest + React Testing Library** state tests, and **Playwright** viewport regression checks (`320px`, `375px`, `768px`, `1280px`).

---

## 📌 Status

| Area | State | Summary |
|---|:---:|---|
| **Customer Storefront** | ✅ Complete | Preloader, custom `RedBucketLogo`, 4-slide hero, live search/filters, adaptive cart &amp; live order tracker |
| **Staff Login &amp; ERP Console** | ✅ Complete | Single-card login (`Manager`, `Chef`, `Cashier`, passcode `482910`), 5-tab console &amp; bidirectional storefront sync |
| **Backend &amp; Live Payments** | 🧭 Planned | Currently runs as a client-side `localStorage` demo with `express` and `@google/genai` ready for server integration |

<div align="center">

<br/>

🍗 **RedBucket** — *Crispy. Juicy. Irresistible.*<br/>
Built with **React 19 · TypeScript · Vite 8 · Tailwind CSS v4**

</div>
