/*
 * Manidhi Digital Solutions – Cal.com booking
 *
 * 1. Every "Book a consultation / Book a call" link (and any link to the cal.com
 *    page or with data-mds-book) opens the booking calendar in a pop-up.
 * 2. #mds-cal-inline (Contact page) shows the calendar inline.
 * 3. [data-mds-tabs] – simple accessible tabs (Contact page: calendar / form).
 *
 * The Cal.com script is only downloaded when it is needed (hover / tap on a
 * booking link, or the inline calendar scrolling into view), so pages stay fast.
 * If it fails to load, links keep their normal href (the Get a Quote page).
 *
 * To change the event, edit CAL_LINK only.
 */
(function () {
  "use strict";

  var CAL_LINK = "manidhidigitalsolutions/30min";
  var CAL_URL = "https://cal.com/" + CAL_LINK;
  var NS = "mds";
  var CONFIG = { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "light" };
  var UI = {
    theme: "light",
    hideEventTypeDetails: false,
    layout: "month_view",
    cssVarsPerTheme: {
      light: { "cal-brand": "#3A0057", "cal-brand-emphasis": "#2B0042", "cal-brand-text": "#FFFFFF" },
      dark: { "cal-brand": "#F9D402", "cal-brand-emphasis": "#FFE24D", "cal-brand-text": "#2B0042" }
    }
  };
  var BOOK_RE = /\bbook\s+(a\s+|my\s+|your\s+)?(free\s+)?(consultation|call|discovery)/i;

  var state = 0;          // 0 not loaded, 1 loading, 2 ready, -1 failed
  var pendingHref = null; // where to go if the script fails after a click

  function load() {
    if (state !== 0) return;
    state = 1;
    // official Cal.com loader (queues calls until embed.js has loaded)
    (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; var s = d.head.appendChild(d.createElement("script")); s.src = A; s.onload = function () { state = 2; }; s.onerror = fail; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
    window.Cal("init", NS, { origin: "https://app.cal.com" });
    window.Cal.config = window.Cal.config || {};
    window.Cal.config.forwardQueryParams = true;
    window.Cal.ns[NS]("ui", UI);
  }
  function fail() {
    state = -1;
    document.documentElement.classList.add("mds-cal-failed");
    if (pendingHref) { var h = pendingHref; pendingHref = null; window.location.href = h; }
  }

  function bookingLink(node) {
    var a = node && node.closest ? node.closest("a") : null;
    if (!a || a.hasAttribute("data-mds-nobook")) return null;
    if (a.hasAttribute("data-mds-book")) return a;
    if ((a.getAttribute("href") || "").indexOf("cal.com/") > -1) return a;
    if (BOOK_RE.test(a.textContent || "")) return a;
    return null;
  }

  // open the pop-up instead of following booking links
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = bookingLink(e.target);
    if (!a || state === -1) return;
    e.preventDefault();
    pendingHref = a.href;
    load();
    window.Cal.ns[NS]("modal", { calLink: CAL_LINK, config: CONFIG });
    // modal opened fine – no fallback needed
    setTimeout(function () { if (state === 2) pendingHref = null; }, 8000);
  }, true);

  // warm up on intent so the pop-up opens quickly
  function warm(e) { if (bookingLink(e.target)) load(); }
  document.addEventListener("pointerover", warm, { passive: true });
  document.addEventListener("touchstart", warm, { passive: true });
  document.addEventListener("focusin", warm);

  // inline calendar (Contact page)
  var inlineDone = false;
  function mountInline(host) {
    if (inlineDone) return;
    inlineDone = true;
    load();
    window.Cal.ns[NS]("inline", { elementOrSelector: host, calLink: CAL_LINK, config: CONFIG });
  }
  function initInline() {
    var host = document.getElementById("mds-cal-inline");
    if (!host) return;
    var panel = host.closest("[role=tabpanel]");
    var visible = function () { return !panel || !panel.hidden; };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && visible()) { mountInline(host); io.disconnect(); }
      }, { rootMargin: "300px" });
      io.observe(host);
    } else if (visible()) {
      mountInline(host);
    }
    host.mdsMount = function () { mountInline(host); };
  }

  // tabs
  function initTabs() {
    [].forEach.call(document.querySelectorAll("[data-mds-tabs]"), function (list) {
      var tabs = [].slice.call(list.querySelectorAll("[role=tab]"));
      function select(tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute("aria-selected", on ? "true" : "false");
          t.tabIndex = on ? 0 : -1;
          t.classList.toggle("is-active", on);
          var p = document.getElementById(t.getAttribute("aria-controls"));
          if (p) p.hidden = !on;
          if (on && p) {
            var host = p.querySelector("#mds-cal-inline");
            if (host && host.mdsMount) host.mdsMount();
          }
        });
        if (focus) tab.focus();
      }
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { select(t); });
        t.addEventListener("keydown", function (e) {
          var k = e.key, n = null;
          if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
          else if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
          if (n) { e.preventDefault(); select(n, true); }
        });
      });
      // #message (or a form error link) opens the form tab directly
      if (window.location.hash === "#message") {
        var formTab = tabs.filter(function (t) { return t.hasAttribute("data-mds-tab-form"); })[0];
        if (formTab) select(formTab);
      }
    });
  }

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  ready(function () { initTabs(); initInline(); });

  window.MDS_CAL_URL = CAL_URL;
})();
