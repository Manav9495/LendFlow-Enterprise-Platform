/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Application wizard: 8-step flow
   - step navigation (rail + next/back)
   - product card selection
   - live EMI preview
   - document upload states
   - review summary + submit
   ============================================================ */

(function () {
  var current = 1;
  var RATE = 11.25; // p.a.

  function stepPanels() {
    return Array.prototype.slice
      .call(document.querySelectorAll("[data-step-panel]"))
      .filter(function (panel) { return /^\d+$/.test(panel.getAttribute("data-step-panel")); });
  }

  function stepNodes() {
    return Array.prototype.slice.call(document.querySelectorAll("[data-step]"));
  }

  function inr(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }

  function go(step) {
    var panels = stepPanels();
    if (step < 1 || step > panels.length) return;

    current = step;
    panels.forEach(function (panel) {
      panel.hidden = Number(panel.getAttribute("data-step-panel")) !== step;
    });

    stepNodes().forEach(function (node) {
      var index = Number(node.getAttribute("data-step"));
      node.classList.toggle("is-active", index === step);
      node.classList.toggle("is-done", index < step);
    });

    document.querySelectorAll("[data-progress-chip]").forEach(function (chip) {
      chip.textContent = "Step " + step + " of 8";
    });

    if (step === 8) fillReview();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function fillReview() {
    var host = document.querySelector("[data-review]");
    if (!host) return;

    function value(name) {
      var field = document.querySelector('[name="' + name + '"]');
      return field && field.value ? field.value : "—";
    }

    var rows = [
      ["Loan amount", inr(value("amount")) + " · " + value("tenure") + " months"],
      ["End use", value("endUse")],
      ["Applicant", value("fullName")],
      ["PAN", value("pan")],
      ["City", value("city")],
      ["Constitution", value("constitution")],
      ["Annual turnover", inr(value("turnover"))],
      ["Primary bank", value("bank")]
    ];

    host.innerHTML = rows.map(function (row) {
      return '<div class="review-item"><span class="kv-label">' + row[0] +
        '</span><span class="kv-value">' + String(row[1]).replace(/</g, "&lt;") + "</span></div>";
    }).join("");
  }

  function updateEmi() {
    var amountField = document.querySelector("[data-emi-amount]");
    var tenureField = document.querySelector("[data-emi-tenure]");
    if (!amountField || !tenureField) return;

    var amount = Number(amountField.value) || 0;
    var months = Number(tenureField.value) || 12;
    var rate = RATE / 12 / 100;
    var factor = Math.pow(1 + rate, months);
    var emi = rate === 0 ? amount / months : (amount * rate * factor) / (factor - 1);

    var emiNode = document.querySelector("[data-emi]");
    if (emiNode) emiNode.textContent = inr(emi);

    var interestNode = document.querySelector("[data-interest-total]");
    if (interestNode) interestNode.textContent = inr(emi * months - amount);

    var feeNode = document.querySelector("[data-fee]");
    if (feeNode) feeNode.textContent = inr(amount * 0.01);
  }

  document.addEventListener("click", function (event) {
    var product = event.target.closest(".product-card");
    if (product) {
      document.querySelectorAll(".product-card").forEach(function (item) {
        item.classList.toggle("is-selected", item === product);
        item.setAttribute("aria-pressed", item === product ? "true" : "false");
      });
      return;
    }

    var stepButton = event.target.closest("[data-step]");
    if (stepButton) {
      go(Number(stepButton.getAttribute("data-step")));
      return;
    }

    var gotoButton = event.target.closest("[data-go]");
    if (gotoButton) {
      go(Number(gotoButton.getAttribute("data-go")));
      return;
    }

    if (event.target.closest("[data-back]")) go(current - 1);
  });

  document.addEventListener("submit", function (event) {
    var form = event.target.closest("[data-step-form]");
    if (!form) return;
    event.preventDefault();

    if (form.hasAttribute("data-final")) {
      var reference = "APP-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
      var refNode = document.querySelector("[data-ref]");
      if (refNode) refNode.textContent = reference;
      form.hidden = true;
      var success = document.querySelector("[data-success]");
      if (success) success.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    go(current + 1);
  });

  document.addEventListener("input", function (event) {
    if (event.target.matches("[data-emi-amount], [data-emi-tenure]")) updateEmi();
  });

  document.addEventListener("change", function (event) {
    if (event.target.matches("[data-emi-amount], [data-emi-tenure]")) updateEmi();

    var upload = event.target.closest("[data-upload]");
    if (upload && upload.files && upload.files.length) {
      var state = upload.closest(".upload-row").querySelector("[data-upload-state]");
      state.textContent = "Uploaded · " + upload.files[0].name;
      state.className = "chip chip-green";
    }
  });

  document.addEventListener("DOMContentLoaded", updateEmi);
})();
