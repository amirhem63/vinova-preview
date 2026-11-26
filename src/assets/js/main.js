(function () {
  'use strict';

  /* ── Mobile nav ───────────────────────────────────────── */
  var toggle = document.querySelector('.nav-toggle');
  var nav    = document.querySelector('.site-header nav');
  var actions = document.querySelector('.nav-actions');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      if (actions) actions.classList.toggle('is-open', !open);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        if (actions) actions.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ── Contact form (Formspree async) ───────────────────── */
  var form = document.querySelector('.contact-form');
  var statusEl = form && form.querySelector('.form-status');
  var successEl = form && form.querySelector('.form-success');
  var errorEl = form && form.querySelector('.form-error');

  if (form && statusEl) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var data = new FormData(form);
      var submitBtn = form.querySelector('[type="submit"]');

      submitBtn.disabled = true;
      statusEl.hidden = true;
      successEl.hidden = true;
      errorEl.hidden = true;

      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            statusEl.hidden = false;
            successEl.hidden = false;
            form.reset();
          } else {
            statusEl.hidden = false;
            errorEl.hidden = false;
          }
        })
        .catch(function () {
          statusEl.hidden = false;
          errorEl.hidden = false;
        })
        .finally(function () {
          submitBtn.disabled = false;
        });
    });
  }
})();
