(function () {
  'use strict';

  /* ── Sticky header — transparent at top of hero pages ── */
  var header = document.getElementById('site-header');
  var hero   = document.querySelector('.hero');
  if (header && hero) {
    function updateHeaderState() {
      if (window.scrollY < 20) {
        header.classList.add('is-transparent');
      } else {
        header.classList.remove('is-transparent');
      }
    }
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    updateHeaderState();
  }

  /* ── Contact form — preview mode; block submission ── */
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* ── Mobile nav overlay ───────────────────────────── */
  var toggle  = document.getElementById('menu-toggle');
  var close   = document.getElementById('menu-close');
  var overlay = document.getElementById('nav-overlay');

  function openOverlay() {
    if (!overlay) return;
    overlay.hidden = false;
    overlay.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    toggle && toggle.setAttribute('aria-expanded', 'true');
    close && close.focus();
  }

  function closeOverlay() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.style.overflow = '';
    toggle && toggle.setAttribute('aria-expanded', 'false');
    toggle && toggle.focus();
  }

  if (toggle)  toggle.addEventListener('click', openOverlay);
  if (close)   close.addEventListener('click', closeOverlay);

  /* Close on overlay link click */
  if (overlay) {
    overlay.querySelectorAll('.overlay-link, .overlay-cta').forEach(function (link) {
      link.addEventListener('click', closeOverlay);
    });

    /* Close on Escape */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.hidden) closeOverlay();
    });
  }

  /* ── FAQ accordion ────────────────────────────────── */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    var answer = document.getElementById(btn.getAttribute('aria-controls'));
    if (!answer) return;

    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';

      /* Close all others */
      document.querySelectorAll('.faq-question[aria-expanded="true"]').forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          var otherAnswer = document.getElementById(other.getAttribute('aria-controls'));
          if (otherAnswer) otherAnswer.classList.remove('open');
        }
      });

      /* Toggle this one */
      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      answer.classList.toggle('open', !isOpen);
    });
  });

})();
