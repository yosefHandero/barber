# Your site (updated for the master barbershop template)

This folder now contains the **Open Chair Web master barbershop site** — a
premium, mobile-first static website for a *fictional* barbershop ("The Copper
Comb Barber Co."), served on **port 3000** (the team's one public surface).

**Stack:** plain HTML/CSS/JS, zero dependencies, no build step. A small Bun
static server (`serve.ts`) serves `www/` on 0.0.0.0:3000.

**Read `README.md` first** — it explains the layout, how to publish
(`bun run publish`), and how to customize the site for a real barbershop
(everything lives in `www/js/config.js`).

Key files:

```
www/js/config.js   # ★ single source of truth for ALL content (name, colors,
                   #   services, prices, barbers, reviews, hours, address,
                   #   phone, socials, booking)
www/index.html     # landing page shell
www/book.html      # demo booking page
serve.ts           # static server (port 3000, /book -> book.html)
publish.sh         # `bun run publish` — (re)starts the server
go-live.sh         # deploy to Vercel (static bundle via build-vercel.sh)
```

The published preview is at
https://b43e78b283f10f8a1c62e1dc43680dba.ctonew.app (port 3000). Server log:
`.run/server.log`. The old TanStack/React app was replaced in Phase 1; the
database helper no longer applies to this static site.
