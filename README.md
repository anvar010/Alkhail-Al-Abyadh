# Alkhail Al Abyadh Documents Clearing — Next.js

Premium website for **ALKHAIL AL ABYADH DOCUMENTS CLEARING L.L.C** — UAE Tourist Visa & Emirates ID services. Built with Next.js 14 (App Router).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Routes
- `/` — Home (hero, services, process, why-us, about, testimonials, FAQ, contact)
- `/checkout` — 4-step application & payment (Service → Details → Documents → Payment → Confirmation)

## Structure
- `app/layout.js` — root layout, fonts, global metadata
- `app/page.js` → `components/SiteHome.js` — home page
- `app/checkout/page.js` → `components/CheckoutApp.js` — checkout
- `app/globals.css` — home styles · `app/checkout/checkout.css` — checkout styles
- `lib/*` — page markup + init scripts
- `public/assets/` — logo + Dubai DET licence badge

## Notes
- Tourist-visa prices mirror the Amer247 catalogue. Emirates ID prices are estimates — update in `lib/checkoutMarkup.js` / `lib/initCheckout.js` (`PLANS` object).
- Payment is a front-end demo. Connect a gateway (Telr, PayTabs, Network International, or Stripe) with a backend route to take live card payments.
- Update the business email (`ramya.autospare@gmail.com`) across the markup files when confirmed.
# Alkhail-Al-Abyadh
