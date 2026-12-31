# Exclusive E-Commerce

A responsive e-commerce storefront built with React, TypeScript and Tailwind CSS, covering the full path from product search to order history.

**Live demo:** https://exclusive-ecommerce-vert.vercel.app

> This is a front-end project. Products and coupons are mock data, and accounts, carts and orders are stored in the browser's Local Storage. Please don't sign up with a real password.

## Screenshots

| Home                                    | Products and filters                                                              |
| --------------------------------------- | --------------------------------------------------------------------------------- |
| ![Home page](docs/screenshots/home.jpg) | ![Products page with category filters and sorting](docs/screenshots/products.jpg) |

| Product details                                               | Cart                                                     | Mobile filters                                                         |
| ------------------------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------- |
| ![Product details page](docs/screenshots/product-details.jpg) | ![Cart with an active coupon](docs/screenshots/cart.jpg) | ![Filter panel on a small screen](docs/screenshots/mobile-filters.jpg) |

## Features

**Products**

- Search by name, brand, description or category
- Filter by category, brand, color, size, price, rating and availability, with a product count next to most options
- Sort by price, rating, newest or best selling
- Pagination, removable filter chips and a "Clear All" button
- Slide-in filter panel on small screens
- Product details page with image gallery, color and size selection, and related products
- Quick view from the product card

**Cart and orders**

- Add, update and remove items, with separate entries for each color and size
- Percentage and fixed-amount coupons
- Cart kept after a refresh and synced between open tabs
- Checkout form, order confirmation, order history and order details

**Account**

- Sign up, log in, log out and edit profile
- Login required for checkout, account and order details
- Wishlist kept after a refresh

## Tech stack

- **UI:** React 19, React Router 7, Tailwind CSS 4
- **Language:** TypeScript
- **Build:** Vite 8 with the React Compiler
- **Testing:** Vitest, React Testing Library, jsdom
- **Code quality:** ESLint, Prettier

## Project structure

```text
src/
├── assets/              Images and icons
├── components/
│   ├── about/           About page
│   ├── atoms/           Small shared UI: buttons, toast, breadcrumbs, ratings
│   ├── authentication/  Login, sign up and auth context
│   ├── cart/            Cart, checkout, coupons and cart context
│   ├── filters/         Product filters and active filter chips
│   ├── home-page-secs/  Home page sections
│   ├── layout/          Header, footer, search bar and sidebar
│   ├── order/           Order history, details and confirmation
│   ├── product/         Product listing, details, card and pagination
│   └── wish/            Wishlist page and context
├── hooks/               Data-fetching hooks
├── mockData/            Mock products, categories and coupons
├── routes/              Protected route wrapper
├── services/            Data access and business logic
├── tests/               Unit and hook tests
├── types/               Shared TypeScript types
└── utils/               URL parsing and building
```

## Key technical decisions

**The URL is the source of truth for the product listing.** Filters, sorting, page and search query are read from the query string, so a filtered view can be shared, refreshed and navigated with the Back button. Invalid product parameters are removed, and unrelated ones are kept.

**`useProducts` handles the whole listing request.** It exposes loading, error and retry states. If filters change while a request is in progress, the older response is ignored, so slow results never replace newer ones.

**Components don't read mock products directly.** They go through a service layer with mostly asynchronous functions, which limits how much has to change when a real API replaces the mock data.

**React Context holds shared state.** Auth, cart, wishlist and toast messages each have their own provider, without an extra state library.

**Local Storage provides persistence.** Stored carts and orders are versioned and validated before use.

**Coupons are mock data.** Codes such as `SAVE10` (10% off) and `SAVE800` (800 EGP off) are checked in the browser, so you can try them in the demo.

## Testing

**147 tests in 4 files** cover:

- Product service: search, filters, sorting, pagination and facet counts
- Category service
- URL parsing and building
- `useProducts`: URL handling, fetching, retry, stale responses and filter actions

```bash
npm run test:run
```

## Getting started

Requires Node.js 22.13 or later in the 22.x line, or 24.x.

```bash
git clone https://github.com/Mohamed-Ashraf-saeed/exclusive-ecommerce.git
cd exclusive-ecommerce
npm install
npm run dev
```

| Command            | Description                         |
| ------------------ | ----------------------------------- |
| `npm run dev`      | Start the development server        |
| `npm run build`    | Type-check and build for production |
| `npm run preview`  | Preview the production build        |
| `npm run test`     | Run tests in watch mode             |
| `npm run test:run` | Run tests once                      |
| `npm run lint`     | Run ESLint                          |

## What I'd improve next

- Replace mock data and Local Storage with a real backend and database
- Move authentication, prices, coupons and stock checks to the server
- Add an admin dashboard for products and orders
- Add component and end-to-end tests for the cart and checkout
- Improve accessibility, including keyboard support in dialogs

## Author

**Mohamed Ashraf Saeed**

- LinkedIn: [mohamed-ashraf-saeed](https://www.linkedin.com/in/mohamed-ashraf-saeed)
- GitHub: [Mohamed-Ashraf-saeed](https://github.com/Mohamed-Ashraf-saeed)
