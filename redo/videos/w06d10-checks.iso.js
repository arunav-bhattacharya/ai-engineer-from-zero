/* House 3D frames for "Three checks before a cached answer goes out" (w06d10-checks).
   draw(t) renders the frame at time t from window.TL alone. The frame is centred on (0, 0) (viewBox -400 -225 800 450).
   The system scenes (ask, starter, stale, moral) share one X, as on the lesson stage: your app is the hub at (0, -42).
   Customer -(U)-> app -(V)-> answer cache on the top row, agent -(V)-> app -(U)-> index on the bottom row, so the two
   people mirror the two stores about the centre line. The event log stands alone on the centre line below, linked to
   the index along V.
   - A time to live (ttl): the customer (U) and the hourglass (-V) both reach the cache on the centre line.
   - The stamp (stamp): stamped copy -(U)-> clerk on the centre line -(V)-> policy binder.
   - Three checks (checks): three gates in a centred chain, U then V.
   - Two thresholds (threshold): the gauge at 0.9 (U) and the gauge at 0.75 (-V) both reach the cache on the centre line;
     the question and the wrong answer stand in two mirrored bubbles below.
   - The same score (tie): the scales alone on the centre line, one pair of questions in each column.
   - Start strict (guard): the cost of a miss (U) and the trust of a customer (-V) reach the threshold gauge.
   - The audit (audit): every reply -(U)-> the audit lens -(V)-> the build gate, a centred chain.
   Notes stand in two columns at x -285 and 285 on the same rows, or in one centred rail above the picture.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist. */
