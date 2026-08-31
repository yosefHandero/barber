# Fresh Cut Sites — Barbers of Stanley Station (concept preview)

A premium, mobile-first, zero-dependency static website for **Barbers of
Stanley Station** — a real, family-owned barbershop at 7693 W 151st St,
Overland Park, KS. This is an **unofficial concept preview** (NOINDEX,
one-page, phone-first: primary conversion is a call to (913) 499-1400).
There is **no online booking** and none is implied.

## HOW TO EDIT THIS SITE
Everything a visitor can read or click is centralized in **one file**:

1. **Edit `www/js/config.js`** — the single source of truth. Business
   name/phone/address/socials, hero, trust strip, services, why-us cards,
   About, reviews callout, hours, FAQ, and final CTA all come from here.
   Pages are just shells that `js/app.js` fills at load time.
2. **Images live in `www/images/`** — `hero.jpg`/`hero.webp` (hero) and
   `about_background.jpg`/`about_background.webp` (full-bleed About cover).
   These are the owner's two real-shop photos. (The 4 fictional `style-*`
   gallery placeholders were removed.) Keep new images compressed (JPEG
   q≈80) and provide the matching `.webp` twin.
3. **Hours** — change `hours[]` (rows) and `hoursNote` (line under the
   table). Hours are unverified and honestly shown as "Call for current
   hours".
4. **Services** — change `services[]` (name + description). Prices stay
   `null` until verified; a null price renders **no price text** at all.
5. **Reviews / socials** — set `business.facebook` and `business.yelp` to
   the real page URLs, and edit the `reviews` callout (a plain, honest
   "Read reviews on Yelp" link — no stars, no rating, no pulled quotes).
6. **Phone / address** — change `business.*`. These are also mirrored as
   static fallbacks in `index.html` (the tel: and Get Directions hrefs), so
   keep both in the same place. Get Directions is a real Google Maps URL,
   inlined directly into every anchor (works even with JS off).
7. **Run** — `bun run publish` from the repo root (serves `./www` on
   port 3000). Nothing you edit is live until a publish builds & swaps.
8. **Build / test** — `bun run build` copies `www/` to `dist/`;
   `go-live.sh` deploys the same static bundle to Vercel (only with owner
   approval — this preview is **not** deployed).

Keep unverified fields `null` / omitted (hours, prices, barber names, Google
rating, founding year). Stay NOINDEX. No frameworks, no dependencies, no
build step for `www/`.

## Stack
Plain HTML + CSS + JavaScript. No framework, no node_modules, no external
image or map embeds. Served by a small Bun static server on port 3000.

```
www/
  index.html        landing page (shells only — content comes from config)
  css/styles.css    all styles; colors are CSS vars set from config at runtime
  js/config.js      ★ THE CONFIG — every piece of replaceable content
  js/app.js         renders the landing page from config
  js/demo-banner.js site-wide "unofficial concept preview" banner
  images/           the owner's two real-shop photos (hero + about_background)
  favicon.svg
serve.ts            static server (port 3000, MIME types)
publish.sh          `bun run publish` → (re)starts the server, waits for 200
build-vercel.sh     static Vercel Build Output bundle (used by go-live.sh)
```

## Page flow
NAV → HERO → TRUST STRIP → SERVICES → WHY LOCALS → ABOUT (full-bleed) →
REVIEWS (Yelp callout) → HOURS + LOCATION → FAQ → CTA → FOOTER.
Sticky mobile dock = one Call to Schedule + one Get Directions.

## Content integrity
Only verified facts are asserted (name, address, phone, locally/family-owned,
men's & boys' haircuts, beard trims, appointment-oriented). Unverified items
(hours, prices, barber names, Google rating, founding year) stay honest
placeholders or are omitted. No invented prices, hours, reviews, or claims.
Image rights for the two real-shop photos are on record in `IMAGE-RIGHTS.md`.
The concept preview must never be passed off as the shop's official site.
