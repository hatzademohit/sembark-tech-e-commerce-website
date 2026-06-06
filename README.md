# Sembark E-Commerce

A production-quality e-commerce web application built with React, TypeScript, and the Platzi Fake Store API.

## Features

- **Product Catalog**: Browse products in a responsive grid with API-driven data
- **Category Filtering**: Multi-select category checkboxes with server-side filtering via URL search params
- **Sorting**: Sort by price (ascending/descending) or name, persisted in URL
- **Product Detail**: Full product page with image gallery, description, and add-to-cart
- **Shopping Cart**: Add, remove, and update item quantities with localStorage persistence
- **Live Cart Badge**: Navbar badge shows real-time item count
- **Footer Summary**: Footer displays total items and cart value reactively
- **Responsive Design**: Mobile-first layout with hamburger nav and collapsible filters
- **Animations**: Fade-in-up card entrance, scale-in badge, smooth page transitions
- **Recently Viewed**: Tracks last 5 viewed products in localStorage
- **404 Page**: Illustrated not-found page with go-home CTA
- **Error & Loading States**: Skeletons, error messages with retry, and empty states on all async operations

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 18.3+ | UI framework |
| TypeScript | 5.5+ | Type safety (strict mode) |
| Vite | 5.4+ | Build tool |
| React Router DOM | 7.17+ | Client-side routing |
| Axios | 1.17+ | HTTP client |
| Tailwind CSS | 3.4+ | Styling |
| Lucide React | 0.344+ | Icons |
| Playwright | 1.60+ | E2E testing |

**API**: [Platzi Fake Store API](https://fakeapi.platzi.com) (`https://api.escuelajs.co/api/v1`)

## Setup

```bash
git clone <repository-url>
cd sembark-ecommerce
npm install
npm run dev
```

The app will start at `http://localhost:5173`.

## Environment Variables

No environment variables are required. The app uses the public Platzi Fake Store API.

## Running Tests

```bash
npm run test:e2e
```

This runs Playwright E2E tests against the dev server. Ensure the dev server is running or Playwright will start one automatically.

## Folder Structure

```
src/
  api/               # Axios instance + API functions
  components/
    layout/          # Navbar, Footer
    product/         # ProductCard, ProductGrid, ProductSkeleton
    cart/            # CartItem, CartSummary
    filters/         # CategoryFilter, SortDropdown
    common/          # Breadcrumb, EmptyState, ErrorBoundary
  context/           # CartContext (state + localStorage sync)
  hooks/             # useProducts, useProductDetail, useCategories, useCartPersist
  pages/             # Home, ProductDetail, Cart, NotFound
  routes/            # AppRouter (lazy-loaded routes)
  types/             # TypeScript type definitions
  utils/             # formatCurrency, cartStorage, constants
e2e/                 # Playwright E2E test specs
```

## Assumptions

1. The Platzi Fake Store API supports `categoryId` as a single query parameter; for multi-category selection, client-side filtering supplements the API call.
2. Sorting is handled client-side since the API does not support a sort parameter natively.
3. Cart persistence uses localStorage with a `cart_items` key; no backend auth is required.
4. Product images may be broken from the API; fallback images from Pexels are used via `onError` handlers.

## Known Limitations

1. Multi-category filtering fetches all products then filters client-side, as the API only accepts a single `categoryId`.
2. No pagination implemented; limited to 50 products per request.
3. Checkout button is a placeholder with no payment integration.
4. No user authentication or accounts.

## Additional Features Beyond Requirements

- **Recently Viewed Products**: Last 5 viewed products stored in localStorage
- **Page Transition Animations**: Fade-in-up card entrance, staggered delays, scale-in cart badge
- **Image Gallery**: Product detail page supports multiple images with carousel navigation
- **Breadcrumb Navigation**: Home > Category > Product on detail page
- **Back Navigation**: Preserves filter state when navigating back from product detail
- **Semantic HTML**: `nav`, `main`, `article`, `footer`, `aside` used throughout
- **ARIA Labels**: All interactive elements have descriptive aria-labels
- **Keyboard Accessible**: Focus management and keyboard navigation support
