/* track.js: the learner's progress, in three separate tracks.
   - lessons: marked done or not done by hand (the learner presses "Mark as done").
   - videos:  marked done by the site, when the learner has played 90% of the video.
   - audio:   the same for the audio lessons (one Listen track per lesson).
   It also keeps the last lesson page the learner opened, so the landing page can send them back to it.

   A signed-in learner's progress is kept in the account (GET and POST /api/track, by Google account), so it follows
   them to every device. A visitor who is not signed in (free lessons) keeps it in this browser only; it moves to the
   account at the next signed-in visit. This browser always keeps a copy, so the marks show at once on the next page.

   Shape (the worker keeps the same shape and merges with the same rules):
     { v: 1,
       lessons: { LID:  { done: true|false, at } },
       videos:  { SLUG: { p, done, at } },
       audio:   { LID:  { p, done, at } },
       last:    { lid, at } | null }
   at: ms since 1970. p: the share of the track played, 0 to 1 (the most played so far).
   Merge (two copies of the progress, any order, any number of times, gives the same result):
     lessons: per lesson, the entry with the later at wins (so "not done" on one device can undo "done" on another).
     videos, audio: per item, p is the larger p, done is done on either side, at is the later at.
     last: the later at wins.

   Use: afzTrack.ready (a Promise), state(), lessonDone(lid), setLesson(lid, done), item(kind, id), played(kind, id, p),
        visit(lid), last(), count(kind, ids), on(fn), signedIn().   kind is 'videos' or 'audio'. */
