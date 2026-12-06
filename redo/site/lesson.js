/* Lesson body behaviour: quizzes, explain-back, code tabs, the Listen player, and the link between
   the section you read and the step shown in the right rail. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var M = window.LESSON_MEDIA || {}, META = window.LESSON_META;

  // Guess and check: one click answers; the right option turns green, the reason shows.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.quiz__opt'); if (!b) return;
    var q = b.closest('.quiz'); if (q.classList.contains('is-answered')) return;
    q.classList.add('is-answered');
    [].forEach.call(q.querySelectorAll('.quiz__opt'), function (o) { if (+o.dataset.i === +q.dataset.answer) o.classList.add('is-right'); });
    if (+b.dataset.i !== +q.dataset.answer) b.classList.add('is-wrong');
  });
  // Code tabs
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab]'); if (!t) return;
    var box = t.closest('.codeset');
    [].forEach.call(box.querySelectorAll('[data-tab]'), function (x) { x.setAttribute('aria-pressed', String(x === t)); });
    [].forEach.call(box.querySelectorAll('[data-pane]'), function (x) { x.hidden = x.dataset.pane !== t.dataset.tab; });
  });
  // Course contents: expand or collapse all weeks
  var navEl = document.querySelector('.nav');
  if (navEl) navEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-all]'); if (!b) return;
    [].forEach.call(navEl.querySelectorAll('details'), function (d) { d.open = b.dataset.all === 'open'; });
  });

  // Reading a section moves the step card to that part of the picture (only while the stage is off screen).
  if ('IntersectionObserver' in window && window.AFZ) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting || window.AFZ.stageSeen()) return;
        var sec = +en.target.dataset.sec, steps = window.AFZ.steps, i;
        for (i = 0; i < steps.length; i++) if (steps[i].sec === sec) { window.AFZ.go(i); break; }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    [].forEach.call(document.querySelectorAll('.sec[data-sec]'), function (s) { io.observe(s); });
  }

  // Listen: the whole lesson as one narrated track, with chapters, in the chosen voice.
  var L = M.listen; if (!L || !$('listen')) return;
  var a = new Audio(); a.preload = 'metadata';
  var voices = Object.keys(L.voices), voice = voices[0];
  try { var sv = JSON.parse(localStorage.getItem('afz-vopts') || 'null'); if (sv && L.voices[sv.voice]) voice = sv.voice; } catch (e) {}
  var fmt = function (t) { t = Math.max(0, Math.round(t || 0)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
  var NAMES = { algieba: 'Algieba · male voice', despina: 'Despina · female voice' };
  function load() {
    var V = L.voices[voice], t = a.currentTime || 0, was = !a.paused;
    a.src = V.src; $('lsVoice').textContent = NAMES[voice] + ' · ' + fmt(V.duration);
    if (t) a.addEventListener('loadedmetadata', function f() { a.removeEventListener('loadedmetadata', f); a.currentTime = Math.min(t, V.duration - 1); if (was) a.play(); });
    $('lsChap').innerHTML = V.chapters.map(function (c, i) { return '<button data-t="' + c.t + '" data-i="' + i + '"><b>' + c.title + '</b><span>' + fmt(c.t) + '</span></button>'; }).join('');
    $('lsTime').textContent = '0:00 / ' + fmt(V.duration);
  }
  function icon() { $('lsPlay').innerHTML = a.paused ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 5v14M15 5v14"/></svg>'; }
  $('lsPlay').onclick = function () { if (a.paused) { [].forEach.call(document.querySelectorAll('.vid video'), function (v) { v.pause(); }); a.play(); } else a.pause(); };
  a.addEventListener('play', icon); a.addEventListener('pause', icon);
  a.addEventListener('timeupdate', function () {
    var V = L.voices[voice], t = a.currentTime;
    $('lsBar').value = String(Math.round(1000 * t / (V.duration || 1)));
    $('lsTime').textContent = fmt(t) + ' / ' + fmt(V.duration);
    var now = 0; V.chapters.forEach(function (c, i) { if (t >= c.t) now = i; });
    [].forEach.call($('lsChap').children, function (b, i) { b.classList.toggle('is-now', i === now && t > 0); });
  });
  $('lsBar').oninput = function () { a.currentTime = (+this.value / 1000) * L.voices[voice].duration; };
  $('lsChap').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; a.currentTime = +b.dataset.t; a.play(); };
  $('lsRate').onclick = function (e) { var b = e.target.closest('[data-rate]'); if (!b) return; a.playbackRate = +b.dataset.rate; [].forEach.call(this.querySelectorAll('[data-rate]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); };
  // the Style menu's Voice choice also sets the Listen voice
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-vk="voice"]'); if (b && L.voices[b.dataset.v] && b.dataset.v !== voice) { voice = b.dataset.v; load(); } });
  document.addEventListener('play', function (e) { if (e.target.tagName === 'VIDEO') a.pause(); }, true);
  load(); icon();
})();
