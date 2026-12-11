/* Interactive touches (CP4): reveal on scroll, number counters, hero parallax, image lightbox.
   Everything is optional: without JavaScript, or with reduced motion, the content is all there. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Sections slide in when they reach the screen.
  var revealed = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    revealed.forEach(function (el) { io.observe(el); });
  } else {
    revealed.forEach(function (el) { el.classList.add('visible'); });
  }

  // 2. Numbers count up from 0 once (the final number is already in the HTML).
  if (!reduce) {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var start = null;
      el.textContent = '0';
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / 1200, 1);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // 3. The mountain layers on Home follow the mouse a little.
  var hero = document.querySelector('.hero');
  if (hero && !reduce) {
    var layers = hero.querySelectorAll('.layer');
    hero.addEventListener('mousemove', function (ev) {
      var r = hero.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5;
      layers.forEach(function (layer, i) {
        layer.style.transform = 'translateX(' + (x * (i + 1) * -18) + 'px)';
      });
    });
  }

  // 4. Click a picture to see it large; Esc, the button or a click outside closes it.
  var box = document.getElementById('lightbox');
  if (box && typeof box.showModal === 'function') {
    var big = box.querySelector('img');
    var cap = box.querySelector('.lightbox-caption');
    document.querySelectorAll('.zoom').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var img = btn.querySelector('img');
        var fig = btn.closest('figure');
        big.src = btn.getAttribute('data-full');
        big.alt = img ? img.alt : '';
        cap.textContent = fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent : '';
        box.showModal();
      });
    });
    box.querySelector('.lightbox-close').addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (ev) { if (ev.target === box) box.close(); });
  }

  // 5. The peaks chart: a click (or Enter) shows the peak's name and height in the current language.
  var info = document.getElementById('peaks-info');
  if (info) {
    var peaks = document.querySelectorAll('.peak-btn');
    peaks.forEach(function (btn) {
      btn.addEventListener('click', function () {
        peaks.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var lang = (window.I18N && window.I18N.currentLang) || 'en';
        var dict = window.I18N[lang] || window.I18N.en;
        info.textContent = dict[btn.getAttribute('data-name')] + ' — ' + btn.getAttribute('data-h') + ' ' + dict['unit.m'];
      });
    });
  }
})();
