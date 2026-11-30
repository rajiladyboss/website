/*
 * Manidhi Digital Solutions – blog share buttons.
 * Rebuilds the share links from the current page URL (the HTML contains
 * fallback links built from the canonical URL).
 */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var url = encodeURIComponent(window.location.href.split("#")[0]);
    var title = encodeURIComponent(document.title);
    var links = {
      whatsapp: "https://wa.me/?text=" + title + "%20" + url,
      facebook: "https://www.facebook.com/sharer/sharer.php?u=" + url,
      linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + url,
    };
    Array.prototype.forEach.call(document.querySelectorAll("[data-share]"), function (a) {
      var href = links[a.getAttribute("data-share")];
      if (href) a.setAttribute("href", href);
    });
  });
})();
