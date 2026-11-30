/* ==========================================================================
   HILL MAX EMPIRE LTD — Gallery
   Portfolio category filtering + accessible image lightbox.
   ========================================================================== */
(function () {
  "use strict";

  var grid = document.querySelector("[data-proj-grid]");
  if (!grid) return;

  // ---- Render portfolio items from config (if grid is empty / marked) -------
  if (grid.dataset.autofill === "true") {
    renderPortfolio();
  }

  function renderPortfolio() {
    var cfg = window.HME_CONFIG;
    if (!cfg || !cfg.portfolio) return;
    var html = cfg.portfolio.map(function (p, i) {
      var url = p.image || window.hmeImg(p.imgKey, p.idx);
      var catLabel = labelFor(p.cat);
      return '' +
        '<article class="proj-card ' + (p.size || "") + '" data-cat="' + p.cat + '" data-index="' + i + '" tabindex="0" role="button" aria-label="' + p.title + ' — view image">' +
          '<img src="' + url + '" alt="' + p.title + ' — ' + catLabel + '" loading="lazy">' +
          '<span class="pc-zoom"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg></span>' +
          '<div class="pc-body"><div class="pc-cat">' + catLabel + '</div><div class="pc-title">' + p.title + '</div></div>' +
        '</article>';
    }).join("");
    grid.innerHTML = html;
    attachLightbox();
  }

  function labelFor(catId) {
    var cats = (window.HME_CONFIG && window.HME_CONFIG.portfolioCats) || [];
    for (var i = 0; i < cats.length; i++) if (cats[i].id === catId) return cats[i].label;
    return catId;
  }

  // ---- Filtering ------------------------------------------------------------
  var filterBtns = document.querySelectorAll("[data-filter]");
  Array.prototype.forEach.call(filterBtns, function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.dataset.filter;
      Array.prototype.forEach.call(filterBtns, function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed","false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed","true");
      grid.classList.add("is-filtering");
      var cards = grid.querySelectorAll(".proj-card");
      Array.prototype.forEach.call(cards, function (card) {
        var show = (cat === "all" || card.dataset.cat === cat);
        card.classList.toggle("is-hidden", !show);
      });
      setTimeout(function(){ grid.classList.remove("is-filtering"); }, 450);
    });
  });

  // ---- Lightbox -------------------------------------------------------------
  function attachLightbox() {
    var cards = grid.querySelectorAll(".proj-card");
    Array.prototype.forEach.call(cards, function (card) {
      card.addEventListener("click", function () { openLightbox(parseInt(card.dataset.index, 10)); });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(parseInt(card.dataset.index,10)); }
      });
    });
  }

  var lb = document.querySelector(".lightbox");
  var lbImg = lb && lb.querySelector("img");
  var lbCap = lb && lb.querySelector(".lb-caption .cap-text");
  var lbCat = lb && lb.querySelector(".lb-caption .cat");
  var current = 0;
  var items = [];

  function currentItems() {
    var cfg = window.HME_CONFIG;
    if (!cfg || !cfg.portfolio) return [];
    // Only visible (non-hidden) items, respecting the active filter
    return cfg.portfolio.filter(function (p, i) {
      var card = grid.querySelector('.proj-card[data-index="' + i + '"]');
      return card && !card.classList.contains("is-hidden");
    });
  }

  function openLightbox(idx) {
    items = currentItems();
    if (!items.length) return;
    // map card index -> position in visible items
    var cfg = window.HME_CONFIG;
    var item = cfg.portfolio[idx];
    current = items.indexOf(item);
    if (current < 0) current = 0;
    renderLightbox();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var close = lb.querySelector(".lb-close");
    if (close) close.focus();
  }
  function renderLightbox() {
    var p = items[current];
    if (!p) return;
    var url = p.image || window.hmeImg(p.imgKey, p.idx);
    if (lbImg) { lbImg.src = url; lbImg.alt = p.title; }
    if (lbCap) lbCap.textContent = p.title;
    if (lbCat) lbCat.textContent = labelFor(p.cat);
  }
  function closeLightbox() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function nav(dir) {
    current = (current + dir + items.length) % items.length;
    renderLightbox();
  }

  if (lb) {
    var close = lb.querySelector(".lb-close");
    var prev = lb.querySelector(".lb-prev");
    var next = lb.querySelector(".lb-next");
    if (close) close.addEventListener("click", closeLightbox);
    if (prev) prev.addEventListener("click", function(){ nav(-1); });
    if (next) next.addEventListener("click", function(){ nav(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") nav(-1);
      else if (e.key === "ArrowRight") nav(1);
    });
  }

  attachLightbox();
})();
