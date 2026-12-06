# Paradise Nursery

A houseplant shopping app built with **React** and **Redux Toolkit**.

## Features
- **Landing page**: background image, company name, an About Us paragraph, and a Get Started button.
- **Plants page**: 18 houseplants in 3 categories (Air Purifying, Aromatic, Easy Care Succulents), each with thumbnail, name, price and an Add to Cart button (disabled once added).
- **Cart page**: total plants, total cost, thumbnail / name / unit price / subtotal per plant, increase, decrease and delete buttons, Continue Shopping, and Checkout ("Coming Soon").
- **Navbar** on the Plants and Cart pages with links to Home, Plants and Cart, plus a cart icon with a live item count.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
```bash
npm run deploy
```
Then in the repo go to Settings > Pages and choose the `gh-pages` branch.

## Structure
- `src/CartSlice.jsx` Redux slice (`addItem`, `removeItem`, `updateQuantity`)
- `src/store.js` Redux store
- `src/App.jsx`, `src/AboutUs.jsx` landing page
- `src/ProductList.jsx` plants page and navbar
- `src/CartItem.jsx` cart page
