/* pipeline.js — clickable SakshamAI pipeline stages (home page) */
(function () {
  "use strict";

  var root = document.querySelector("[data-pipeline]");
  if (!root) return;

  var buttons = root.querySelectorAll("[data-detail]");
  var output = root.querySelector("[data-pipeline-output]");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === button));
      });
      output.textContent = button.getAttribute("data-detail");
    });
  });
})();
