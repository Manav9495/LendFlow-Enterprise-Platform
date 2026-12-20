/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Micro-interactions
   - entrance stagger for hero / cards
   - count-up for KPI values (text-only nodes)
   - growth animation for bars and meters
   - ripple feedback on buttons
   All effects respect prefers-reduced-motion.
   ============================================================ */

(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function countUp(el) {
    if (el.children.length) return; // never destroy nested markup
    var text = el.textContent;
    var match = text.match(/^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!match) return;

    var target = parseFloat(match[2].replace(/,/g, ""));
    if (!isFinite(target) || target === 0) return;

    var decimals = (match[2].split(".")[1] || "").length;
    var start = null;
    var duration = 900;

    function frame(now) {
      if (start === null) start = now;
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = target * eased;
      el.textContent =
        match[1] +
        value.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) +
        match[3];
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = text;
    }

    requestAnimationFrame(frame);
  }

  // Ripple feedback
  document.addEventListener("click", function (event) {
    if (reduce) return;
    var btn = event.target.closest(".btn, .btn-action, .tab, .queue-tab, .page-btn, .sso-btn, .range-tab");
    if (!btn) return;

    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 2;
    var ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = event.clientX - rect.left - size / 2 + "px";
    ripple.style.top = event.clientY - rect.top - size / 2 + "px";
    btn.appendChild(ripple);
    window.setTimeout(function () { ripple.remove(); }, 650);
  });

  document.addEventListener("DOMContentLoaded", function () {
    // Entrance stagger
    var stagger = 0;
    document.querySelectorAll(".hero, .kpi, .card, .scheme-card, .panel, .param-card, .feature-card").forEach(function (el) {
      if (el.closest("[hidden]")) return; // skip hidden wizard steps - they are shown instantly
      el.classList.add("enter");
      el.style.animationDelay = Math.min(stagger, 360) + "ms";
      stagger += 40;
    });

    if (reduce) return;

    document.querySelectorAll(".kpi-value").forEach(countUp);

    // Meters / progress tracks grow from zero
    document.querySelectorAll(".meter > span, .channel-track > span, .stage-track > span").forEach(function (bar) {
      var width = bar.style.width;
      if (!width) return;
      bar.style.width = "0";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { bar.style.width = width; });
      });
    });

    // Bar chart columns grow from the baseline
    document.querySelectorAll(".bar").forEach(function (bar, index) {
      var height = bar.style.height;
      if (!height) return;
      bar.style.height = "0";
      bar.style.transition = "height 0.6s cubic-bezier(0.2, 0.7, 0.3, 1)";
      bar.style.transitionDelay = Math.min(index * 30, 300) + "ms";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { bar.style.height = height; });
      });
    });
  });
})();
