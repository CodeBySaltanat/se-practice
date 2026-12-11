/* Contact form: browser-side validation only. A valid form opens a
   mailto: link; nothing is sent to any server. */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var TO = 's_sultanakhmet@kbtu.kz';

  function lang() {
    return window.I18N.currentLang || 'en';
  }

  function tr(key) {
    var dict = window.I18N[lang()] || window.I18N.en;
    return dict[key] || window.I18N.en[key] || key;
  }

  function setError(field, key) {
    var input = form.querySelector('#' + field);
    var message = form.querySelector('#' + field + '-error');
    if (key) {
      if (message) message.textContent = tr(key);
      if (message) message.hidden = false;
      if (input) {
        input.classList.add('invalid');
        input.setAttribute('aria-invalid', 'true');
      }
    } else {
      if (message) message.hidden = true;
      if (input) {
        input.classList.remove('invalid');
        input.removeAttribute('aria-invalid');
      }
    }
  }

  ['name', 'email', 'message'].forEach(function (field) {
    var input = form.querySelector('#' + field);
    if (input) {
      input.addEventListener('input', function () {
        setError(field, null);
      });
    }
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();

    setError('name', name ? null : 'contact.err.name');
    setError('email', EMAIL_RE.test(email) ? null : 'contact.err.email');
    setError('message', message ? null : 'contact.err.message');

    if (!name || !EMAIL_RE.test(email) || !message) {
      var firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var subject = tr('contact.formHeading') + ' — ' + name;
    var body = message + '\n\n' + name + ' <' + email + '>';
    window.location.href =
      'mailto:' + TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    // Review finding 1: keep the text (no form.reset()), and say what to do if no mail app opened.
    var status = document.getElementById('form-status');
    if (status) { status.textContent = tr('contact.sent'); status.hidden = false; }
  });
})();
