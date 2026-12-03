// Small enhancements. Every page works without this file.
(function () {
  "use strict";
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // Mobile menu
  var drawer = $("#drawer"), btn = $("#menuBtn");
  if (drawer && btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !drawer.hidden) btn.click(); });
  }

  // Door style filters
  $$("[data-filter]").forEach(function (group) {
    var target = $(group.getAttribute("data-filter"));
    $$("button", group).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("button", group).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var v = b.getAttribute("data-v");
        $$("[data-k]", target).forEach(function (el) { el.hidden = v && el.getAttribute("data-k") !== v; });
      });
    });
  });

  // Colour search
  $$("[data-search]").forEach(function (input) {
    var items = $$(input.getAttribute("data-search"));
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      items.forEach(function (el) { el.hidden = q && el.getAttribute("data-k").indexOf(q) < 0; });
      $$(".fam").forEach(function (f) { f.hidden = !$$(".chip", f).some(function (c) { return !c.hidden; }); });
    });
  });

  // Forms: post with fetch and show the result inline.
  // Load the Turnstile "I am human" check only on pages that have a form with it.
  if (document.querySelector(".cf-turnstile")) {
    var ts = document.createElement("script");
    ts.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    ts.async = true; ts.defer = true;
    document.head.appendChild(ts);
  }
  $$("form[data-ajax]").forEach(function (form) {
    var status = form.nextElementSibling;
    var tIn = $("input[name=_t]", form), pIn = $("input[name=page]", form);
    if (tIn) tIn.value = String(Date.now());
    if (pIn) pIn.value = location.pathname;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var b = $("button[type=submit]", form);
      b.disabled = true;
      status.className = "form-status";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok || !d.ok) throw new Error(d.error || "x"); }); })
        .then(function () {
          // Replace the form with a clear thank-you panel and bring it into view.
          var panel = document.createElement("div");
          panel.className = "thanks";
          panel.innerHTML = '<span class="thanks-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><h2></h2><p></p><a class="btn primary" href="/">Back to the homepage</a>';
          $("h2", panel).textContent = form.getAttribute("data-ok-title") || "Thank you";
          $("p", panel).textContent = form.getAttribute("data-ok");
          status.textContent = "";
          status.appendChild(panel);
          status.className = "form-status ok";
          form.hidden = true;
          status.setAttribute("tabindex", "-1");
          status.scrollIntoView({ behavior: "smooth", block: "center" });
          status.focus({ preventScroll: true });
          if (window.gtag) window.gtag("event", "generate_lead", { form: $("input[name=form]", form).value });
        })
        .catch(function () {
          status.innerHTML = "Sorry, that did not send. Please email us at <a href=\"mailto:" + document.querySelector(".topbar a[href^=mailto]").textContent + "\">" + document.querySelector(".topbar a[href^=mailto]").textContent + "</a> or use WhatsApp.";
          status.className = "form-status err";
          b.disabled = false;
          if (window.turnstile && $(".cf-turnstile", form)) window.turnstile.reset($(".cf-turnstile", form));
        });
    });
  });

  // "Add another" buttons: show the next hidden row in the group; hide the button when none are left.
  $$("[data-more]").forEach(function (group) {
    var add = $("[data-add]", group);
    if (!add) return;
    add.addEventListener("click", function () {
      var next = $$(".dir-row", group).filter(function (r) { return r.hidden; })[0];
      if (next) { next.hidden = false; $("input", next).focus(); }
      if (!$$(".dir-row", group).some(function (r) { return r.hidden; })) add.hidden = true;
    });
  });

  // Gentle reveal on scroll
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    $$(".sec .sec-head, .ccard, .icard, .card, .post-card").forEach(function (el) {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal"); io.observe(el); }
    });
  }
})();
