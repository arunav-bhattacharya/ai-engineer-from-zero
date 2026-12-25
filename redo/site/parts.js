/* The new form of a lesson page (pipeline/partsform.py): the parts and the one player. The controls of the player are the site's own (Skin in app.js). */
(function () {
  // the lesson diagram: a link to the part of the step that shows
  var a = document.getElementById('toPart'), n = document.getElementById('stNo');
  function link() { var i = (parseInt(n.textContent.replace(/\D*/, ''), 10) || 1); a.href = '#sec-' + i; a.textContent = 'Read part ' + i; }
  if (a) { new MutationObserver(link).observe(n, { childList: true, characterData: true, subtree: true }); link(); }
  // the lesson video. A lesson whose video is not made yet has no chapters
  var CH = window.LESSON_FORM.chapters, fr = document.querySelector('.cvid__frame'), v = fr && fr.querySelector('video'); if (!CH.length || !v) return;
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); }, home = fr.parentNode;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function view(el) { el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }
  function at(t) { for (var i = CH.length; i--;) if (t >= CH[i].from - 0.3) return i; return 0; }
  // Start chapter i. The press starts the video at once; the jump waits until the browser knows the length.
  function start(i) {
    var go = function () { v.currentTime = CH[i].from; mark(); };
    if (v.readyState) go(); else v.addEventListener('loadedmetadata', go, { once: true });
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    focus(); var r = fr.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight) view(fr);
  }
  // The focus goes to the pause button. That button hides while the video loads, so look again for 3 seconds, as long as nothing else has the focus.
  function focus() {
    var n = 0, was = document.activeElement; (function f() {
      var a = document.activeElement; if (a !== was && a !== document.body && !fr.contains(a)) return;
      var b = [].slice.call(fr.querySelectorAll('.yp__row [data-y="play"], .yp__mplay')).filter(function (x) { return x.offsetParent && getComputedStyle(x).visibility !== 'hidden'; })[0];
      if (b && a !== b && !(fr.contains(a) && a !== was)) b.focus({ preventScroll: true });
      if (n++ < 20) setTimeout(f, 150);
    })();
  }
  // The chapter list marks the chapter that plays at the top. While a part has the player, the list has no mark.
  function mark() {
    var now = at(v.currentTime), top = fr.parentNode === home && !fr.classList.contains('is-new');
    $$('.chap').forEach(function (b, i) { if (top && i === now) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  // The one player moves into the part. A part that lost it shows its still again.
  function moveTo(box) {
    if (fr.parentNode === box) return;
    $$('.slot.is-on, #park.is-on').forEach(function (x) { x.classList.remove('is-on'); });
    v.pause(); box.insertBefore(fr, box.firstChild); box.classList.add('is-on');
  }
  // In a part the player has only its chapter: the line starts at 0:00 and ends with the chapter (K.part in Skin, app.js).
  function only(c) { fr._skin.part = c; fr.classList.toggle('is-part', !!c); }
  function watch(i, go) {
    var box = $$('.slot')[i]; moveTo(box); only(CH[i]); start(i);
    if (go) view(document.getElementById('sec-' + CH[i].part));
  }
  function top(i) { moveTo(home); only(null); start(i); }   // at the top the video plays on after the chapter
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ch],[data-again],[data-whole],[data-top]'); if (!b) return;
    if (b.hasAttribute('data-whole')) top(0);
    else if (b.hasAttribute('data-top')) top(+b.dataset.top);
    else if (b.hasAttribute('data-again')) watch(+b.dataset.again);
    else watch(+b.dataset.ch, b.hasAttribute('data-nextpart'));
  });
  v.addEventListener('timeupdate', mark);
  v.addEventListener('play', mark);
  // the borders of the chapters on the line of the player
  v.addEventListener('loadedmetadata', function () {
    var l = fr.querySelector('.yp__line'); if (!l || l.querySelector('.yp__tick')) return;
    CH.slice(1).forEach(function (c) { var t = document.createElement('i'); t.className = 'yp__tick'; t.style.left = 100 * c.from / v.duration + '%'; l.appendChild(t); });
  });
})();
