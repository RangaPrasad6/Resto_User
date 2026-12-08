# 🥗 Foodie Mobile Delivery Platform — Architecture & Documentation

> **React 18 • TypeScript • Tailwind CSS • Vite • iOS 18 Design System**

A modern, hyper-clean Food Delivery Application built with **React**, **TypeScript**, and **Tailwind CSS**. It replicates the viral Flutter iOS clean UI design featuring an **iPhone 17 Pro Max simulator chassis**, **interactive Dynamic Island**, **seamless Dark and Light Mode**, **native Web Audio synthesis**, **live GPS delivery tracking**, and **complete cart/checkout workflows**.

---

## 📑 Table of Contents
1. [Tech Stack & Architecture](#-tech-stack--architecture)
2. [Component Tree & Diagram](#-component-tree--diagram)
3. [Folder Structure](#-folder-structure)
4. [Dark & Light Mode Implementation](#-dark--light-mode-implementation)
5. [State Management (AppContext)](#-state-management-appcontext)
6. [Interactive Components & Pages Guide](#-interactive-components--pages-guide)
7. [Step-by-Step Getting Started](#-step-by-step-getting-started)
8. [Customization & Extension](#-customization--extension)

---

## ⚡ Tech Stack & Architecture

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **UI Framework** | **React 18.3** | Functional components, Hooks (`useState`, `useEffect`, `useContext`, `useRef`) |
| **Language** | **TypeScript 5.6** | Strictly typed interfaces for dishes, cart, orders, addresses, and navigation |
| **Styling** | **Tailwind CSS 3.4** | Utility-first CSS, custom iOS animations, custom green/lime/zinc color tokens, and `dark:` classes |
| **Bundler & Server** | **Vite 6.0** | Ultra-fast HMR development server & optimized Rollup production builds |
| **Audio Engine** | **Web Audio API** | Procedural sound synthesis (tap, add to cart, coupon fanfare, order celebration) without external MP3 files |
| **Vector Graphics** | **Inline Scalable SVGs** | Custom 3D food renders (Burger, Pizza, Sushi, Bento, Chicken, Tempura, Ramen, Cola, Latte, Shake, Courier Rider) |

---

## 🌳 Component Tree & Diagram

```mermaid
graph TD
  Root[main.tsx] --> ThemeProvider[ThemeContext.tsx]
  ThemeProvider --> AppProvider[AppContext.tsx]
  AppProvider --> App[App.tsx]

  App --> TopToolbar[TopToolbar.tsx]
  App --> Frame[IPhoneFrame.tsx]
  App --> Modals[Global Modals & Overlays]

  Frame --> MainScroll[Main Scroll View]
  Frame --> BottomNav[BottomNav.tsx]

  MainScroll --> HomePage[HomePage.tsx]
  MainScroll --> SavedPage[SavedPage.tsx]
  MainScroll --> CartPage[CartPage.tsx]
  MainScroll --> OffersPage[OffersPage.tsx]
  MainScroll --> ProfilePage[ProfilePage.tsx]

  HomePage --> Header[Header.tsx]
  HomePage --> HeroBanner[HeroBanner.tsx]
  HomePage --> SearchBar[SearchBar.tsx]
  HomePage --> Categories[Categories.tsx]
  HomePage --> OrderAgain[OrderAgain.tsx]
  HomePage --> Deals[DealsSection.tsx]
  HomePage --> PopularRestaurants[PopularRestaurants.tsx]
  HomePage --> FastDelivery[FastDelivery.tsx]
  HomePage --> PopularDishes[PopularDishes.tsx]
  HomePage --> DineoutView[DineoutView.tsx]

  Modals --> DishModal[DishDetailModal.tsx]
  Modals --> AddressModal[AddressModal.tsx]
  Modals --> NotificationsModal[NotificationsModal.tsx]
  Modals --> LiveTrackingModal[LiveTrackingModal.tsx]
  Modals --> TableBookingModal[TableBookingModal.tsx]
  Modals --> BookingTicketModal[BookingTicketModal.tsx]
  Modals --> PayBillModal[PayBillModal.tsx]
  Modals --> Toast[Toast.tsx]
  Modals --> Confetti[Confetti.tsx]
```

---

## 📁 Folder Structure

```
resto/
├── dist/                          # Production build output (HTML, JS, CSS)
├── node_modules/                  # Installed dependencies
├── src/
│   ├── assets/
│   │   └── FoodSVGs.tsx           # Scalable 3D food illustrations & delivery scooter rider
│   ├── components/
│   │   ├── common/
│   │   │   ├── Confetti.tsx       # Canvas particle celebratory burst
│   │   │   └── Toast.tsx          # Animated notification toast pill
│   │   ├── home/
│   │   │   ├── Categories.tsx     # Horizontal category circles (All, Burger, Pizza, Sushi...)
│   │   │   ├── DealsSection.tsx   # 30% OFF & Free shipping discount cards
│   │   │   ├── DineoutView.tsx    # Swiggy-style Dineout discovery, filters, & bill pay
│   │   │   ├── FastDelivery.tsx   # 15-min snack & drink quick cards
│   │   │   ├── HeroBanner.tsx     # "THIS WEEK" fast delivery banner with rider illustration
│   │   │   ├── OrderAgain.tsx     # Reorder horizontal cards with 1-click reorder button
│   │   │   ├── PopularDishes.tsx  # 2-column grid cards with calories, time & + button
│   │   │   ├── PopularRestaurants.tsx # Nearby restaurant cards with ratings & badges
│   │   │   └── SearchBar.tsx      # Real-time search filter input with clear button
│   │   ├── layout/
│   │   │   ├── BottomNav.tsx      # 5 docked tabs: Home, Saved, Cart, Offers, Profile
│   │   │   ├── Header.tsx         # Green gradient header with avatar, location, & bell
│   │   │   ├── IPhoneFrame.tsx    # Titanium phone chassis, Dynamic Island, status bar, home bar
│   │   │   └── TopToolbar.tsx     # View mode switch, dark/light toggle, sound mute button
│   │   └── modals/
│   │       ├── AddressModal.tsx   # Saved addresses selector & add new location form
│   │       ├── BookingTicketModal.tsx # Digital reservation pass & cancellation actions
│   │       ├── DishDetailModal.tsx # Nutrition, calories, quantity, & add to cart
│   │       ├── FloorPlanSelector.tsx # Visual restaurant floor map (AC Hall / Outdoor, shapes, live statuses)
│   │       ├── LiveTrackingModal.tsx # Simulated GPS map with moving scooter & timeline
│   │       ├── NotificationsModal.tsx # Announcements & alerts drawer
│   │       ├── PayBillModal.tsx   # Swiggy Dineout instant bill discount & payment modal
│   │       └── TableBookingModal.tsx # Restaurant table reservation & time slot picker
│   ├── context/
│   │   ├── AppContext.tsx         # Central application state & action dispatchers
│   │   └── ThemeContext.tsx       # Dark & Light theme mode with localStorage persistence
│   ├── pages/
│   │   ├── CartPage.tsx           # Order cart, driver tip selector, applied coupons, checkout
│   │   ├── HomePage.tsx           # Main storefront feed
│   │   ├── OffersPage.tsx         # Coupons & vouchers listing with 1-click apply
│   │   ├── ProfilePage.tsx        # User profile, addresses, payment methods, settings
│   │   └── SavedPage.tsx          # Saved favorite dishes list with 1-click reorder
│   ├── types/
│   │   └── index.ts               # Strict TypeScript interfaces
│   ├── utils/
│   │   └── sound.ts               # Web Audio API procedural sound synthesizer
│   ├── App.tsx                    # Root layout orchestrator
│   ├── index.css                  # Tailwind directives & custom CSS animations
│   └── main.tsx                   # React DOM render entry point
├── index.html                     # Vite HTML entry point
├── package.json                   # Dependencies & npm scripts
├── postcss.config.js              # PostCSS plugins (Tailwind, Autoprefixer)
├── server.js                      # Local Node.js server (serves dist/ or index.html)
├── standalone.html                # Offline standalone zero-dependency version
├── start.bat                      # 1-click Windows launcher (starts Vite dev server)
├── tailwind.config.js             # Tailwind theme extensions & dark mode class config
├── tsconfig.json                  # TypeScript compiler configuration
└── vite.config.ts                 # Vite bundler & dev server configuration
```

---

## 🌓 Dark & Light Mode Implementation

Dark mode is implemented cleanly using Tailwind's `class` strategy:

1. **`ThemeContext.tsx`**:
   - Detects saved theme from `localStorage.getItem('foodie_theme')`.
   - Falls back to system preference (`window.matchMedia('(prefers-color-scheme: dark)')`).
   - Automatically toggles the `.dark` class on `document.documentElement`.
   - Persists user selection across sessions.
2. **Tailwind Classes**:
   - Backgrounds: `bg-[#F7F8F9] dark:bg-zinc-900`
   - Cards: `bg-white dark:bg-zinc-800`
   - Secondary card fills: `bg-gray-50 dark:bg-zinc-750`
   - Text: `text-gray-900 dark:text-zinc-100` and `text-gray-400 dark:text-zinc-400`
   - Borders: `border-gray-100 dark:border-zinc-700/70`

---

## 🧠 State Management (AppContext)

The app's central state is managed via `AppContext.tsx`:

- **Navigation**: `currentTab` (`'home' | 'saved' | 'cart' | 'offers' | 'profile'`).
- **Device View**: `deviceMode` (`'mobile'` for iPhone 17 Pro chassis, `'fullscreen'` for responsive desktop view).
- **Cart Management**: Add dishes, change quantities (+ / -), auto-calculate subtotal, discount, delivery fee, 6% tax, tip, and total.
- **Coupons**:
  - `FOODIE30`: Applies a 30% discount on order subtotal.
  - `FREESHIP`: Sets delivery fee to $0.00.
- **Favorites**: List of liked dish IDs (`dish-sushi-1`, `dish-maki-2`, etc.) synchronized with bottom nav badge.
- **Live Order Tracking**:
  - When order is placed, an active order object is created.
  - A real-time timer advances through 4 stages:
    1. `Order Confirmed` (Acceptance)
    2. `Kitchen Preparing Your Meal` (Cooking)
    3. `Courier on Route` (Moving delivery scooter on GPS map)
    4. `Order Delivered` (Arrival)
  - The **Dynamic Island** expands into a live widget pill showing `🛵 Foodie Live • 18m ETA`.

---

## 🎨 Interactive Components & Pages Guide

### 1. `IPhoneFrame.tsx`
- Renders the iPhone 17 Pro Max chassis with titanium bezel, speaker slit, status bar (9:41, Cellular, WiFi, Battery), Dynamic Island, and iOS Home Bar.
- Clicking the Dynamic Island during an active order immediately opens the Live GPS Tracking modal.

### 2. `TopToolbar.tsx`
- **Device Toggle**: Switch between **iPhone Frame** and **Full Width**.
- **Theme Toggle**: 1-click switch between **Light Mode** and **Dark Mode**.
- **Sound Toggle**: Mute or unmute procedural Web Audio sound effects.
- **Cart Counter**: Shows active items in cart.

### 3. `HeroBanner.tsx`
- Forest green gradient container with ambient radial glow circles.
- Features `THIS WEEK` lime pill, `Fast & free delivery`, `⏱ 18 min` delivery badge, `Order now →` button, and animated scooter courier illustration.

### 4. `Categories.tsx`
- Horizontal carousel of categories with 3D food artwork.
- Selecting a category immediately filters the dishes in `PopularDishes.tsx`.

### 5. `OrderAgain.tsx`
- Features past ordered items (**Cheese Burger**, **Tonkotsu Ramen**, **Pepperoni Feast**) with circular green `🔄` reorder buttons that immediately add items to cart with audio feedback.

### 6. `PopularDishes.tsx`
- 2-column food cards matching the original mobile screen:
  - Dish name and price
  - Favorite heart toggle button
  - Calories counter (`🔥 610 Cal`)
  - Preparation time (`⏱ 25 min`)
  - Circular green `+` button to add immediately to cart

### 7. `LiveTrackingModal.tsx`
- Stylized dark GPS map with grid lines.
- Animated route line with pulse effect.
- Moving scooter marker that advances across the map in real time.
- Step-by-step progress checklist.
- Courier card with driver name (**Ahmad Farhan**), vehicle details, rating, and call / chat buttons with live simulated responses.

### 8. Table Booking & Interactive Floor Plan (`TableBookingModal.tsx`, `FloorPlanSelector.tsx` & `BookingTicketModal.tsx`)
- **Entry Points**:
  - Click **"Book Table"** in the `PopularRestaurants.tsx` section header, or tap any restaurant card (`Burger Hunt`, `Pizza Italiano`, `Sakura Tokyo Bistro`) to pre-select it.
  - Manage or create reservations anytime from **Profile → My Table Bookings**.
- **Visual Floor Plan (`FloorPlanSelector.tsx`)**:
  - **Areas**: Petpooja-style section filters (`AC Hall` and `Outdoor`).
  - **Table Shapes**: `2-seaters` are **round**, `4-seaters` are **square**, and `6–8 seaters` are **wide**.
  - **Status Colors**: **Green** = Vacant, **Amber** = Reserved (90-min slot overlap), **Red** = Occupied (restaurant-side override), **Blue** = Selected by user, **Grey** = Too small for current party size.
  - **Availability Engine (`AppContext.tsx`)**: Each booking reserves a default **90-minute** `[slot_start, slot_end]` window; statuses update live as the user switches time slots, dates, or guest counts.
- **Digital Reservation Pass (`BookingTicketModal.tsx`)**:
  - Generates a unique booking code (e.g., `#TBL-4821`), displays the exact table & area, persists reservations in `localStorage` (`foodie_table_bookings`), and supports instant cancellation.

### 9. Swiggy-Style Dineout (`DineoutView.tsx` & `PayBillModal.tsx`)
- **Non-Intrusive Mode Toggle**: Tap the `🍽️ Dineout` pill in `Header.tsx` to switch between **Delivery** (default) and **Dineout** without altering any existing delivery UI or bottom navigation tabs.
- **Dineout Discovery (`DineoutView.tsx`)**:
  - Dedicated Dineout hero banner, search bar, and filter chips (`All`, `30%+ Off`, `Outdoor`, `Top Rated 4.8+`).
  - Curated dining spots displaying flat bill discount badges (20%–35% OFF), cost for two, locality, amenities, and quick **Book Table** / **Pay Bill & Save** actions.
- **Pay Bill & Save (`PayBillModal.tsx`)**:
  - Enter total restaurant bill amount or pick quick amounts (`$35`, `$50`, `$80`, `$120`).
  - Automatically calculates the restaurant's Dineout discount and displays instant savings.
  - Generates a verified receipt (`#DIN-XXXX`) saved to `localStorage` (`foodie_dineout_payments`) and visible in **Profile → Dineout Bill Payments**.

---

### 1. Requirements
- Node.js (v18 or higher recommended)
- Modern web browser (Chrome, Edge, Firefox, Brave, Safari)

### 2. Start the Development Server
Double-click [**`start.bat`**](file:///c:/Users/RANGA%20PRASAD/Desktop/resto/start.bat) or run:
```bash
npm run dev
```
The browser will automatically open to [**http://localhost:3000**](http://localhost:3000).

### 3. Build for Production
```bash
npm run build
```
Creates an optimized production bundle inside `dist/`.

### 4. Preview the Production Build
```bash
npm run preview
```
Or run the built-in server:
```bash
node server.js
```

---

## 🛠️ Customization & Extension

### Adding a New Dish
Open `src/context/AppContext.tsx` and add an entry to `popularDishes`:
```ts
{
  id: 'dish-tacos-1',
  name: 'Birria Beef Tacos',
  price: 11.50,
  calories: 520,
  prepTime: '15 min',
  svg: 'burger', // or create custom SVG in FoodSVGs.tsx
  category: 'Burger',
  bgColor: 'bg-amber-50',
  darkBgColor: 'bg-amber-950/30',
  rating: 4.9,
  description: 'Three crispy corn tortillas dipped in savory consommé broth with tender slow-cooked beef.'
}
```

### Adding New Promo Coupons
In `src/context/AppContext.tsx` inside `applyCoupon`:
```ts
if (code === 'SUMMER50') {
  setAppliedCoupon({ code: 'SUMMER50', discountPercent: 50 });
  sounds.playCouponSuccess();
  showToast('SUMMER50 applied! (50% OFF)', '🎉');
}
```
