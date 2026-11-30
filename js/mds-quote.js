/*
 * Manidhi Digital Solutions – Request a Quote page
 * Package buttons (and ?package=... in the URL) pre-fill the hidden "package"
 * field, pre-select a matching service and scroll to the form.
 */
(function () {
  "use strict";

  function choose(button) {
    var form = document.getElementById("quote-enquiry");
    if (!form || !button) return;
    var pkg = form.querySelector('input[name="package"]');
    var service = form.querySelector('select[name="service"]');
    var label = document.getElementById("quote-selected");
    pkg.value = button.getAttribute("data-package-name");
    var wanted = button.getAttribute("data-service");
    if (service && wanted) {
      for (var i = 0; i < service.options.length; i++) {
        if (service.options[i].value === wanted) service.selectedIndex = i;
      }
    }
    if (label) {
      label.textContent = "Selected package: " + pkg.value;
      label.hidden = false;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("[data-package]");
    Array.prototype.forEach.call(buttons, function (button) {
      button.addEventListener("click", function (event) {
        event.preventDefault();
        choose(button);
        var target = document.getElementById("quote-form");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        var first = document.getElementById("quote-name");
        if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 600);
      });
    });

    var fromUrl = new URLSearchParams(window.location.search).get("package");
    if (fromUrl) {
      var match = document.querySelector('[data-package="' + fromUrl.replace(/[^a-z-]/g, "") + '"]');
      if (match) choose(match);
    }
  });
})();
