/* main.js — navigation, rendering of content lists, animations and the contact form.
   Builds DOM with createElement/textContent only (no innerHTML). */
(function () {
  "use strict";

  var I18N = window.I18N;
  var CONFIG = window.SITE_CONFIG || {};

  var ICONS = {
    github: "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z",
    linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21H9z"
  };

  /* ---------- helpers ---------- */
  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) node.setAttribute(k, attrs[k]); });
    if (text != null) node.textContent = text;
    return node;
  }

  function isExternal(href) { return /^https?:\/\//i.test(href); }

  // Internal links carry the current language; external links open safely in a new tab.
  function link(href, attrs, text) {
    var a = el("a", attrs, text);
    if (isExternal(href)) {
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(el("span", { "class": "visually-hidden" }, " " + I18N.t("ui.external")));
    } else {
      // keep any #anchor after the query string: page.html?lang=kk#section
      var hash = href.indexOf("#");
      a.href = hash === -1 ? href + "?lang=" + I18N.lang : href.slice(0, hash) + "?lang=" + I18N.lang + href.slice(hash);
    }
    return a;
  }

  function resolveHref(href) {
    if (href === "github") return CONFIG.github;
    if (href === "linkedin") return CONFIG.linkedin;
    return href;
  }

  function svgIcon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", ICONS[name] || "");
    path.setAttribute("fill", "currentColor");
    svg.appendChild(path);
    return svg;
  }

  /* ---------- renderers for [data-render] ---------- */
  var renderers = {
    cards: function (items) {
      return items.map(function (item) {
        var card;
        if (item.href && !item.linkText) {
          card = link(item.href, { "class": "card" });
        } else {
          card = el("article", { "class": "card" });
        }
        if (item.meta) {
          card.setAttribute("data-cat", item.meta);
          card.appendChild(el("span", { "class": "meta" }, item.meta));
        }
        card.appendChild(el("h3", null, item.title));
        if (item.text) card.appendChild(el("p", null, item.text));
        if (item.href && item.linkText && isExternal(item.href)) {
          card.appendChild(link(item.href, { "class": "card-link" }, item.linkText + " →"));
        }
        return card;
      });
    },
    timeline: function (items) {
      return items.map(function (item) {
        var row = el("div", { "class": "timeline-item" });
        if (item.meta) row.appendChild(el("p", { "class": "meta" }, item.meta));
        row.appendChild(el("h3", null, item.title));
        if (item.text) row.appendChild(el("p", null, item.text));
        return row;
      });
    },
    facts: function (items) {
      var dl = el("dl", { "class": "facts" });
      items.forEach(function (item) {
        var box = el("div", { "class": "fact" });
        box.appendChild(el("dt", null, item.label));
        box.appendChild(el("dd", null, item.value));
        dl.appendChild(box);
      });
      return [dl];
    },
    stats: function (items) {
      return items.map(function (item) {
        var box = el("div", { "class": "stat" });
        box.appendChild(el("div", { "class": "stat-value gradient-text" }, item.value));
        box.appendChild(el("div", { "class": "stat-label" }, item.label));
        return box;
      });
    },
    chips: function (items) {
      var ul = el("ul", { "class": "chips" });
      items.forEach(function (text) { ul.appendChild(el("li", null, text)); });
      return [ul];
    },
    list: function (items) {
      var ul = el("ul");
      items.forEach(function (text) { ul.appendChild(el("li", null, text)); });
      return [ul];
    },
    links: function (items) {
      return items.filter(function (item) { return resolveHref(item.href); }).map(function (item) {
        var a = link(resolveHref(item.href), null, null);
        a.insertBefore(svgIcon(item.icon), a.firstChild);
        a.insertBefore(el("span", null, item.label), a.childNodes[1] || null);
        return a;
      });
    }
  };

  function renderAll() {
    document.querySelectorAll("[data-render]").forEach(function (host) {
      var render = renderers[host.getAttribute("data-render")];
      var items = I18N.t(host.getAttribute("data-key"));
      if (!render || !Array.isArray(items)) return;
      // facts/chips/list return a wrapper; render it in place of the host's children
      var nodes = render(items);
      host.textContent = "";
      nodes.forEach(function (n) { host.appendChild(n); });
    });
    document.querySelectorAll("[data-filter-for]").forEach(buildFilter);
  }

  // Category buttons ("All", "Mathematics", …) that show/hide the cards of one grid.
  function buildFilter(bar) {
    var grid = document.getElementById(bar.getAttribute("data-filter-for"));
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-cat]"));
    var counts = {};
    cards.forEach(function (c) {
      var cat = c.getAttribute("data-cat");
      counts[cat] = (counts[cat] || 0) + 1;
    });

    function select(cat) {
      cards.forEach(function (c) { c.hidden = cat !== "" && c.getAttribute("data-cat") !== cat; });
      bar.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === cat));
      });
    }

    bar.textContent = "";
    [""].concat(Object.keys(counts)).forEach(function (cat) {
      var button = el("button", { type: "button", "data-cat": cat }, cat || I18N.t("ui.filterAll"));
      button.appendChild(el("span", { "class": "count" }, String(cat ? counts[cat] : cards.length)));
      button.addEventListener("click", function () { select(cat); });
      bar.appendChild(button);
    });
    select("");
  }

  /* ---------- navigation ---------- */
  function initNav() {
    var page = document.body.getAttribute("data-page");
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === page) a.setAttribute("aria-current", "page");
    });

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (n) { n.textContent = String(new Date().getFullYear()); });
  }

  /* ---------- contact form ---------- */
  var EMAIL_RE = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;

  function contactAddress() {
    if (!CONFIG.emailUser || !CONFIG.emailDomain || /TODO/.test(CONFIG.emailUser + CONFIG.emailDomain)) return "";
    return CONFIG.emailUser + "@" + CONFIG.emailDomain;
  }

  // Returns an error key for the field or "" when valid. Values are trimmed and length-limited.
  function validateField(field) {
    var value = field.value.trim();
    var max = Number(field.getAttribute("maxlength")) || 2000;
    if (value.length > max) return "contact.errors.tooLong";
    if (field.name === "name" && value.length < 2) return "contact.errors.nameRequired";
    if (field.name === "email" && !EMAIL_RE.test(value)) return "contact.errors.emailInvalid";
    if (field.name === "message" && value.length < 10) return "contact.errors.messageShort";
    return "";
  }

  function showError(field, key) {
    var out = document.getElementById(field.id + "-err");
    field.setAttribute("aria-invalid", key ? "true" : "false");
    if (out) {
      out.textContent = key ? I18N.t(key) : "";
      out.setAttribute("data-error-key", key);
    }
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var fields = Array.prototype.slice.call(form.querySelectorAll("input, textarea"));
    var status = document.getElementById("cf-status");

    fields.forEach(function (field) {
      field.addEventListener("blur", function () { if (field.value) showError(field, validateField(field)); });
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") showError(field, validateField(field));
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.textContent = "";
      var firstInvalid = null;
      fields.forEach(function (field) {
        var key = validateField(field);
        showError(field, key);
        if (key && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var to = contactAddress();
      if (!to) return;
      var data = {};
      fields.forEach(function (f) { data[f.name] = f.value.trim(); });
      var body = data.message + "\n\n— " + data.name + " <" + data.email + ">";
      window.location.href = "mailto:" + to +
        "?subject=" + encodeURIComponent(I18N.t("contact.subject")) +
        "&body=" + encodeURIComponent(body);
      status.textContent = I18N.t("contact.success");
      // The form is not cleared: without a mail app the visitor can still copy the text
      // and use the "Show e-mail" address instead.
      status.setAttribute("data-status-key", "contact.success");
    });

    var showBtn = document.getElementById("show-email");
    var emailOut = document.getElementById("email-out");
    if (showBtn && emailOut) {
      showBtn.addEventListener("click", function () {
        var addr = contactAddress();
        emailOut.textContent = "";
        if (addr) emailOut.appendChild(el("a", { href: "mailto:" + addr }, addr));
        showBtn.hidden = true;
      });
    }

    // Re-translate visible messages when the language changes.
    I18N.onChange(function () {
      form.querySelectorAll("[data-error-key]").forEach(function (n) {
        var key = n.getAttribute("data-error-key");
        n.textContent = key ? I18N.t(key) : "";
      });
      if (status.getAttribute("data-status-key") && status.textContent) status.textContent = I18N.t("contact.success");
    });
  }

  /* ---------- entrance animations ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (n, i) {
      n.style.transitionDelay = Math.min(i, 4) * 60 + "ms";
      observer.observe(n);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!I18N || !window.SITE_CONTENT) return;
    I18N.onChange(renderAll);
    initNav();
    initYear();
    initContactForm();
    I18N.init();
    initReveal();
  });
})();
