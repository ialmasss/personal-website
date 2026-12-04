/* i18n.js — language detection, switching and persistence.
   Text comes from window.SITE_CONTENT (content.js). Exposes window.I18N. */
(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "lang";
  var listeners = [];
  var current = DEFAULT_LANG;

  function storageGet() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storageSet(value) {
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* private mode: ignore */ }
  }

  function isSupported(lang) { return SUPPORTED.indexOf(lang) !== -1; }

  // Priority: ?lang= in URL → saved choice → browser language → default.
  function detect() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isSupported(fromUrl)) return fromUrl;
    var saved = storageGet();
    if (isSupported(saved)) return saved;
    var browser = (navigator.languages || [navigator.language || ""]);
    for (var i = 0; i < browser.length; i++) {
      var code = String(browser[i]).slice(0, 2).toLowerCase();
      if (isSupported(code)) return code;
    }
    return DEFAULT_LANG;
  }

  // Look up a dotted key ("nav.home") in the current dictionary; falls back to English.
  function lookup(lang, key) {
    var node = window.SITE_CONTENT && window.SITE_CONTENT[lang];
    var parts = key.split(".");
    for (var i = 0; i < parts.length && node != null; i++) node = node[parts[i]];
    return node;
  }

  function t(key) {
    var value = lookup(current, key);
    if (value == null) {
      value = lookup(DEFAULT_LANG, key);
      if (window.console) console.warn("[i18n] missing key '" + key + "' for '" + current + "'");
    }
    return value == null ? "" : value;
  }

  function applyText(root) {
    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });
    // data-i18n-attr="aria-label:ui.navLabel;title:ui.x"
    root.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var bits = pair.split(":");
        if (bits.length === 2) el.setAttribute(bits[0].trim(), t(bits[1].trim()));
      });
    });
  }

  function applyMeta() {
    var page = document.body.getAttribute("data-page") || "home";
    document.documentElement.lang = current;
    document.title = t("meta." + page + ".title");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta." + page + ".description"));
  }

  // Keep the chosen language on every internal link so visitors never lose it.
  function rewriteLinks() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (a.hasAttribute("data-lang")) {
        a.setAttribute("aria-current", a.getAttribute("data-lang") === current ? "true" : "false");
        return;
      }
      if (!/\.html(\?|#|$)/.test(href) || /^[a-z]+:/i.test(href)) return;
      var parts = href.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
      a.setAttribute("href", parts[1] + "?lang=" + current + (parts[3] || ""));
    });
  }

  function syncUrl() {
    var url = new URL(window.location.href);
    if (url.searchParams.get("lang") === current) return;
    url.searchParams.set("lang", current);
    try { window.history.replaceState(null, "", url.pathname + url.search + url.hash); } catch (e) { /* file:// */ }
  }

  function apply() {
    applyText(document);
    applyMeta();
    rewriteLinks();
    syncUrl();
    listeners.forEach(function (fn) { fn(current); });
  }

  function set(lang) {
    if (!isSupported(lang)) return;
    current = lang;
    storageSet(lang);
    apply();
  }

  function init() {
    document.documentElement.classList.remove("no-js");
    current = detect();
    storageSet(current);
    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (a) {
      a.addEventListener("click", function (event) {
        event.preventDefault();
        set(a.getAttribute("data-lang"));
      });
    });
    apply();
  }

  window.I18N = {
    supported: SUPPORTED.slice(),
    get lang() { return current; },
    t: t,
    set: set,
    apply: applyText,
    onChange: function (fn) { listeners.push(fn); },
    init: init
  };
})();
