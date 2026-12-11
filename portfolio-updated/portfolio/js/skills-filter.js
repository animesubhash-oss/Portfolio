/* skills-filter.js — "All / Applied / Learning" filter for the skills explorer */
(function () {
  "use strict";

  var root = document.querySelector("[data-skills]");
  if (!root) return;

  var buttons = root.querySelectorAll("[data-filter]");
  var chips = root.querySelectorAll("[data-level]");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var level = button.getAttribute("data-filter");

      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === button));
      });

      chips.forEach(function (chip) {
        chip.hidden = level !== "all" && chip.getAttribute("data-level") !== level;
      });
    });
  });
})();
