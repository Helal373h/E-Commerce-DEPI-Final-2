# URBANOVA

A fashion e-commerce storefront built as the final team project for DEPI. This repo is **frontend-only**: no backend, and data lives inside the pages/services as mock data until a database is connected.

## Tech Stack

- React (Vite)
- React Router (`react-router-dom`)
- Tailwind CSS v4 + DaisyUI
- Fonts: DM Sans, Figtree

## Getting Started

```bash
git clone https://github.com/youssefelganini/E-Commerce-DEPI-Final.git
cd E-Commerce-DEPI-Final
npm install
npm run dev
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/collections` | All collections |
| `/product` | Product details |
| `/cart` | Cart |
| `/login` | Login |
| `/order-confirmation` | Order confirmation |

All routes render inside a shared `Layout` (Navbar + Footer). The page scrolls to top on every route change.

## Project Structure

```
src/
├── main.jsx, App.jsx          # entry + routes
├── components/
│   ├── Navbar.jsx, Footer.jsx
│   └── layout/Layout.jsx
├── pages/
│   ├── Home/                  # Hero, CategoryGrid, SaleBanner, Manifesto,
│   │                          # CommunityEssentials, AtelierLocations
│   ├── ShopCollection/        # AllCollectionsPage
│   ├── ProductDetails/        # Gallery, Info, Specs, CuratedPairings
│   ├── Cart/                  # CartItemCard, OrderSummary, PairsWellWith
│   ├── Checkout/              # shipping-dispatch components (stepper, payment, summary...)
│   ├── Login/                 # AuthFormCard, AuthPromoCard, StatusStrip
│   └── orderconfirmation/
├── services/                  # authService, cartService, Functionalities (mock data + helpers)
└── assets/                    # images and icons, grouped per page
```

## Mock Data

- **Auth** (`services/authService.js`): any email with a password of 6+ characters logs in. Returns a fake token.
- **Cart** (`services/cartService.js`): seeded with 3 items and 3 recommendations. Cart state is persisted in `localStorage` (`urbanova-cart`).
- **Coupons**: `NOVA24` (10% off), `URBAN15` (15% off). Tax rate is 8%.

To connect a real backend/database, replace the functions in `services/` (each has a `TODO` marking where the API call goes).

## Known Gaps

- `Checkout/checkoutPage.jsx` is empty and has no route yet. Its sub-components exist.
- `Shopcart/` is an older version of the cart and is not routed; `Cart/` is the active one.
- Navbar links (`/new-arrivals`, `/men`, etc.) point to routes that don't exist yet.
- `AddToCartHandle` / `addToFavHandle` in `Functionalities.js` are stubs (`setCart` / `setFav` are no-ops).

## Team

Frontend split into three roles: UI Components, Page Development / Page Alignment, and Animation & Interactivity (GSAP).
