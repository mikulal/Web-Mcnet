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
  function vyber(i, fokus) {
    t.forEach(function (x, j) {
      x.setAttribute('aria-selected', String(i === j));
      x.tabIndex = i === j ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = i !== j;
    });
    if (fokus) t[i].focus();
  }
  t.forEach(function (x, i) {
    x.addEventListener('click', function () { vyber(i); });
    x.addEventListener('keydown', function (e) {
      var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k) { e.preventDefault(); vyber((i + k + t.length) % t.length, true); }
    });
  });
  v.hidden = false;
  vyber(0);
})();
