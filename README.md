# TrendCart

A modern, responsive ecommerce homepage built with React and plain CSS.

## Tech Stack

- React (Vite)
- Plain CSS (no framework — see `src/App.css`)
- JavaScript

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

Production build:

```bash
npm run build
```

## Project Structure

```
trendcart/
├── index.html
├── package.json
├── src/
│   ├── App.jsx          # Navbar, Hero, search, filters, product grid, footer
│   ├── App.css           # All styling — colors, layout, hover effects, responsive rules
│   ├── ProductCard.jsx    # Single product card (image, name, price, rating, Add to Cart)
│   ├── products.js        # Product data (8 items across 4 categories)
│   ├── main.jsx           # App entry point
│   └── index.css          # Minimal global reset
```

## Features

- **Navbar** — logo, Home / Products / About / Contact links (smooth-scroll anchors), live cart count badge, mobile hamburger menu
- **Hero** — eyebrow tag, heading with gradient accent text, subheading, Shop Now CTA
- **8 product cards** — image, name, category badge, star rating, price, Add to Cart button
- **Category filters** — pill buttons, derived automatically from the product data
- **Search** — live filter by product name
- **Cart count** — updates instantly when Add to Cart is clicked, with a confirmation toast
- **Footer** — contact details, social links, about blurb
- **Fully responsive** — 4-column grid on desktop, down to a single column on mobile

## Design Tokens

| Token            | Value     |
|------------------|-----------|
| Primary          | `#6d28d9` (violet) |
| Accent           | `#fb7185` (coral)  |
| Dark             | `#1e1b2e` |
| Background       | `#faf9fc` |
| Success          | `#16a34a` |

Fonts: **Poppins** for headings, **Inter** for body text (loaded via Google Fonts in `App.css`).

## Notes

- This is a single-page homepage (no router) — Home/Products/About/Contact in the
  navbar scroll to in-page sections rather than separate routes, matching the
  brief's flat file structure (`App.jsx`, `ProductCard.jsx`, `products.js`, `App.css`).
- Product images come from `picsum.photos` placeholder URLs — swap in real
  product photography or DummyJSON image URLs for a production version.
- Cart count is a simple running total; there's no cart drawer/page yet —
  a natural next step if you want to extend this into a full checkout flow.
