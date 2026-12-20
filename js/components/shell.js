/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Shared chrome: sidebar navigation + topbar
   Rendered into [data-shell="sidebar"] / [data-shell="topbar"]
   ============================================================ */

(function () {
  var NAV = [
    {
      section: "MAIN",
      items: [
        { id: "overview", label: "Overview", icon: "layout-dashboard", href: "index.html" },
        { id: "leads", label: "Leads", icon: "users", href: "leads.html" },
        { id: "applications", label: "Loan Applications", icon: "file-text", href: "loan-applications.html", count: 24 },
        { id: "products", label: "Products", icon: "boxes", href: "products.html" }
      ]
    },
    {
      section: "UNDERWRITING & RISK",
      items: [
        { id: "lender-matching", label: "Lender Matching", icon: "handshake", href: "lender-matching.html" },
        { id: "kyc", label: "KYC & Verification", icon: "shield-check", href: "kyc-verification.html" },
        { id: "underwriting", label: "Credit Underwriting", icon: "clipboard-check", href: "credit-underwriting.html" },
        { id: "approval", label: "Approval Matrix", icon: "check-square", href: "approval-matrix.html" }
      ]
    },
    {
      section: "PORTFOLIO & OPS",
      items: [
        { id: "disbursements", label: "Disbursements", icon: "banknote", href: "disbursements.html" },
        { id: "loan-accounts", label: "Loan Accounts", icon: "wallet", href: "loan-accounts.html" },
        { id: "collections", label: "Collections & NPA", icon: "refresh-ccw", href: "collections-npa.html" },
        { id: "partner-banks", label: "Partner Banks", icon: "landmark", href: "partner-banks.html" }
      ]
    },
    {
      section: "PLATFORM",
      items: [
        { id: "rule-engine", label: "Rule Engine", icon: "git-branch", href: "rule-engine.html" },
        { id: "reports", label: "Reports & Analytics", icon: "chart-line", href: "reports-analytics.html" },
        { id: "audit-trail", label: "Audit Trail", icon: "history", href: "audit-trail.html" },
        { id: "settings", label: "Settings", icon: "settings", href: "settings.html" }
      ]
    }
  ];

  function root() {
    return document.body.getAttribute("data-root") || "";
  }

  function currentUser() {
    return window.Auth ? Auth.getUser() : null;
  }

  function brandMarkup() {
    return [
      '<a class="brand" href="' + root() + 'index.html" aria-label="LendFlow home">',
      '  <img class="brand-logo" src="assets/logo/logo.png" alt="LendFlow - Loans Made Simple">',
      '</a>'
    ].join("\n");
  }

  function renderSidebar() {
    var host = document.querySelector('[data-shell="sidebar"]');
    if (!host) return;

    var current = document.body.getAttribute("data-page") || "";
    var html = brandMarkup() + '<nav class="side-nav" aria-label="Primary">';

    NAV.forEach(function (group) {
      html += '<div class="nav-section"><div class="nav-title">' + group.section + "</div>";
      group.items.forEach(function (item) {
        var active = item.id === current;
        html +=
          '<a class="nav-item' + (active ? " is-active" : "") + '" href="' + (item.href ? root() + item.href : "#") + '"' +
          (active ? ' aria-current="page"' : "") + ">" +
          '<i class="icon" data-icon="' + item.icon + '"></i>' +
          "<span>" + item.label + "</span>" +
          (item.count ? '<span class="nav-count">' + item.count + "</span>" : "") +
          "</a>";
      });
      html += "</div>";
    });

    html += "</nav>";
    html +=
      '<div class="side-foot">' +
      '<span>Property of <a href="https://manavportfolio.in" target="_blank" rel="noopener">manavportfolio.in</a></span>' +
      '<span class="side-foot-contact"><a href="mailto:contact@manavportfolio.in">contact@manavportfolio.in</a></span>' +
      '<span class="side-foot-links"><a href="' + root() + 'license.html">License</a><span aria-hidden="true">·</span><a href="' + root() + 'terms.html">Terms</a></span>' +
      "</div>";
    host.innerHTML = html;
  }

  function renderTopbar() {
    var host = document.querySelector('[data-shell="topbar"]');
    if (!host) return;

    var user = currentUser() || { name: "Manav Portfolio", email: "contact@manavportfolio.in", location: "Mumbai HQ" };
    var initials = window.Auth ? Auth.initials(user.name) : "BB";

    host.innerHTML = [
      '<div class="global-search">',
      '  <i class="icon" data-icon="search"></i>',
      '  <input type="search" placeholder="Search loan ID, PAN, borrower, phone..." aria-label="Global search">',
      '  <span class="kbd">⌘K</span>',
      "</div>",
      '<div class="topbar-actions">',
      '  <a class="btn btn-primary" href="' + root() + 'application.html"><i class="icon" data-icon="plus"></i>New Application</a>',
      '  <button class="icon-btn" type="button" aria-label="Quick scan"><i class="icon" data-icon="scan-face"></i></button>',
      '  <div class="user-menu">',
      '    <button class="icon-btn" type="button" data-menu-toggle="notif" aria-label="Notifications" aria-expanded="false">',
      '      <i class="icon" data-icon="bell"></i><span class="count-badge">3</span>',
      "    </button>",
      '    <div class="menu-pop menu-notif" data-menu-pop="notif" hidden>',
      '      <div class="menu-head"><b>Notifications</b><span class="chip chip-violet">3 new</span></div>',
      '      <div class="notif-item"><span class="dot dot-red"></span><div><div class="menu-name">Sanction pending on APP-2024-8841</div><div class="menu-sub">MSME Desk 04 · 12 min ago</div></div></div>',
      '      <div class="notif-item"><span class="dot dot-amber"></span><div><div class="menu-name">Bank statements required - APP-2024-8841</div><div class="menu-sub">Operations Desk · 45 min ago</div></div></div>',
      '      <div class="notif-item"><span class="dot dot-green"></span><div><div class="menu-name">Co-lender API limit refreshed</div><div class="menu-sub">Partner Banks · 2 h ago</div></div></div>',
      '      <a class="menu-item menu-item-center" href="audit-trail.html">View audit trail</a>',
      "    </div>",
      "  </div>",
      '  <button class="icon-btn" type="button" aria-label="Preferences"><i class="icon" data-icon="sliders-horizontal"></i></button>',
      '  <div class="user-menu">',
      '    <button class="user-chip" type="button" data-menu-toggle="user" aria-expanded="false">',
      '      <span class="avatar avatar-violet">' + initials + "</span>",
      '      <span class="user-meta"><span class="user-name">' + user.name + '</span><div class="user-sub">' + user.location + "</div></span>",
      '      <i class="icon" data-icon="chevron-down"></i>',
      "    </button>",
      '    <div class="menu-pop" data-menu-pop="user" hidden>',
      '      <div class="menu-head">',
      '        <span class="avatar avatar-violet">' + initials + "</span>",
      '        <div><div class="menu-name">' + user.name + '</div><div class="menu-sub">' + (user.email || "") + "</div></div>",
      "      </div>",
      '      <a class="menu-item" href="' + root() + 'settings.html"><i class="icon" data-icon="settings"></i>Profile &amp; settings</a>',
      '      <a class="menu-item" href="' + root() + 'audit-trail.html"><i class="icon" data-icon="history"></i>My activity</a>',
      '      <button class="menu-item is-danger" type="button" data-signout><i class="icon" data-icon="arrow-right"></i>Sign out</button>',
      "    </div>",
      "  </div>",
      "</div>"
    ].join("\n");
  }

  // Menus: open / close / sign out
  document.addEventListener("click", function (event) {
    var toggle = event.target.closest("[data-menu-toggle]");
    if (toggle) {
      var key = toggle.getAttribute("data-menu-toggle");
      var pop = document.querySelector('[data-menu-pop="' + key + '"]');
      var willOpen = pop && pop.hidden;

      document.querySelectorAll("[data-menu-pop]").forEach(function (item) { item.hidden = true; });
      document.querySelectorAll("[data-menu-toggle]").forEach(function (item) { item.setAttribute("aria-expanded", "false"); });

      if (pop && willOpen) {
        pop.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
      }
      return;
    }

    if (event.target.closest("[data-signout]")) {
      if (window.Auth) Auth.logout();
      return;
    }

    if (!event.target.closest(".menu-pop")) {
      document.querySelectorAll("[data-menu-pop]").forEach(function (item) { item.hidden = true; });
      document.querySelectorAll("[data-menu-toggle]").forEach(function (item) { item.setAttribute("aria-expanded", "false"); });
    }
  });

  window.renderShell = function () {
    renderSidebar();
    renderTopbar();
  };
})();
