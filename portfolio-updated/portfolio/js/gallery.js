/* gallery.js — screenshot lightbox. Without JavaScript the links open the image. */
(function () {
  "use strict";

  var galleries = document.querySelectorAll("[data-gallery]");
  if (!galleries.length || typeof HTMLDialogElement !== "function") return;

  var dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Project screenshots");
  dialog.innerHTML =
    '<img alt=""><p aria-live="polite"></p><div class="lightbox__bar">' +
    '<button type="button" class="btn btn--secondary" data-step="-1">← Previous</button>' +
    '<button type="button" class="btn btn--secondary" data-close>Close</button>' +
    '<button type="button" class="btn btn--secondary" data-step="1">Next →</button></div>';
  document.body.appendChild(dialog);

  var img = dialog.querySelector("img");
  var caption = dialog.querySelector("p");
  var items = [], index = 0, opener = null, startX = null, swiped = false;

  function show(i) {
    index = (i + items.length) % items.length;
    var item = items[index];
    img.src = item.getAttribute("href");
    img.alt = item.getAttribute("data-alt");
    caption.textContent = item.getAttribute("data-caption") + " (" + (index + 1) + " of " + items.length + ")";
  }

  galleries.forEach(function (gallery) {
    var cover = gallery.querySelector(".gallery__cover");
    cover.addEventListener("click", function (event) {
      event.preventDefault();
      items = gallery.querySelectorAll("a[data-caption]");
      opener = cover;
      show(0);
      dialog.showModal();
      document.body.style.overflow = "hidden";
      dialog.querySelector("[data-close]").focus();
    });
  });

  dialog.addEventListener("click", function (event) {
    if (swiped) { swiped = false; return; }
    var step = event.target.closest("[data-step]");
    if (step) return show(index + Number(step.getAttribute("data-step")));
    if (event.target.closest("[data-close]")) return dialog.close();
    var box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
    if (event.key !== "Tab") return;
    var buttons = dialog.querySelectorAll("button");
    var first = buttons[0], last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  img.addEventListener("pointerdown", function (e) { startX = e.clientX; swiped = false; });
  img.addEventListener("pointerup", function (e) {
    if (startX !== null && Math.abs(e.clientX - startX) > 40) {
      swiped = true;
      show(index + (e.clientX < startX ? 1 : -1));
    }
    startX = null;
  });
  img.addEventListener("dragstart", function (e) { e.preventDefault(); });

  dialog.addEventListener("close", function () {
    document.body.style.overflow = "";
    if (opener) opener.focus();
  });
})();
