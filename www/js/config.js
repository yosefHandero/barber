/* =====================================================================
   BARBERS OF STANLEY STATION — MASTER SITE CONFIG (SINGLE SOURCE OF TRUTH)
   ---------------------------------------------------------------------
   ONE FILE TO EDIT. EVERYTHING a visitor can read or click — business
   name, tagline, photos, services, hours, address, phone, socials —
   comes from this object. The pages are just shells; at load time
   js/app.js renders them from `window.siteConfig`.

   ---------------------------------------------------------------------
   STATUS: UNOFFICIAL CONCEPT PREVIEW for a real, family-owned
   barbershop in Overland Park, KS. Business facts below were verified
   from the owner and public directory sources (Bing Maps / Yelp / the
   shop's own listing card). Nothing unverified is asserted as fact —
   unconfirmed fields stay null/omitted. This site is NOINDEX (concept
   preview) and must stay that way.
   ---------------------------------------------------------------------
   PRIORITY CONVERSION = PHONE SCHEDULING.
   Primary CTA: "Call to Schedule"  |  Secondary CTA: "Get Directions".
   There is NO online booking on this site and none is implied.
   --------------------------------------------------------------------- */

window.siteConfig = {
  /* One small demo disclaimer, shown once at the very bottom of the
     footer. Kept because this is an unofficial concept preview that must
     not be mistaken for the shop's real site. */
  disclaimer:
    "Unofficial concept preview — some content is placeholder and pending confirmation. Contact the shop directly for accurate details.",

  /* Site-wide demo banner: a slim top bar shown when `enabled` is true. */
  demo: {
    enabled: true,
    banner: "Unofficial concept preview — Barbers of Stanley Station.",
  },

  /* Browser title, search description, social-share title/description/image.
     (No schema / JSON-LD — this must never look like the official site.) */
  meta: {
    title:
      "Barbers of Stanley Station — Overland Park, KS | Family Barbershop for Men & Boys",
    description:
      "Family-owned, locally run barbershop in Overland Park, Kansas for men's, boys', and beard grooming. Call (913) 499-1400 to schedule an appointment.",
    ogTitle: "Barbers of Stanley Station — Overland Park, KS",
    ogDescription:
      "Family-owned barbershop for men and boys in Overland Park. Call (913) 499-1400 to schedule.",
    ogImage: "/images/hero.jpg",
  },

  /* -----------------------------------------------------------------
     BUSINESS — real, owner-verified contact details.
     ----------------------------------------------------------------- */
  business: {
    name: "Barbers of Stanley Station",
    legalName: "Barbers of Stanley Station",
    tagline: "Family-owned barbershop in Overland Park, serving men and boys.",
    founded: null, // no verified founding year — do not display "Est. XXXX"

    phone: "(913) 499-1400",
    phoneHref: "tel:+19134991400",

    email: "", // no verified public email

    address: {
      street: "7693 W 151st St",
      city: "Overland Park",
      state: "KS",
      zip: "66223",
    },
    /* "Get directions" — Google Maps to the shop (also inlined statically
       into every Get Directions anchor in index.html so it works without JS). */
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=Barbers+of+Stanley+Station,+7693+W+151st+St,+Overland+Park,+KS+66223",

    /* Verified social pages. */
    facebook:
      "https://www.facebook.com/p/Barbers-of-Stanley-Station-100054471160428/",
    yelp: "https://www.yelp.com/biz/barbers-of-stanley-station-overland-park",
  },

  /* -----------------------------------------------------------------
     THEME — color system (owned by Agent 2), derived from the owner's
     two real-shop photos. Light/dark combos verified to meet WCAG AA.
     ----------------------------------------------------------------- */
  theme: {
    colors: {
      ink: "#1C1813",
      inkDeep: "#120F0B",
      paper: "#F4EFE5",
      cream: "#FAF6EF",
      brass: "#9E7A4F",
      brassLight: "#C2A06B",
      brassText: "#7A5A30",
      oxblood: "#1F5DA0", // cape-blue accent (name kept for the CSS contract)
      stone: "#6B6256",
      sand: "#C0B5A0",
      line: "#E4DCCB",
    },
  },

  /* -----------------------------------------------------------------
     HERO — top of the landing page.
     ----------------------------------------------------------------- */
  hero: {
    title: "Neighborhood Barbershop",
    subtitle:
      "Locally owned and ready when you are — the easy way to get in the chair is a quick call.",
    eyebrow: "Overland Park, Kansas",
    image: "/images/hero.jpg",
    imageAlt:
      "Inside Barbers of Stanley Station, a family-owned barbershop in Overland Park, Kansas.",
    /* Small verified trust line under the hero. */
    trustLine: "Family-owned · serving men & boys of all ages",
  },

  /* -----------------------------------------------------------------
     TRUST STRIP — 4 compact verified facts (NO "walk-ins" wording).
     ----------------------------------------------------------------- */
  trust: [
    { icon: "family", title: "Family-Owned", text: "A locally owned shop" },
    { icon: "menboys", title: "Men & Boys", text: "Haircuts for all ages" },
    { icon: "beard", title: "Beard Trims", text: "Classic grooming finish" },
    { icon: "phone", title: "Appointments First", text: "The easy route is a quick call" },
  ],

  /* -----------------------------------------------------------------
     SERVICES — the 3 VERIFIED categories only. No invented prices
     (price stays null → NO price shown), no invented durations.
     ----------------------------------------------------------------- */
  services: [
    {
      id: "mens-haircut",
      name: "Men's Haircuts",
      price: null,
      duration: "",
      description:
        "Classic cuts for men — clippers, scissors, and a clean finish.",
    },
    {
      id: "boys-haircut",
      name: "Boys' Haircuts",
      price: null,
      duration: "",
      description:
        "Cutting boys' hair of all ages, from little ones up to teens.",
    },
    {
      id: "beard-trim",
      name: "Beard Trims",
      price: null,
      duration: "",
      description: "Beard shaping and clean-ups to finish the look.",
    },
  ],
  /* (servicesNote removed — no pricing disclaimers anywhere on the site.) */

  /* -----------------------------------------------------------------
     WHY LOCALS COME HERE — replaces the old empty barbers + gallery.
     Honest, verified-only copy. No founding year, no walk-ins claim.
     ----------------------------------------------------------------- */
  why: {
    eyebrow: "Why us",
    title: "Why locals come here",
    lede:
      "It's the kind of neighborhood hangout where calling ahead gets you in, and the person cutting your hair knows you from last time. Men's and boys' cuts, a beard trim when you want it, straight talk, and zero fuss.",
    cards: [
      {
        icon: "regular",
        title: "A regular's shop, not a ticket counter",
        text: "A locally owned neighborhood shop where you get to know the people cutting your hair.",
      },
      {
        icon: "classic",
        title: "Classic cuts that stay sharp",
        text: "Men's and boys' haircuts, clippers or scissors, finished clean every time.",
      },
      {
        icon: "warm",
        title: "A chair that's always warm",
        text: "A quick call gets you on the books — the dependable, no-fuss route into the chair.",
      },
    ],
  },

  /* -----------------------------------------------------------------
     HAIRSTYLES — showcase gallery (image + name only, no captions).
     The four images are AI-generated originals, documented in
     tools/generated/GENERATION-RECORD.md (license-to-use). The .webp
     twin is auto-derived from each .jpg by the renderer.
     ----------------------------------------------------------------- */
  hairstyles: {
    eyebrow: "Hairstyles",
    title: "Popular men's cuts",
    lede: "",
    items: [
      {
        id: "buzz",
        name: "Buzz Cut",
        image: "/images/style-buzz.jpg",
        imageAlt:
          "A clean buzz cut on an adult male client, photographed in warm barbershop light.",
      },
      {
        id: "high-tight",
        name: "High & Tight",
        image: "/images/style-high-tight.jpg",
        imageAlt:
          "A high and tight haircut with closely tapered sides and a short top, on an adult male client in warm barbershop light.",
      },
      {
        id: "caesar",
        name: "Caesar Cut",
        image: "/images/style-caesar.jpg",
        imageAlt:
          "A Caesar cut with short fringe even across the forehead, on an adult male client in warm barbershop light.",
      },
      {
        id: "pompadour",
        name: "Pompadour",
        image: "/images/style-pompadour.jpg",
        imageAlt:
          "A classic pompadour with tall swept-back volume, on an adult male client in warm barbershop light.",
      },
    ],
  },

  /* -----------------------------------------------------------------
     ABOUT / STORY — verified, warm, no invented names/years.
     ----------------------------------------------------------------- */
  about: {
    eyebrow: "About the shop",
    title: "A family-owned neighborhood barbershop",
    paragraphs: [
      "Barbers of Stanley Station is a locally owned barbershop at 7693 W 151st St in Overland Park. It's a family-owned shop built on men's and boys' haircuts of all ages — the kind of place where you're a regular, not a ticket number, and where the shop says it's been part of the community for years.",
      "Scheduling is by phone, and a quick call is the most reliable way to get into the chair.",
    ],
    points: [
      "Family-owned and operated",
      "Serving men and boys of all ages",
      "Beard trims available",
      "Appointment-oriented — call to schedule",
    ],
    image: "/images/about_background.jpg",
    imageAlt: "Inside Barbers of Stanley Station, Overland Park, Kansas.",
  },

  /* -----------------------------------------------------------------
     REVIEWS — honest Yelp callout. No star graphic, no rating, no
     pulled quote (this shop's Yelp reviews are mixed and the widget is
     behind bot protection — a plain, truthful outbound link is correct).
     ----------------------------------------------------------------- */
  reviews: {
    eyebrow: "Reviews",
    heading: "See what customers are saying",
    lede:
      "A family-owned, locally run barbershop in Overland Park. For the full, current picture of customer experiences, head to the shop's own Yelp page.",
    linkLabel: "Read reviews on Yelp",
    url: "https://www.yelp.com/biz/barbers-of-stanley-station-overland-park",
    attribution: "Reviews on Yelp",
  },

  /* -----------------------------------------------------------------
     HOURS — UNVERIFIED. Shown as "call for current hours"; nothing
     invented. Shown once, in the Hours + Location section.
     ----------------------------------------------------------------- */
  hours: [{ days: "Hours", hours: "Call for current hours", closed: false }],
  hoursNote: "Hours vary — call for current hours.",

  /* -----------------------------------------------------------------
     FAQ — verified answers only, phone-first.
     ----------------------------------------------------------------- */
  faq: [
    {
      q: "How do I schedule a haircut?",
      a: "Give us a call at (913) 499-1400 — that's the quickest, most reliable way to get on the books.",
    },
    {
      q: "Do I need an appointment?",
      a: "The shop is appointment-oriented — calling ahead is the dependable way to get a chair. Call (913) 499-1400.",
    },
    {
      q: "Do you cut boys' hair?",
      a: "Yes — we're a locally owned barbershop serving men and boys' haircuts of all ages. Call us to get your son set up.",
    },
    {
      q: "Do you offer beard shaping?",
      a: "Yes — beard trims and shaping are part of what the shop does. Ask about it when you call.",
    },
    {
      q: "Where are you located?",
      a: "We're at 7693 W 151st St in Overland Park, KS 66223 — use the Get Directions button for the exact spot.",
    },
    {
      q: "What are your hours?",
      a: "Hours vary — call the shop at (913) 499-1400 for current hours.",
    },
  ],

  /* -----------------------------------------------------------------
     FINAL CTA — phone-first close.
     ----------------------------------------------------------------- */
  cta: {
    title: "Ready for a fresh cut?",
    text: "A quick call gets you on the books.",
    buttonLabel: "Call to Schedule",
  },

  footer: {
    blurb:
      "Family-owned barbershop in Overland Park, Kansas, serving men and boys. Call (913) 499-1400 to schedule.",
    navTitle: "Explore",
    contactTitle: "Find us",
  },
};
