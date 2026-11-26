(function () {
  'use strict';

  /* ── Contact form — disabled; prevent any accidental submission ── */
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  }
})();
