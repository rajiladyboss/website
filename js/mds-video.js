/*
 * Manidhi Digital Solutions – Wistia video testimonials
 * Loads the Wistia player only when a [data-wistia-ids] block is near the screen,
 * so the homepage does not pay for video scripts up front.
 */
(function () {
  "use strict";
  var blocks = document.querySelectorAll("[data-wistia-ids]");
  if (!blocks.length) return;

  var loaded = {};
  function add(src, module) {
    if (loaded[src]) return;
    loaded[src] = true;
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    if (module) s.type = "module";
    document.head.appendChild(s);
  }
  function load(block) {
    add("https://fast.wistia.com/player.js", false);
    (block.getAttribute("data-wistia-ids") || "").split(/\s+/).forEach(function (id) {
      if (id) add("https://fast.wistia.com/embed/" + id + ".js", true);
    });
  }

  // ScrollSmoother measures the page once; re-measure when the players arrive
  // or the section changes height, so scrolling past it never jumps/stretches.
  var t;
  function refresh() {
    clearTimeout(t);
    t = setTimeout(function () { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }, 150);
  }
  if (window.customElements && customElements.whenDefined) {
    customElements.whenDefined("wistia-player").then(function () { refresh(); setTimeout(refresh, 1500); });
  }
  if ("ResizeObserver" in window) {
    var last = {};
    var ro = new ResizeObserver(function (entries) {
      entries.forEach(function (e, i) {
        var h = Math.round(e.contentRect.height);
        if (last[i] !== undefined && last[i] !== h) refresh();
        last[i] = h;
      });
    });
    [].forEach.call(blocks, function (b) { ro.observe(b); });
  }

  [].forEach.call(blocks, function (block) {
    if (!("IntersectionObserver" in window)) { load(block); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { load(block); io.disconnect(); }
    }, { rootMargin: "600px 0px" });
    io.observe(block);
  });
})();
