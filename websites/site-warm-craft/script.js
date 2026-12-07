/* SavLife Template Hook: site-warm-craft */
(function () {
  "use strict";
  document.querySelectorAll("a[href^='tel:']").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.SavLifeTrack) {
        window.SavLifeTrack("call_click");
      }
    });
  });
})();