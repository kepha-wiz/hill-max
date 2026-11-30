/* ==========================================================================
   HILL MAX EMPIRE LTD — Main
   Bootstraps shared behaviour: year stamp, dynamic contact info, back-to-top,
   scroll progress, footer service list injection.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.HME_CONFIG || {};

  // ---- Inject current year --------------------------------------------------
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---- Inject telephone links ----------------------------------------------
  Array.prototype.forEach.call(document.querySelectorAll("[data-phones]"), function (host) {
    var sep = host.dataset.sep || " · ";
    host.innerHTML = (cfg.phones || []).map(function (p) {
      return '<a href="tel:' + p.tel + '">' + p.display + "</a>";
    }).join(sep);
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-phones-text]"), function (host) {
    var sep = host.dataset.sep || " · ";
    host.textContent = (cfg.phones || []).map(function (p) { return p.display; }).join(sep);
  });

  // ---- Inject offices -------------------------------------------------------
  Array.prototype.forEach.call(document.querySelectorAll("[data-offices]"), function (host) {
    var tpl = host.querySelector("template");
    if (!tpl) return;
    (cfg.offices || []).forEach(function (o) {
      var node = tpl.content.cloneNode(true);
      var tag = node.querySelector("[data-o-tag]");
      var title = node.querySelector("[data-o-title]");
      var addr = node.querySelector("[data-o-addr]");
      var link = node.querySelector("[data-o-link]");
      if (tag) tag.textContent = o.tag;
      if (title) title.textContent = o.title;
      if (addr) addr.textContent = o.address;
      if (link) link.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(o.mapQuery);
      host.appendChild(node);
    });
  });

  // ---- Inject footer services list -----------------------------------------
  Array.prototype.forEach.call(document.querySelectorAll("[data-footer-services]"), function (host) {
    var relative = host.dataset.relative === "true";
    var html = (cfg.services || []).map(function (s) {
      var href = relative ? (s.id + ".html") : ("services/" + s.id + ".html");
      return '<li><a href="' + href + '">' + s.title + "</a></li>";
    }).join("");
    host.innerHTML = html;
  });

  // ---- Inject footer contact block -----------------------------------------
  Array.prototype.forEach.call(document.querySelectorAll("[data-footer-offices]"), function (host) {
    var html = (cfg.offices || []).map(function (o) {
      return '<div class="fc-line"><div class="fc-label">' + o.tag + "</div><div class=\"fc-value\">" + o.address + "</div></div>";
    }).join("");
    var phones = (cfg.phones || []).map(function (p) {
      return '<div class="fc-line"><div class="fc-label">Telephone</div><div class="fc-value"><a href="tel:' + p.tel + '">' + p.display + "</a></div></div>";
    }).join("");
    host.innerHTML = html + phones;
  });

  // ---- Inject WhatsApp float link ------------------------------------------
  Array.prototype.forEach.call(document.querySelectorAll("[data-wa-float]"), function (el) {
    el.href = window.hmeWhatsApp
      ? window.hmeWhatsApp("Hello Hill Max Empire Ltd, I would like to make an enquiry.")
      : "https://wa.me/" + (cfg.whatsapp || "");
  });

  // ---- Inject social links (only verified ones) ----------------------------
  Array.prototype.forEach.call(document.querySelectorAll("[data-social]"), function (host) {
    var s = cfg.social || {};
    var hasAny = Object.keys(s).some(function (k) { return s[k]; });
    if (!hasAny) { host.style.display = "none"; return; }
    host.innerHTML = "";
    var map = {
      facebook: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v6h3v-6h2.5l.5-3H14V9z"/></svg>',
      instagram: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
      linkedin: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h4v16H4zM6 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4 6h4v2c.6-1 2-2 4-2 3 0 4 2 4 5v9h-4v-8c0-1.5-.5-2.5-2-2.5s-2 1-2 2.5V20h-4z"/></svg>',
      x: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M18 3h3l-7 8 8 10h-6l-5-6-5 6H3l8-9L3 3h6l4 5z"/></svg>'
    };
    Object.keys(s).forEach(function (k) {
      if (!s[k]) return;
      var a = document.createElement("a");
      a.href = s[k];
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", "Hill Max Empire Ltd on " + k);
      a.innerHTML = map[k] || "";
      host.appendChild(a);
    });
  });

  // ---- Back to top ----------------------------------------------------------
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    function onScrollToTop() {
      if (window.scrollY > 600) toTop.classList.add("is-visible");
      else toTop.classList.remove("is-visible");
    }
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.addEventListener("scroll", onScrollToTop, { passive: true });
    onScrollToTop();
  }

  // ---- Scroll progress bar --------------------------------------------------
  var prog = document.querySelector(".scroll-progress");
  if (prog) {
    function onScrollProg() {
      var h = document.documentElement;
      var max = (h.scrollHeight - h.clientHeight) || 1;
      var pct = Math.min(100, (window.scrollY / max) * 100);
      prog.style.width = pct + "%";
    }
    window.addEventListener("scroll", onScrollProg, { passive: true });
    onScrollProg();
  }

  // ---- Mark page loaded (for any CSS that waits) ---------------------------
  window.addEventListener("load", function () { document.body.classList.add("page-loaded"); });
})();
