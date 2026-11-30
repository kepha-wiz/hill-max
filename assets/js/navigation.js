/* ==========================================================================
   HILL MAX EMPIRE LTD — Navigation
   Sticky transition, mobile menu, active link, smooth anchor scroll.
   ========================================================================== */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var mobileMenu = document.querySelector(".mobile-menu");
  var navLinks = document.querySelectorAll(".nav-links a");
  var mmLinks = document.querySelectorAll(".mobile-menu a");

  // ---- Sticky / solid transition -------------------------------------------
  function onScroll() {
    if (!header) return;
    var transparent = header.dataset.transparent !== "false";
    var y = window.scrollY || window.pageYOffset;
    if (transparent && y > 40) {
      header.classList.remove("is-transparent");
      header.classList.add("is-solid");
    } else if (transparent) {
      header.classList.add("is-transparent");
      header.classList.remove("is-solid");
    }
  }

  // ---- Mobile menu ----------------------------------------------------------
  function openMenu() {
    document.body.classList.add("menu-open");
    if (mobileMenu) mobileMenu.setAttribute("aria-hidden", "false");
    if (toggle) { toggle.setAttribute("aria-expanded", "true"); toggle.setAttribute("aria-label", "Close menu"); }
    // Lock scroll
    document.body.style.overflow = "hidden";
    // Focus first link
    var first = mobileMenu && mobileMenu.querySelector("a");
    if (first) setTimeout(function(){ first.focus(); }, 350);
  }
  function closeMenu() {
    document.body.classList.remove("menu-open");
    if (mobileMenu) mobileMenu.setAttribute("aria-hidden", "true");
    if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open menu"); }
    document.body.style.overflow = "";
    if (toggle) toggle.focus();
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (document.body.classList.contains("menu-open")) closeMenu();
      else openMenu();
    });
  }
  // Close on link click
  Array.prototype.forEach.call(mmLinks, function (a) {
    a.addEventListener("click", closeMenu);
  });
  // Close on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) closeMenu();
  });
  // Close on resize to desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > 1024 && document.body.classList.contains("menu-open")) closeMenu();
  });

  // ---- Active nav state -----------------------------------------------------
  function setActive() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    var hash = window.location.hash;
    var current = path + hash;
    Array.prototype.forEach.call(navLinks, function (a) {
      var href = a.getAttribute("href") || "";
      // strip trailing anchor for directory match
      var base = href.split("#")[0];
      var isActive = (base === path) || (path === "" && base === "index.html");
      // also handle hash links on the same page
      if (hash && href.indexOf(hash) !== -1 && href.split("#")[0] === path) isActive = true;
      a.classList.toggle("is-active", isActive);
    });
    Array.prototype.forEach.call(mmLinks, function (a) {
      var href = a.getAttribute("href") || "";
      var base = href.split("#")[0];
      a.classList.toggle("is-active", base === path || (path === "" && base === "index.html"));
    });
  }

  // ---- Smooth scrolling for in-page anchors ---------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (!id || id === "#" || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: top, behavior: "smooth" });
      // update hash without jumping
      history.pushState(null, "", id);
    });
  });

  // ---- Init -----------------------------------------------------------------
  onScroll();
  setActive();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", setActive);
})();
