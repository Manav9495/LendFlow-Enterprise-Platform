/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Settings page: profile form, switches, toast
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  var user = window.Auth ? Auth.getUser() : null;
  if (!user) return;

  // Prefill the profile form from the session
  document.querySelectorAll("[data-profile-field]").forEach(function (input) {
    var key = input.getAttribute("data-profile-field");
    if (user[key] != null) input.value = user[key];
  });

  // Save profile -> updates the session (header + greeting follow it)
  var form = document.querySelector("[data-profile-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);

      user.name = String(data.get("name") || user.name).trim() || user.name;
      user.email = String(data.get("email") || user.email).trim();
      user.phone = String(data.get("phone") || "").trim();
      user.location = String(data.get("location") || user.location);
      Auth.setUser(user);

      document.querySelectorAll("[data-user-name]").forEach(function (node) {
        node.textContent = user.name;
      });

      toast("Profile saved. The header and greeting update with your name.");
    });
  }

  // Preferences switches
  document.addEventListener("click", function (event) {
    var toggle = event.target.closest(".switch");
    if (!toggle) return;
    var on = toggle.classList.toggle("is-on");
    toggle.setAttribute("aria-checked", on ? "true" : "false");
  });

  // API secret regenerate
  document.addEventListener("click", function (event) {
    if (!event.target.closest("[data-regenerate-key]")) return;
    var node = document.querySelector("[data-api-secret]");
    if (!node) return;
    var chars = "abcdef0123456789";
    var secret = "lf_live_";
    for (var i = 0; i < 20; i++) secret += chars[Math.floor(Math.random() * chars.length)];
    node.textContent = secret.slice(0, 10) + "••••••••" + secret.slice(-4);
    toast("New API secret generated. Copy it now - it will not be shown again.");
  });

  function toast(message) {
    if (window.UI) UI.toast(message);
  }
});
