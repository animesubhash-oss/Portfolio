/* contact-form.js — contact form behaviour
   There is no backend yet. To activate delivery, either point the form's
   action at a form service (Formspree, Web3Forms, …) and delete the
   preventDefault below, or replace this handler with a fetch() call. */
(function () {
  "use strict";

  var form = document.querySelector("[data-contact-form]");
  if (!form) return;

  var status = form.querySelector("[data-form-status]");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (status) status.hidden = false;
  });
})();
