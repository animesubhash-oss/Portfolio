/* cover.js — animated welcome curtain on the home page
   Shown once per browser session; "Replay Cover" in the header brings it back. */
(function () {
  "use strict";

  var cover = document.getElementById("cover");
  if (!cover) return;

  var SEEN_KEY = "sv-portfolio-cover-seen";
  var firstAction = cover.querySelector("a, button");

  function remember() {
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch (e) { /* storage unavailable */ }
  }

  function seenBefore() {
    try { return sessionStorage.getItem(SEEN_KEY) === "1"; } catch (e) { return false; }
  }

  function hideCover() {
    cover.classList.add("is-hidden");
    cover.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    remember();
  }

  function showCover() {
    cover.classList.remove("is-hidden");
    cover.removeAttribute("aria-hidden");
    document.body.style.overflow = "hidden";
    if (firstAction) firstAction.focus({ preventScroll: true });
  }

  // Start hidden if the visitor has already seen it this session.
  if (seenBefore()) {
    cover.classList.add("is-hidden");
    cover.setAttribute("aria-hidden", "true");
  } else {
    document.body.style.overflow = "hidden";
  }

  document.querySelectorAll("[data-cover-dismiss]").forEach(function (el) {
    el.addEventListener("click", hideCover);
  });

  document.querySelectorAll("[data-cover-replay]").forEach(function (el) {
    el.addEventListener("click", showCover);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !cover.classList.contains("is-hidden")) hideCover();
  });
})();
