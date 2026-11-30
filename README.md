# E-Commerce DEPI Project

A multi-page e-commerce storefront covering the full shopping journey, from browsing products to order confirmation.

## Features

- Home page with featured content
- Login and account access
- Product collection browsing
- Product details view
- Shopping cart
- Checkout with shipping details
- Order confirmation

## Tech Stack

- React
- Vite
- JavaScript
- CSS / Tailwind CSS

## Project Structure

```text
src/
├── main.jsx
├── App.jsx
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── layout/
│       └── Layout.jsx
├── pages/
│   ├── Home/
│   │   └── components/
│   │       ├── Hero.jsx
│   │       ├── CategoryGrid.jsx
│   │       ├── SaleBanner.jsx
│   │       ├── Manifesto.jsx
│   │       ├── CommunityEssentials.jsx
│   │       └── AtelierLocations.jsx
│   ├── ShopCollection/
│   │   └── AllCollectionsPage.jsx
│   ├── ProductDetails/
│   │   └── components/
│   │       ├── Gallery.jsx
│   │       ├── Info.jsx
│   │       ├── Specs.jsx
│   │       └── CuratedPairings.jsx
│   ├── Cart/
│   │   └── components/
│   │       ├── CartItemCard.jsx
│   │       ├── OrderSummary.jsx
│   │       └── PairsWellWith.jsx
│   ├── Checkout/
│   │   └── components/
│   │       └── shipping-dispatch/
│   ├── Login/
│   │   └── components/
│   │       ├── AuthFormCard.jsx
│   │       ├── AuthPromoCard.jsx
│   │       └── StatusStrip.jsx
│   ├── orderconfirmation/
│   └── ...
├── services/
│   ├── authService.js
│   ├── cartService.js
│   └── Functionalities.js
└── assets/
    ├── Home/
    ├── ShopCollection/
    ├── ProductDetails/
    ├── Cart/
    ├── Checkout/
    ├── Login/
    └── orderconfirmation/
```

## Architecture

### Pages

Each page contains its own components and logic. This keeps the code organized and makes each page easier to maintain.

### Shared Components

The `components/` directory contains reusable components used across multiple pages, such as:

- Navbar
- Footer
- Layout

### Services

The `services/` directory contains reusable functionality and mock data, including:

- Authentication services
- Cart services
- Product data
- Shared helpers and functionalities

These services provide data and functionality in place of a backend API.

### Assets

The `assets/` directory contains images, icons, and other visual resources grouped by page.

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

For Windows PowerShell, if script execution is blocked:

```powershell
npm.cmd install
npm.cmd run dev
```

### 3. Build for Production

```bash
npm run build
```

### 4. Preview the Production Build

```bash
npm run preview
```

## Development Guidelines

- Use shared components for UI repeated across pages.
- Keep page-specific components inside their corresponding page folders.
- Keep mock data and reusable helper logic in `services/`.
- Avoid duplicating data or functionality across components.
- Keep asset imports organized and use clear, descriptive filenames.
- Update import paths after moving files.
- Keep routing definitions centralized in `App.jsx`.
- The shared `Layout` should provide the common page structure (Navbar, page content, Footer).

## Project Scope

This project is a frontend storefront. Services currently provide mock/local data and helpers in place of a backend API.

## Pages

| Page | Purpose |
|---|---|
| Home | Entry point and featured content |
| Login | Account access |
| Shop Collection | Browse the product catalogue |
| Product Details | View an individual product |
| Cart | Review selected items |
| Checkout | Shipping and payment |
| Order Confirmation | Confirm the completed order |
