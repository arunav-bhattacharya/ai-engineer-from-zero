/* Page behaviour: the header that hides and comes back, folding side rails, "On this page" with scroll-spy,
   quizzes, code tabs and the Listen player. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var M = window.LESSON_MEDIA || {}, AFZ = window.AFZ || { hush: function () {}, hushers: {} };
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  // Header: hide while reading down; show on any scroll up, or when the pointer comes near the top.
  var top = $('top'), lastY = window.scrollY, root = document.documentElement;
  function setHead(show) {
    if (show === !top.classList.contains('is-hidden')) return;
    top.classList.toggle('is-hidden', !show);
    root.style.setProperty('--hdr', show ? '54px' : '0px');
  }
  window.addEventListener('scroll', function () {
    var y = window.scrollY, dy = y - lastY;
    if (y < 60) setHead(true);
    else if (dy > 6) setHead(false);
    else if (dy < -3) setHead(true);
    if (Math.abs(dy) > 3) lastY = y;
  }, { passive: true });
  document.addEventListener('mousemove', function (e) { if (e.clientY < 70) setHead(true); }, { passive: true });
  top.addEventListener('focusin', function () { setHead(true); });

  // Side rails fold to a slim tab; the lesson takes the freed width. The choice is remembered.
  var lay = $('layout'), folds = store.get('afz-folds', null) || { nav: false, toc: window.innerWidth < 1240 };
  var NARROW = window.matchMedia('(max-width: 980px)');
  function applyFolds() { lay.classList.toggle('nav-folded', !!folds.nav); lay.classList.toggle('toc-folded', !!folds.toc); }
  lay.addEventListener('click', function (e) {
    var f = e.target.closest('[data-fold],[data-unfold]'); if (!f) return;
    // a phone or narrow window: the course list is one row that opens and shuts in place; the wide fold is not touched
    if (f.dataset.unfold === 'nav' && NARROW.matches) { var o = lay.classList.toggle('nav-open'); f.setAttribute('aria-expanded', o); return; }
    var k = f.dataset.fold || f.dataset.unfold; folds[k] = !!f.dataset.fold; store.set('afz-folds', folds); applyFolds();
  });
  applyFolds();

  // The scroll bar of a side rail is on screen only while that rail scrolls
  [].forEach.call(document.querySelectorAll('.rail__body'), function (el) {
    var t = 0;
    el.addEventListener('scroll', function () {
      el.classList.add('is-scrolling'); clearTimeout(t);
      t = setTimeout(function () { el.classList.remove('is-scrolling'); }, 900);
    }, { passive: true });
  });

  // Course contents: expand or collapse all sections
  lay.addEventListener('click', function (e) {
    var b = e.target.closest('[data-all]'); if (!b) return;
    [].forEach.call($('nav').querySelectorAll('details'), function (d) { d.open = b.dataset.all === 'open'; });
  });

  // On this page: the part in view gets the bar. A part inside a folded group is not on screen, so it is skipped.
  var links = [].slice.call(document.querySelectorAll('.ido-toc a[href^="#"]'));
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var spyT = 0;
  function shown(t) { return t && !(t.parentElement && t.parentElement.closest('details:not([open])')); }
  function spy() {
    spyT = 0; var cut = 96, now = 0, last = 0;
    targets.forEach(function (t, i) { if (!shown(t)) return; last = i; if (t.getBoundingClientRect().top - cut <= 0) now = i; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) now = last;
    // a part inside a shut fold of the list marks the fold's own link (the part with the video, or the group)
    var cur = links[now];
    for (var f = cur && cur.closest('.toc-fold.is-shut > ol'); f; f = cur.closest('.toc-fold.is-shut > ol')) cur = f.parentElement.querySelector(':scope > a');
    links.forEach(function (a) { var on = a === cur; a.classList.toggle('is-now', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  window.addEventListener('scroll', function () { if (!spyT) spyT = requestAnimationFrame(spy); }, { passive: true });
  spy();
  // On this page: a chevron opens or shuts its fold; Expand all and Collapse all in the head do every fold
  function setFold(li, open) {
    var b = li.querySelector(':scope > .toc-tog'); li.classList.toggle('is-shut', !open);
    b.setAttribute('aria-expanded', String(open)); b.title = (open ? 'Hide ' : 'Show ') + b.dataset.what;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.ido-toc .toc-tog'), all = e.target.closest('[data-tocall]');
    if (b) setFold(b.parentElement, b.parentElement.classList.contains('is-shut'));
    else if (all) [].forEach.call(document.querySelectorAll('.ido-toc .toc-fold'), function (li) { setFold(li, all.dataset.tocall === 'open'); });
    else return;
    spy();
  });
  // A link to a part opens every closed fold around it first (Assessment, Recap and resources), so the jump lands on it.
  // A search hit does the same in search.js, and the browser's find opens a closed <details> on its own.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    for (var d = document.getElementById(a.getAttribute('href').slice(1)); d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
  });
  // Recap and resources starts folded. When the learner opens or closes it, this browser keeps that choice for every lesson;
  // a fold opened by a link, a search hit or find is not kept.
  var rr = $('recap-resources');
  if (rr) {
    var byHand = false;
    if (store.get('afz-recap-open', false)) rr.open = true;
    rr.querySelector('summary').addEventListener('click', function () { byHand = true; });
    rr.addEventListener('toggle', function () { if (byHand) store.set('afz-recap-open', rr.open); byHand = false; spy(); });
  }

  // Quizzes: one click answers; the right option gets a green tick, a wrong pick a red cross, then the reason.
  var TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var CROSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.quiz .ido-choice'); if (!b) return;
    var q = b.closest('.quiz'); if (q.classList.contains('is-answered')) return;
    q.classList.add('is-answered');
    [].forEach.call(q.querySelectorAll('.ido-choice'), function (o) {
      var right = +o.dataset.i === +q.dataset.answer;
      if (right) { o.classList.add('is-right'); o.querySelector('.ido-choice__mark').innerHTML = TICK; }
      o.setAttribute('aria-checked', String(o === b));
    });
    if (+b.dataset.i !== +q.dataset.answer) { b.classList.add('is-wrong'); b.querySelector('.ido-choice__mark').innerHTML = CROSS; }
  });
  // Code tabs
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab]'); if (!t) return;
    var box = t.closest('.codeset');
    [].forEach.call(box.querySelectorAll('[data-tab]'), function (x) { x.setAttribute('aria-pressed', String(x === t)); });
    [].forEach.call(box.querySelectorAll('[data-pane]'), function (x) { x.hidden = x.dataset.pane !== t.dataset.tab; });
  });

  // Copy: each code block gets one icon button that copies its code: no numbers of the lines, and from a terminal only the commands, with no prompt, no output
  // and no remark. A block with a bar gets the button in the bar. A block with no bar gets it in its top right corner; a pre.cx scrolls sideways, so it first gets a box
  // that does not scroll. The command under a file (.code__run) has a button of its own.
  function codeOf(pre) {
    var cmds = pre.querySelectorAll('.tl.cmd'), one = function (e) { var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll('.z-com'), function (x) { x.remove(); }); return c.textContent.replace(/[ \t]+$/gm, ''); };
    if (cmds.length) return [].map.call(cmds, one).join('\n');
    var tl = pre.querySelectorAll('.tl'); if (tl.length) return [].map.call(tl, function (e) { return e.textContent; }).join('\n');
    return (pre.querySelector('code') || pre).textContent.replace(/\n+$/, '');
  }
  var COPY = '<svg class="a" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>' +
    '<svg class="b" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, function () { /* no clipboard here */ }); return; }
    var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(t); t.select();
    try { if (document.execCommand('copy')) done(); } catch (err) { /* no clipboard here */ }
    document.body.removeChild(t);
  }
  [].forEach.call(document.querySelectorAll('.code, .code__run, pre.cx'), function (el) {
    var pre = el.tagName === 'PRE' ? el : el.querySelector('pre'); if (!pre) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cpy'; b.title = 'Copy'; b.setAttribute('aria-label', el.classList.contains('code__run') ? 'Copy command' : 'Copy code'); b.innerHTML = COPY;
    var bar = el.querySelector('.code__bar'), box = el;
    if (bar) bar.appendChild(b);
    else {
      if (el === pre) { box = document.createElement('div'); box.className = 'cxw'; pre.parentNode.insertBefore(box, pre); box.appendChild(pre); }
      box.classList.add('has-cpy'); box.appendChild(b);
    }
    b.addEventListener('click', function () {
      copyText(codeOf(pre), function () {
        b.classList.add('is-done'); b.setAttribute('aria-label', 'Copied'); b.title = 'Copied';
        setTimeout(function () { b.classList.remove('is-done'); b.setAttribute('aria-label', el.classList.contains('code__run') ? 'Copy command' : 'Copy code'); b.title = 'Copy'; }, 1600);
      });
    });
  });

  // Listen: the whole lesson as one narrated track, in the male voice (Algieba).
  var Lt = M.listen; if (!Lt || !$('listen')) return;
  var a = new Audio(); a.preload = 'metadata';
  // Progress: the parts of this track that really play count toward its Listened mark (app.js counts them, track.js keeps it)
  var LID = (window.LESSON_META || {}).id, TR = window.afzTrack;
  if (AFZ.seenWatch && LID) AFZ.seenWatch(a);
  // one voice is left: Algieba (the male voice); a voice saved before this change is not read
  var voice = Lt.voices.algieba ? 'algieba' : Object.keys(Lt.voices)[0];
  var fmt = function (t) { t = Math.max(0, Math.round(t || 0)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
  var NAMES = { algieba: 'Male voice', despina: 'Female voice' };
  // the sound of the film runs at the same speed as the film itself (fitOf in app.js)
  var rate = 1, setR = function () { a.defaultPlaybackRate = a.playbackRate = rate * (AFZ.fitOf && /\.mp4$/.test(Lt.voices[voice].src) ? AFZ.fitOf(LID) : 1); };
  function load() {
    var V = Lt.voices[voice], t = a.currentTime || 0, was = !a.paused; setR();
    if (AFZ.seen) AFZ.seen(a, true);   // count what played in the old voice before the new one loads
    a.afzKey = 'audio:' + LID; a.src = (AFZ.listenSrc ? AFZ.listenSrc(V.src, LID) : V.src) + ((M.ver || {})[''] ? '?v=' + M.ver[''] : ''); $('lsVoice').textContent = NAMES[voice] + ' · ' + fmt(V.duration);
    if (t) a.addEventListener('loadedmetadata', function f() { a.removeEventListener('loadedmetadata', f); a.currentTime = Math.min(t, V.duration - 1); if (was) a.play(); });
    $('lsTime').textContent = '0:00 / ' + fmt(V.duration);
  }
  function icon() { $('lsPlay').innerHTML = a.paused ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7.7 4l13 8-13 8z"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M9 5v14M15 5v14"/></svg>'; $('lsPlay').setAttribute('aria-label', a.paused ? 'Play the lesson audio' : 'Pause the lesson audio'); }
  $('lsPlay').onclick = function () { if (a.paused) { AFZ.hush('listen'); a.play(); } else a.pause(); };
  AFZ.hushers.listen = function () { a.pause(); };
  a.addEventListener('play', icon); a.addEventListener('pause', icon);
  a.addEventListener('timeupdate', function () {
    var V = Lt.voices[voice], t = a.currentTime;
    $('lsBar').value = String(Math.round(1000 * t / (V.duration || 1)));
    $('lsTime').textContent = fmt(t) + ' / ' + fmt(V.duration);
  });
  $('lsBar').oninput = function () { a.currentTime = (+this.value / 1000) * Lt.voices[voice].duration; };
  $('lsRate').onclick = function (e) { var b = e.target.closest('[data-rate]'); if (!b) return; rate = +b.dataset.rate; setR(); [].forEach.call(this.querySelectorAll('[data-rate]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); };
  function heard() { var e = TR && TR.item('audio', LID); if ($('lsDone')) $('lsDone').hidden = !(e && e.done); }
  if (TR) TR.on(heard);
  AFZ.onScore = function () { var was = a.getAttribute('src'), now = AFZ.listenSrc(Lt.voices[voice].src, LID); if (was && was.split('?')[0] !== now) load(); };   // the score went on or off in a video (app.js)
  load(); icon(); heard();
})();
