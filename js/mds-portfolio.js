/* Manidhi Digital Solutions – portfolio filter tabs (service-website-landing-pages.html) */
(function () {
  "use strict";
  function init() {
    var root = document.querySelector(".mds-pf");
    if (!root) return;
    var tabs = root.querySelectorAll(".mds-pf-tab");
    var cards = root.querySelectorAll(".mds-pf-card");
    function show(cat) {
      Array.prototype.forEach.call(tabs, function (t) {
        var on = t.getAttribute("data-filter") === cat;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      Array.prototype.forEach.call(cards, function (c) {
        c.hidden = c.getAttribute("data-cat") !== cat;
      });
    }
    Array.prototype.forEach.call(tabs, function (t) {
      t.addEventListener("click", function () { show(t.getAttribute("data-filter")); });
    });
    show(tabs[0].getAttribute("data-filter"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
