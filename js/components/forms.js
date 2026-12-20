/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Form submit bridge
   Some sandboxed previews block native form submission before
   the submit event is even dispatched. Take over submit-button
   clicks and re-dispatch a cancelable submit event ourselves,
   so page scripts always receive it (with native validation).
   ============================================================ */

document.addEventListener("click", function (event) {
  var button = event.target.closest('button[type="submit"]');
  if (!button) return;

  var form = button.closest("form");
  if (!form) return;

  event.preventDefault();
  if (form.noValidate || form.reportValidity()) {
    form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
  }
});
