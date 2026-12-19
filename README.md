# SOLE SOCIETY — Quickeee Engineering Assignment

A responsive, frontend-only sneaker storefront built with React and Vite for Quickeee's five-screen shopping-flow assignment. The experience covers browsing, product details, bag management, coupon discovery, mock checkout, and order confirmation.

## Stack

- React 18 + Vite
- JavaScript (ES modules)
- Custom responsive CSS
- Lucide React icons
- Browser `localStorage` for bag, wishlist, coupon, theme, addresses and last-used payment method
- Local JSON product and coupon data; no backend and no real payment gateway

## Run locally

Prerequisite: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Create and preview a production build with:

```bash
npm run build
npm run preview
```

## The five required screens

1. **Product listing** — 30 sneaker products across Nike, Adidas, New Balance, Puma, Asics, Converse and Vans; image, brand, name, Indian-formatted price, MRP and discount; search; category filters; price ascending/descending and discount sorting; 8 products per page with Previous/Next and numbered pagination; size selection; quick add; product detail; wishlist; loading skeleton and empty search state.
2. **Bag** — product image/details, UK size selector, quantity stepper, remove with undo, move to wishlist, empty state, free-delivery progress, applied-coupon removal and a complete price breakdown (total MRP, product discount, subtotal, coupon discount, delivery and payable amount).
3. **Coupons** — five flat/percentage coupons, expiry and minimum-spend checks, available/unavailable sections with unlock amount, manual code entry and validation, dynamic best-offer highlight, copy-code action, expandable terms, and one active coupon at a time.
4. **Checkout** — editable/add-new mock address with validation; UPI with Google Pay/PhonePe/Paytm selection and UPI ID validation; card number grouping, Luhn validation, Visa/Mastercard/RuPay detection, future expiry and CVV/name validation; net-banking quick picks and full list; COD only below ₹5,000; masked demo saved card; delivery-slot picker; remembered payment method; sticky order summary; amount-specific Pay button and simulated processing.
5. **Success** — animated confirmation, order ID, paid amount, method, date/time, delivery estimate and preference, item summary, print/save receipt, share order and Continue Shopping reset.

## Demo paths

- **UPI success:** choose any UPI app and enter a valid-looking ID, e.g. `sameer@okaxis`.
- **UPI failure/retry:** enter `fail@upi`. The app shows a retryable error, leaves the bag intact and keeps Pay available so you can correct the ID and retry.
- **Card:** use the **USE DEMO SAVED VISA** button. It fills test-only card data (`4242 4242 4242 4242`); do not enter real card details.
- **COD:** available only when the final payable amount is below ₹5,000.
- **Coupons:** add products to the bag, open Offers, then apply a listed coupon or enter a code manually. For a quick manual test, try `WELCOME200`, `KICKS15`, `FRESH500`, `MOVE10` or `STREET100` once the minimum order is met.

All payment methods are simulated in the browser. No real payment gateway is called and no payment credentials are sent to a server. Cart, wishlist, active coupon, saved addresses, selected address and last-used payment method are persisted in localStorage. Product and coupon pricing is mock data and must be revalidated server-side in a production commerce app.

## Design direction and trade-offs

SOLE SOCIETY is an editorial sneaker boutique rather than a generic admin dashboard: warm paper tones, charcoal typography, orange accents, oversized Space Grotesk headlines, image-led product cards and restrained motion. A persistent dark theme is also available from the header. The catalogue and bag are expressive; checkout becomes quieter and more utilitarian to support trust and readability.

The app intentionally uses local mock data and browser state because the brief prohibits a backend. Address and payment flows are demonstrations only. Product imagery is served from Unsplash and requires an internet connection. Mock addresses can be added, edited and selected; they are stored only in this browser and are not connected to a real address book. Inventory, tax, server-authoritative prices, fraud checks, authentication, real order persistence and payment-provider integration are out of scope.

## Accessibility and responsive behaviour

- Responsive layouts target small mobile screens through desktop widths.
- Light/dark theme toggle; the selected theme is saved in localStorage and restored on refresh.
- Catalogue pagination resets to the first page when search, category or sort changes.
- Interactive elements are buttons or labelled form controls; payment controls expose selected states.
- Keyboard focus is visible and inputs have labels or accessible names.
- Loading, empty, validation, processing, failure and success states are provided.
- The footer includes **Made with ❤️ by Md Sameer**.

## Before submitting

1. Run `npm install`, `npm run build`, and test the full flow locally at mobile and desktop widths.
2. Test totals at both sides of the ₹999 free-delivery threshold, coupon minimums/expiry, COD at ₹4,999 and ₹5,000, invalid address/payment fields, UPI failure/retry, and refresh persistence.
3. Push the project to a **public GitHub repository**. Make meaningful commits as you implement and test each feature; do not squash everything into one unexplained commit.
4. Deploy the Vite app to Vercel or Netlify. Build command: `npm run build`; output directory: `dist`.
5. Capture all five screens, ideally at phone and desktop widths, and record a 1–2 minute screen walkthrough from listing through success.
6. Include the public repository URL, live URL, screenshots and video link when replying to Quickeee.

Suggested commit sequence (use as a guide for your actual work, not as a claim that these commits already exist):

```bash
git add . && git commit -m "chore: scaffold React and Vite storefront"
git add . && git commit -m "feat: build catalogue, filters and product details"
git add . && git commit -m "feat: add persistent bag and wishlist"
git add . && git commit -m "feat: implement coupon eligibility and best offer"
git add . && git commit -m "feat: validate checkout and mock payment methods"
git add . && git commit -m "feat: add order confirmation and receipt actions"
git add . && git commit -m "docs: document setup and assignment decisions"
```

## Premium visual update

The catalogue now uses a more editorial sneaker-store type system (Barlow Condensed display headlines, Manrope product/UI text and Space Mono labels), warmer premium neutrals and a restrained burnt-orange accent. Product imagery has a larger, smoother hover zoom with a subtle shadow/lift treatment; keyboard focus receives the same image emphasis. Reduced-motion preferences are respected.

### Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.
