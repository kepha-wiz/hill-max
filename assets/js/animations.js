/* ==========================================================================
   HILL MAX EMPIRE LTD — Animations
   Scroll reveals (IntersectionObserver), counters, light parallax.
   ========================================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Reveal on scroll -----------------------------------------------------
  var revealEls = document.querySelectorAll("[data-reveal], [data-reveal-stagger], .img-reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(revealEls, function (el) { io.observe(el); });
  }

  // ---- Animated counters ----------------------------------------------------
  function runCounter(el) {
    var target = parseFloat(el.dataset.counter);
    var suffix = el.dataset.suffix || "";
    var prefix = el.dataset.prefix || "";
    var decimals = parseInt(el.dataset.decimals || "0", 10);
    var dur = 1600;
    var start = null;
    function fmt(n) {
      return prefix + n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }) + suffix;
    }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      // easeOutCubic
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-counter]");
  if (reduce || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(counters, function (el) {
      el.textContent = (el.dataset.prefix || "") +
        parseFloat(el.dataset.counter).toLocaleString("en-US") +
        (el.dataset.suffix || "");
    });
  } else if (counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    Array.prototype.forEach.call(counters, function (el) { cio.observe(el); });
  }

  // ---- Light parallax (only when motion allowed & element visible) ----------
  var parallaxEls = document.querySelectorAll("[data-parallax]");
  if (!reduce && parallaxEls.length && !("ontouchstart" in window)) {
    var ticking = false;
    function updateParallax() {
      var vh = window.innerHeight;
      Array.prototype.forEach.call(parallaxEls, function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        var speed = parseFloat(el.dataset.parallax) || 0.15;
        var offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        el.style.transform = "translate3d(0," + (-offset).toFixed(1) + "px,0)";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(updateParallax); ticking = true; }
    }, { passive: true });
    updateParallax();
  }

  // ---- Hero load animation trigger (ensure elements animate even if CSS lags)
  window.addEventListener("load", function () {
    document.body.classList.add("is-loaded");
  });
})();
