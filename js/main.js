/* main.js — behaviour shared by every page: mobile menu, toast, placeholder links */
(function () {
  "use strict";

  /* ---- Social links: change them here --------------------------------- */
  var SOCIAL_LINKS = {
    github: "https://github.com/animesubhash-oss",
    linkedin: "https://www.linkedin.com/in/subhash-vasta-270b00324",
    email: "subhashvasta8@gmail.com"
  };

  document.querySelectorAll("[data-social]").forEach(function (el) {
    var key = el.getAttribute("data-social");
    if (key === "email") {
      el.href = "mailto:" + SOCIAL_LINKS.email;
      el.textContent = SOCIAL_LINKS.email;
    } else {
      el.href = SOCIAL_LINKS[key];
    }
  });

  /* ---- Toast ---------------------------------------------------------- */
  var toastEl = null;
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    // force reflow so the transition runs when the toast is re-shown
    void toastEl.offsetWidth;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 3500);
  }

  window.portfolioToast = showToast;

  /* ---- Mobile navigation ---------------------------------------------- */
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.getElementById("mobile-nav");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---- Placeholder links ----------------------------------------------
     Any element with data-placeholder="message" shows that message instead
     of navigating. Remove the attribute once the real URL/file is in place. */
  document.addEventListener("click", function (event) {
    var el = event.target.closest("[data-placeholder]");
    if (!el) return;
    event.preventDefault();
    showToast(el.getAttribute("data-placeholder"));
  });
})();
