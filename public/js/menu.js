// Jediný skript webu: mobilní menu a výběr ukázkové zakázky na úvodu. Bez animací.
(function () {
  var b = document.querySelector('.menu-btn');
  var n = document.getElementById('nav');
  if (b && n) b.addEventListener('click', function () {
    var open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
    n.classList.toggle('is-open', open);
  });

  var v = document.querySelector('.volby');
  if (!v) return;
  var t = [].slice.call(v.querySelectorAll('button'));
  var ted = 0, x0 = 0, y0 = 0;
  function vyber(i, fokus) {
    t.forEach(function (x, j) {
      x.setAttribute('aria-selected', String(i === j));
      x.tabIndex = i === j ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).classList.toggle('je', i === j);
    });
    if (fokus) t[i].focus();
    v.scrollLeft = t[i].offsetLeft - v.offsetLeft - 40;
    ted = i;
  }
  t.forEach(function (x, i) {
    x.addEventListener('click', function () { vyber(i); });
    x.addEventListener('keydown', function (e) {
      var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k) { e.preventDefault(); vyber((i + k + t.length) % t.length, true); }
    });
  });
  // přejetí prstem do strany
  var o = document.querySelector('.ukazky-obsah');
  o.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  o.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) vyber((ted + (dx < 0 ? 1 : -1) + t.length) % t.length);
  }, { passive: true });
  v.hidden = false;
  vyber(0);
})();
