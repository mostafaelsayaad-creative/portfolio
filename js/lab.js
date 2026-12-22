/* Redesign proposals: narrator lines in both languages, reveals, and each direction's one signature interaction. */
(function () {
  var html = document.documentElement, body = document.body;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  html.classList.add('jsr');
  if (body.classList.contains('light')) html.classList.add('light-root');

  /* the narrator speaks the page's language */
  function swap() {
    var ar = html.lang === 'ar';
    $$('[data-en]').forEach(function (n) { var v = n.getAttribute(ar ? 'data-ar' : 'data-en'); if (v != null && n.textContent !== v) n.textContent = v; });
  }
  swap();
  new MutationObserver(swap).observe(html, { attributes: true, attributeFilter: ['lang'] });

  /* reveals */
  var rv = $$('[data-r]');
  if (reduce || !('IntersectionObserver' in window)) rv.forEach(function (n) { n.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.18 });
    rv.forEach(function (n) { io.observe(n); });
  }

  var raf = 0, onScroll = [];
  window.addEventListener('scroll', function () {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; onScroll.forEach(function (f) { f(); }); });
  }, { passive: true });
  var pad = function (n) { return ('0' + n).slice(-2); };
  function timecode(px) { // one frame per 4px of scroll at 24 fps, from 01:00:00:00
    var f = Math.max(0, Math.round(px / 4)), fr = f % 24, s = Math.floor(f / 24), m = Math.floor(s / 60), h = 1 + Math.floor(m / 60);
    return pad(h) + ':' + pad(m % 60) + ':' + pad(s % 60) + ':' + pad(fr);
  }
  function progress() { var max = document.documentElement.scrollHeight - window.innerHeight; return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0; }

  /* in-view colour/focus on touch screens, where nothing can hover */
  function lightInView(sel) {
    if (canHover || !('IntersectionObserver' in window)) return;
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('lit', e.intersectionRatio >= 0.6); }); }, { threshold: [0, 0.6, 1] });
    var watch = function () { $$(sel).forEach(function (c) { if (!c._lit) { c._lit = 1; o.observe(c); } }); };
    watch(); setTimeout(watch, 1500);
  }

  /* ---------- A: call sheet. The scene counter follows you; a red pen underlines each scene ---------- */
  if (body.classList.contains('v-a')) {
    var heads = [
      ['top', 1], ['work', 2], ['press', 3], ['ai', 4], ['branded', 5], ['films', 6], ['cases', 7], ['bts', 8], ['services', 9], ['contact', 10]
    ].map(function (x) { var n = document.getElementById(x[0]); return n ? [n, x[1]] : null; }).filter(Boolean);
    var now = document.querySelector('.sc-now b'), tc = document.getElementById('aTc');
    onScroll.push(function () {
      var cur = 1, mid = window.innerHeight * 0.35;
      heads.forEach(function (h) { if (h[0].getBoundingClientRect().top < mid) cur = h[1]; });
      var label = 'SC. ' + pad(cur);
      if (now && now.textContent !== label) now.textContent = label;
      if (tc) tc.textContent = timecode(window.scrollY);
    });
  }

  /* ---------- B: red thread. The rail grows as you descend; floors count down; the work brings its colour ---------- */
  if (body.classList.contains('v-b')) {
    var thread = document.querySelector('.thread'), floorEl = document.querySelector('.thread-floor');
    var marks = $$('.jr').map(function (j) {
      var k = j.querySelector('.jr-k'), m = k && /(\d+)/.exec(k.getAttribute('data-en') || '');
      return { n: j, f: k && /Ground/.test(k.getAttribute('data-en')) ? 'G' : (m ? m[1] : null) };
    }).filter(function (x) { return x.f; });
    onScroll.push(function () {
      var p = progress();
      thread.style.setProperty('--p', p.toFixed(4));
      var cur = '14', mid = window.innerHeight * 0.5;
      marks.forEach(function (m) { if (m.n.getBoundingClientRect().top < mid) cur = m.f; });
      if (floorEl.textContent !== cur) floorEl.textContent = cur;
      var walk = document.querySelector('.walk');
      if (walk && !reduce) {
        var r = walk.getBoundingClientRect(), t = 1 - (r.top + r.height) / (window.innerHeight + r.height);
        walk.style.setProperty('--w', Math.min(1, Math.max(0, t)).toFixed(3));
      }
    });
    var hb = document.querySelector('.hero-b');
    if (hb) setTimeout(function () { hb.classList.add('colour'); }, reduce ? 0 : 1600);
    lightInView('.film,.reel');
  }

  /* ---------- C: keyhole. Scrolling pushes you through the keyhole into the reel ---------- */
  if (body.classList.contains('v-c')) {
    var hc = document.querySelector('.hero-c');
    if (hc && !reduce) {
      hc.classList.add('kh-live');
      onScroll.push(function () {
        var r = hc.getBoundingClientRect(), span = hc.offsetHeight - window.innerHeight;
        var p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
        hc.style.setProperty('--k', p.toFixed(4));
      });
    } else if (hc) hc.classList.add('kh-still');
    /* the lamp in the last room follows your pointer */
    var rim = document.querySelector('.me.rim');
    if (rim && canHover && !reduce) {
      rim.addEventListener('pointermove', function (e) {
        var b = rim.getBoundingClientRect();
        rim.style.setProperty('--lx', ((e.clientX - b.left) / b.width * 100).toFixed(1) + '%');
        rim.style.setProperty('--ly', ((e.clientY - b.top) / b.height * 100).toFixed(1) + '%');
      });
      rim.classList.add('spot');
    }
    lightInView('.clip');
  }

  /* ---------- D: viewfinder. Timecode runs with the scroll; focus brackets find the film under the pointer ---------- */
  if (body.classList.contains('v-d')) {
    var tcs = $$('.vf-tc');
    onScroll.push(function () { var t = timecode(window.scrollY); tcs.forEach(function (n) { n.textContent = t; }); });
    lightInView('.film,.reel');
    /* the paper he is holding follows the story you point at */
    var now = document.getElementById('nowReading'), prs = $$('.pr');
    var read = function (a) {
      prs.forEach(function (x) { x.classList.toggle('on', x === a); });
      if (now) now.textContent = a.getAttribute('data-now');
    };
    prs.forEach(function (a) {
      a.addEventListener('pointerenter', function () { read(a); });
      a.addEventListener('focus', function () { read(a); });
    });
    if (prs[0]) read(prs[0]);
  }

  onScroll.forEach(function (f) { f(); });
  window.addEventListener('resize', function () { onScroll.forEach(function (f) { f(); }); });
})();
