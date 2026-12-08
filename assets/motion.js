(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reading progress line under the header
  var bar = document.querySelector('.progress');
  if (bar) {
    var paint = function () {
      var max = root.scrollHeight - root.clientHeight;
      var p = max > 0 ? root.scrollTop / max : 0;
      bar.style.transform = 'scaleX(' + (p < 0.002 ? 0 : p).toFixed(3) + ')';
    };
    paint();
    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', paint);
  }

  // Numbers in the spec strip count up once, when they come into view
  var nums = [].slice.call(document.querySelectorAll('[data-count]'));
  if (!nums.length) return;

  function fmt(v, el) {
    var n = Math.round(v);
    return el.hasAttribute('data-plain') ? String(n) : n.toLocaleString('en-US');
  }

  function run(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    if (reduce) { el.textContent = fmt(target, el); return; }
    var start = 0, dur = 1000;
    function step(t) {
      if (!start) start = t;
      var k = Math.min(1, (t - start) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(target * e, el);
      if (k < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target, el);
    }
    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) {
    nums.forEach(run);
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  nums.forEach(function (el) { io.observe(el); });
})();
