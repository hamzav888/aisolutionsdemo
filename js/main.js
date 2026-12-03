(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  $('year').textContent = new Date().getFullYear();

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
      encodeURIComponent('Message from ' + $('name').value) + '&body=' + encodeURIComponent(body);
    $('form-status').textContent = 'Your message is ready to send from your email program. If nothing opened, write to the address on this page.';
  });

  // App stages
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var texts = ['We start with one idea and sketch the simplest version of it.',
    'We choose the colors, layout and motion that give the app its character.',
    'We put it in real hands, watch where people get stuck and fix it.',
    'We release it, listen to feedback and keep making it better.'];
  var picks = document.querySelectorAll('[data-stage]');
  picks.forEach(function (b) {
    b.addEventListener('click', function () {
      picks.forEach(function (p) { p.setAttribute('aria-pressed', String(p === b)); });
      $('stage').dataset.now = b.dataset.stage;
      $('stage-text').textContent = texts[+b.dataset.stage];
    });
  });

  // Hero: tangled ideas on the left settle into parallel lines on the right.
  var canvas = $('threads'), g = canvas.getContext('2d'), w, h, raf = 0, visible = true;
  function draw(ms) {
    var t = ms / 1000, small = w < 720, count = small ? 26 : 46;
    g.clearRect(0, 0, w, h);
    var mid = h - (small ? 125 : 160), grad = g.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#d98a2b'); grad.addColorStop(.42, '#e9cf9a'); grad.addColorStop(.7, '#8fd2ba'); grad.addColorStop(1, '#c5eadb');
    g.strokeStyle = grad; g.lineWidth = 1.1;
    function y(i, x) {
      var p = x / w, u = i / (count - 1) - .5;
      var m = Math.max(0, Math.min(1, (p - .12) / .58)), order = m * m * (3 - 2 * m), mess = 1 - order;
      var wave = Math.sin(p * 9 + i * 1.7 + t * .35) * 52 + Math.sin(p * 17 - i * 2.3 + t * .24) * 28 + Math.sin(p * 5 + i * .6 - t * .2) * 34;
      return mid + u * (small ? 130 : 190) * (.35 + .65 * order) + wave * mess * (small ? .65 : 1);
    }
    for (var i = 0; i < count; i++) {
      g.globalAlpha = .28 + .5 * ((i * 7) % 11) / 11;
      g.beginPath();
      for (var x = 0; x <= w + 8; x += 8) { if (x) g.lineTo(x, y(i, x)); else g.moveTo(x, y(i, x)); }
      g.stroke();
      if (i % 3 === 0) {
        var px = ((t * .045 + i * .137) % 1) * w;
        g.globalAlpha = 1; g.fillStyle = '#fff';
        g.beginPath(); g.arc(px, y(i, px), 2.2, 0, 7); g.fill();
      }
    }
    g.globalAlpha = 1;
  }
  function loop(ms) { draw(ms); raf = visible && !still.matches ? requestAnimationFrame(loop) : 0; }
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * d; canvas.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); draw(performance.now());
  }
  size();
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(function (e) {
    visible = e[0].isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(canvas);
})();
