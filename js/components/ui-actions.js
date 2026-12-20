/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   UI actions: modals, toasts, exports, filters, run flows and
   create flows for the hero CTAs across the app.
   ============================================================ */

(function () {
  /* ---------- Helpers ---------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function firstTable() {
    return document.querySelector("main .data-table") || document.querySelector(".data-table");
  }

  function pageFile() {
    return location.pathname.split("/").pop() || "index.html";
  }

  function inr(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }

  function downloadText(filename, text, mime) {
    var blob = new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- Toast ---------- */

  var toastTimer = null;

  function toast(message) {
    var node = document.querySelector(".toast");
    if (!node) {
      node = document.createElement("div");
      node.className = "toast";
      node.setAttribute("role", "status");
      node.innerHTML = '<i class="icon" data-icon="circle-check"></i><span></span>';
      document.body.appendChild(node);
      if (window.injectIcons) injectIcons(node);
    }
    node.querySelector("span").textContent = message;
    node.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { node.classList.remove("is-visible"); }, 3200);
  }

  /* ---------- Modal system ---------- */

  var modalHost = null;

  function ensureModal() {
    if (modalHost) return modalHost;
    modalHost = document.createElement("div");
    modalHost.className = "modal-backdrop";
    modalHost.hidden = true;
    modalHost.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="ui-modal-title">' +
      '  <div class="modal-head">' +
      '    <div>' +
      '      <div class="modal-title" id="ui-modal-title"></div>' +
      '      <div class="modal-sub"></div>' +
      "    </div>" +
      '    <button class="icon-btn" type="button" data-modal-close aria-label="Close dialog"><i class="icon" data-icon="x"></i></button>' +
      "  </div>" +
      '  <div class="modal-body"></div>' +
      "</div>";
    document.body.appendChild(modalHost);
    if (window.injectIcons) injectIcons(modalHost);
    return modalHost;
  }

  function openModal(config) {
    var host = ensureModal();
    host.querySelector(".modal-title").textContent = config.title || "";
    host.querySelector(".modal-sub").textContent = config.sub || "";
    host.querySelector(".modal-sub").hidden = !config.sub;
    host.querySelector(".modal-body").innerHTML = config.body || "";
    host.hidden = false;
    if (window.injectIcons) injectIcons(host);
    var firstField = host.querySelector("input, select, textarea, button");
    if (firstField) setTimeout(function () { firstField.focus(); }, 60);
  }

  function closeModal() {
    if (modalHost) modalHost.hidden = true;
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-modal-close]")) {
      closeModal();
      return;
    }
    if (event.target.classList && event.target.classList.contains("modal-backdrop")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });

  /* ---------- Exports, print, pagination ---------- */

  function exportTable(table, name) {
    name = name || (document.title.split("·")[0].trim().toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-export");

    if (!table) {
      downloadText(name + ".txt", document.querySelector("main").innerText);
      toast("Export ready · " + name + ".txt");
      return;
    }

    var lines = [];
    table.querySelectorAll("tr").forEach(function (tr) {
      var cells = Array.prototype.map.call(tr.querySelectorAll("th, td"), function (cell) {
        return '"' + cell.textContent.replace(/\s+/g, " ").trim().replace(/"/g, '""') + '"';
      });
      if (cells.length) lines.push(cells.join(","));
    });

    downloadText(name + ".csv", lines.join("\n"), "text/csv");
    toast("Export ready · " + name + ".csv");
  }

  function nearestTable(node) {
    var card = node.closest(".card");
    return (card && card.querySelector(".data-table")) || firstTable();
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    var label = button.textContent.replace(/\s+/g, " ").trim();

    if (/^Export/i.test(label)) {
      event.preventDefault();
      exportTable(nearestTable(button));
      return;
    }

    if (label === "Print") {
      window.print();
      return;
    }

    var pageBtn = button.closest(".pagination .page-btn");
    if (pageBtn && /^\d+$/.test(pageBtn.textContent.trim())) {
      pageBtn.parentElement.querySelectorAll(".page-btn").forEach(function (item) {
        item.classList.toggle("is-active", item === pageBtn);
      });
    }
  });

  /* ---------- Filter modal (works off the table's status cells) ---------- */

  function openFilter(table) {
    table = table || firstTable();
    if (!table) return toast("No records to filter on this screen.");

    var counts = {};
    table.querySelectorAll("tbody tr").forEach(function (row) {
      var badge = row.querySelector(".status, .chip");
      if (!badge) return;
      var label = badge.textContent.trim();
      counts[label] = (counts[label] || 0) + 1;
    });

    var labels = Object.keys(counts);
    var options = labels.map(function (label) {
      return (
        '<label class="filter-option"><input type="checkbox" value="' + esc(label) + '" checked>' +
        esc(label) + '<span class="chip chip-gray">' + counts[label] + "</span></label>"
      );
    }).join("");

    openModal({
      title: "Filter Records",
      sub: "Show rows by pipeline status. Applies to the table on this screen.",
      body:
        '<div class="filter-list">' + (options || '<span class="muted small">No status values found.</span>') + "</div>" +
        '<div class="modal-actions">' +
        '<button class="btn btn-outline" type="button" data-filter-reset>Reset</button>' +
        '<button class="btn btn-primary" type="button" data-filter-apply>Apply filters</button>' +
        "</div>"
    });

    modalHost.querySelector("[data-filter-apply]").addEventListener("click", function () {
      var selected = {};
      modalHost.querySelectorAll(".filter-option input:checked").forEach(function (input) {
        selected[input.value] = true;
      });

      table.querySelectorAll("tbody tr").forEach(function (row) {
        var badge = row.querySelector(".status, .chip");
        if (!badge) return;
        row.hidden = !selected[badge.textContent.trim()];
      });

      closeModal();
      toast("Filters applied · " + Object.keys(selected).length + " statuses shown");
    });

    modalHost.querySelector("[data-filter-reset]").addEventListener("click", function () {
      table.querySelectorAll("tbody tr").forEach(function (row) { row.hidden = false; });
      closeModal();
      toast("Filters cleared");
    });
  }

  function filterPreset(text) {
    var table = firstTable();
    if (!table) return;
    var shown = 0;
    table.querySelectorAll("tbody tr").forEach(function (row) {
      var match = row.textContent.toLowerCase().indexOf(text.toLowerCase()) !== -1;
      row.hidden = !match;
      if (match) shown++;
    });
    toast("Showing " + shown + " rows matching “" + text + "”");
  }

  /* ---------- Info & run modals ---------- */

  function openInfo(title, sub, items) {
    openModal({
      title: title,
      sub: sub,
      body:
        '<div class="info-list">' +
        items.map(function (item) {
          return (
            '<div class="info-item"><span class="info-dot"></span><div>' +
            '<div class="info-time">' + esc(item.time) + "</div>" +
            '<div class="info-title">' + esc(item.title) + "</div>" +
            '<div class="info-note">' + esc(item.note) + "</div>" +
            "</div></div>"
          );
        }).join("") +
        "</div>" +
        '<div class="modal-actions"><button class="btn btn-outline" type="button" data-modal-close>Close</button></div>'
    });
  }

  function runAction(label) {
    openModal({
      title: label,
      sub: "Running now · this usually takes a few seconds.",
      body:
        '<div class="run-box">' +
        '<div class="run-bar"><span></span></div>' +
        '<p class="run-note">Validating records against active policy and refreshing the queue…</p>' +
        "</div>"
    });

    setTimeout(function () {
      closeModal();
      toast(label + " completed · queue refreshed");
    }, 1500);
  }

  /* ---------- Create flows ---------- */

  var FORMS = {
    lead: {
      title: "Add Single Lead",
      sub: "Creates a borrower intake record at the top of the lead queue.",
      submit: "Create lead",
      fields: [
        { name: "name", label: "Applicant name", placeholder: "Ravi Deshmukh", required: true },
        { name: "entity", label: "Entity", placeholder: "Deshmukh Traders LLP", required: true },
        { name: "pan", label: "PAN", placeholder: "AABCD1234E" },
        { name: "product", label: "Product", type: "select", options: ["MSME Working Capital", "Personal Loan", "Home Loan", "Machinery & Medical"] },
        { name: "amount", label: "Amount (₹)", type: "number", placeholder: "2500000" }
      ]
    },
    scheme: {
      title: "Create New Scheme",
      sub: "Adds a lending scheme card to the product portfolio.",
      submit: "Create scheme",
      fields: [
        { name: "title", label: "Scheme name", placeholder: "Working Capital Express", required: true },
        { name: "quantum", label: "Quantum limit", placeholder: "₹5 L – ₹2 Cr" },
        { name: "interest", label: "Interest band", placeholder: "11.00% – 13.50%" },
        { name: "tenure", label: "Tenure", placeholder: "12 – 48 Mos" },
        { name: "fee", label: "Processing fee", placeholder: "0.75%" }
      ]
    },
    rulecard: {
      title: "New Rulecard",
      sub: "Adds a draft rulecard to the BRE registry.",
      submit: "Create rulecard",
      fields: [
        { name: "title", label: "Rulecard", placeholder: "MSME-07 · Equipment Finance", required: true },
        { name: "product", label: "Products", placeholder: "Equipment · Term" },
        { name: "rules", label: "Rules", type: "number", placeholder: "64" }
      ]
    },
    batch: {
      title: "New Disbursement Batch",
      sub: "Creates a maker batch for checker release.",
      submit: "Create batch",
      fields: [
        { name: "bank", label: "Beneficiary bank", type: "select", options: ["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank"] },
        { name: "loans", label: "Loans", type: "number", placeholder: "12" },
        { name: "amount", label: "Amount (₹)", type: "number", placeholder: "45000000" },
        { name: "mode", label: "Mode", type: "select", options: ["RTGS", "NEFT", "IMPS"] }
      ]
    },
    partner: {
      title: "Add Partner Bank",
      sub: "Adds a new co-lending line to the syndication desk.",
      submit: "Add partner",
      fields: [
        { name: "bank", label: "Bank", placeholder: "IDFC First Bank", required: true },
        { name: "split", label: "Split", placeholder: "80:20" },
        { name: "line", label: "Sanctioned line (₹ Cr)", type: "number", placeholder: "100" }
      ]
    },
    level: {
      title: "New Approval Level",
      sub: "Adds a delegated authority level to the matrix.",
      submit: "Create level",
      fields: [
        { name: "authority", label: "Authority", placeholder: "Regional Credit Head", required: true },
        { name: "role", label: "Role", placeholder: "Underwriting" },
        { name: "limit", label: "Max limit (₹)", type: "number", placeholder: "20000000" },
        { name: "conditions", label: "Conditions", placeholder: "Bureau ≥ 720 · DTI ≤ 40%" }
      ]
    },
    report: {
      title: "New Report",
      sub: "Adds a saved report to the analytics library.",
      submit: "Create report",
      fields: [
        { name: "title", label: "Report name", placeholder: "Co-Lending Volume Pack", required: true },
        { name: "type", label: "Format", type: "select", options: ["XLSX", "CSV", "PDF"] },
        { name: "frequency", label: "Frequency", type: "select", options: ["Daily", "Weekly", "Monthly"] }
      ]
    },
    assign: {
      title: "Assign Cases",
      sub: "Reassigns watchlist cases to a recovery owner.",
      submit: "Assign cases",
      fields: [
        { name: "bucket", label: "Bucket", type: "select", options: ["SMA-1", "SMA-2", "NPA"] },
        { name: "owner", label: "Recovery owner", type: "select", options: ["Priya N. · Desk 02", "Arjun M. · Desk 01", "Legal · Recovery Cell"] }
      ]
    }
  };

  function fieldHtml(field) {
    var control;
    if (field.type === "select") {
      control = "<select name=\"" + field.name + "\">" + field.options.map(function (option) {
        return "<option>" + esc(option) + "</option>";
      }).join("") + "</select>";
    } else {
      control =
        '<input name="' + field.name + '" type="' + (field.type || "text") + '"' +
        ' placeholder="' + esc(field.placeholder || "") + '"' +
        (field.required ? " required" : "") + ">";
    }
    return '<div class="field-group"><label class="field-label">' + esc(field.label) + '</label><div class="input">' + control + "</div></div>";
  }

  function openCreate(type) {
    var form = FORMS[type];
    if (!form) return;
    openModal({
      title: form.title,
      sub: form.sub,
      body:
        '<form data-create-form="' + type + '" novalidate>' +
        form.fields.map(fieldHtml).join("") +
        '<div class="modal-actions">' +
        '<button class="btn btn-outline" type="button" data-modal-close>Cancel</button>' +
        '<button class="btn btn-primary" type="submit"><i class="icon" data-icon="plus"></i>' + esc(form.submit) + "</button>" +
        "</div></form>"
    });
  }

  // Sandboxed previews block native submission: bridge modal form buttons
  document.addEventListener("click", function (event) {
    var button = event.target.closest('[data-create-form] button[type="submit"]');
    if (!button) return;
    var form = button.closest("form");
    event.preventDefault();
    if (form.reportValidity()) {
      form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    }
  });

  document.addEventListener("submit", function (event) {
    var form = event.target.closest("[data-create-form]");
    if (!form) return;
    event.preventDefault();

    var values = {};
    new FormData(form).forEach(function (value, key) { values[key] = value; });
    var type = form.getAttribute("data-create-form");
    closeModal();
    if (CREATORS[type]) CREATORS[type](values);
  });

  /* ---------- Creators: actually add records to the screen ---------- */

  function bumpCount(needle, delta) {
    var tabs = document.querySelectorAll(".tab, .queue-tab");
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].textContent.indexOf(needle) === 0) {
        var counter = tabs[i].querySelector(".tab-count");
        if (!counter) continue;
        var value = parseInt(counter.textContent.replace(/[^\d]/g, ""), 10) || 0;
        counter.textContent = (value + delta).toLocaleString("en-IN");
        return;
      }
    }
  }

  function prependRow(html) {
    var tbody = firstTable() && firstTable().querySelector("tbody");
    if (!tbody) return false;
    var template = document.createElement("tbody");
    template.innerHTML = html;
    tbody.prepend(template.firstElementChild);
    return true;
  }

  var CREATORS = {
    lead: function (values) {
      var id = "LD-2026-" + (1000 + Math.floor(Math.random() * 9000));
      var initials = values.name.split(/\s+/).map(function (part) { return part[0]; }).slice(0, 2).join("").toUpperCase();
      var ok = prependRow(
        '<tr><td><span class="checkbox" aria-hidden="true"></span></td>' +
        '<td><div class="applicant-cell"><span class="avatar avatar-violet avatar-sm">' + esc(initials) + "</span><div>" +
        '<div class="cell-main">' + esc(values.name) + ' <span class="applicant-id">' + id + "</span></div>" +
        '<div class="cell-sub">' + esc(values.entity) + " • PAN: " + esc(values.pan || "Pending") + "</div>" +
        '<div class="cell-sub"><i class="icon" data-icon="clock" style="width:10px;height:10px"></i>Just now • Mumbai, MH</div>' +
        "</div></div></td>" +
        '<td><div class="cell-main">Direct Web Portal</div><div class="cell-sub">Manual entry</div></td>' +
        '<td><div class="cell-strong num">' + inr(values.amount) + '</div><div class="cell-sub">' + esc(values.product) + "</div></td>" +
        '<td><span class="score score-mid">Pending CIBIL</span></td>' +
        '<td><span class="status status-violet"><span class="dot"></span>New / Unassigned</span></td>' +
        '<td><div class="row-actions"><a class="btn-action" href="lead-detail.html"><i class="icon" data-icon="eye"></i>View Details</a>' +
        '<a class="btn-action is-primary" href="application.html">Convert <i class="icon" data-icon="arrow-right"></i></a></div></td></tr>'
      );
      if (ok) {
        bumpCount("All Leads", 1);
        bumpCount("New / Unassigned", 1);
        toast("Lead " + id + " created · " + values.name);
      }
    },

    scheme: function (values) {
      var grid = document.querySelector(".scheme-grid");
      if (!grid) return;
      var card = document.createElement("article");
      card.className = "scheme-card";
      card.innerHTML =
        '<div class="scheme-badges"><span class="chip chip-green">NEW SCHEME</span><span class="scheme-active"><span class="dot dot-green"></span>Active</span></div>' +
        '<div class="scheme-title-row"><h3 class="scheme-title">' + esc(values.title) + '</h3><span class="scheme-code">SCH-NEW-01</span></div>' +
        '<p class="scheme-desc">Newly configured lending scheme · pending rulecard binding.</p>' +
        '<div class="scheme-params">' +
        '<div class="param"><div class="param-label">Quantum Limit</div><div class="param-value">' + esc(values.quantum || "₹10 L – ₹5 Cr") + "</div></div>" +
        '<div class="param"><div class="param-label">Interest Band</div><div class="param-value is-violet">' + esc(values.interest || "11.00% – 13.00%") + "</div></div>" +
        '<div class="param"><div class="param-label">Tenure</div><div class="param-value">' + esc(values.tenure || "12 – 60 Mos") + "</div></div>" +
        '<div class="param"><div class="param-label">Proc. Fee</div><div class="param-value">' + esc(values.fee || "0.75%") + "</div></div>" +
        "</div>" +
        '<div class="scheme-actions"><button class="btn btn-outline btn-sm" type="button">Rulecard &amp; BRE</button><button class="btn btn-primary btn-sm" type="button">Queue (0)</button></div>';
      grid.prepend(card);
      if (window.injectIcons) injectIcons(card);
      toast("Scheme created · " + values.title);
    },

    rulecard: function (values) {
      var ok = prependRow(
        "<tr><td><div class=\"cell-main\">" + esc(values.title) + '</div><div class="cell-sub">BRE v4 engine</div></td>' +
        '<td><span class="chip chip-violet">v1.0</span></td>' +
        "<td>" + esc(values.product || "All products") + "</td>" +
        '<td class="num">' + esc(values.rules || "0") + "</td>" +
        "<td>Just now</td>" +
        '<td><span class="status status-amber"><span class="dot"></span>Draft</span></td></tr>'
      );
      if (ok) toast("Rulecard created · " + values.title);
    },

    batch: function (values) {
      var id = "DB-2026-" + (1000 + Math.floor(Math.random() * 9000));
      var ok = prependRow(
        '<tr><td><span class="cell-id">' + id + '</span><div class="cell-sub">Maker: You</div></td>' +
        '<td class="num">' + (values.loans || 1) + " loans</td>" +
        "<td>" + esc(values.bank) + " • ****0000</td>" +
        '<td class="cell-strong num">' + inr(values.amount) + "</td>" +
        '<td><span class="chip chip-gray">' + esc(values.mode) + "</span></td>" +
        "<td>Just now</td>" +
        '<td><span class="status status-violet"><span class="dot"></span>Pending release</span></td></tr>'
      );
      if (ok) toast("Batch " + id + " created · awaiting checker");
    },

    partner: function (values) {
      var grid = document.querySelector(".scheme-grid");
      if (!grid) return;
      var card = document.createElement("article");
      card.className = "scheme-card";
      card.innerHTML =
        '<div class="scheme-badges"><span class="chip chip-green">' + esc(values.bank) + '</span><span class="scheme-active"><span class="dot dot-green"></span>Active</span></div>' +
        '<div class="scheme-title-row"><h3 class="scheme-title">' + esc(values.bank) + '</h3><span class="scheme-code">' + esc(values.split || "80:20") + "</span></div>" +
        '<p class="scheme-desc">Newly onboarded co-lending partner line.</p>' +
        '<div class="scheme-params">' +
        '<div class="param"><div class="param-label">Sanctioned Line</div><div class="param-value">₹' + esc(values.line || "0") + " Cr</div></div>" +
        '<div class="param"><div class="param-label">Utilized</div><div class="param-value is-violet">₹0 Cr</div></div>' +
        "</div>" +
        '<div class="scheme-tags"><span class="tag"><i class="icon" data-icon="shield-check"></i>FLDG 10%</span><span style="margin-left:auto">Settlement T+1</span></div>';
      grid.prepend(card);
      if (window.injectIcons) injectIcons(card);
      toast("Partner added · " + values.bank);
    },

    level: function (values) {
      var ok = prependRow(
        '<tr><td><span class="chip chip-gray">L5</span></td>' +
        '<td><div class="cell-main">' + esc(values.authority) + '</div><div class="cell-sub">Maker-checker</div></td>' +
        "<td>" + esc(values.role || "Underwriting") + "</td>" +
        '<td class="cell-strong num">' + inr(values.limit) + "</td>" +
        "<td>" + esc(values.conditions || "Standard policy") + "</td>" +
        '<td><span class="status status-green"><span class="dot"></span>Active</span></td></tr>'
      );
      if (ok) toast("Approval level created · " + values.authority);
    },

    report: function (values) {
      var ok = prependRow(
        '<tr><td><div class="cell-main">' + esc(values.title) + '</div><div class="cell-sub">New saved report</div></td>' +
        '<td><span class="chip chip-gray">' + esc(values.type) + "</span></td>" +
        "<td>" + esc(values.frequency) + "</td>" +
        "<td>You</td>" +
        "<td>Just now</td>" +
        '<td><span class="status status-amber"><span class="dot"></span>Queued</span></td></tr>'
      );
      if (ok) toast("Report created · " + values.title);
    },

    assign: function (values) {
      var table = firstTable();
      if (!table) return;
      var changed = 0;
      table.querySelectorAll("tbody tr").forEach(function (row) {
        var cells = row.querySelectorAll("td");
        if (cells.length < 6) return;
        if (cells[2].textContent.trim().indexOf(values.bucket) === -1) return;
        cells[5].textContent = values.owner;
        changed++;
      });
      toast(changed + " " + values.bucket + " cases assigned to " + values.owner);
    }
  };

  /* ---------- Product sheet & CAM downloads ---------- */

  function downloadProductSheet() {
    downloadText(
      "lendflow-product-sheet-sch-msme-01.txt",
      [
        "LendFlow Enterprise · Product Sheet",
        "Scheme: MSME Business Credit (SCH-MSME-01)",
        "Quantum: ₹10 L – ₹5.00 Cr · Interest: 10.75% – 12.50% p.a.",
        "Tenure: 12 – 60 months · Moratorium up to 6 months",
        "Processing fee: 0.50% – 1.00% · Disbursement SLA: 24–48 hrs",
        "Security: CGTMSE backed · collateral-free up to ₹2 Cr",
        "Syndication: SBI (80:20), PNB",
        "",
        "Property of manavportfolio.in"
      ].join("\n")
    );
    toast("Product sheet downloaded");
  }

  function downloadCam() {
    var entity = document.querySelector(".hero-title");
    var appId = (document.querySelector(".hero-crumbs .crumb:last-child") || {}).textContent || "Application";
    downloadText(
      "lendflow-cam-" + String(appId).trim().toLowerCase() + ".txt",
      [
        "LendFlow Enterprise · Credit Appraisal Memo (draft)",
        "Application: " + String(appId).trim(),
        "Borrower: " + (entity ? entity.textContent.trim() : "—"),
        "",
        "Summary",
        "• Credit assessment: bureau and PD reviewed by the underwriting desk.",
        "• Documents: see the application detail page for the checklist.",
        "• Recommendation: subject to approval matrix L2 delegated authority.",
        "",
        "Property of manavportfolio.in"
      ].join("\n")
    );
    toast("CAM downloaded");
  }

  /* ---------- Page CTA map ---------- */

  var VERSIONS = [
    { time: "18 Dec 2026 · 12:10 PM", title: "v4.2 published", note: "L3 limit raised to ₹5 Cr · by manavportfolio.in" },
    { time: "02 Dec 2026 · 04:26 PM", title: "v4.1 published", note: "Co-lending consent condition added" },
    { time: "14 Nov 2026 · 10:02 AM", title: "v4.0 published", note: "Maker-checker quorum changed to 3" }
  ];

  var CHANGELOG = [
    { time: "Today · 12:10 PM", title: "MSME-01 v4.2 published", note: "128 rules · Rohan Verma" },
    { time: "Yesterday · 06:22 PM", title: "RET-02 v3.8 published", note: "96 rules · Ananya Pathak" },
    { time: "12 Dec 2026", title: "MORT-03 v2.1 draft", note: "142 rules · pending review" }
  ];

  var PAGE_ACTIONS = {
    "leads.html": {
      "Add Single Lead": function () { openCreate("lead"); }
    },
    "loan-applications.html": {
      "New Application": function () { location.href = "application.html"; }
    },
    "products.html": {
      "Create New Scheme": function () { openCreate("scheme"); }
    },
    "application.html": {
      "Download Product Sheet": downloadProductSheet
    },
    "application-detail.html": {
      "Download CAM": downloadCam
    },
    "lender-matching.html": {
      "Matching Rules": function () { openInfo("Matching Rules", "How lender offers are ranked", VERSIONS); },
      "Auto-Match Queue": function () { runAction("Auto-match queue"); }
    },
    "kyc-verification.html": {
      "Pending Only": function () { filterPreset("Pending"); },
      "Start Video KYC": function () { runAction("Video KYC session"); }
    },
    "credit-underwriting.html": {
      "Bulk CAM Export": function () { exportTable(firstTable(), "cam-queue"); },
      "Auto-Underwrite": function () { runAction("Auto-underwrite"); }
    },
    "approval-matrix.html": {
      "Version History": function () { openInfo("Version History", "Approval matrix changes", VERSIONS); },
      "New Level": function () { openCreate("level"); }
    },
    "disbursements.html": {
      "Bank File": function () { exportTable(firstTable(), "bank-file"); },
      "New Batch": function () { openCreate("batch"); }
    },
    "loan-accounts.html": {
      "Export Book": function () { exportTable(firstTable(), "loan-book"); },
      "Recalculate Interest": function () { runAction("Interest recalculation"); }
    },
    "collections-npa.html": {
      "Recovery Report": function () { exportTable(firstTable(), "recovery-report"); },
      "Assign Cases": function () { openCreate("assign"); }
    },
    "partner-banks.html": {
      "Line Statement": function () { exportTable(null, "partner-line-statement"); },
      "Add Partner": function () { openCreate("partner"); }
    },
    "rule-engine.html": {
      "Change Log": function () { openInfo("Change Log", "Recent rulecard activity", CHANGELOG); },
      "New Rulecard": function () { openCreate("rulecard"); }
    },
    "reports-analytics.html": {
      "New Report": function () { openCreate("report"); }
    },
    "audit-trail.html": {
      "Saved Filters": function () { openFilter(firstTable()); }
    }
  };

  document.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;

    var actions = PAGE_ACTIONS[pageFile()];
    if (!actions) return;

    var label = button.textContent.replace(/\s+/g, " ").trim();
    if (actions[label]) {
      event.preventDefault();
      actions[label]();
    }
  });

  window.UI = {
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    exportTable: exportTable,
    openFilter: openFilter
  };
})();
