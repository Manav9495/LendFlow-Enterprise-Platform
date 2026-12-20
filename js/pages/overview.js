/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/* ============================================================
   Overview: timeframe tabs swap the cash-flow chart data
   ============================================================ */

(function () {
  var RANGES = {
    "Today": {
      labels: ["9a", "11a", "1p", "3p", "5p", "7p", "9p"],
      bars: [[22, 18], [30, 24], [18, 26], [26, 21], [34, 28], [28, 30], [20, 16]]
    },
    "This Week": {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      bars: [[62, 54], [78, 70], [54, 62], [84, 76], [90, 82], [40, 36], [30, 26]]
    },
    "MTD (Aug 2025)": {
      labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug (Now)"],
      bars: [[54, 44], [88, 82], [34, 86], [56, 52], [76, 68], [88, 82], [91, 84]]
    }
  };

  function apply(range) {
    var data = RANGES[range];
    if (!data) return;

    document.querySelectorAll(".bar-plot .bar-group").forEach(function (group, index) {
      var pair = data.bars[index] || [50, 40];
      var bars = group.querySelectorAll(".bar");
      var label = group.querySelector(".bar-label");

      bars.forEach(function (bar, barIndex) {
        bar.style.height = "0";
      });

      void group.offsetHeight; // reflow so the growth transition replays

      if (bars[0]) bars[0].style.height = pair[0] + "%";
      if (bars[1]) bars[1].style.height = pair[1] + "%";
      if (label) label.textContent = data.labels[index];
    });
  }

  document.addEventListener("click", function (event) {
    var tab = event.target.closest(".range-tab");
    if (!tab) return;

    document.querySelectorAll(".range-tab").forEach(function (item) {
      item.classList.toggle("is-active", item === tab);
    });

    var range = tab.textContent.trim();
    if (range === "Custom") {
      apply("MTD (Aug 2025)");
      if (window.UI) UI.toast("Custom range · showing MTD (Aug 2025) data");
      return;
    }

    apply(range);
  });
})();
