// DealHound — Black Friday Deal Finder. Plain vanilla JS, no network calls.
// Deals come from data.js (window.DEALS). All filtering happens locally.

(function () {
  "use strict";

  var DEALS = window.DEALS || [];
  var META = window.DEAL_META || {};

  // ---------- helpers ----------
  function money(n) {
    return "$" + n.toFixed(2).replace(/\.00$/, "");
  }
  function pctOff(d) {
    return Math.round((1 - d.salePrice / d.usualPrice) * 100);
  }
  function saved(d) {
    return d.usualPrice - d.salePrice;
  }
  // The "is it really a deal" signal. Based only on the discount depth:
  // 40%+ real deal, 20-39% good deal, 10-19% warm (small cut), under 10% weak.
  function verdict(d) {
    var p = pctOff(d);
    if (p >= 40) return { label: "REAL DEAL", cls: "v-real", why: "40% or more off the usual price." };
    if (p >= 20) return { label: "GOOD DEAL", cls: "v-good", why: "20-39% off — a solid saving." };
    if (p >= 10) return { label: "WARM", cls: "v-warm", why: "Only 10-19% off. A cut, not a steal." };
    return { label: "WEAK", cls: "v-weak", why: "Under 10% off. Not worth rushing for." };
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function initials(cat) {
    return cat.split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
  }

  // ---------- state ----------
  var state = { q: "", category: "All", store: "All", minDiscount: 0, realOnly: false, sort: "saving" };

  var els = {};
  ["q", "category", "store", "minDiscount", "sort", "realOnly", "grid", "count", "stats", "empty", "modal", "modalBody"].forEach(function (id) {
    els[id] = document.getElementById(id);
  });

  function fillSelects() {
    var cats = [], stores = [];
    DEALS.forEach(function (d) {
      if (cats.indexOf(d.category) === -1) cats.push(d.category);
      if (stores.indexOf(d.store) === -1) stores.push(d.store);
    });
    cats.sort();
    stores.sort();
    cats.forEach(function (c) {
      var o = document.createElement("option"); o.value = c; o.textContent = c; els.category.appendChild(o);
    });
    stores.forEach(function (s) {
      var o = document.createElement("option"); o.value = s; o.textContent = s; els.store.appendChild(o);
    });
  }

  function applyParams() {
    var p = new URLSearchParams(window.location.search);
    if (p.get("q")) { state.q = p.get("q"); els.q.value = state.q; }
    if (p.get("category")) { state.category = p.get("category"); els.category.value = state.category; }
    if (p.get("store")) { state.store = p.get("store"); els.store.value = state.store; }
    if (p.get("minDiscount")) { state.minDiscount = parseInt(p.get("minDiscount"), 10) || 0; els.minDiscount.value = String(state.minDiscount); }
    if (p.get("sort")) { state.sort = p.get("sort"); els.sort.value = state.sort; }
    if (p.get("real") === "1") { state.realOnly = true; els.realOnly.checked = true; }
    return p.get("deal");
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = DEALS.filter(function (d) {
      if (state.category !== "All" && d.category !== state.category) return false;
      if (state.store !== "All" && d.store !== state.store) return false;
      if (pctOff(d) < state.minDiscount) return false;
      if (state.realOnly && verdict(d).label !== "REAL DEAL") return false;
      if (q && (d.name + " " + d.store + " " + d.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    var sorts = {
      saving: function (a, b) { return saved(b) - saved(a); },
      pct: function (a, b) { return pctOff(b) - pctOff(a); },
      low: function (a, b) { return a.salePrice - b.salePrice; },
      high: function (a, b) { return b.salePrice - a.salePrice; }
    };
    list.sort(sorts[state.sort] || sorts.saving);
    return list;
  }

  function cardHTML(d) {
    var v = verdict(d);
    return '<article class="card" data-id="' + esc(d.id) + '" tabindex="0">' +
      '<div class="tile" aria-hidden="true">' + esc(initials(d.category)) + '</div>' +
      '<div class="card-body">' +
      '<h3>' + esc(d.name) + '</h3>' +
      '<p class="meta"><span class="store">' + esc(d.store) + '</span> &middot; ' + esc(d.category) + '</p>' +
      '<p class="price"><span class="sale">' + money(d.salePrice) + '</span> <s>' + money(d.usualPrice) + '</s></p>' +
      '<p class="save">Save ' + money(saved(d)) + ' (' + pctOff(d) + '% off)</p>' +
      '<p><span class="verdict ' + v.cls + '">' + v.label + '</span></p>' +
      '<p class="note">' + esc(d.note) + '</p>' +
      '<p class="src">Source: <a href="' + esc(d.sourceUrl) + '" target="_blank" rel="noopener">' + esc(d.source) + '</a> &middot; checked ' + esc(d.checkedAt) + '</p>' +
      '</div></article>';
  }

  function renderStats() {
    var total = 0, best = 0;
    DEALS.forEach(function (d) { total += saved(d); if (pctOff(d) > best) best = pctOff(d); });
    var stores = {};
    DEALS.forEach(function (d) { stores[d.store] = 1; });
    els.stats.innerHTML =
      "<strong>" + DEALS.length + " deals</strong> checked &middot; " +
      "<strong>" + Object.keys(stores).length + " stores</strong> &middot; " +
      "<strong>" + money(total) + "</strong> total savings &middot; " +
      "biggest cut <strong>" + best + "%</strong>";
  }

  function render() {
    var list = filtered();
    els.grid.innerHTML = list.map(cardHTML).join("");
    els.count.textContent = list.length + (list.length === 1 ? " deal" : " deals") +
      (list.length !== DEALS.length ? " of " + DEALS.length : "");
    els.empty.style.display = list.length ? "none" : "block";
  }

  // ---------- detail modal ----------
  function openDeal(id) {
    var d = null;
    DEALS.forEach(function (x) { if (x.id === id) d = x; });
    if (!d) return;
    var v = verdict(d);
    els.modalBody.innerHTML =
      '<h2>' + esc(d.name) + '</h2>' +
      '<p class="meta"><span class="store">' + esc(d.store) + '</span> &middot; ' + esc(d.category) + '</p>' +
      '<p class="price big"><span class="sale">' + money(d.salePrice) + '</span> <s>' + money(d.usualPrice) + '</s></p>' +
      '<p class="save">Save ' + money(saved(d)) + ' — ' + pctOff(d) + '% off the usual price.</p>' +
      '<p><span class="verdict ' + v.cls + '">' + v.label + '</span> ' + esc(v.why) + '</p>' +
      '<p class="note">' + esc(d.note) + '</p>' +
      '<p class="src">Verified against <a href="' + esc(d.sourceUrl) + '" target="_blank" rel="noopener">' + esc(d.source) + '</a> — checked ' + esc(d.checkedAt) + '.</p>' +
      '<p class="fine">Prices move fast on Black Friday weekend. Confirm the price at the store before you buy.</p>' +
      '<button id="modalClose" class="btn">Close</button>';
    els.modal.classList.add("open");
    var btn = document.getElementById("modalClose");
    if (btn) btn.addEventListener("click", closeDeal);
  }
  function closeDeal() { els.modal.classList.remove("open"); }

  // ---------- wire up ----------
  fillSelects();
  renderStats();
  var dealParam = applyParams();
  render();

  els.q.addEventListener("input", function () { state.q = els.q.value; render(); });
  els.category.addEventListener("change", function () { state.category = els.category.value; render(); });
  els.store.addEventListener("change", function () { state.store = els.store.value; render(); });
  els.minDiscount.addEventListener("change", function () { state.minDiscount = parseInt(els.minDiscount.value, 10) || 0; render(); });
  els.sort.addEventListener("change", function () { state.sort = els.sort.value; render(); });
  els.realOnly.addEventListener("change", function () { state.realOnly = els.realOnly.checked; render(); });

  els.grid.addEventListener("click", function (e) {
    var t = e.target;
    if (t.tagName === "A") return;
    var card = t.closest ? t.closest(".card") : null;
    if (card) openDeal(card.getAttribute("data-id"));
  });
  els.grid.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      var card = e.target.closest ? e.target.closest(".card") : null;
      if (card) openDeal(card.getAttribute("data-id"));
    }
  });
  els.modal.addEventListener("click", function (e) { if (e.target === els.modal) closeDeal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDeal(); });

  document.getElementById("year").textContent = new Date().getFullYear();
  var checked = document.getElementById("checkedAt");
  if (checked) checked.textContent = META.checkedAt || "";
  if (dealParam) openDeal(dealParam);
})();
