# rathacomputershop

**ខ្មែរកុំព្យូទ័រ — Khmer Computer Shop**

A Khmer-language computer shop website built with React (Create React App).
គេហទំព័រហាងលក់កុំព្យូទ័រជាភាសាខ្មែរ បង្កើតឡើងដោយ React ជាមួយពណ៌សំខាន់ពណ៌ខៀវ។

## Features

- **Header** — sticky header, topbar, brand, navigation, search bar, cart button with item count badge and mobile menu
- **Hero section** — blue gradient hero with headline, stats and an animated CSS laptop mockup
- **Categories** — 6 product categories with counts; clicking a category filters the product grid
- **Product cards** — SVG device illustrations, badges, discount %, SVG star ratings, spec chips and price
- **Product detail page** — breadcrumb, quantity selector, stock and warranty info, specs table, related products
- **Shopping cart** — slide-in drawer with quantity controls, remove item, subtotal, free shipping and checkout confirmation
- **Toast notifications** — feedback when a product is added to the cart
- **Footer** — brand info, social links, category links, contact details and opening hours
- **Fully responsive** — mobile, tablet and desktop layouts
- **100% Khmer** — Google Fonts `Kantumruy Pro` (body) and `Koulen` (display headings), Khmer numerals
- **No external UI libraries** — all icons and product illustrations are inline SVG

## Tech stack

- React 19 + Create React App (`react-scripts` 5)
- React Context for cart state (`src/context/CartContext.jsx`)
- Plain CSS with CSS variables (blue design tokens in `src/index.css`)
- Testing Library + Jest

## Getting started

```bash
# install dependencies
npm install

# run the app in development mode (http://localhost:3000)
npm start

# run the test suite
npm test

# create a production build in the build/ folder
npm run build
```

## Project structure

```
public/
  index.html            Khmer lang, Google Fonts, metadata
src/
  App.js                page routing (home / product detail), filtering, search
  App.css               layout + product grid + filter chips
  index.css             design tokens, reset, buttons, toast, empty state
  components/
    Header.jsx          topbar, nav, search, cart badge, mobile menu
    Hero.jsx            hero section
    CategorySection.jsx category cards
    ProductsSection.jsx filter chips, search note, product grid
    ProductCard.jsx     product card
    ProductDetail.jsx   product detail page
    CartDrawer.jsx      slide-in cart with checkout
    Footer.jsx          footer
    Icons.jsx           inline SVG UI icons
    DeviceIcon.jsx      inline SVG product illustrations
  context/
    CartContext.jsx     cart state, toast, drawer open/close
  data/
    products.js         7 categories + 15 products (Khmer)
  utils/
    format.js           formatPrice, discountPercent
```

## Notes

- The cart is in-memory React state (resets on page refresh) and checkout shows a demo confirmation — there is no payment backend.
- Routing is state-based, so no router package is required.
- All images are inline SVG/CSS illustrations; no external image assets.

## Author

rathapoipet007 — https://github.com/rathapoipet007/rathacomputershop