(function () {
  var BEAT = { ask: 'The question', starter: 'The starter cache', ttl: 'A time to live', stamp: 'A stamp on every copy',
    checks: 'Three checks', stale: 'Check three at work', threshold: 'Two thresholds', tie: 'The same score',
    guard: 'Start strict', audit: 'The audit', moral: 'The moral' };
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -225, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra || 0), text: text, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : cl(1 - (lt - t1) / .4)); };
  var during = function (lt, t0, t1) { return lt >= t0 && (t1 == null || lt < t1); };
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var ROW = function (r) { return -150 + r * 32; };                              // the two note columns
  function note(side, r, text, tone, a) { return fade(P({ x: side * 285, y: ROW(r), text: text, tone: tone }), a); }
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  function trip(Lk, a, b, lt, t0, kind, d) {
    d = d || .8;
    return ride(Lk[a].pts, lt, t0, d, 'req') + ride(Lk[b].pts, lt, t0 + d, d, 'req') +
      ride(Lk[b].pts, lt, t0 + 2 * d, d, kind || 'back', true) + ride(Lk[a].pts, lt, t0 + 3 * d, d, kind || 'back', true);
  }

  // ---- the shared X: app hub, people on the left, stores on the right, the event log below ----
  var O = { app: G.app(0, -42), cust: G.person(-140, -112), agent: G.person(-140, 28), cache: { x: 140, y: -112, a: 34, t: 30 },
    vdb: G.vdb(140, 28), log: G.ledger(0, 98) };
  function X(o) {
    o = o || {}; var hi = o.hi || {}, nm = Object.assign({ cust: 'Customer', agent: 'Agent', app: 'Your app', cache: 'Answer cache', vdb: 'Index', log: 'Event log' }, o.names || {});
    var tone = o.tones || {};
    var Lk = { ca: D.Connect(O.cust, O.app, { heads: 'both' }), ga: D.Connect(O.agent, O.app, { heads: 'both' }),
      ac: D.Connect(O.app, O.cache, { heads: 'both' }), av: D.Connect(O.app, O.vdb, { heads: 'both' }), lv: D.Connect(O.log, O.vdb, {}) };
    var ents = D.Ledger({ x: O.log.x, y: O.log.y, rows: 8, highlight: hi.log }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Cylinder({ x: O.cache.x, y: O.cache.y, rx: 34, h: 30, mat: 'yellow', icon: 'zap' }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      D.Person({ x: O.agent.x, y: O.agent.y, role: 'agent', face: 'right', highlight: hi.agent });
    var over = Object.keys(nm).map(function (k) { return name(O[k], nm[k], tone[k] || (hi[k] ? 'mint' : 'plain'), k === 'vdb' ? 10 : 0); }).join('');
    return { Lk: Lk, links: joined(Lk, o.al), ents: ents, over: over };
  }
  var cacheAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var cache = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, mat: 'yellow', icon: 'zap' }); };

  var S = {
    ask: function (lt, L) {
      var x = X({ hi: { log: lt < L[1], vdb: lt < L[1] }, names: { vdb: 'Index: fresh', cache: lt >= L[1] ? 'Answer cache: safe?' : 'Answer cache' },
        tones: { vdb: 'mint', cache: lt >= L[1] ? 'sand' : null }, al: { ca: .35, ga: .35, ac: .35, av: .35 } });
      var over = x.over + rail('The index is fresh now', 'mint', inA(lt, L[0] + .3));
      over += note(-1, 0, 'edit, delete, revoke', 'plain', inA(lt, L[0] + 2));
      over += note(1, 0, 'they reach it at once', 'mint', inA(lt, L[0] + 3));
      over += rail('Is the cache safe too? Make a guess', 'sand', inA(lt, L[1] + 1.4), 1);
      var pk = ride(x.Lk.lv.pts, lt, L[0] + 1.6, .8, 'write') + ride(x.Lk.lv.pts, lt, L[0] + 2.6, .8, 'kill') + ride(x.Lk.lv.pts, lt, L[0] + 3.6, .8, 'write');
      return { links: x.links, ents: x.ents, packets: pk, over: over };
    },
    starter: function (lt, L) {
      var x = X({ hi: { cust: during(lt, L[3], L[3] + 4), agent: during(lt, L[2] + 2.4, L[3]) }, names: { cache: 'Starter cache' }, tones: { cache: lt >= L[1] ? 'danger' : 'sand' },
        al: { av: .35, lv: .35 } });
      var over = x.over + rail('It matches on the question only', 'sand', inA(lt, L[0] + 1));
      over += rail('Four kinds of bad answer', 'danger', inA(lt, L[1] + 1), 1);
      over += note(-1, 0, 'after the edit: $25', 'danger', inA(lt, L[2] + .6));
      over += note(1, 0, 'after the revoke: staff rule', 'danger', inA(lt, L[2] + 2.6));
      over += note(-1, 1, 'to the customer: staff rule', 'danger', inA(lt, L[3] + .6));
      over += note(1, 1, 'after the delete: promo price', 'danger', inA(lt, L[3] + 5));
      var pk = trip(x.Lk, 'ca', 'ac', lt, L[0] + 2, 'back', .7) + trip(x.Lk, 'ca', 'ac', lt, L[2] + .3, 'poison', .6) +
        trip(x.Lk, 'ga', 'ac', lt, L[2] + 2.5, 'poison', .6) + trip(x.Lk, 'ca', 'ac', lt, L[3] + .4, 'poison', .6);
      return { links: x.links, ents: x.ents, packets: pk, over: over };
    },
    ttl: function (lt, L) {
      var T = { cust: G.person(-140, -70), cache: cacheAt(0, 0), watch: G.hourglass(140, -70) };
      var Lk = { cc: D.Connect(T.cust, T.cache, { heads: 'both' }), wc: D.Connect(T.watch, T.cache, {}) };
      var ents = D.Person({ x: T.cust.x, y: T.cust.y, role: 'customer', face: 'right', highlight: during(lt, L[2], L[3]) }) + cache(T.cache) +
        fade(D.Hourglass({ x: T.watch.x, y: T.watch.y, highlight: lt < L[1] }), inA(lt, L[0] + .8));
      var over = name(T.cust, 'Customer') + name(T.cache, 'Answer cache', during(lt, L[2], L[3]) ? 'danger' : 'plain') +
        fade(name(T.watch, '1 hour to live', 'sand'), inA(lt, L[0] + 1));
      over += rail('It limits how long a stale answer lives', 'violet', span(lt, L[1] + .3, L[3]));
      over += rail('It does not stop the first wrong answer', 'danger', span(lt, L[1] + 3.2, L[3]), 1);
      over += note(-1, 2, '1 minute after the edit: $25', 'danger', inA(lt, L[2] + 2));
      over += note(1, 2, 'a smoke alarm, an hour late', 'sand', inA(lt, L[2] + 5));
      over += rail('A backstop. Then check the facts.', 'mint', inA(lt, L[3] + .3));
      var pk = ride(Lk.wc.pts, lt, L[0] + 1.2, 1, 'slow') + ride(Lk.cc.pts, lt, L[2] + .6, .8, 'req') + ride(Lk.cc.pts, lt, L[2] + 1.4, .8, 'poison', true);
      return { links: joined(Lk, { wc: inA(lt, L[0] + .8) }), ents: ents, packets: pk, over: over };
    },
    stamp: function (lt, L) {
      var B = { copy: G.docs(-140, -70), clerk: G.person(0, 0), bind: G.shelf(140, -70) };
      var Lk = { cc: D.Connect(B.copy, B.clerk, {}), cb: D.Connect(B.clerk, B.bind, { heads: 'both' }) };
      var binned = lt >= L[1] + 4;
      var ents = fade(D.Docs({ x: B.copy.x, y: B.copy.y, count: 3, highlight: lt < L[1] }), binned ? .4 : 1) +
        D.Person({ x: B.clerk.x, y: B.clerk.y, role: 'agent', face: 'right', highlight: during(lt, L[1], L[2]) }) +
        D.Shelf({ x: B.bind.x, y: B.bind.y, highlight: during(lt, L[1] + 1.6, L[2]) });
      var over = name(B.copy, binned ? 'To the bin' : 'Stamped copies', binned ? 'danger' : 'sand') + name(B.clerk, 'Help desk') + name(B.bind, 'Policy binder');
      over += note(-1, 1, 'stamp: page and revision', 'sand', inA(lt, L[0] + 3));
      over += note(1, 1, 'check the binder first', 'mint', inA(lt, L[1] + 1.4));
      over += note(-1, 2, 'stamp = the chunk version', 'violet', inA(lt, L[2] + .4));
      over += note(1, 2, 'binder = the index', 'violet', inA(lt, L[2] + 2.6));
      var pk = ride(Lk.cc.pts, lt, L[1] + .2, .8, 'msg') + ride(Lk.cb.pts, lt, L[1] + 1.2, .9, 'req') + ride(Lk.cb.pts, lt, L[1] + 2.1, .9, 'poison', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    checks: function (lt, L) {
      var C = { g1: G.gate(-140, -56), g2: G.gate(0, 14), g3: G.gate(140, -56) };
      var Lk = { a: D.Connect(C.g1, C.g2, {}), b: D.Connect(C.g2, C.g3, {}) };
      var on = function (k) { return lt >= L[k] + 1.2; };
      var ents = D.Gate({ x: C.g1.x, y: C.g1.y, state: on(1) ? 'open' : 'closed', highlight: during(lt, L[1], L[2]) }) +
        D.Gate({ x: C.g2.x, y: C.g2.y, state: on(2) ? 'open' : 'closed', highlight: during(lt, L[2], L[3]) }) +
        D.Gate({ x: C.g3.x, y: C.g3.y, state: on(3) ? 'open' : 'closed', highlight: lt >= L[3] });
      var over = fade(name(C.g1, '1. Close enough', 'mint'), inA(lt, L[1] + .3)) + fade(name(C.g2, '2. Same reader', 'mint'), inA(lt, L[2] + .3)) +
        fade(name(C.g3, '3. Every cite live', 'mint'), inA(lt, L[3] + .3));
      over += rail('Serve only when all three pass', 'mint', inA(lt, L[0] + .4));
      over += note(-1, 1, 'score reaches the threshold', 'sand', inA(lt, L[1] + 2));
      over += rail('the same user and roles', 'sand', inA(lt, L[2] + 2.4), 1);
      over += note(1, 1, 'live, same version, readable', 'sand', inA(lt, L[3] + 2.4));
      var pk = ride(Lk.a.pts, lt, L[2] + .4, 1, 'req') + ride(Lk.b.pts, lt, L[3] + .4, 1, 'req');
      return { links: joined(Lk, { a: inA(lt, L[2]), b: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    stale: function (lt, L) {
      var t1 = L[1] + 3.2;
      var x = X({ hi: { cust: during(lt, L[1], t1 + 3) , vdb: during(lt, L[1], L[2]) }, names: { cache: lt < t1 ? 'Cache: cites #0@v1' : 'Cache: entry removed', vdb: 'Index: #0@v2' },
        tones: { cache: 'danger', vdb: 'mint' }, al: { ga: .35, lv: .35 } });
      var over = x.over + note(1, 0, 'entry cites version 1', 'danger', inA(lt, L[0] + 1.6));
      over += note(-1, 0, 'index holds version 2', 'mint', inA(lt, L[0] + 4.4));
      over += note(1, 1, 'stale: entry removed', 'danger', inA(lt, t1));
      over += note(-1, 1, 'search: $30', 'mint', inA(lt, L[1] + 6));
      over += rail('Never cache a refusal', 'sand', inA(lt, L[2] + .6));
      var pk = ride(x.Lk.ca.pts, lt, L[1] + .2, .6, 'req') + ride(x.Lk.ac.pts, lt, L[1] + .8, .6, 'req') + ride(x.Lk.ac.pts, lt, L[1] + 1.4, .6, 'msg', true) +
        ride(x.Lk.av.pts, lt, L[1] + 2, .6, 'msg') + ride(x.Lk.av.pts, lt, L[1] + 2.6, .6, 'kill', true) +
        ride(x.Lk.av.pts, lt, t1 + .6, .7, 'req') + ride(x.Lk.av.pts, lt, t1 + 1.3, .7, 'back', true) + ride(x.Lk.ca.pts, lt, t1 + 2, .7, 'back', true);
      return { links: x.links, ents: x.ents, packets: pk, over: over };
    },
    threshold: function (lt, L) {
      var H = { strict: G.gauge(-140, -70), cache: cacheAt(0, 0), loose: G.gauge(140, -70) };
      var Lk = { s: D.Connect(H.strict, H.cache, {}), l: D.Connect(H.loose, H.cache, {}) };
      var ents = D.Gauge({ x: H.strict.x, y: H.strict.y, value: .9, highlight: during(lt, L[1], L[2]) }) + cache(H.cache) +
        D.Gauge({ x: H.loose.x, y: H.loose.y, value: .75, highlight: lt >= L[2] });
      var over = name(H.strict, 'Threshold 0.9') + name(H.loose, 'Threshold 0.75') + name(H.cache, 'Answer cache');
      over += rail('The threshold decides: the same question?', 'violet', inA(lt, L[0] + 3));
      over += note(-1, 1, '1 hit, 3 needless misses', 'sand', inA(lt, L[1] + 1));
      over += note(1, 1, '4 hits, 1 of them wrong', 'danger', inA(lt, L[2] + 1));
      over += fade(Say({ x: -250, y: 130, text: 'How do I turn AutoPay on?', from: 'person', tail: 'tr', max: 190 }), inA(lt, L[2] + 3.6));
      over += fade(Say({ x: 250, y: 130, text: 'Turn it off at least 3 days before the due date.', from: 'bot', verdict: 'wrong', tail: 'none', max: 190 }), inA(lt, L[2] + 5.4));
      var pk = ride(Lk.s.pts, lt, L[1] + .3, .9, 'empty') + ride(Lk.l.pts, lt, L[2] + .3, .9, 'poison');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    tie: function (lt, L) {
      var sc = G.scales(0, -28);
      var ents = D.Scales({ x: sc.x, y: sc.y, tilt: 0, highlight: lt >= L[2] });
      var over = name(sc, '0.77 and 0.77', lt >= L[2] ? 'danger' : 'plain');
      over += note(-1, 2, 'late fee amount?', 'plain', inA(lt, L[0] + 1.6));
      over += note(-1, 3, 'late fee?', 'plain', inA(lt, L[0] + 3));
      over += note(-1, 4, 'the same answer', 'mint', inA(lt, L[0] + 4.6));
      over += note(1, 2, 'turn AutoPay on?', 'plain', inA(lt, L[1] + .6));
      over += note(1, 3, 'turn AutoPay off?', 'plain', inA(lt, L[1] + 2));
      over += note(1, 4, 'the opposite answer', 'danger', inA(lt, L[1] + 3.6));
      over += rail('Same score, opposite verdicts', 'danger', inA(lt, L[2] + 2.4));
      over += rail('A clerk reads. A cache sees a score.', 'ink', inA(lt, L[3] + 2), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var R = { coins: G.coins(-140, -42, 2), cust: G.person(140, -42), gauge: G.gauge(0, 28) };
      var Lk = { cg: D.Connect(R.coins, R.gauge, {}), pg: D.Connect(R.cust, R.gauge, {}) };
      var ents = D.Coins({ x: R.coins.x, y: R.coins.y, stacks: [2, 3], highlight: during(lt, L[0] + 1.4, L[0] + 4) }) +
        D.Person({ x: R.cust.x, y: R.cust.y, role: 'customer', face: 'left', highlight: during(lt, L[0] + 4, L[1]) }) +
        D.Gauge({ x: R.gauge.x, y: R.gauge.y, value: .9, highlight: lt < L[0] + 1.4 });
      var over = name(R.coins, 'Needless miss: cents') + name(R.cust, 'Wrong hit: trust', 'danger') + name(R.gauge, 'Start strict', 'mint');
      over += note(-1, 1, 'your own questions', 'sand', inA(lt, L[1] + .6));
      over += note(1, 1, 'your own embedding model', 'sand', inA(lt, L[1] + 2));
      over += note(-1, 2, 'toy embedding: words only', 'violet', inA(lt, L[1] + 4.4));
      over += note(1, 2, 'a real model moves every number', 'violet', inA(lt, L[1] + 6));
      over += rail('Cache policy questions', 'mint', inA(lt, L[2] + 1.4));
      over += rail('A balance goes to search every time', 'sand', inA(lt, L[2] + 4.4), 1);
      var pk = ride(Lk.cg.pts, lt, L[0] + 1.6, .9, 'msg') + ride(Lk.pg.pts, lt, L[0] + 4.2, .9, 'poison');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    audit: function (lt, L) {
      var A = { rep: G.table(-140, -56, 4, 3), lens: G.lens(0, 14), gate: G.gate(140, -56) };
      var Lk = { rl: D.Connect(A.rep, A.lens, {}), lg: D.Connect(A.lens, A.gate, {}) };
      var ents = D.Table({ x: A.rep.x, y: A.rep.y, rows: 4, cols: 3, highlight: during(lt, L[1], L[2]), status: lt >= L[2] ? ['ok', 'ok', 'ok', 'ok'] : null }) +
        D.Lens({ x: A.lens.x, y: A.lens.y, highlight: during(lt, L[1], L[3]) }) +
        D.Gate({ x: A.gate.x, y: A.gate.y, state: lt >= L[3] ? 'closed' : 'open', highlight: lt >= L[3] });
      var over = name(A.rep, 'Every reply') + name(A.lens, 'The audit') + name(A.gate, lt >= L[3] ? 'Any leak: build fails' : 'The build', lt >= L[3] ? 'danger' : 'plain');
      over += rail('A trade-off: tune it. Leaks: zero.', 'mint', inA(lt, L[0] + 1));
      over += note(-1, 1, 'results and citations', 'sand', inA(lt, L[1] + 1.6));
      over += note(1, 1, 'prompt and answer', 'sand', inA(lt, L[1] + 3));
      over += note(-1, 2, 'starter: 8 and 12 leaks', 'danger', inA(lt, L[2] + 1.4));
      over += note(1, 2, 'reference: 0 at both', 'mint', inA(lt, L[2] + 5.6));
      over += rail('On any leak, the probe exits with 1', 'danger', inA(lt, L[3] + 1.6), 1);
      var pk = ride(Lk.rl.pts, lt, L[1] + .4, .9, 'req') + ride(Lk.lg.pts, lt, L[3] + .4, .9, 'kill');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var x = X({ hi: { app: lt >= L[1] }, names: { cache: lt < L[1] ? 'Answer cache: unchecked' : 'Answer cache: checked' }, tones: { cache: lt < L[1] ? 'danger' : 'mint' } });
      var over = x.over + rail('A cache hit skips the index', 'danger', span(lt, L[0] + 3, L[2] + 2));
      over += note(-1, 0, 'stamp: the reader', 'mint', inA(lt, L[1] + .8));
      over += note(-1, 1, 'stamp: chunk versions', 'mint', inA(lt, L[1] + 2));
      over += note(1, 0, 'three checks, then serve', 'mint', inA(lt, L[1] + 3.4));
      over += note(1, 1, 'start strict, leaks at zero', 'mint', inA(lt, L[2] + .6));
      over += rail('A photocopy: only as good as its last look', 'sand', inA(lt, L[2] + 4.4));
      var pk = trip(x.Lk, 'ca', 'ac', lt, L[1] + .4, 'back', .6) + ride(x.Lk.av.pts, lt, L[1] + 1.6, .6, 'msg');
      return { links: x.links, ents: x.ents, packets: pk, over: over };
    }
  };
  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 5.5); };
})();
