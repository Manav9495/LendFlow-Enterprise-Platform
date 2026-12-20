/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Auth pages: login / signup forms
   ============================================================ */

(function () {
  if (window.injectIcons) window.injectIcons(document);
  if (window.Auth) window.Auth.requireGuest();

  function showError(form, message) {
    var box = form.querySelector("[data-auth-error]");
    if (!box) return;
    box.querySelector("span").textContent = message;
    box.classList.add("is-visible");
  }

  function hideError(form) {
    var box = form.querySelector("[data-auth-error]");
    if (box) box.classList.remove("is-visible");
  }

  function titleCase(value) {
    return value.replace(/\b\w/g, function (letter) { return letter.toUpperCase(); });
  }

  document.addEventListener("click", function (event) {
    var toggle = event.target.closest("[data-pw-toggle]");
    if (!toggle) return;

    var input = toggle.closest(".input").querySelector("input");
    var show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggle.style.color = show ? "var(--brand-700)" : "";
  });

  document.addEventListener("submit", function (event) {
    var form = event.target.closest("[data-auth-form]");
    if (!form) return;

    event.preventDefault();
    hideError(form);

    var kind = form.getAttribute("data-auth-form");
    var data = new FormData(form);
    var email = String(data.get("email") || "").trim().toLowerCase();
    var password = String(data.get("password") || "");

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return showError(form, "Enter a valid work email address.");
    }

    if (password.length < 6) {
      return showError(form, "Password must be at least 6 characters.");
    }

    if (kind === "signup") {
      var name = String(data.get("name") || "").trim();
      var confirm = String(data.get("confirm") || "");

      if (name.length < 2) return showError(form, "Enter your full name.");
      if (confirm !== password) return showError(form, "Passwords do not match.");
      if (!data.get("terms")) return showError(form, "Accept the terms to continue.");

      Auth.setUser({
        name: name,
        email: email,
        company: String(data.get("company") || "").trim(),
        location: "Mumbai HQ",
        employeeId: "LF-EMP-" + Math.floor(1000 + Math.random() * 9000)
      });
    } else {
      var displayName =
        email === "contact@manavportfolio.in"
          ? "Manav Portfolio"
          : titleCase(email.split("@")[0].replace(/[._-]+/g, " "));

      var existing = Auth.getUser();
      Auth.setUser({
        name: existing && existing.email === email ? existing.name : displayName,
        email: email,
        company: existing && existing.company ? existing.company : "LendFlow NBFC",
        location: existing && existing.location ? existing.location : "Mumbai HQ",
        employeeId: existing && existing.employeeId ? existing.employeeId : "LF-EMP-2241"
      });
    }

    window.location.href = "index.html";
  });
})();
