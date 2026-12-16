# rathacomputershop

**រដ្ឋាកុំព្យូទ័រ — RATHA Computer Shop**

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

## Project Review

> Scope: review of the source in this repository, verified on 16 December 2026.
> Checks run: `npm start` (dev server compiled successfully, no warnings), `npm run build` (production build succeeded — 81.63 kB gzip JS + 6.91 kB gzip CSS + 1.78 kB lazy chunk), `npm test` (all 4 tests passed; updated after commits `74638cc` and `571c08f`).

### Overall assessment

`computershop` is a polished, well-structured single-page storefront for a Khmer computer shop. As a portfolio / learning project it is strong: components are small and focused, the CSS is a consistent token-based system, and the Khmer localisation is done with care (`lang="km"`, Khmer fonts, Khmer numerals, Khmer `aria-label`s). It is a front-end demo, not a production shop — no backend, no URL routing, no persistence — which the [Notes](#notes) section already makes clear.

### Scorecard

| Area | Score | Comment |
| --- | --- | --- |
| Structure & readability | 9/10 | Clear folders, small components, CSS co-located per component |
| UI & responsive design | 9/10 | Consistent blue design tokens, breakpoints in every component stylesheet |
| State management | 8/10 | Clean Context + custom hook; cart is in-memory only |
| Accessibility | 7/10 | Good ARIA baseline; drawer lacks focus management |
| Testing | 6/10 | All 4 tests pass; coverage is still narrow |
| Consistency | 8/10 | UI, test, page title and README title agree; meta description still uses the old name |
| Production readiness | 4/10 | Demo checkout, no backend, deprecated CRA tooling |
| **Overall** | **8/10** | Very good front-end demo; tests are green, a few polish items remain |

### What is done well

- **Clean architecture** — `src/components`, `src/context`, `src/data`, `src/utils` separate concerns well; each component has a matching `.css` file; `CartContext.jsx` exposes a custom `useCart()` hook with a helpful guard error, and derives `items`, `totalItems`, `subtotal` with `useMemo`.
- **Data-driven UI** — `data/products.js` is the single source of truth (7 categories, 15 products, uniform schema); cards, filters, the detail page and related products all render from it.
- **Consistent design system** — `index.css` defines colour, radius, shadow, font and container tokens; class names follow a BEM-like `block__element--modifier` pattern; buttons, chips, toast and empty state are shared primitives.
- **Responsive CSS** — media queries exist in every stylesheet (`App.css`, `Header.css`, `Hero.css`, `ProductDetail.css`, `CategorySection.css`, `Footer.css`, `index.css`) plus `clamp()` typography.
- **Accessibility baseline** — every control has `type="button"` and a Khmer `aria-label`; filter chips use `aria-pressed`; decorative SVGs are `aria-hidden`; a `:focus-visible` ring is defined; Escape closes the cart; body scroll is locked while the drawer is open; the closed drawer uses `visibility: hidden` so its controls leave the tab order.
- **Lightweight** — zero UI/icon libraries: all icons (`Icons.jsx`) and product illustrations (`DeviceIcon.jsx`) are inline SVG; no external image assets; no `dangerouslySetInnerHTML`.
- **Sensible extras** — toast feedback on add-to-cart, stock-capped quantities, search across name/description/specs, empty state with reset, related products, and discounted-price maths in `utils/format.js`.

### Issues found

**High priority**

1. ~~**Stale test breaks `npm test`**~~ — **Fixed** in commit `571c08f`: `src/App.test.js:6` now asserts `រដ្ឋា កុំព្យូទ័រ`, matching `Header.jsx:90` and `Footer.jsx:35`; `npm test` → 4 passed, 4 total.
2. **Brand name is still inconsistent across docs/meta** — the README title (`README.md:3`) now reads `រដ្ឋាកុំព្យូទ័រ — RATHA Computer Shop` (no space after `រដ្ឋា`, unlike the UI), the `public/index.html:10` meta description still says `ហាងខ្មែរកុំព្យូទ័រ`, while the page title (`index.html:33`) and UI say `រដ្ឋា កុំព្យូទ័រ`. Pick one spelling (`រដ្ឋា កុំព្យូទ័រ`) and use it everywhere.

**Medium priority**

3. **Search input and "clear" action get out of sync** — `Header.jsx:17` keeps the search text in local `term` state. Clearing the search from `ProductsSection` (`onClearQuery` → `App.js:127`) or choosing a category resets `query`, but the header input still shows the old term. Lifting `term` into `App` (or deriving it from `query`) fixes it.
4. **Wrong phone link** — `Header.jsx:74` and `Footer.jsx:109` use `href="tel:012345678"` while displaying `+855 88 43 43 456`. The link should be `tel:+855884343456`.
5. **Deprecated tooling** — React 19 with `react-scripts` 5.0.1 works (the build passes), but Create React App is no longer maintained and this React/`react-scripts` pairing is unofficial. For new work, migrate to Vite (or Next.js if SEO/SSR matters).

**Low priority / polish**

6. **Unused CRA leftovers** — `src/logo.svg` is referenced nowhere; `reportWebVitals()` is called without a callback (`index.js:17`) so it is a no-op; boilerplate HTML comments remain in `public/index.html`.
7. **Mixed numeral styles** — prices are formatted as `$1,199` via `toLocaleString('en-US')` (`utils/format.js`) while hero stats and some UI text use Khmer numerals (`Hero.jsx:31-39`). Decide whether prices should use Khmer or Western digits.
8. **Stock cap has no feedback** — the "＋" button in `ProductDetail.jsx:97` silently does nothing once `qty` reaches `product.stock`; and `CartContext.jsx:41` caps quantity at stock but the toast still says "បានបន្ថែម…". Disable the button at the cap and mention the limit in the toast.
9. **Placeholder links** — social buttons in `Footer.jsx:45-52` all point to `#contact`; "អំពីយើង" and the warranty/shipping link only scroll home.
10. **No deep links / back button** — state-based routing (`App.js:16`) means refreshing or sharing a product URL always returns to the home page. Acceptable for a demo, worth revisiting.
11. **Focus management in the cart drawer** — opening the drawer does not move focus into it, there is no focus trap, and focus is not restored to the cart button on close (Escape and scroll lock are handled well).
12. **Category counts recomputed per render** — `CategorySection.jsx:21` filters all products for each category on every render. Harmless at 15 products; precompute or `useMemo` if the catalogue grows.

### Recommendations

1. ~~Fix the brand name everywhere (`App.test.js`, `README.md`, `index.html` meta) and get `npm test` green.~~ — **Done** for the test (commit `571c08f`, 4/4 green); remaining: align the spelling in `README.md:3` and `public/index.html:10`.
2. Correct the `tel:` link and add feedback when the quantity reaches the stock limit.
3. Lift the search term into `App` so the input clears together with the results.
4. Persist the cart in `localStorage` and add focus trap/restore to `CartDrawer`.
5. Add tests for search, category filtering, the empty state, removing an item and the stock cap.
6. Remove unused CRA boilerplate (`logo.svg`, `reportWebVitals`) and plan a move to Vite.
7. When a real shop is needed: add a router (deep links), a backend/order API (e.g. Telegram bot or payment gateway), and replace the demo contact details.

### Verdict

A clean, attractive and thoughtfully localised front-end demo — **8/10** as a portfolio project. The architecture and styling are solid and easy to extend. The stale brand assertion is fixed and the test suite is fully green (4/4); the remaining blemishes are the brand spelling mismatch between README/meta and the UI, plus a few small UX inconsistencies (phone link, search clear, stock-cap feedback). None of them is hard to fix.

## Author

rathapoipet007 — https://github.com/rathapoipet007/rathacomputershop
