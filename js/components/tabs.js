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
