/* track.js: the learner's progress, in four separate tracks.
   - lessons: marked done or not done by hand (the learner presses "Mark as done").
   - videos:  marked done by the site, when the learner has played 90% of the video, or by hand ("Mark as watched").
   - audio:   the same for the audio lessons (one Listen track per lesson).
   - clear:   the learner's answer to "Is this lesson clear?", yes or no. It stays here and is sent nowhere.
   It also keeps the last lesson page the learner opened, so the landing page can send them back to it.

   The progress is kept in this browser (localStorage): the site has no accounts. Tabs of the same browser share it.

   Shape:
     { v: 1,
       lessons: { LID:  { done: true|false, at } },
       videos:  { SLUG: { p, done, at, mat? } },   (mat: when it was last marked or unmarked by hand)
       audio:   { LID:  { p, done, at } },
       clear:   { LID:  { c: 'yes'|'no'|'', at } },   ('' : the answer was taken back)
       last:    { lid, at } | null }
   at: ms since 1970. p: the share of the track played, 0 to 1 (the most played so far).
   Merge (two copies of the progress, from two tabs, any order, any number of times, gives the same result):
     lessons: per lesson, the entry with the later at wins (so "not done" on one device can undo "done" on another).
     videos, audio: per item, the later mark by hand wins (so "not watched" can undo a mark). With the same mark by hand, or
     none: p is the larger p, done is done on either side, at is the later at.
     clear: per lesson, the later at wins.
     last: the later at wins.

   Use: afzTrack.ready (a Promise), state(), lessonDone(lid), setLesson(lid, done), item(kind, id), played(kind, id, p), setItem(kind, id, done),
        visit(lid), last(), clear(lid), setClear(lid, c), take(state), count(kind, ids), on(fn).   kind is 'videos' or 'audio'. */
