/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Tabs: generic toggling for [data-tabs] groups
   Markup: <div data-tabs><button data-tab class="is-active">…
   ============================================================ */

document.addEventListener("click", function (event) {
  var tab = event.target.closest("[data-tabs] [data-tab]");
  if (!tab || tab.tagName === "A") return;

  var group = tab.closest("[data-tabs]");
  group.querySelectorAll("[data-tab]").forEach(function (item) {
    item.classList.toggle("is-active", item === tab);
    item.setAttribute("aria-selected", item === tab ? "true" : "false");
  });
});
