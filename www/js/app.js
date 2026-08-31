/* =====================================================================
   BARBERS OF STANLEY STATION — page renderer & interactions
   ---------------------------------------------------------------------
   Reads window.siteConfig (js/config.js) and fills the page shells in
   index.html. Every string, price, photo path, link and color on the
   page comes from that one config file — edit config.js, not this file.

   Phone-first: primary CTA is always a plain tel: anchor (one tap to
   dial). Get Directions is a real Google Maps URL, inlined statically
   in the HTML and also mirrored from config here.

   Images: /images/*.jpg are the fallback; /images/*.webp are served to
   browsers that support it via <picture>. Config only names the .jpg.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.siteConfig;
  if (!C) {
    console.error("siteConfig missing — did js/config.js load first?");
    return;
  }
  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var REDUCED =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Theme colors → CSS custom properties ---------- */
  var colors = C.theme.colors;
  var root = document.documentElement;
  root.style.setProperty("--c-ink", colors.ink);
  root.style.setProperty("--c-ink-deep", colors.inkDeep);
  root.style.setProperty("--c-paper", colors.paper);
  root.style.setProperty("--c-cream", colors.cream);
  root.style.setProperty("--c-brass", colors.brass);
  root.style.setProperty("--c-brass-light", colors.brassLight);
  root.style.setProperty("--c-brass-text", colors.brassText || "#8a6534");
  root.style.setProperty("--c-oxblood", colors.oxblood);
  root.style.setProperty("--c-stone", colors.stone);
  root.style.setProperty("--c-sand", colors.sand);
  root.style.setProperty("--c-line", colors.line);

  /* ---------- 2. Document head ---------- */
  document.title = C.meta.title;
  $$('meta[name="description"]').forEach(function (m) {
    m.setAttribute("content", C.meta.description);
  });
  var ogTitle = $('meta[property="og:title"]');
  if (ogTitle)
    ogTitle.setAttribute("content", C.meta.ogTitle || C.business.name + " — Overland Park, KS");
  var ogDesc = $('meta[property="og:description"]');
  if (ogDesc)
    ogDesc.setAttribute("content", C.meta.ogDescription || C.business.tagline);
  var ogImage = $('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute("content", C.meta.ogImage);

  /* ---------- 3. Simple text fills (data-text="path.to.key") ---------- */
  var getPath = function (path) {
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? acc : acc[key];
    }, C);
  };
  $$("[data-text]").forEach(function (el) {
    var val = getPath(el.getAttribute("data-text"));
    if (typeof val === "string" || typeof val === "number") el.textContent = val;
  });

  /* ---------- 4. Alt text (data-alt) ---------- */
  $$("[data-alt]").forEach(function (el) {
    var val = getPath(el.getAttribute("data-alt"));
    if (typeof val === "string") el.setAttribute("alt", val);
  });

  /* ---------- 5. <picture> builder: webp twin + jpg fallback ---------- */
  var picture = function (jpgSrc, alt, cls, lazy) {
    var pic = document.createElement("picture");
    var src = document.createElement("source");
    src.setAttribute("type", "image/webp");
    src.setAttribute("srcset", jpgSrc.replace(/\.jpg$/, ".webp"));
    var img = document.createElement("img");
    img.src = jpgSrc;
    img.alt = alt || "";
    if (cls) img.className = cls;
    if (lazy) img.loading = "lazy";
    pic.appendChild(src);
    pic.appendChild(img);
    return pic;
  };

  /* ---------- 6. Hero title (accent on the last word) ---------- */
  var heroTitleEl = $("[data-render='hero.title']");
  if (heroTitleEl) {
    heroTitleEl.innerHTML = "";
    var tag = (C.hero && C.hero.title) || C.business.tagline;
    var lastPeriod = tag.lastIndexOf(".");
    var lead = tag.slice(0, lastPeriod >= 0 ? lastPeriod : tag.length);
    var words = lead.split(" ");
    for (var i = 0; i < words.length; i++) {
      var w = document.createElement("span");
      if (i === words.length - 1) {
        w.className = "accent";
        w.style.fontStyle = "italic";
        w.textContent = words[i];
      } else {
        w.textContent = words[i] + " ";
      }
      heroTitleEl.appendChild(w);
    }
  }

  /* ---------- 7. Trust strip (4 compact verified facts) ---------- */
  var trustStrip = $("#trust-strip");
  if (trustStrip && C.trust) {
    C.trust.forEach(function (t) {
      var item = document.createElement("div");
      item.className = "trust-item";
      item.innerHTML =
        '<span class="trust-item__icon" aria-hidden="true">' +
        iconSVG(t.icon) +
        "</span>";
      var body = document.createElement("div");
      body.className = "trust-item__body";
      var b = document.createElement("b");
      b.textContent = t.title;
      var s = document.createElement("span");
      s.textContent = t.text;
      body.appendChild(b);
      body.appendChild(s);
      item.appendChild(body);
      trustStrip.appendChild(item);
    });
  }

  /* ---------- 8. Services (no invented prices) ---------- */
  var servicesList = $("#services-list");
  if (servicesList) {
    C.services.forEach(function (s) {
      var card = document.createElement("article");
      card.className = "service-card";

      var name = document.createElement("h3");
      name.className = "service-card__name";
      name.textContent = s.name;

      var desc = document.createElement("p");
      desc.className = "service-card__desc";
      desc.textContent = s.description;

      var foot = document.createElement("div");
      foot.className = "service-card__foot";
      /* Reveal-first phone CTA: the button never dials — clicking reveals
         the number; the revealed number is the tap-to-call tel: link. */
      var svcReveal = document.createElement("div");
      svcReveal.className = "call-reveal";
      var svcBtn = document.createElement("button");
      svcBtn.className = "call-reveal__btn link-book";
      svcBtn.type = "button";
      svcBtn.setAttribute("aria-expanded", "false");
      svcBtn.setAttribute("aria-controls", "svc-" + s.id);
      svcBtn.textContent = "Call to schedule";
      var svcPop = document.createElement("div");
      svcPop.className = "call-reveal__pop";
      svcPop.id = "svc-" + s.id;
      var svcInner = document.createElement("div");
      svcInner.className = "call-reveal__inner";
      var svcMicro = document.createElement("span");
      svcMicro.className = "call-reveal__micro";
      svcMicro.textContent = "Tap number to call";
      var svcNum = document.createElement("a");
      svcNum.className = "call-reveal__num";
      svcNum.href = C.business.phoneHref;
      svcNum.textContent = C.business.phone;
      svcInner.appendChild(svcMicro);
      svcInner.appendChild(svcNum);
      svcPop.appendChild(svcInner);
      svcReveal.appendChild(svcBtn);
      svcReveal.appendChild(svcPop);
      foot.appendChild(svcReveal);

      card.appendChild(name);
      card.appendChild(desc);
      card.appendChild(foot);
      servicesList.appendChild(card);
    });
  }

  /* ---------- 9. Why locals come here ---------- */
  var whyList = $("#why-list");
  if (whyList && C.why && C.why.cards) {
    C.why.cards.forEach(function (c) {
      var card = document.createElement("article");
      card.className = "why-card";
      card.innerHTML =
        '<span class="why-card__icon" aria-hidden="true">' +
        iconSVG(c.icon) +
        "</span>";
      var h3 = document.createElement("h3");
      h3.textContent = c.title;
      var p = document.createElement("p");
      p.textContent = c.text;
      card.appendChild(h3);
      card.appendChild(p);
      whyList.appendChild(card);
    });
  }

  /* ---------- 9b. About ---------- */
  var aboutParas = $("#about-paragraphs");
  if (aboutParas) {
    C.about.paragraphs.forEach(function (p, i) {
      var el = document.createElement("p");
      if (i === 0) el.className = "lead";
      el.textContent = p;
      aboutParas.appendChild(el);
    });
  }
  var aboutPoints = $("#about-points");
  if (aboutPoints) {
    C.about.points.forEach(function (pt) {
      var li = document.createElement("li");
      var check = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      check.setAttribute("viewBox", "0 0 24 24");
      check.setAttribute("fill", "none");
      check.setAttribute("stroke", "currentColor");
      check.setAttribute("stroke-width", "2");
      check.setAttribute("stroke-linecap", "round");
      check.setAttribute("stroke-linejoin", "round");
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M4 12l5 5L20 6");
      check.appendChild(path);
      var span = document.createElement("span");
      span.textContent = pt;
      li.appendChild(check);
      li.appendChild(span);
      aboutPoints.appendChild(li);
    });
  }

  /* ---------- 9c. Hairstyles (image + name only) ---------- */
  var stylesList = $("#styles-list");
  if (stylesList && C.hairstyles && C.hairstyles.items) {
    C.hairstyles.items.forEach(function (h) {
      var fig = document.createElement("figure");
      fig.className = "style-card";
      var media = document.createElement("div");
      media.className = "style-card__media";
      media.appendChild(picture(h.image, h.imageAlt, "style-card__img", true));
      var cap = document.createElement("figcaption");
      cap.className = "style-card__name";
      cap.textContent = h.name;
      fig.appendChild(media);
      fig.appendChild(cap);
      stylesList.appendChild(fig);
    });
  }

  /* ---------- 10. Hours ---------- */
  var hoursList = $("#hours-list");
  if (hoursList) {
    C.hours.forEach(function (h) {
      var li = document.createElement("li");
      var days = document.createElement("span");
      days.className = "days";
      days.textContent = h.days;
      var dots = document.createElement("span");
      dots.className = "dots";
      dots.setAttribute("aria-hidden", "true");
      var time = document.createElement("span");
      time.className = "time" + (h.closed ? " time--closed" : "");
      time.textContent = h.closed ? "Closed" : h.hours;
      li.appendChild(days);
      li.appendChild(dots);
      li.appendChild(time);
      hoursList.appendChild(li);
    });
  }

  /* ---------- 11. FAQ (native <details> accordion) ---------- */
  var faqList = $("#faq-list");
  if (faqList) {
    C.faq.forEach(function (f) {
      var item = document.createElement("details");
      item.className = "faq-item";

      var summary = document.createElement("summary");
      summary.textContent = f.q;

      var icon = document.createElement("span");
      icon.className = "faq-icon";
      icon.setAttribute("aria-hidden", "true");
      var plus = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      plus.setAttribute("viewBox", "0 0 24 24");
      plus.setAttribute("fill", "none");
      plus.setAttribute("stroke", "currentColor");
      plus.setAttribute("stroke-width", "2.4");
      plus.setAttribute("stroke-linecap", "round");
      var h = document.createElementNS("http://www.w3.org/2000/svg", "path");
      h.setAttribute("d", "M12 5v14M5 12h14");
      plus.appendChild(h);
      icon.appendChild(plus);
      summary.appendChild(icon);

      var answer = document.createElement("div");
      answer.className = "faq-answer";
      var p = document.createElement("p");
      p.textContent = f.a;
      answer.appendChild(p);

      item.appendChild(summary);
      item.appendChild(answer);
      faqList.appendChild(item);
    });
    $$(".faq-item").forEach(function (item) {
      var sEl = item.querySelector("summary");
      var setState = function () {
        if (sEl) sEl.setAttribute("aria-expanded", String(item.open));
      };
      setState();
      item.addEventListener("toggle", setState);
    });
  }

  /* ---------- 12. Dynamic links (maps, social) ----------
     "Call to Schedule" CTAs are plain tel: anchors in the HTML (one tap
     to dial) — no JS wiring needed. Maps/social hrefs are also inlined
     statically in index.html so they work without JS; this mirrors the
     same URLs from config as a safety net. */
  $$("[data-map-link]").forEach(function (el) {
    if (C.business.mapsLink) el.setAttribute("href", C.business.mapsLink);
  });
  $$("[data-facebook-link]").forEach(function (el) {
    if (C.business.facebook) el.setAttribute("href", C.business.facebook);
  });
  $$("[data-yelp-link]").forEach(function (el) {
    if (C.business.yelp) el.setAttribute("href", C.business.yelp);
  });

  /* ---------- 13. Year ---------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- 14. Mobile menu (focus trap + return to #nav-toggle) ---------- */
  var toggle = $("#nav-toggle");
  var close = $("#menu-close");
  var menu = $("#mobile-menu");
  var storedFocus = null;

  var setMenu = function (open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      storedFocus = document.activeElement;
      if (close) close.focus();
    } else {
      /* Return focus to the hamburger that opened the menu. */
      if (storedFocus && storedFocus.focus) storedFocus.focus();
      storedFocus = null;
    }
  };
  if (toggle) toggle.addEventListener("click", function () { setMenu(true); });
  if (close) close.addEventListener("click", function () { setMenu(false); });
  if (menu) {
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    menu.addEventListener("click", function (e) {
      if (e.target === menu) setMenu(false);
    });
    /* Focus trap: while open, Tab/Shift+Tab stay inside the menu. */
    var focusables = function () {
      return $$(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        menu
      );
    };
    menu.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || document.activeElement === menu) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setMenu(false);
      closeAllReveals();
    }
  });

  /* ---------- 14b. Phone reveal (Call to Schedule) ----------
     Delegated, capture-phase listener so dynamically-rendered service
     buttons are covered too. One open at a time; button never dials;
     closes on outside click / ESC / navigation (a revealed tel: tap).
     Disclosure pattern: focus stays on the toggle. */
  var openReveal = null;
  var closeAllReveals = function () {
    if (openReveal) {
      openReveal.classList.remove("is-open");
      var b = openReveal.querySelector(".call-reveal__btn");
      if (b) b.setAttribute("aria-expanded", "false");
      openReveal = null;
    }
  };
  document.addEventListener(
    "click",
    function (e) {
      var btn = e.target.closest
        ? e.target.closest(".call-reveal__btn")
        : null;
      if (btn) {
        e.preventDefault(); // reveal-first: do NOT dial / navigate
        e.stopPropagation();
        var reveal = btn.closest(".call-reveal");
        var isOpen = reveal && reveal.classList.contains("is-open");
        closeAllReveals();
        if (reveal && !isOpen) {
          reveal.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          openReveal = reveal;
        }
        return;
      }
      /* Outside click: if the tap isn't inside an open reveal, close it. */
      if (openReveal && !openReveal.contains(e.target)) closeAllReveals();
    },
    true
  );

  /* ---------- 15. Section-entrance reveals (one-time, motion-aware) ---------- */
  var revealTargets = $(
    ".section-head, .trust-strip, .services-grid, " +
      ".why-grid, .style-grid, .about-cover__inner, .reviews-callout, " +
      ".hours-location, .faq-list, .cta-band > .container"
  );
  if (REDUCED || !("IntersectionObserver" in window)) {
    /* No motion, or no observer: leave everything visible. */
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------- 16. Skip link ---------- */
  var skip = $(".skip-link");
  if (skip) {
    skip.addEventListener("click", function () { skip.remove(); });
  }

  /* ---------- Icon set (small inline SVG helpers) ---------- */
  function iconSVG(key) {
    var paths = {
      family: '<circle cx="8" cy="8" r="3.2"/><circle cx="17.5" cy="9.5" r="2.4"/><path d="M3 20c0-3 2.2-4.5 5-4.5s5 1.5 5 4.5"/><path d="M15.5 15.6c2.2 0 5 1 5 4"/>',
      menboys: '<circle cx="9" cy="7.5" r="3.4"/><path d="M3.5 20c0-3.2 2.4-5 5.5-5s5.5 1.8 5.5 5"/><path d="M16 8.5l4-4"/><path d="M18 12l5-5" transform="translate(-2 0)"/>',
      beard: '<path d="M6 4v6a6 6 0 0 0 12 0V4"/><path d="M6 5h12"/><path d="M9 4l.6 4M12 4v4M15 4l-.6 4"/>',
      phone: '<path d="M5 4h4l1.5 4.5-2.2 1.7a12 12 0 0 0 5.5 5.5l1.7-2.2L20 15v4a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/>',
      regular: '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/>',
      classic: '<circle cx="9" cy="7.5" r="3.4"/><path d="M15 19.5c2.6 0 5-.7 5-2.4 0-1.4-1.7-1.9-3.6-2.6-2-.7-2.6-1.4-2.6-2.6"/><path d="M15 8.5l4-4"/><path d="M18 12l5-5" transform="translate(-2 0)"/>',
      warm: '<path d="M5 4h14v4H5zM4 20l2-7M20 20l-2-7M6.5 4v16M17.5 4v16"/>',
    };
    var d = paths[key] || paths.regular;
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round">' +
      d +
      "</svg>"
    );
  }
})();