(function () {
  if (window.afzTrack) return;
  var KEY = 'afz-track', DONE_AT = 0.9;
  var LID_RE = /^(w\d{2}(d\d{1,2}|s)?|pyd\d{1,2})$/, SLUG_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;

  function empty() { return { v: 1, lessons: {}, videos: {}, audio: {}, clear: {}, last: null }; }
  var num = function (x) { return typeof x === 'number' && isFinite(x) ? x : 0; };
  // Keep only well-formed entries, so a damaged copy in this browser cannot break the page.
  function clean(s) {
    var o = empty(); if (!s || typeof s !== 'object') return o;
    Object.keys(s.lessons || {}).forEach(function (k) { var e = s.lessons[k]; if (LID_RE.test(k) && e && typeof e === 'object') o.lessons[k] = { done: !!e.done, at: num(e.at) }; });
    ['videos', 'audio'].forEach(function (kind) {
      var re = kind === 'audio' ? LID_RE : SLUG_RE;
      Object.keys(s[kind] || {}).forEach(function (k) {
        var e = s[kind][k]; if (!re.test(k) || !e || typeof e !== 'object') return;
        o[kind][k] = { p: Math.max(0, Math.min(1, num(e.p))), done: !!e.done, at: num(e.at) }; if (num(e.mat) > 0) o[kind][k].mat = e.mat;
      });
    });
    Object.keys(s.clear || {}).forEach(function (k) { var e = s.clear[k]; if (LID_RE.test(k) && e && typeof e === 'object') o.clear[k] = { c: e.c === 'yes' || e.c === 'no' ? e.c : '', at: num(e.at) }; });
    if (s.last && typeof s.last.lid === 'string' && LID_RE.test(s.last.lid)) o.last = { lid: s.last.lid, at: num(s.last.at) };
    return o;
  }
  function merge(a, b) {
    a = clean(a); b = clean(b); var o = empty();
    ['lessons', 'clear'].forEach(function (kind) {
      Object.keys(a[kind]).concat(Object.keys(b[kind])).forEach(function (k) {
        var x = a[kind][k], y = b[kind][k]; o[kind][k] = !x ? y : !y ? x : (y.at > x.at ? y : x);
      });
    });
    ['videos', 'audio'].forEach(function (kind) {
      Object.keys(a[kind]).concat(Object.keys(b[kind])).forEach(function (k) {
        var x = a[kind][k], y = b[kind][k];
        if (!x || !y) { o[kind][k] = x || y; return; }
        var xm = x.mat || 0, ym = y.mat || 0, h = xm > ym ? x : ym > xm ? y : null;   // h: the side with the later mark by hand
        o[kind][k] = h ? { p: h.p, done: h.done, at: Math.max(x.at, y.at) } : { p: Math.max(x.p, y.p), done: x.done || y.done, at: Math.max(x.at, y.at) };
        if (xm || ym) o[kind][k].mat = Math.max(xm, ym);
      });
    });
    o.last = !a.last ? b.last : !b.last ? a.last : (b.last.at > a.last.at ? b.last : a.last);
    return o;
  }
  var same = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };

  function readLocal() { try { return clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return empty(); } }
  function writeLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  var S = readLocal(), fns = [];
  function emit() { var c = state(); fns.forEach(function (f) { try { f(c); } catch (e) {} }); }
  function state() { return JSON.parse(JSON.stringify(S)); }
  function changed() { writeLocal(); emit(); }   // every change is kept in this browser at once

  // another tab changed it: take its marks too
  window.addEventListener('storage', function (e) { if (e.key !== KEY) return; var n = merge(S, readLocal()); if (!same(n, S)) { S = n; emit(); } });

  window.afzTrack = {
    ready: Promise.resolve().then(state),   // the progress is here from the start; callers may still wait on it
    state: state,
    lessonDone: function (lid) { var e = S.lessons[lid]; return !!(e && e.done); },
    setLesson: function (lid, done) { if (!LID_RE.test(lid)) return; S.lessons[lid] = { done: !!done, at: Date.now() }; changed(); },
    item: function (kind, id) { var e = (S[kind] || {})[id]; return e ? { p: e.p, done: e.done } : null; },
    // p: the share of the track played so far (0 to 1). Returns true when this call marked it done.
    played: function (kind, id, p) {
      if (kind !== 'videos' && kind !== 'audio') return false;
      if (!(kind === 'audio' ? LID_RE : SLUG_RE).test(id)) return false;
      p = Math.max(0, Math.min(1, num(p)));
      var e = S[kind][id] || { p: 0, done: false, at: 0 }, was = e.done;
      if (p <= e.p + 0.005 && (was || p < DONE_AT)) return false;   // nothing new worth saving
      var n = S[kind][id] = { p: Math.max(e.p, p), done: was || p >= DONE_AT, at: Date.now() }; if (e.mat) n.mat = e.mat;
      changed(); return !was && n.done;
    },
    // a mark by hand. "Not watched" starts the item again: the share played goes back to 0.
    setItem: function (kind, id, done) {
      if ((kind !== 'videos' && kind !== 'audio') || !(kind === 'audio' ? LID_RE : SLUG_RE).test(id)) return;
      var e = S[kind][id], now = Date.now(); S[kind][id] = { p: done && e ? e.p : 0, done: !!done, at: now, mat: now }; changed();
    },
    visit: function (lid) { if (!LID_RE.test(lid)) return; S.last = { lid: lid, at: Date.now() }; changed(); },
    last: function () { return S.last ? { lid: S.last.lid, at: S.last.at } : null; },
    count: function (kind, ids) {
      var m = S[kind] || {};
      return (ids || Object.keys(m)).filter(function (k) { var e = m[k]; return e && e.done; }).length;
    },
    clear: function (lid) { var e = S.clear[lid]; return e ? e.c : ''; },
    setClear: function (lid, c) { if (!LID_RE.test(lid)) return; S.clear[lid] = { c: c === 'yes' || c === 'no' ? c : '', at: Date.now() }; changed(); },
    // Merge a copy from a file (progressfile.js). A time in the future would win each later merge, so it becomes now.
    // Returns false when the browser did not keep it.
    take: function (s) {
      var n = clean(s), now = Date.now(), old = S;
      ['lessons', 'videos', 'audio', 'clear'].forEach(function (kind) { Object.keys(n[kind]).forEach(function (k) { n[kind][k].at = Math.min(now, n[kind][k].at); if (n[kind][k].mat) n[kind][k].mat = Math.min(now, n[kind][k].mat); }); });
      if (n.last) n.last.at = Math.min(now, n.last.at);
      S = merge(S, n); writeLocal();
      if (!same(readLocal(), clean(S))) { S = old; return false; }
      emit(); return true;
    },
    on: function (fn) { fns.push(fn); },
    DONE_AT: DONE_AT,
    merge: merge
  };
})();
