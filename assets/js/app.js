/* 옥시펫몰 — 드로어 메뉴, 품목 목록 필터·검색 */
(function () {
  "use strict";

  var drawer = document.getElementById("drawer");
  if (drawer) {
    var openDrawer = function () {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      var c = drawer.querySelector(".drawer-close");
      if (c) c.focus();
    };
    var closeDrawer = function () {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    document.querySelectorAll("[data-drawer-open]").forEach(function (el) {
      el.addEventListener("click", openDrawer);
    });
    document.querySelectorAll("[data-drawer-close]").forEach(function (el) {
      el.addEventListener("click", closeDrawer);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
    });
  }

  var list = document.getElementById("shopList");
  if (!list) return;

  var cards = Array.prototype.slice.call(list.querySelectorAll(".pcard"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".fchip"));
  var form = document.getElementById("shopSearch");
  var input = form ? form.querySelector('input[name="q"]') : null;
  var result = document.getElementById("resultLine");
  var empty = document.getElementById("emptyBox");
  var state = { cat: "all", q: "" };

  function readUrl() {
    var u = new URLSearchParams(window.location.search);
    state.cat = u.get("cat") || "all";
    state.q = (u.get("q") || "").trim();
    if (input) input.value = state.q;
  }

  function apply(updateUrl) {
    var q = state.q.toLowerCase();
    var shown = 0;
    cards.forEach(function (c) {
      var cat = c.getAttribute("data-cat");
      var text = (c.getAttribute("data-name") + " " + c.getAttribute("data-card") + " " + c.getAttribute("data-cat-name")).toLowerCase();
      var ok = (state.cat === "all" || cat === state.cat) && (!q || text.indexOf(q) !== -1);
      c.style.display = ok ? "" : "none";
      if (ok) shown++;
    });
    chips.forEach(function (ch) {
      var on = ch.getAttribute("data-cat") === state.cat;
      ch.classList.toggle("on", on);
      ch.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (result) {
      var label = state.cat === "all" ? "전체" : "";
      if (state.cat !== "all") {
        var chip = chips.filter(function (c) { return c.getAttribute("data-cat") === state.cat; })[0];
        if (chip) label = chip.getAttribute("data-label");
      }
      result.textContent = (state.q ? "'" + state.q + "' 검색 결과 · " : "") + label + " " + shown + "품목";
    }
    if (empty) empty.style.display = shown ? "none" : "";
    if (updateUrl && window.history && history.replaceState) {
      var p = new URLSearchParams();
      if (state.cat !== "all") p.set("cat", state.cat);
      if (state.q) p.set("q", state.q);
      var qs = p.toString();
      history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : ""));
    }
  }

  chips.forEach(function (ch) {
    ch.addEventListener("click", function (e) {
      e.preventDefault();
      state.cat = ch.getAttribute("data-cat");
      apply(true);
    });
  });
  if (form && input) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      state.q = input.value.trim();
      apply(true);
    });
    input.addEventListener("input", function () {
      state.q = input.value.trim();
      apply(true);
    });
  }
  readUrl();
  apply(false);
})();
