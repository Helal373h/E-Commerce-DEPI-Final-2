# URBANOVA — E-Commerce Storefront (DEPI Final Project)

URBANOVA is a front-end e-commerce storefront for a technical / urban streetwear brand. It covers the full shopping journey: browsing collections, filtering, viewing product details, managing a cart with promo codes, checking out, and getting an order confirmation.

> **Status:** front-end only. Product data and cart data are mocked locally. The code is structured so the mock services can be replaced with real API calls later.

---

## Features

- **Home page**: hero, category grid, sale banner, manifesto, community essentials, and atelier locations.
- **Collections**: one page reused for `/collections`, `/new-arrivals`, `/men`, `/women`, and `/sale`, with a sidebar filter (category, size fit, color palette, material, toggles) and a reset button.
- **Product details**: image gallery (front / side / back / detail), size and color selection, specs, measurements, care info, and curated pairings.
- **Cart**: item cards, order summary with tax, promo-code validation, and "Pairs well with" recommendations.
- **Checkout**: progress stepper, contact details, shipping destination, delivery option, payment section, and an order manifest summary.
- **Order confirmation**: summary page shown after checkout.
- **Navbar and footer**: shared layout with a live cart item count.

## Tech Stack

| Area | Technology |
|---|---|
| UI library | React (function components + hooks) |
| Routing | React Router (`react-router-dom`) |
| Styling | Tailwind CSS v4 + DaisyUI, `tailwind-merge` |
| Fonts | DM Sans, Figtree |
| Data | Local mock data (`src/data`, `src/services`) |

---

## Architecture

The app is a single-page application (SPA) with a layered structure. There is no backend yet.

```
              main.jsx
   (StrictMode + BrowserRouter)
                 │
                 ▼
              App.jsx
   • defines all routes
   • holds global cart state (cart, setCart)
   • computes cartCount
                 │
                 ▼
        Layout (Navbar + <Outlet/> + Footer)
                 │
   ┌──────┬──────┼───────────┬──────────┬──────────┐
   ▼      ▼      ▼           ▼          ▼          ▼
 Home  Collections  ProductDetails  Cart   Checkout  OrderConfirmation
   │      │            │            │         │
   └──────┴────┬───────┴────────────┴─────────┘
               ▼
     Data / Service layer
   data/products.js      → product catalog + helper functions
   services/cartService  → mock async cart + promo-code API
   services/Functionalities → add-to-cart, favourites, price formatting
```

### Layers

1. **Entry:** `main.jsx` mounts the app inside `BrowserRouter`.
2. **App shell:** `App.jsx` declares the routes, keeps the cart state, and passes `cart` / `setCart` down to the Product Details and Cart pages. It also scrolls to the top on every route change.
3. **Layout:** `components/layout/Layout.jsx` wraps every page with the `Navbar` and `Footer` using React Router's `<Outlet />`.
4. **Pages:** each page lives in its own folder, with page-specific components inside a `components/` subfolder.
5. **Data / service layer:**
   - `data/products.js` is the single source of truth for the catalog. A `createProduct()` factory fills in defaults (sizes, colors, perks, measurements) so each product only defines what is different. Helpers: `getProductById`, `getProductsByCategory`, `getProductsByType`, `getNewArrivals`, `getSaleProducts`.
   - `services/cartService.js` simulates an API with async functions (`getCartData`, `validatePromoCode`) and a small delay. It is marked with a TODO to replace them with Axios requests when a backend exists.
   - `services/Functionalities.js` holds shared helpers such as `formatPrice`.

### Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/collections`, `/new-arrivals`, `/men`, `/women`, `/sale` | All Collections (title and filtering depend on the path) |
| `/product/:id` | Product Details |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/order-confirmation` | Order Confirmation |

---

## Project Structure

```
src/
├── main.jsx                      # App entry (StrictMode + BrowserRouter)
├── App.jsx                       # Routes + global cart state
├── App.css
├── index.css                     # Tailwind, DaisyUI, font variables
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── layout/
│       └── Layout.jsx            # Navbar + Outlet + Footer
│
├── pages/
│   ├── Home/
│   │   ├── HomePage.jsx
│   │   └── components/           # Hero, CategoryGrid, SaleBanner, Manifesto,
│   │                             # CommunityEssentials, AtelierLocations
│   ├── ShopCollection/
│   │   └── AllCollectionsPage.jsx   # Listing + filter sidebar
│   ├── ProductDetails/
│   │   ├── ProductDetailsPage.jsx
│   │   └── components/           # ProductGallery, ProductInfo, ProductSpecs,
│   │                             # CuratedPairings
│   ├── Cart/
│   │   ├── CartPage.jsx
│   │   └── components/           # CartItemCard, OrderSummary, PairsWellWith
│   ├── Checkout/
│   │   ├── checkoutPage.jsx
│   │   └── components/shipping-dispatch/
│   │                             # TopProgressStepper, ContactDossier,
│   │                             # DispatchDestination, LogisticsFrequency,
│   │                             # PaymentProtocol, ManifestOrderSummary,
│   │                             # SectionCard
│   └── orderconfirmation/
│       └── Orderconfirmation.jsx
│
├── data/
│   └── products.js               # Product catalog + helper functions
│
├── services/
│   ├── cartService.js            # Mock cart / promo-code API
│   └── Functionalities.js        # Cart, favourites, price formatting helpers
│
└── assets/
    ├── navbar/                   # Icons
    ├── Home/                     # Hero, grid, community, banner images
    ├── Shopcart/                 # Cart icons and placeholder
    ├── Checkout/                 # Checkout icons
    └── products/
        ├── men/                  # Parka, cargo trousers, tee
        ├── woman/                # Jacket, pants, tee
        ├── footwear/             # Strata, Apex, Terra
        └── accessories/          # Sling, crossbody bag
```

---

## Getting Started

> The upload contained only the `src/` folder, so the commands below assume a standard Vite + React setup. Adjust them if your `package.json` differs.

```bash
# 1. Clone
git clone https://github.com/youssefelganini/E-Commerce-DEPI-Final-2.git
cd E-Commerce-DEPI-Final-2

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the local URL printed in the terminal (usually `http://localhost:5173`).

Main dependencies: `react`, `react-dom`, `react-router-dom`, `tailwindcss`, `daisyui`, `tailwind-merge`.

## Demo Promo Codes

| Code | Discount |
|---|---|
| `NOVA24` | 10% |
| `URBAN15` | 15% |



## Team

Mohamed Abdelsamal (Shop collection and checkout)
Youssef mohamed (Home + product page)
Mohamed  Helal (Cart)
Anas (Navbar + Footer + routing)
Ahmed (Figma + order confirmation)

