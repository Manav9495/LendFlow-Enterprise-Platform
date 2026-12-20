/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Detail pages: lead-detail.html / application-detail.html
   Renders one record from the data layer by ?id=
   ============================================================ */

(function () {
  function param(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function crumbs(section, sectionHref, sectionIcon, id) {
    return (
      '<div class="hero-crumbs">' +
      '<span class="crumb"><i class="icon" data-icon="layout-dashboard"></i>Platform</span>' +
      '<span class="crumb-sep">›</span>' +
      '<span class="crumb">Main</span>' +
      '<span class="crumb-sep">›</span>' +
      '<a class="crumb" href="' + sectionHref + '"><i class="icon" data-icon="' + sectionIcon + '"></i>' + section + "</a>" +
      '<span class="crumb-sep">›</span>' +
      '<span class="crumb">' + esc(id) + "</span>" +
      "</div>"
    );
  }

  function kpi(label, value, icon, tone, foot) {
    return (
      '<article class="kpi">' +
      '<div class="kpi-top"><span class="kpi-label">' + label + "</span>" +
      '<span class="kpi-icon ' + tone + '"><i class="icon" data-icon="' + icon + '"></i></span></div>' +
      '<div class="kpi-value num">' + value + "</div>" +
      '<div class="kpi-foot"><div class="kpi-meta">' + foot + "</div></div>" +
      "</article>"
    );
  }

  function kv(label, value) {
    return '<div><div class="kv-label">' + label + '</div><div class="kv-value">' + esc(value) + "</div></div>";
  }

  function documents(docs) {
    return docs.map(function (doc) {
      return (
        '<div class="doc-row"><span>' + esc(doc.name) + "</span>" +
        '<span class="status status-' + doc.tone + '">' + esc(doc.status) + "</span></div>"
      );
    }).join("");
  }

  function timeline(items) {
    return items.map(function (item) {
      return (
        '<div class="timeline-item"><span class="timeline-dot"></span><div>' +
        '<div class="timeline-time">' + esc(item.time) + "</div>" +
        '<div class="timeline-title">' + esc(item.title) + "</div>" +
        '<div class="timeline-note">' + esc(item.note) + "</div>" +
        "</div></div>"
      );
    }).join("");
  }

  function riskCard(record) {
    var pin = Math.max(0, Math.min(100, ((record.bureau - 300) / 600) * 100));
    return (
      '<article class="panel">' +
      '<div class="panel-head"><span class="panel-title"><i class="icon" data-icon="shield-check"></i>Bureau &amp; Risk</span>' +
      '<span class="score score-' + record.scoreTone + '">' + record.bureau + ' CIBIL</span></div>' +
      '<div class="panel-body">' +
      '<div class="risk-row">' +
      '<div class="risk-score"><b>' + record.bureau + '</b><span class="muted small">/ 900</span></div>' +
      '<div class="risk-scale"><div class="risk-track"><span class="risk-pin" style="left:' + pin + '%"></span></div>' +
      '<div class="risk-hint"><span>Poor</span><span>Fair</span><span>Good</span><span>Excellent</span></div></div>' +
      "</div>" +
      '<div class="flag-row">' + (record.flags || []).map(function (flag) {
        return '<span class="chip chip-gray">' + esc(flag) + "</span>";
      }).join("") + "</div>" +
      "</div></article>"
    );
  }

  function timelinePanel(items) {
    return (
      '<article class="panel">' +
      '<div class="panel-head"><span class="panel-title"><i class="icon" data-icon="history"></i>Activity Timeline</span>' +
      '<span class="chip chip-violet">Live</span></div>' +
      '<div class="timeline" data-timeline>' + timeline(items) + "</div>" +
      "</article>"
    );
  }

  function notesPanel() {
    return (
      '<article class="panel">' +
      '<div class="panel-head"><span class="panel-title"><i class="icon" data-icon="file-text"></i>Internal Notes</span></div>' +
      '<div class="note-box">' +
      '<textarea data-note-input placeholder="Add a note for the underwriting desk..."></textarea>' +
      '<div class="note-actions"><button class="btn btn-primary btn-sm" type="button" data-note-save>Save note</button></div>' +
      "</div></article>"
    );
  }

  function notFound(kind) {
    return (
      '<section class="empty-state">' +
      '<i class="icon" data-icon="circle-alert"></i>' +
      "<h2>" + kind + " not found</h2>" +
      "<p>No " + kind.toLowerCase() + " matches that ID. Open the list and pick a record, or check the link.</p>" +
      '<a class="btn btn-primary btn-sm" href="' + (kind === "Lead" ? "leads.html" : "loan-applications.html") + '">' +
      '<i class="icon" data-icon="arrow-left"></i>Back to list</a>' +
      "</section>"
    );
  }

  function renderLead(lead) {
    var tone = lead.scoreTone === "good" ? "green" : lead.scoreTone === "mid" ? "violet" : "red";
    var delta = lead.scoreTone === "good" ? "delta-up" : lead.scoreTone === "mid" ? "delta-flat" : "delta-down";

    return (
      '<section class="hero">' +
      crumbs("Leads", "leads.html", "users", lead.id) +
      '<div class="hero-row"><div>' +
      '<h1 class="hero-title">' + esc(lead.entity) + "</h1>" +
      '<p class="hero-sub">' + esc(lead.applicant) + " · " + esc(lead.role) + " · " + esc(lead.city) + " · Lead " + esc(lead.id) + "</p>" +
      "</div>" +
      '<div class="hero-actions">' +
      '<span class="status status-' + lead.statusTone + '"><span class="dot"></span>' + esc(lead.status) + "</span>" +
      '<button class="btn btn-ghost-light" type="button" data-reject><i class="icon" data-icon="x"></i>Reject</button>' +
      '<a class="btn btn-white" href="application.html"><i class="icon" data-icon="arrow-right"></i>Convert to Application</a>' +
      "</div></div></section>" +

      '<section class="kpi-grid">' +
      kpi("Bureau Score", lead.bureau, "shield-check", tone,
        '<span class="delta ' + delta + '">' + esc(lead.bureauTier) + "</span><span>CIBIL / 900</span>") +
      kpi("Requested Amount", esc(lead.amount), "banknote", "violet", esc(lead.product)) +
      kpi("Sourcing Channel", esc(lead.channel), "git-branch", "violet", esc(lead.channelType)) +
      kpi("Intake Age", esc(lead.ageLabel), "clock", "dark", "CKYC " + esc(lead.ckyc)) +
      "</section>" +

      '<section class="detail-grid"><div class="detail-col">' +
      '<article class="panel"><div class="panel-head"><span class="panel-title"><i class="icon" data-icon="user-round"></i>Applicant Profile</span>' +
      '<span class="chip chip-green">KYC verified</span></div><div class="panel-body"><div class="kv-grid">' +
      kv("Entity", lead.entity) +
      kv("Applicant", lead.applicant + " (" + lead.role + ")") +
      kv("PAN", lead.pan) +
      kv("Mobile", lead.mobile) +
      kv("Email", lead.email) +
      kv("City", lead.city) +
      kv("CKYC", lead.ckyc) +
      kv("Date of birth", lead.dob) +
      "</div></div></article>" +
      riskCard(lead) +
      '<article class="panel"><div class="panel-head"><span class="panel-title"><i class="icon" data-icon="clipboard-check"></i>Documents</span>' +
      '<span class="chip chip-gray">' + lead.documents.length + " files</span></div>" +
      '<div class="panel-body doc-list">' + documents(lead.documents) + "</div></article>" +
      "</div><div class=\"detail-col\">" +
      timelinePanel(lead.timeline) +
      notesPanel() +
      "</div></section>"
    );
  }

  function renderApplication(app) {
    var stages = ["Document Verification", "Credit Underwriting", "Sanction & Offer", "Disbursement Ready"];
    var stageLine = stages.map(function (label, index) {
      var node = index + 1 < app.step ? "is-done" : index + 1 === app.step ? "is-current" : "";
      return (
        '<div class="stage-node ' + node + '">' +
        '<div class="stage-node-label">Stage ' + (index + 1) + "</div>" +
        '<div class="stage-node-title">' + label + "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<section class="hero">' +
      crumbs("Loan Applications", "loan-applications.html", "file-text", app.id) +
      '<div class="hero-row"><div>' +
      '<h1 class="hero-title">' + esc(app.entity) + "</h1>" +
      '<p class="hero-sub">' + esc(app.borrower) + " · " + esc(app.role) + " · " + esc(app.product) + " · Application " + esc(app.id) + "</p>" +
      "</div>" +
      '<div class="hero-actions">' +
      '<span class="status status-violet"><span class="dot"></span>' + esc(app.stage) + "</span>" +
      '<button class="btn btn-ghost-light" type="button"><i class="icon" data-icon="download"></i>Download CAM</button>' +
      '<button class="btn btn-white" type="button" data-advance><i class="icon" data-icon="arrow-right"></i>Advance Stage</button>' +
      "</div></div></section>" +

      '<section class="kpi-grid">' +
      kpi("Sanction Amount", esc(app.amount), "banknote", "violet", esc(app.tenure)) +
      kpi("Current Stage", esc(app.stage), "layers", "violet", "Step " + app.step + " of 5") +
      kpi("Desk Assignee", esc(app.assignee.name), "user-round", "green", esc(app.assignee.role)) +
      kpi("Bureau / PD", app.bureau + " <small>CIBIL</small>", "shield-check", app.scoreTone === "good" ? "green" : "red", "PD score " + esc(app.pd) + " · DTI " + esc(app.dti)) +
      "</section>" +

      '<section class="detail-grid"><div class="detail-col">' +
      '<article class="panel"><div class="panel-head"><span class="panel-title"><i class="icon" data-icon="git-branch"></i>Application Stage Line</span>' +
      '<span class="chip chip-violet">' + esc(app.stageNote) + "</span></div>" +
      '<div class="stage-line">' + stageLine + "</div></article>" +

      '<article class="panel"><div class="panel-head"><span class="panel-title"><i class="icon" data-icon="user-round"></i>Borrower &amp; Entity</span></div>' +
      '<div class="panel-body"><div class="kv-grid">' +
      kv("Entity", app.entity) +
      kv("Borrower", app.borrower + " (" + app.role + ")") +
      kv("PAN", app.pan) +
      kv("City", app.city) +
      kv("Sourcing channel", app.channel) +
      kv("Application date", app.date) +
      "</div></div></article>" +

      '<article class="panel"><div class="panel-head"><span class="panel-title"><i class="icon" data-icon="banknote"></i>Product &amp; Pricing</span>' +
      '<span class="chip chip-violet">' + esc(app.product) + "</span></div>" +
      '<div class="panel-body"><div class="kv-grid">' +
      kv("Sanction amount", app.amount) +
      kv("Tenure & rate", app.tenure) +
      kv("PD score", app.pd) +
      kv("Debt-to-income", app.dti) +
      "</div></div></article>" +

      riskCard(app) +

      '<article class="panel"><div class="panel-head"><span class="panel-title"><i class="icon" data-icon="clipboard-check"></i>Documents</span>' +
      '<span class="chip chip-gray">' + app.documents.length + " files</span></div>" +
      '<div class="panel-body doc-list">' + documents(app.documents) + "</div></article>" +
      "</div><div class=\"detail-col\">" +
      timelinePanel(app.timeline) +
      notesPanel() +
      "</div></section>"
    );
  }

  function currentTime() {
    return new Date().toLocaleString("en-IN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var host = document.querySelector("[data-detail]");
    if (!host) return;

    var kind = host.getAttribute("data-detail");
    var id = param("id");
    var html;

    if (kind === "lead") {
      var leads = window.LEADS || [];
      var lead = id ? leads.find(function (item) { return item.id === id; }) : leads[0];
      html = lead ? renderLead(lead) : notFound("Lead");
    } else {
      var apps = window.APPLICATIONS || [];
      var app = id ? apps.find(function (item) { return item.id === id; }) : apps[0];
      html = app ? renderApplication(app) : notFound("Application");
    }

    host.innerHTML = html;
    if (window.injectIcons) window.injectIcons(host);

    // Working note capture: prepend a timeline entry
    var save = host.querySelector("[data-note-save]");
    if (save) {
      save.addEventListener("click", function () {
        var input = host.querySelector("[data-note-input]");
        var timelineHost = host.querySelector("[data-timeline]");
        var text = input.value.trim();
        if (!text || !timelineHost) return;

        var entry = document.createElement("div");
        entry.className = "timeline-item";
        entry.innerHTML =
          '<span class="timeline-dot"></span><div>' +
          '<div class="timeline-time">' + currentTime() + " · You</div>" +
          '<div class="timeline-title">Note added</div>' +
          '<div class="timeline-note"></div></div>';
        entry.querySelector(".timeline-note").textContent = text;
        timelineHost.prepend(entry);
        input.value = "";
      });
    }

    // Reject lead: flips the hero status chip
    var reject = host.querySelector("[data-reject]");
    if (reject) {
      reject.addEventListener("click", function () {
        var chip = host.querySelector(".hero-actions .status");
        if (chip) {
          chip.className = "status status-red";
          chip.innerHTML = '<span class="dot"></span>Rejected';
        }
        if (window.UI) UI.toast("Lead rejected · borrower notified");
      });
    }

    // Advance application stage: moves the stage line forward
    var advance = host.querySelector("[data-advance]");
    if (advance) {
      advance.addEventListener("click", function () {
        var current = host.querySelector(".stage-node.is-current");
        var next = current && current.nextElementSibling;
        if (current) {
          current.classList.remove("is-current");
          current.classList.add("is-done");
        }
        if (next) next.classList.add("is-current");
        if (window.UI) {
          UI.toast(next ? "Stage advanced · " + next.querySelector(".stage-node-title").textContent : "Application already at the final stage");
        }
      });
    }
  });
})();
