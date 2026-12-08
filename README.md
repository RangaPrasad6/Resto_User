# 🥗 Foodie — React.js + Tailwind CSS Food Delivery & Dineout App

A high-performance, modular Food Delivery & Dineout application built with **React 18**, **TypeScript**, and **Tailwind CSS**, replicating the clean Flutter / iOS 18 iPhone 17 Pro UI design.

Features an **iPhone 17 Pro Max chassis mockup**, **interactive Dynamic Island**, **seamless Dark and Light Mode**, **Swiggy-style Dineout**, **Petpooja-style Visual Floor Plan Table Booking**, **native Web Audio synthesis**, **real-time simulated GPS delivery tracking**, and **full cart/checkout workflows**.

---

## ⚡ Highlights

- **React 18 & TypeScript**: Modular component hierarchy, custom hooks, and clean separation of concerns.
- **Tailwind CSS with Dark & Light Mode**: 1-click theme switcher (`☀️` / `🌙`) with smooth transitions, persistent `localStorage` sync, and tailored dark palettes.
- **iPhone 17 Pro Max Simulator**: Dynamic Island that expands to show live delivery ETA, authentic status bar (`9:41`, WiFi, battery), and bottom iOS Home Indicator. Includes toggle to switch to **Full Screen Responsive View**.
- **11 Scalable 3D Food Vector Assets**: Juicy Burger, Woodfire Pizza, Salmon Avocado Maki, Bento Box, Crispy Fried Chicken, Prawn Tempura, Tonkotsu Ramen, Classic Cola, Iced Caramel Latte, Strawberry Shake, and Delivery Courier on Scooter.
- **Interactive Storefront**: Instant live search, category filtering, "Order again" reorder buttons, "Deals for you" coupon application (`FOODIE30`, `FREESHIP`), and "Popular right now" 2-column food grid.
- **Full Checkout Flow**: Cart item quantities, address switcher, courier tip selector (`$1`, `$2`, `$3`, `$5`), and celebration confetti.
- **Live Order Tracking**: Interactive map with moving courier scooter, 4-stage pipeline, driver contact card (call / chat), and live Dynamic Island HUD.
- **Instant Table Booking & Visual Floor Plan**: Petpooja-style `AC Hall` / `Outdoor` floor map with round (`2p`), square (`4p`), and wide (`6–8p`) tables, live 90-minute slot availability, status colors (Green vacant, Amber reserved, Red occupied override, Blue selected, Grey too small), and a digital reservation pass persisted in `localStorage`.
- **Swiggy-Style Dineout**: Toggle `🍽️ Dineout` in the header to browse dining spots with photos & venue details, book tables, and **Pay Bill & Save** with instant discount calculation and verified digital receipts.
- **Procedural Sound Engine**: Native Web Audio API sound synthesis with zero external audio assets.

---

## 🧑‍💻 Developer Setup & Installation Guide (Step-by-Step)

Follow these steps to set up, install, and run the project on a fresh machine:

### Prerequisites
Make sure you have the following installed before starting:
1. **Node.js** (v18 or higher recommended) & **npm** — Download from [nodejs.org](https://nodejs.org/).
   Verify installation in your terminal:
   ```bash
   node -v
   npm -v
   ```
2. **Git** — Download from [git-scm.com](https://git-scm.com/).

---

### Step 1: Clone the Repository
Open your terminal (Command Prompt, PowerShell, or Git Bash) and run:
```bash
git clone https://github.com/RangaPrasad6/Resto_User.git
cd Resto_User
```

---

### Step 2: Install Dependencies
Install all required React, TypeScript, Tailwind CSS, and Vite packages:
```bash
npm install
```
> **Windows PowerShell Note:** If PowerShell blocks `npm` with a script execution policy error (`running scripts is disabled on this system`), use `npm.cmd` instead:
> ```powershell
> npm.cmd install
> ```

---

### Step 3: Run the App to View the UI

#### Option A: Development Server (Recommended for Developers)
Start the Vite development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
*(Or `npm.cmd run dev` in Windows PowerShell.)*

The app will start on **http://localhost:3000** and open automatically in your browser. Any edits you make inside `src/` will update live without refreshing!

#### Option B: One-Click Windows Launcher
If you are on Windows, you can also double-click **`start.bat`** in the project root to launch the Vite dev server automatically.

#### Option C: Production Build & Preview
To compile TypeScript, bundle the optimized production build into `dist/`, and preview it:
```bash
npm run build
npm run preview
```
Or serve the production bundle using the included Node.js server:
```bash
node server.js
```
Then open **http://127.0.0.1:3000** in your browser.

---

## 📱 Exploring the UI (Quick Walkthrough)

Once the app is open at **http://localhost:3000**, here is what you can test:

1. **Top Toolbar Controls**:
   - **📱 iPhone Frame / 🖥️ Full Width**: Switch between the iPhone 17 Pro Max simulator mockup and full-width responsive view.
   - **🌙 / ☀️ Theme Toggle**: Switch between **Light Mode** and **Dark Mode** (saved automatically).
   - **🔊 / 🔇 Sound Toggle**: Enable or mute procedural Web Audio UI sound effects.
2. **Food Delivery Storefront (`Home` Tab)**:
   - Filter dishes by **Categories** (`All`, `Burger`, `Pizza`, `Sushi`, `Chicken`, `Ramen`, `Drinks`) or use the live **Search Bar**.
   - Click **Apply** on `FOODIE30` (30% off) or `FREESHIP` (free delivery), add items with `+`, and open the **Cart** tab to place an order.
   - After placing an order, watch the **Dynamic Island** at the top turn into a live ETA tracker and click it to view the **Live GPS Tracking** map.
3. **Swiggy-Style Dineout (`🍽️ Dineout` in Header)**:
   - Tap **`🍽️ Dineout`** in the green header to switch to Dineout mode.
   - Click any restaurant card to view its **Photo Gallery, Address, Hours, Signature Dishes & Amenities**, or tap **`💳 Pay Bill & Save`** to calculate instant bill discounts and generate a receipt.
4. **Visual Floor Plan Table Booking**:
   - Tap **`🪑 Book Table`** on any restaurant to open the **90-minute slot floor map**.
   - Switch between **`❄️ AC Hall`** and **`🌿 Outdoor`** sections, change party size (tables smaller than your party turn **Grey `"Too small"`**), switch time slots to see **Green** (Vacant) / **Amber** (Reserved) / **Red** (Occupied) statuses update, and tap any Green table (**Blue** = Selected) to confirm your reservation.
   - View all your reservations and Dineout receipts anytime in the **`Profile`** tab.

---

## 🛠️ Troubleshooting

| Issue | Fix |
| :--- | :--- |
| **`npm` blocked in Windows PowerShell** | Run `npm.cmd install` and `npm.cmd run dev` instead of `npm`, or use Command Prompt / Git Bash. |
| **Port `3000` already in use** | Stop the other process using port 3000 or run `npx vite --port 3001`. |
| **TLS / Certificate error during `npm install`** | On corporate/proxy networks, run with Node's system CA flag: `set NODE_OPTIONS=--use-system-ca` (CMD) or `$env:NODE_OPTIONS='--use-system-ca'` (PowerShell), then run `npm.cmd install`. |

---

## 📖 Complete Architecture Documentation

For the full component tree, folder structure, state management (`AppContext` & `ThemeContext`), and customization guide, see:

👉 [**DOCUMENTATION.md**](./DOCUMENTATION.md)
