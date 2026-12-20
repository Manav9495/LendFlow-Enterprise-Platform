/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   App boot: auth guard, shell render, icons, session greeting
   ============================================================ */

(function () {
  // Auth guard (pages opt in with data-auth="required" / "guest")
  var authMode = document.body.getAttribute("data-auth");
  if (window.Auth) {
    if (authMode === "required") Auth.requireAuth();
    if (authMode === "guest") Auth.requireGuest();
  }

  // Load preloader: covers only the right-hand content container, never the sidebar
  var preloaderHost = document.querySelector(".app-main");
  if (preloaderHost) {
    var preloader = document.createElement("div");
    preloader.className = "preloader";
    preloader.setAttribute("role", "status");
    preloader.setAttribute("aria-label", "Loading workspace");
    preloader.innerHTML = [
      '<div class="preloader-inner">',
      '  <div class="preloader-logo"><img src="assets/logo/logo.png" alt="LendFlow"></div>',
      '  <div class="preloader-bar"><span></span></div>',
      '  <div class="preloader-text">Loading workspace</div>',
      "</div>"
    ].join("");
    preloaderHost.appendChild(preloader);

    var dismiss = function () {
      preloader.classList.add("is-done");
      window.setTimeout(function () { preloader.remove(); }, 420);
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { window.setTimeout(dismiss, 550); });
    } else {
      window.setTimeout(dismiss, 550);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (window.renderShell) window.renderShell();
    if (window.injectIcons) window.injectIcons(document);

    // Ownership credit on every page
    var contentHost = document.querySelector(".page, .wizard-content");
    if (contentHost && !document.querySelector(".page-credit")) {
      var credit = document.createElement("footer");
      credit.className = "page-credit";
      credit.innerHTML =
        'Property of <a href="https://manavportfolio.in" target="_blank" rel="noopener">manavportfolio.in</a>';
      contentHost.appendChild(credit);
    }

    // Personalise greetings from the session
    var user = window.Auth ? Auth.getUser() : null;
    if (user) {
      var firstName = user.name.split(/\s+/)[0];
      document.querySelectorAll("[data-user-greeting]").forEach(function (node) {
        node.textContent = "Welcome back, " + firstName;
      });
      document.querySelectorAll("[data-user-name]").forEach(function (node) {
        node.textContent = user.name;
      });
    }

    // ⌘K / Ctrl+K focuses the global search
    document.addEventListener("keydown", function (event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        var input = document.querySelector(".global-search input");
        if (input) {
          event.preventDefault();
          input.focus();
        }
      }
    });
  });
})();
