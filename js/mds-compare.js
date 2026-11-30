/* Homepage comparison section: the switch toggles between "highlight how we
   work" (on) and a muted view (off). */
(function () {
  "use strict";
  document.querySelectorAll(".mds-cmp").forEach(function (section) {
    var toggle = section.querySelector(".mds-cmp-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var on = toggle.getAttribute("aria-checked") !== "true";
      toggle.setAttribute("aria-checked", on ? "true" : "false");
      section.classList.toggle("is-on", on);
    });
  });
})();
