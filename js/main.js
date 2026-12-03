(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  $('year').textContent = new Date().getFullYear();

  var header = $('site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var toggle = $('nav-toggle'), nav = $('main-nav');
  function setNav(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });

  // No backend: compose a draft in the visitor's own email program.
  $('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var body = $('message').value + '\n\n' + $('name').value + '\n' + $('email').value;
    window.location.href = 'mailto:hello@aiapplicationsandsolutions.com?subject=' +
      encodeURIComponent('Project enquiry from ' + $('name').value) + '&body=' + encodeURIComponent(body);
    $('form-status').textContent = 'Your message is ready to send from your email program. If nothing opened, write to the address on this page.';
  });
})();
