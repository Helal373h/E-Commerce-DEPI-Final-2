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





## Team

Frontend split into four roles: 3 of use takes 2 pages one takes figma + page and one is responsable of the data

