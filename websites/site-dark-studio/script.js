/* SavLife Template Hook: site-dark-studio */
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