(function () {
  if (window.afzTrack) return;
  var KEY = 'afz-track', DONE_AT = 0.9, API = '/api/track';
  var LID_RE = /^(w\d{2}(d\d{1,2}|s)?|pyd\d{1,2})$/, SLUG_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;

  function empty() { return { v: 1, lessons: {}, videos: {}, audio: {}, last: null }; }
  var num = function (x) { return typeof x === 'number' && isFinite(x) ? x : 0; };
  // Keep only well-formed entries, so a damaged copy in this browser cannot break the page or the account.
  function clean(s) {
    var o = empty(); if (!s || typeof s !== 'object') return o;
    Object.keys(s.lessons || {}).forEach(function (k) { var e = s.lessons[k]; if (LID_RE.test(k) && e && typeof e === 'object') o.lessons[k] = { done: !!e.done, at: num(e.at) }; });
    ['videos', 'audio'].forEach(function (kind) {
      var re = kind === 'audio' ? LID_RE : SLUG_RE;
      Object.keys(s[kind] || {}).forEach(function (k) {
        var e = s[kind][k]; if (!re.test(k) || !e || typeof e !== 'object') return;
        o[kind][k] = { p: Math.max(0, Math.min(1, num(e.p))), done: !!e.done, at: num(e.at) };
      });
    });
    if (s.last && typeof s.last.lid === 'string' && LID_RE.test(s.last.lid)) o.last = { lid: s.last.lid, at: num(s.last.at) };
    return o;
  }
  function merge(a, b) {
    a = clean(a); b = clean(b); var o = empty();
    Object.keys(a.lessons).concat(Object.keys(b.lessons)).forEach(function (k) {
      var x = a.lessons[k], y = b.lessons[k]; o.lessons[k] = !x ? y : !y ? x : (y.at > x.at ? y : x);
    });
    ['videos', 'audio'].forEach(function (kind) {
      Object.keys(a[kind]).concat(Object.keys(b[kind])).forEach(function (k) {
        var x = a[kind][k], y = b[kind][k];
        o[kind][k] = !x ? y : !y ? x : { p: Math.max(x.p, y.p), done: x.done || y.done, at: Math.max(x.at, y.at) };
      });
    });
    o.last = !a.last ? b.last : !b.last ? a.last : (b.last.at > a.last.at ? b.last : a.last);
    return o;
  }
  var same = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };

  function readLocal() { try { return clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return empty(); } }
  function writeLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  var S = readLocal(), server = false, fns = [], timer = 0, sentAs = null, gone = false;
  function emit() { var c = state(); fns.forEach(function (f) { try { f(c); } catch (e) {} }); }
  function state() { return JSON.parse(JSON.stringify(S)); }

  // Send the whole progress (small: a few tens of KB at most); the worker merges it with what it has and answers with
  // the result. Sending all of it each time means a lost write (two tabs at once) heals at the next send.
  function send(keepalive) {
    clearTimeout(timer); timer = 0;
    if (!server || same(S, sentAs)) return;
    var body = JSON.stringify(S); sentAs = state();
    fetch(API, { method: 'POST', credentials: 'same-origin', keepalive: !!keepalive, headers: { 'content-type': 'application/json' }, body: body })
      .then(function (r) { if (r.status === 401) { server = false; return null; } return r.ok ? r.json() : null; })
      .then(function (m) { if (gone) return; if (!m) { sentAs = null; return; } var n = merge(S, m); if (!same(n, S)) { S = n; writeLocal(); emit(); } sentAs = state(); })
      .catch(function () { sentAs = null; });   // offline: this browser keeps it; the next change or visit sends it
  }
  // Every change is kept in this browser at once. The account gets it soon only when it matters (a lesson marked, a
  // track done, a quarter more of a track played, a new lesson opened); smaller steps wait for the next of those, or
  // for the page to close. Each send is one write in the worker's store, and a playing video changes every second.
  function changed(soon) { writeLocal(); emit(); if (soon && server && !timer) timer = setTimeout(send, 2000); }

  var ready = fetch(API, { credentials: 'same-origin', cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (m) {
      if (!m) return;
      server = true; var n = merge(m, S); sentAs = clean(m);
      if (!same(n, S)) { S = n; writeLocal(); emit(); }
      send();   // sends only if this browser had something the account did not
    })
    .catch(function () {})
    .then(function () { return state(); });

  // another tab changed it: take its marks too
  window.addEventListener('storage', function (e) { if (e.key !== KEY) return; var n = merge(S, readLocal()); if (!same(n, S)) { S = n; emit(); } });
  // leaving the page: send what is still waiting
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') send(true); });
  window.addEventListener('pagehide', function () { send(true); });

  window.afzTrack = {
    ready: ready,
    state: state,
    signedIn: function () { return server; },
    lessonDone: function (lid) { var e = S.lessons[lid]; return !!(e && e.done); },
    setLesson: function (lid, done) { if (!LID_RE.test(lid)) return; S.lessons[lid] = { done: !!done, at: Date.now() }; changed(true); },
    item: function (kind, id) { var e = (S[kind] || {})[id]; return e ? { p: e.p, done: e.done } : null; },
    // p: the share of the track played so far (0 to 1). Returns true when this call marked it done.
    played: function (kind, id, p) {
      if (kind !== 'videos' && kind !== 'audio') return false;
      if (!(kind === 'audio' ? LID_RE : SLUG_RE).test(id)) return false;
      p = Math.max(0, Math.min(1, num(p)));
      var e = S[kind][id] || { p: 0, done: false, at: 0 }, was = e.done;
      if (p <= e.p + 0.005 && (was || p < DONE_AT)) return false;   // nothing new worth saving
      var n = S[kind][id] = { p: Math.max(e.p, p), done: was || p >= DONE_AT, at: Date.now() };
      changed((n.done && !was) || Math.floor(n.p * 4) > Math.floor(e.p * 4)); return !was && n.done;
    },
    // the same lesson opened again within half an hour stays in this browser until the next send
    visit: function (lid) {
      if (!LID_RE.test(lid)) return; var l = S.last, now = Date.now();
      S.last = { lid: lid, at: now }; changed(!l || l.lid !== lid || now - l.at > 1800e3);
    },
    last: function () { return S.last ? { lid: S.last.lid, at: S.last.at } : null; },
    count: function (kind, ids) {
      var m = S[kind] || {};
      return (ids || Object.keys(m)).filter(function (k) { var e = m[k]; return e && e.done; }).length;
    },
    on: function (fn) { fns.push(fn); },
    // Sign out: the account keeps the progress, so drop this browser's copy (and the played parts of each track), or
    // the next person on a shared computer sees it. Call it before /api/logout.
    forget: function () {
      send(true); gone = true;   // what is still waiting goes to the account first
      clearTimeout(timer); timer = 0; server = false; sentAs = null; S = empty();
      try { localStorage.removeItem(KEY); localStorage.removeItem('afz-seen'); } catch (e) {}
      emit();
    },
    DONE_AT: DONE_AT,
    merge: merge
  };
})();
