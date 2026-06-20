# Tripzy — Vanilla HTML/CSS/JS to React Migration

## Overview

This document explains the complete conversion of the **Tripzy** travel agency website from a monolithic vanilla HTML/CSS/JS codebase into a modular **React** application using functional components, custom hooks, React Router, and a Redux Toolkit store.

---

## Original Codebase

| File | Role |
|---|---|
| `index.html` | Single HTML page (~350 lines) with all sections inline |
| `assets/css/style.css` | Global stylesheet (~2050 lines) |
| `assets/js/script.js` | Vanilla JS for DOM events — navbar, modal, scroll, typewriter |

All logic was tightly coupled to the DOM with `querySelector`, `addEventListener`, and direct class mutations.

---

## New Project Structure

```
src/
├── components/
│   ├── Header/
│   │   └── Header.jsx          # Sticky navbar with mobile toggle
│   ├── Hero/
│   │   └── Hero.jsx            # Hero banner with typewriter animation
│   ├── TourSearch/
│   │   └── TourSearch.jsx      # Controlled search form
│   ├── Destinations/
│   │   └── Destinations.jsx    # Popular destinations with expand toggle
│   ├── Packages/
│   │   └── Packages.jsx        # Package cards with Book Now dispatch
│   ├── Gallery/
│   │   └── Gallery.jsx         # Photo gallery with touch-flip
│   ├── CTA/
│   │   └── CTA.jsx             # Call-to-action section
│   ├── Footer/
│   │   └── Footer.jsx          # Footer with newsletter form
│   ├── BookingModal/
│   │   └── BookingModal.jsx    # Accessible booking dialog
│   ├── GoTop/
│   │   └── GoTop.jsx           # Scroll-to-top button
│   └── StarRating.jsx          # Reusable star rating component
│
├── hooks/
│   ├── useScrollSpy.js         # Dispatches sticky header state on scroll
│   ├── useTypewriter.js        # Animated character-by-character text
│   └── useBookingModal.js      # Escape key + body scroll lock for modal
│
├── store/
│   ├── index.js                # Redux store configuration
│   └── slices/
│       ├── uiSlice.js          # Navbar, header sticky, destinations toggle
│       └── bookingSlice.js     # Modal open/close, selected package, success state
│
├── pages/
│   └── Home.jsx                # Home page — assembles all section components
│
├── data/
│   └── index.js                # Static data: destinations, packages, gallery images
│
├── styles/
│   └── style.css               # Original CSS (preserved, paths adjusted)
│
├── App.js                      # Root — BrowserRouter + Routes + global hooks
└── index.js                    # Entry point — ReactDOM + Redux Provider
```

`public/` holds all images, `favicon.svg`, `style.css`, and the base `index.html` (with Ionicons + Google Fonts script tags).

---

## Key Changes

### 1. Components replacing HTML sections

Each `<section>` from the original `index.html` is now an isolated functional component:

| Original Section | React Component |
|---|---|
| `<header>` | `Header.jsx` |
| `#home` (hero) | `Hero.jsx` |
| `.tour-search` | `TourSearch.jsx` |
| `#destination` | `Destinations.jsx` |
| `#package` | `Packages.jsx` |
| `#gallery` | `Gallery.jsx` |
| `#contact` (cta) | `CTA.jsx` |
| `<footer>` | `Footer.jsx` |
| `#bookingModal` | `BookingModal.jsx` |
| `.go-top` | `GoTop.jsx` |

### 2. Static data extracted (`src/data/index.js`)

All hardcoded destination cards, package cards, and gallery images were moved to a central `data/index.js` file as JavaScript arrays. Components map over this data instead of duplicating HTML.

**Before:**
```html
<li><div class="popular-card">...</div></li>
<li><div class="popular-card">...</div></li>
<!-- repeated 6 times -->
```

**After:**
```jsx
{destinations.map((dest) => (
  <li key={dest.id}><PopularCard dest={dest} /></li>
))}
```

### 3. Redux store replacing DOM mutations

**Before (`script.js`):**
```js
navbar.classList.toggle('active');
overlay.classList.toggle('active');
```

**After (`uiSlice.js` + `Header.jsx`):**
```js
// slice
toggleNavbar(state) { state.navbarOpen = !state.navbarOpen; }

// component
dispatch(toggleNavbar())
// class applied via: className={`navbar${navbarOpen ? ' active' : ''}`}
```

#### Store slices

**`uiSlice`** manages:
- `navbarOpen` — mobile menu open/close
- `headerSticky` — header gets `.active` class after 200px scroll
- `goTopVisible` — go-to-top button visibility
- `destinationsExpanded` — "More Destinations" toggle

**`bookingSlice`** manages:
- `modalOpen` — dialog visibility
- `selectedPackage` — package title shown in modal header
- `bookingSuccess` — switches form to success message

### 4. Custom hooks replacing event listeners

**`useScrollSpy`** — replaces the `window.scroll` event listener that toggled `.active` on the header and go-top button. Now dispatches to Redux.

**`useTypewriter`** — replaces the recursive `setTimeout` typewriter function. Returns the current display text as state, used in `Hero.jsx`.

**`useBookingModal`** — encapsulates:
- `Escape` key listener to close modal
- `document.body.overflow` side effect for scroll locking when modal is open

### 5. Controlled forms replacing native form reset

**Before:** `bookingForm.reset()` and `bookingForm.style.display = 'none'` via direct DOM.

**After:** React state (`useState`) drives all form fields. Success state triggers a conditional render switching from the form to the success message. Redux handles close-after-timeout.

### 6. React Router added

`BrowserRouter` wraps the app in `App.js`. Currently a single `/` route renders `Home.jsx`. The router is ready for additional pages (About, Package Details, etc.) without any structural refactoring.

```jsx
<Routes>
  <Route path="/" element={<Home />} />
  {/* Future: <Route path="/packages/:id" element={<PackageDetail />} /> */}
</Routes>
```

### 7. CSS delivery

The original `style.css` is preserved without changes to class names, so all visual styling is identical. Because the CSS references background images with absolute paths like `/images/...`, the file is served from the `public/` directory and linked via `<link>` in `public/index.html` rather than imported into a JS module.

---

## Dependencies Added

| Package | Purpose |
|---|---|
| `react-router-dom` | Client-side routing (`BrowserRouter`, `Routes`, `Route`) |
| `@reduxjs/toolkit` | Redux store, `createSlice`, `configureStore` |
| `react-redux` | `Provider`, `useSelector`, `useDispatch` hooks |

---

## What Did Not Change

- All CSS class names are identical to the original
- All section IDs (`#home`, `#destination`, `#package`, `#gallery`, `#contact`) are preserved for anchor links
- Ionicons web component tags (`<ion-icon>`) work unchanged in JSX
- Visual appearance, layout, and animations are pixel-identical

---

## Running the Project

```bash
npm install
npm start       # development server at http://localhost:3000
npm run build   # production build
```
