# দোকান — Bangla e-commerce template

A complete online store for Bangladeshi businesses, written entirely in Bangla, with **cash on delivery only** checkout and an admin panel where merchants manage products, orders and branding. It has no niche or brand built in: rename it, recolour it and swap the products from the admin panel to resell it to any business.

No dependencies and no build step. Needs only Node.js 18+.

```
node server.js
```

- Store: http://localhost:5189
- Admin: http://localhost:5189/admin (default password `admin123`; the dashboard warns until it is changed)

Set `PORT`, `ADMIN_PASSWORD` (first run only) or `DATA_DIR` as environment variables if needed.

## Storefront

US-style, editorial layout with motion throughout:

- Scrolling announcement bar, glassy sticky header that hides on scroll, scroll progress bar
- Hero with word-by-word headline reveal, parallax photo collage, floating badges, spinning text badge, count-up stats
- Trust strip, bento category grid with cursor spotlight, product tabs with a sliding indicator
- Product cards with hover image swap, quick add, wishlist heart and a fly-to-cart animation
- Offer banner with live countdown, 3-step "how COD works", two-row review marquee, FAQ accordion
- Product page: gallery with hover zoom, size/colour options, stock urgency, sticky mobile buy bar, related products
- Slide-out cart with free-delivery progress bar, live search overlay (press `/`), wishlist page
- Checkout: name, phone (Bangla or English digits), all 64 districts, address; delivery charge by district (inside/outside Dhaka) and free-delivery threshold; COD only
- Order success page with confetti and status timeline; order tracking by order number + phone
- Prices and numbers in Bangla digits (৳১,২৫০), lakh grouping, mobile-first, respects reduced-motion

## Admin panel

- **Dashboard**: delivered revenue, pipeline, today's orders, 7-day sales chart, status breakdown, best sellers, low-stock alerts
- **Orders**: filter by status, search by name/phone/number, detail drawer with status steps, call/WhatsApp buttons, internal notes, printable invoice, CSV export for courier upload. Cancelling an order puts its stock back.
- **Products**: add/edit with drag-and-drop image upload (resized in the browser), image ordering, compare-at price, stock, badge, featured, show/hide, size/colour options, live card preview
- **Categories**: add, rename, reorder (first five show on the home page), upload images
- **Settings**: store name, logo, brand colour, hero text and images, offer banner and end time, announcements, delivery charges, contact and social links, reviews, FAQ, password

## Re-skinning for a new business

1. Settings → Brand: name, logo, colour.
2. Settings → Hero / Offer / Announcements: text and photos.
3. Categories: replace the five demo categories.
4. Products: delete the demo products and add the merchant's own.
5. Settings → Reviews: **replace the demo reviews with real customer reviews** before going live.

## Data

Everything lives in `data/db.json` and uploaded images in `data/uploads/` (both git-ignored). The file is created from `lib/seed.js` on first run; delete it to reset the demo. Back up the `data/` folder to back up a store.

Demo photos are loaded from Unsplash; merchants' own uploads are stored locally.

## Deploying

Any host that runs Node works (VPS, Railway, Render, cPanel Node app). Run `node server.js` behind HTTPS and keep `data/` on persistent storage. One copy of the app per merchant.

## Files

- `server.js`: HTTP server, JSON API, admin auth, static files
- `lib/db.js`, `lib/seed.js`: JSON datastore and demo content
- `public/index.html`, `public/css/store.css`, `public/js/store.js`: storefront
- `public/admin/`: admin panel
