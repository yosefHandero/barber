/* =====================================================================
   BARBERS OF STANLEY STATION — demo banner (site-wide top bar)
   ---------------------------------------------------------------------
   Shows the slim "Demo site" bar at the very top of every page when
   config.demo.enabled is true. Flipping that ONE flag to false in
   config.js removes the banner everywhere in Phase 3. This file is the
   only place the show/hide lives; the banner text itself is rendered
   from config.demo.banner via data-text by the page's main script
   (js/app.js on index, js/booking.js on /book).
   ===================================================================== */
(function () {
  "use strict";
  var C = window.siteConfig;
  var banner = document.getElementById("demo-banner");
  if (!C || !C.demo || !banner) return;
  if (C.demo.enabled) banner.hidden = false;
})();
