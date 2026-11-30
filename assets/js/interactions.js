/* ==========================================================================
   HILL MAX EMPIRE LTD — Interactions
   FAQ accordion, contact & financing form validation, fallback submission.
   ========================================================================== */
(function () {
  "use strict";

  // ---- FAQ accordion --------------------------------------------------------
  var faqItems = document.querySelectorAll(".faq-item");
  Array.prototype.forEach.call(faqItems, function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.setAttribute("aria-expanded", "false");
    q.addEventListener("click", function () {
      var open = item.classList.contains("is-open");
      // close siblings within the same group
      var group = item.parentElement;
      if (group) {
        Array.prototype.forEach.call(group.querySelectorAll(".faq-item.is-open"), function (sib) {
          if (sib !== item) {
            sib.classList.remove("is-open");
            sib.querySelector(".faq-a").style.maxHeight = null;
            sib.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          }
        });
      }
      item.classList.toggle("is-open", !open);
      q.setAttribute("aria-expanded", String(!open));
      a.style.maxHeight = !open ? (a.scrollHeight + "px") : null;
    });
  });

  // ---- Form validation + submission -----------------------------------------
  // Works for any form with [data-hme-form]. Falls back to WhatsApp or mailto
  // when no backend form endpoint is configured.
  var forms = document.querySelectorAll("[data-hme-form]");
  Array.prototype.forEach.call(forms, function (form) {
    var type = form.dataset.hmeForm; // "contact" | "financing"
    setupForm(form, type);
  });

  function setupForm(form, type) {
    var successBox = form.querySelector(".form-success");
    var fallbackBox = form.querySelector(".form-fallback");
    var note = form.querySelector(".form-note");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors(form);
      var data = collect(form);
      var ok = validate(form, data, type);
      if (!ok) {
        var firstErr = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstErr) firstErr.focus();
        return;
      }

      var cfg = window.HME_CONFIG || {};
      var endpoint = cfg.formEndpoint || "";

      if (endpoint) {
        // Submit to external form service (fetch + form-encoded).
        var body = new URLSearchParams();
        Object.keys(data).forEach(function (k) { body.append(k, data[k]); });
        fetch(endpoint, {
          method: "POST",
          headers: { "Accept": "application/json" },
          body: body
        }).then(function (r) {
          if (!r.ok) throw new Error("Bad response");
          showSuccess(form, "Thank you. Your enquiry has been received. Our team will respond shortly.");
          form.reset();
        }).catch(function () {
          renderFallback(form, data, type);
        });
      } else {
        // No backend configured — present WhatsApp + mailto fallback.
        renderFallback(form, data, type);
      }
    });
  }

  function collect(form) {
    var data = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name) return;
      data[el.name] = el.value && el.value.trim ? el.value.trim() : el.value;
    });
    return data;
  }

  function validate(form, data, type) {
    var valid = true;
    function err(name, msg) {
      var field = form.querySelector('[name="' + name + '"]');
      if (!field) return;
      var wrap = field.closest(".form-field");
      if (wrap) {
        wrap.classList.add("has-error");
        var m = wrap.querySelector(".err-msg");
        if (m && msg) m.textContent = msg;
      }
      valid = false;
    }
    // Required fields
    var reqs = {
      "name": "Please enter your full name.",
      "phone": "Please enter a phone number we can reach you on."
    };
    if (type === "contact") reqs["subject"] = "Please add a subject.";
    if (type === "contact") reqs["message"] = "Please tell us how we can help.";
    if (type === "financing") reqs["financing_type"] = "Please select a financing type.";
    if (type === "financing") reqs["amount"] = "Please enter the requested amount.";
    if (type === "financing") reqs["purpose"] = "Please describe the purpose of the financing.";

    Object.keys(reqs).forEach(function (name) {
      if (!data[name]) err(name, reqs[name]);
    });

    // Email: if provided, must be valid
    if (data["email"] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data["email"])) {
      err("email", "Please enter a valid email address.");
    }
    // Phone: basic length check
    if (data["phone"] && data["phone"].replace(/\D/g, "").length < 9) {
      err("phone", "Please enter a valid phone number.");
    }
    return valid;
  }

  function clearErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll(".has-error"), function (f) {
      f.classList.remove("has-error");
    });
  }

  function showSuccess(form, msg) {
    var box = form.querySelector(".form-success");
    if (!box && form.parentElement) box = form.parentElement.querySelector(".form-success");
    if (box) { box.textContent = msg; box.classList.add("is-visible"); }
    // Note: do NOT hide the fallback box here — renderFallback shows both the
    // success message and the fallback links together when no backend is set.
  }

  function renderFallback(form, data, type) {
    var fb = form.querySelector(".form-fallback");
    if (!fb) return;
    var cfg = window.HME_CONFIG || {};
    var lines = [];
    Object.keys(data).forEach(function (k) {
      if (data[k]) lines.push("*" + k.replace(/_/g, " ") + ":* " + data[k]);
    });
    var summary = lines.join("\n");
    var waMsg = "Hello Hill Max Empire Ltd, I would like to make an enquiry.\n\n" + summary;
    var waLink = "https://wa.me/" + (cfg.whatsapp || "") + "?text=" + encodeURIComponent(waMsg);

    var mailSubject = type === "financing" ? "Financing Inquiry — " + (data.name || "") : "Website Enquiry — " + (data.name || "");
    var mailBody = "Name: " + (data.name || "") + "\nPhone: " + (data.phone || "") + "\nEmail: " + (data.email || "") +
      (type === "financing" ? "\nFinancing type: " + (data.financing_type || "") + "\nAmount: " + (data.amount || "") + "\nPurpose: " + (data.purpose || "") :
       "\nService of interest: " + (data.service || "") + "\nSubject: " + (data.subject || "")) +
      "\n\nMessage: " + (data.message || "");
    var mailto = "mailto:" + (cfg.email || "info@hillmaxempire.com") + "?subject=" + encodeURIComponent(mailSubject) + "&body=" + encodeURIComponent(mailBody);

    fb.innerHTML =
      '<div class="form-note">This website is fully static and does not store submissions. Please send your enquiry through one of the options below — your details are pre-filled for you.</div>' +
      '<div class="btn-row">' +
        '<a class="btn btn-primary" href="' + waLink + '" target="_blank" rel="noopener">' +
          '<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2 .2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.7c.1.2.1.3 0 .5l-.3.4-.3.3c-.1.1-.2.3-.1.5.2.4.7 1.1 1.3 1.7.8.7 1.4 1 1.6 1.1.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6 0 1z"/></svg>' +
          'Send via WhatsApp' +
        '</a>' +
        '<a class="btn btn-outline" href="' + mailto + '">' +
          '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>' +
          'Send via Email' +
        '</a>' +
      '</div>';
    fb.classList.add("is-visible");
    showSuccess(form, "Your details are ready to send. Choose an option below to complete your enquiry.");
    var note = form.querySelector(".form-note");
    if (note && fb.querySelector(".form-note")) note.style.display = "none";
  }
})();
