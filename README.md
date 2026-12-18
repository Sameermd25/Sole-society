# SOLE SOCIETY — Quickeee Engineering Assignment

A responsive, frontend-only sneaker shopping experience built for the Quickeee five-screen engineering assignment.

## Stack

- React 18 + Vite
- JavaScript (ES modules)
- CSS (custom responsive design system)
- Lucide React icons
- Browser localStorage for cart persistence
- Mock product/coupon data; no backend or real payment gateway

## Run locally

Prerequisite: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Five-screen flow

1. **Product listing** — 12 products, search, category filters, price/discount sorting, size selection, wishlist and live bag count.
2. **Bag** — quantity controls, size changes, remove/undo, coupon entry point, MRP/product savings/coupon/delivery/payable breakdown.
3. **Coupons** — five flat/percentage offers, minimum order eligibility, available/unavailable states, manual code validation and one active coupon.
4. **Checkout** — editable mock address, UPI/card/net banking/COD, validation, disabled-until-valid Pay button, processing state and double-submit protection.
5. **Success** — mock order ID, amount, payment method, date/time, item summary, estimated delivery and Continue Shopping reset.

## Demo details

- UPI: enter any valid-looking ID such as `sameer@okaxis`.
- Failure path: enter `fail@upi` and press Pay to see the retryable failure toast.
- Card: use any 16 digits, a future-looking `MM/YY`, 3–4 digit CVV and a name. Do not enter real card details.
- COD: enabled only when the final payable amount is below ₹5,000.
- All payment methods are simulated in the browser. No card, UPI or banking details are transmitted or stored.
- The cart is persisted in localStorage under `sole-society-bag`.

## Design direction

SOLE SOCIETY is an editorial sneaker boutique: warm paper tones, charcoal typography, sharp orange accents, oversized Space Grotesk headlines and restrained motion. The product catalogue uses a high-contrast editorial hero and image-led cards; checkout intentionally becomes calmer and more utilitarian to build trust.

## Trade-offs and next steps

- Product imagery is loaded from Unsplash URLs and therefore requires an internet connection.
- The saved address is a local mock address and is editable only in the current session.
- Wishlist state is session-only; bag state persists through refresh.
- A production version would add inventory checks, server-side pricing/coupon validation, authenticated customer addresses, order persistence, payment-provider integration, analytics and automated tests. Those are intentionally out of scope because this assignment specifies no backend and mocked payments.

## Accessibility and responsive behaviour

- Semantic buttons, labels and form controls with accessible names.
- Visible keyboard focus styles.
- Responsive layouts for narrow mobile screens through desktop.
- Reduced-motion preference respected.
- Product images have descriptive alt text.

## Suggested Git history

Make incremental commits as you work rather than one final dump, for example:

```bash
git init
git add .
git commit -m "chore: scaffold React and Vite storefront"
git add .
git commit -m "feat: build product catalogue and filtering"
git add .
git commit -m "feat: add persistent bag and price breakdown"
git add .
git commit -m "feat: implement coupons and eligibility"
git add .
git commit -m "feat: add checkout validation and mock payment"
git add .
git commit -m "feat: add order confirmation and responsive polish"
```

## Deployment

Import the public GitHub repository into Vercel. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
