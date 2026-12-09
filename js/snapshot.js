// Statik sürümde sayfa, gösterge ve tablo sekmeleri arasında geçiş.
(function () {
  "use strict";

  function setPage(page) {
    document.body.setAttribute("data-dashboard-page", page);
    document.querySelectorAll("[data-dashboard-page-target]").forEach(function (button) {
      var selected = button.getAttribute("data-dashboard-page-target") === page;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", selected ? "true" : "false");
      button.setAttribute("tabindex", selected ? "0" : "-1");
    });
  }

  function setOverview(mode) {
    var template = document.getElementById("overview-" + mode);
    var board = document.getElementById("portfolioOverview");
    if (!template || !board) return;
    board.replaceChildren(template.content.cloneNode(true));
  }

  function setTable(tab) {
    var target = tab.getAttribute("aria-controls") || tab.id.replace("tableTab-", "") + "Table";
    document.querySelectorAll(".table-tab").forEach(function (item) {
      var active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll("#violationPageContent > .table-section").forEach(function (section) {
      var show = !!section.querySelector("#" + target);
      section.hidden = !show;
      section.setAttribute("aria-hidden", show ? "false" : "true");
    });
  }

  // Sekme düğmelerinin hangi tabloyu açtığını kayıt sırasına göre eşle.
  var tabIds = { "tableTab-violations": "violationsTable", "tableTab-overtime": "overtimeTable", "tableTab-absence": "absenceTable", "tableTab-leave": "leaveTable", "tableTab-holiday": "holidayTable" };
  document.querySelectorAll(".table-tab").forEach(function (tab) {
    if (tabIds[tab.id]) tab.setAttribute("aria-controls", tabIds[tab.id]);
  });

  document.addEventListener("click", function (event) {
    var page = event.target.closest("[data-dashboard-page-target]");
    if (page) { setPage(page.getAttribute("data-dashboard-page-target")); return; }

    var mode = event.target.closest("[data-overview-mode]");
    if (mode) { setOverview(mode.getAttribute("data-overview-mode")); return; }

    var series = event.target.closest("#overviewSeriesToggle");
    if (series) {
      var expanded = series.getAttribute("aria-expanded") !== "true";
      series.setAttribute("aria-expanded", String(expanded));
      var table = document.getElementById("overviewSeries");
      if (table) table.hidden = !expanded;
      return;
    }

    var tab = event.target.closest(".table-tab");
    if (tab) setTable(tab);
  });
})();
