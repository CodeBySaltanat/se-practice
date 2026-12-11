/* Language engine: picks kk/ru/en from ?lang=, then localStorage,
   then the browser, then English; fills all data-i18n texts and
   rewrites internal links so they carry ?lang=. */
(function () {
  'use strict';

  var LANGS = ['kk', 'ru', 'en'];
  var STORAGE_KEY = 'site-lang';

  function fromUrl() {
    var value = new URLSearchParams(window.location.search).get('lang');
    return value && LANGS.indexOf(value.toLowerCase()) !== -1 ? value.toLowerCase() : null;
  }

  function fromStorage() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value && LANGS.indexOf(value) !== -1 ? value : null;
    } catch (e) {
      return null;
    }
  }

  function fromBrowser() {
    var list = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var code = (list[i] || '').slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) !== -1) return code;
    }
    return null;
  }

  function detect() {
    return fromUrl() || fromStorage() || fromBrowser() || 'en';
  }

  function pageKey() {
    return document.body.getAttribute('data-page') || 'home';
  }

  function t(key, lang) {
    var dict = window.I18N[lang] || window.I18N.en;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return Object.prototype.hasOwnProperty.call(window.I18N.en, key) ? window.I18N.en[key] : key;
  }

  function eachNode(selector, fn) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) fn(nodes[i]);
  }

  function applyTexts(lang) {
    var key = pageKey();
    document.documentElement.lang = lang;
    document.title = t('title.' + key, lang);

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('desc.' + key, lang));

    eachNode('[data-i18n]', function (el) {
      el.textContent = t(el.getAttribute('data-i18n'), lang);
    });
    eachNode('[data-i18n-alt]', function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'), lang));
    });
    eachNode('[data-i18n-aria]', function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), lang));
    });
    eachNode('[data-i18n-placeholder]', function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'), lang));
    });
  }

  function applyLinks(lang) {
    eachNode('a[href]', function (link) {
      var href = link.getAttribute('href') || '';
      if (/^[a-z]+:/i.test(href) || href.charAt(0) === '#') return;
      var hashIndex = href.indexOf('#');
      var hash = hashIndex === -1 ? '' : href.slice(hashIndex);
      var path = hashIndex === -1 ? href : href.slice(0, hashIndex);
      path = path.split('?')[0];
      link.setAttribute('href', path + '?lang=' + lang + hash);
    });
  }

  function markActiveLang(lang) {
    eachNode('.lang-switch [data-lang]', function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(lang, persist) {
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
      // Fix (CP4, debugging): a clicked language must also replace ?lang= in the address,
      // otherwise the old ?lang= wins over localStorage after a reload or in a copied link.
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      }
    }
    window.I18N.currentLang = lang;
    applyTexts(lang);
    applyLinks(lang);
    markActiveLang(lang);
  }

  function init() {
    setLang(detect(), false);

    eachNode('.lang-switch [data-lang]', function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'), true);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
