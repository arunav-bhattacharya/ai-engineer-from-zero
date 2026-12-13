/* House 3D frames for "Keep the index in step: events, fingerprints and a live filter" (w06d10-events).
   draw(t) renders the frame at time t from window.TL alone. The frame is centred on (0, 0) (viewBox -400 -225 800 450).
   The system scenes (ask, trap, filter, moral) share one X, as on the lesson stage: your app is the hub at (0, -42).
   Customer -(U)-> app -(V)-> answer cache on the top row, agent -(V)-> app -(U)-> index on the bottom row, so the two people mirror the two stores about the centre line. The event log stands
   alone on the centre line below, linked to the index along V.
   - The binder (binder): policy binder (-U of the clerk) and photocopies (V of the clerk), the clerk on the centre line.
   - The nightly rebuild (rebuild): pages -(U)-> a nightly hourglass -(V)-> index; the hourglass becomes the event log.
   - Four events (events): the event log in the middle, one link out to each event along U and V: put and delete on top,
     grant and revoke below (two mirror pairs).
   - Fingerprints (hash): the late fee page -(U)-> embedder -(V)-> index, a centred chain.
   - The version (version): a chunk card -(V)-> its citation, a pair centred on the frame.
   - Two changes need care (care): the deleted page (U) and the access key (-V) both reach the index on the centre line.
   - One slot per text (dupes): the page and its copy (a mirror pair) both reach the top results on the centre line.
   Notes stand in two columns at x -285 and 285 on the same rows, or in one centred rail above the picture.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist. */
(function () {
  var BEAT = { ask: 'The question', trap: 'The trap', binder: 'The binder and the drawer', rebuild: 'A nightly rebuild',
    events: 'Four events', hash: 'A fingerprint per chunk', version: 'A version per chunk', care: 'Two changes need care',
    filter: 'Filter by user first', dupes: 'One slot per text', moral: 'The moral' };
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
  // a question out and its answer back on two links: a then b, back on b then a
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
    var ents = D.Ledger({ x: O.log.x, y: O.log.y, rows: o.rows == null ? 8 : o.rows, highlight: hi.log }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Cylinder({ x: O.cache.x, y: O.cache.y, rx: 34, h: 30, mat: 'yellow', icon: 'zap' }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      D.Person({ x: O.agent.x, y: O.agent.y, role: 'agent', face: 'right', highlight: hi.agent });
    var over = Object.keys(nm).map(function (k) { return name(O[k], nm[k], tone[k] || (hi[k] ? 'mint' : 'plain'), k === 'vdb' ? 10 : 0); }).join('');
    return { Lk: Lk, links: joined(Lk, o.al), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var x = X({ hi: { cust: lt < L[1], vdb: during(lt, L[0] + 1.4, L[0] + 3) || during(lt, L[1], L[2]), log: during(lt, L[1], L[2]) },
        names: { vdb: lt < L[1] + 1 ? 'Index: $25' : 'Index: $30', cache: lt < L[0] + 4.4 ? 'Answer cache' : 'Answer cache: $25' },
        tones: { cache: lt >= L[0] + 4.4 ? 'sand' : null }, rows: lt < L[1] ? 6 : 8, al: { ga: .35, lv: lt < L[1] ? .35 : 1 } });
      var over = x.over + fade(Say({ x: -285, y: -150, text: 'What is the late fee?', from: 'person', tail: 'br', max: 190 }), inA(lt, L[0] + .3));
      over += note(1, 0, 'cached: $25, cites v1', 'violet', inA(lt, L[0] + 4.4));
      over += note(1, 1, 'edit: the fee is now $30', 'mint', inA(lt, L[1] + .6));
      over += rail('Pause, and make a guess', 'sand', inA(lt, L[2] + 2));
      var pk = trip(x.Lk, 'ca', 'av', lt, L[0] + .6) + ride(x.Lk.ac.pts, lt, L[0] + 3.8, .8, 'write') + ride(x.Lk.lv.pts, lt, L[1] + .3, 1, 'write');
      return { links: x.links, ents: x.ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var x = X({ hi: { cust: lt < L[1] }, names: { vdb: 'Index: $30', cache: 'Answer cache: $25' },
        tones: { cache: 'danger', vdb: 'mint' }, al: { ga: .35, lv: .35, av: lt < L[1] ? 1 : .25 } });
      var over = x.over + note(1, 0, 'cache hit: $25', 'danger', inA(lt, L[0] + 2.2));
      over += note(-1, 0, 'search: skipped', 'danger', inA(lt, L[1] + .6));
      over += rail('Right page, right index, wrong answer', 'danger', inA(lt, L[2] + .3));
      over += rail('It cites text that no longer exists', 'ink', inA(lt, L[2] + 3), 1);
      var pk = trip(x.Lk, 'ca', 'ac', lt, L[0] + .2, 'poison');
      return { links: x.links, ents: x.ents, packets: pk, over: over };
    },
    binder: function (lt, L) {
      var B = { bind: G.shelf(-140, -70), clerk: G.person(0, 0), copy: G.docs(140, -70) };
      var Lk = { bc: D.Connect(B.bind, B.clerk, {}), cc: D.Connect(B.clerk, B.copy, {}) };
      var ents = D.Shelf({ x: B.bind.x, y: B.bind.y, highlight: during(lt, L[2], L[3]) }) +
        D.Person({ x: B.clerk.x, y: B.clerk.y, role: 'agent', face: 'right', highlight: lt < L[1] }) +
        fade(D.Docs({ x: B.copy.x, y: B.copy.y, count: 3, highlight: during(lt, L[2] + 2, L[3]) }), inA(lt, L[0] + 1.5));
      var over = name(B.bind, 'Policy binder', lt >= L[2] ? 'mint' : 'plain') + name(B.clerk, 'Help desk') +
        fade(name(B.copy, 'Photocopies', lt >= L[2] + 2 ? 'danger' : 'plain'), inA(lt, L[0] + 1.8));
      over += note(-1, 1, 'binder = your index', 'violet', inA(lt, L[1] + .3));
      over += note(1, 1, 'photocopy = a cached answer', 'violet', inA(lt, L[1] + 1.8));
      over += note(-1, 2, 'page replaced: $30', 'mint', inA(lt, L[2] + .6));
      over += note(1, 2, 'copy in the drawer: $25', 'danger', inA(lt, L[2] + 2.2));
      over += rail('Two copies follow every change', 'sand', inA(lt, L[3] + .3));
      over += note(-1, 3, 'This video: the binder', 'mint', inA(lt, L[3] + 2.2));
      over += note(1, 3, 'Next video: the drawer', 'sand', inA(lt, L[3] + 3.4));
      var pk = ride(Lk.bc.pts, lt, L[0] + .4, 1, 'msg') + ride(Lk.cc.pts, lt, L[0] + 1.4, 1, 'msg') + ride(Lk.bc.pts, lt, L[2] + .4, 1, 'write');
      return { links: joined(Lk, { cc: inA(lt, L[0] + 1.4) }), ents: ents, packets: pk, over: over };
    },
    rebuild: function (lt, L) {
      var R = { docs: G.docs(-140, -70), mid: G.hourglass(0, 0), vdb: G.vdb(140, -70) }, LOG = G.ledger(0, 0);
      var mid = lt >= L[3] ? LOG : R.mid;                                       // the links meet the ledger's wider footprint after the swap
      var Lk = { dm: D.Connect(R.docs, mid, {}), mv: D.Connect(mid, R.vdb, {}) };
      var swap = inA(lt, L[3]);
      var ents = D.Docs({ x: R.docs.x, y: R.docs.y, count: 3 }) +
        fade(D.Hourglass({ x: R.mid.x, y: R.mid.y, highlight: lt < L[1] }), 1 - swap) +
        fade(D.Ledger({ x: LOG.x, y: LOG.y, rows: 8, highlight: true }), swap) +
        D.VectorDB({ x: R.vdb.x, y: R.vdb.y, highlight: during(lt, L[1], L[3]) });
      var over = name(R.docs, 'Pages') + name(R.vdb, 'Index', during(lt, L[1], L[3]) ? 'danger' : 'plain', 10) +
        fade(name(R.mid, 'Rebuild every night', 'sand'), 1 - swap) + fade(name(LOG, 'Event log', 'mint'), swap);
      over += note(-1, 1, 'deleted at 9 in the morning', 'danger', span(lt, L[1] + 2, L[3]));
      over += note(1, 1, 'still found until night', 'danger', span(lt, L[1] + 3.6, L[3]));
      over += rail('A nightly delete: a polite request', 'ink', span(lt, L[2] + .3, L[3]));
      over += rail('Follow events instead', 'mint', inA(lt, L[3] + .3));
      over += note(-1, 2, 'one change', 'plain', inA(lt, L[3] + 2.4));
      over += note(1, 2, 'one small record', 'plain', inA(lt, L[3] + 2.8));
      var pk = ride(Lk.dm.pts, lt, L[0] + .4, 1.4, 'slow') + ride(Lk.mv.pts, lt, L[0] + 1.8, 1.4, 'slow') +
        ride(Lk.dm.pts, lt, L[3] + 1, .8, 'write') + ride(Lk.mv.pts, lt, L[3] + 1.8, .8, 'write');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    events: function (lt, L) {
      var E = { log: G.ledger(0, -14), put: G.docs(-140, -84), del: G.docs(140, -84), grant: G.key(-140, 56), rev: G.key(140, 56) };
      var Lk = { p: D.Connect(E.log, E.put, {}), d: D.Connect(E.log, E.del, {}), g: D.Connect(E.log, E.grant, {}), r: D.Connect(E.log, E.rev, {}) };
      var t1 = L[1] + 2.4, t2 = L[2] + 1.4;
      var ents = D.Ledger({ x: E.log.x, y: E.log.y, rows: 9, highlight: lt < L[1] }) +
        fade(D.Docs({ x: E.put.x, y: E.put.y, highlight: during(lt, L[1], t1) }), inA(lt, L[1])) +
        fade(D.Docs({ x: E.del.x, y: E.del.y, highlight: during(lt, t1, L[2]) }), inA(lt, t1) * (lt >= t1 + 1.5 ? .45 : 1)) +
        fade(D.Key({ x: E.grant.x, y: E.grant.y, highlight: during(lt, L[2], t2) }), inA(lt, L[2])) +
        fade(D.Key({ x: E.rev.x, y: E.rev.y, mat: '#cfc5b8', highlight: during(lt, t2, L[3]) }), inA(lt, t2));
      var over = name(E.log, 'Event log', 'sand') + fade(P({ x: E.put.x, y: E.put.y - 44, text: 'put: add or replace', tone: 'mint' }), inA(lt, L[1] + .3)) +
        fade(P({ x: E.del.x, y: E.del.y - 44, text: 'delete: chunks and vectors', tone: 'danger' }), inA(lt, t1 + .3)) +
        fade(name(E.grant, 'grant: add a reader', 'mint'), inA(lt, L[2] + .3)) + fade(name(E.rev, 'revoke: remove a reader', 'danger'), inA(lt, t2 + .3));
      over += rail('Four kinds of event', 'sand', inA(lt, L[0] + .2));
      over += rail('One script applies them in order', 'mint', inA(lt, L[3] + .3), 1);
      var pk = ride(Lk.p.pts, lt, L[1] + .2, .9, 'write') + ride(Lk.d.pts, lt, t1 + .1, .9, 'poison') + ride(Lk.g.pts, lt, L[2] + .1, .9, 'write') +
        ride(Lk.r.pts, lt, t2 + .1, .9, 'kill');
      return { links: joined(Lk, { p: inA(lt, L[1]), d: inA(lt, t1), g: inA(lt, L[2]), r: inA(lt, t2) }), ents: ents, packets: pk, over: over };
    },
    hash: function (lt, L) {
      var H = { page: G.docs(-140, -70), emb: G.embedder(0, 0), vdb: G.vdb(140, -70) };
      var Lk = { pe: D.Connect(H.page, H.emb, {}), ev: D.Connect(H.emb, H.vdb, {}) };
      var ents = D.Docs({ x: H.page.x, y: H.page.y, count: 2, highlight: during(lt, L[3], L[4]) }) +
        D.Embedder({ x: H.emb.x, y: H.emb.y, highlight: lt < L[1] || during(lt, L[3], L[4]) }) +
        D.VectorDB({ x: H.vdb.x, y: H.vdb.y, highlight: during(lt, L[2], L[3]) || lt >= L[4], hit: lt >= L[4] ? ['#9fd28f'] : null });
      var over = name(H.page, lt < L[4] ? 'Late fee page' : 'AutoPay copy', lt >= L[4] ? 'violet' : 'plain') + name(H.emb, 'Embedder') + name(H.vdb, 'Index', 'plain', 10);
      over += note(-1, 0, 'embedding: time and money', 'sand', inA(lt, L[0] + .4));
      over += note(1, 0, 'content hash = a fingerprint', 'violet', inA(lt, L[1] + .4));
      over += rail('Stored by fingerprint, not by name', 'mint', inA(lt, L[2] + .3));
      over += note(-1, 1, 'edit: 1 embedded, 1 reused', 'mint', inA(lt, L[3] + 4));
      over += note(1, 1, 'copy: 0 embedded, 3 reused', 'violet', inA(lt, L[4] + 4));
      var pk = ride(Lk.pe.pts, lt, L[0] + .4, .9, 'heavy') + ride(Lk.ev.pts, lt, L[0] + 1.3, .9, 'write') +
        ride(Lk.pe.pts, lt, L[3] + 2, .9, 'req') + ride(Lk.ev.pts, lt, L[3] + 2.9, .9, 'write') +
        ride(Lk.ev.pts, lt, L[4] + 1.8, 1, 'back', true) + ride(Lk.pe.pts, lt, L[4] + 2.8, 1, 'back', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    version: function (lt, L) {
      var V = { chunk: G.chunks(-70, 21, 1), cite: G.receipt(70, -49) };
      var Lk = { cc: D.Connect(V.chunk, V.cite, {}) };
      var v2 = lt >= L[0] + 3.2;
      var ents = D.Chunks({ x: V.chunk.x, y: V.chunk.y, cards: [{ c: v2 ? '#9fd28f' : '#cfc5b8', lit: lt < L[1] }] }) +
        fade(D.Receipt({ x: V.cite.x, y: V.cite.y, lines: 2, total: 'v2', highlight: during(lt, L[1], L[2]) }), inA(lt, L[1]));
      var over = name(V.chunk, v2 ? 'late-fees.md#0, version 2' : 'late-fees.md#0, version 1', v2 ? 'mint' : 'plain') +
        fade(P({ x: V.cite.x, y: V.cite.y - 30, text: 'cites late-fees.md#0@v2', tone: 'sand' }), inA(lt, L[1] + .4));
      over += rail('The version goes up when its text changes', 'violet', inA(lt, L[0] + 2.4));
      over += rail('Hold on to that version', 'sand', inA(lt, L[2] + .3), 1);
      var pk = ride(Lk.cc.pts, lt, L[1] + .2, 1, 'write');
      return { links: joined(Lk, { cc: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    care: function (lt, L) {
      var C = { docs: G.docs(-140, -56), key: G.key(140, -56), vdb: G.vdb(0, 14) };
      var Lk = { dv: D.Connect(C.docs, C.vdb, {}), kv: D.Connect(C.key, C.vdb, {}) };
      var ents = fade(D.Docs({ x: C.docs.x, y: C.docs.y, highlight: during(lt, L[1], L[2]) }), lt >= L[1] + 2 ? .45 : 1) +
        D.Key({ x: C.key.x, y: C.key.y, highlight: lt >= L[2] }) +
        D.VectorDB({ x: C.vdb.x, y: C.vdb.y, highlight: lt >= L[1] });
      var over = P({ x: C.docs.x - 44, y: G.under(C.docs), text: 'delete: the vectors go too', tone: lt >= L[1] ? 'danger' : 'plain' }) +
        P({ x: C.key.x + 44, y: G.under(C.key), text: 'access: 0 embedded', tone: lt >= L[2] ? 'mint' : 'plain' }) +
        name(C.vdb, 'Index', 'plain', 10);
      over += rail('Two changes need care', 'sand', inA(lt, L[0] + .2));
      over += note(-1, 1, 'a vector is the text', 'danger', inA(lt, L[1] + 2));
      over += note(-1, 2, '92% rebuilt word for word', 'danger', inA(lt, L[1] + 5.5));
      over += note(1, 1, 'access is data about the page', 'violet', inA(lt, L[2] + 2.4));
      over += note(1, 2, 'the next search reads it', 'mint', inA(lt, L[2] + 4.4));
      var pk = ride(Lk.dv.pts, lt, L[1] + .3, 1, 'kill') + ride(Lk.kv.pts, lt, L[2] + .3, 1, 'write');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    filter: function (lt, L) {
      var t3 = L[3] + 2.4;
      var x = X({ hi: { agent: during(lt, L[1], L[3]), vdb: lt >= L[2], log: during(lt, L[3], t3) },
        names: { vdb: lt >= L[2] ? 'Index: filter, then rank' : 'Index' }, al: { ca: .35, ac: .35, lv: lt >= L[3] ? 1 : .35 } });
      var over = x.over + rail('Filter by user before ranking', 'mint', inA(lt, L[0] + .3));
      over += fade(Say({ x: -285, y: 0, text: 'Can staff waive a second late fee?', from: 'person', tail: 'tr', max: 190 }), span(lt, L[1] + .3, L[3]));
      over += note(1, 0, 'the list names agent-7', 'violet', inA(lt, L[1] + 1.2));
      over += note(1, 1, 'denied: never scored', 'mint', inA(lt, L[2] + 1.6));
      over += note(1, 2, 'revoked at noon: left out', 'mint', inA(lt, t3));
      over += rail('No rebuild, and no delay', 'ink', inA(lt, L[3] + 5.4), 1);
      var pk = trip(x.Lk, 'ga', 'av', lt, L[1] + 1.4) + ride(x.Lk.lv.pts, lt, L[3] + .6, 1, 'kill') + trip(x.Lk, 'ga', 'av', lt, t3 + .2, 'empty', .7);
      return { links: x.links, ents: x.ents, packets: pk, over: over };
    },
    dupes: function (lt, L) {
      var U = { a: G.docs(-140, -56), b: G.docs(140, -56), top: G.table(0, 14, 4, 2) };
      var Lk = { at: D.Connect(U.a, U.top, {}), bt: D.Connect(U.b, U.top, {}) };
      var fixed = lt >= L[2];
      var ents = D.Docs({ x: U.a.x, y: U.a.y, highlight: lt < L[1] }) + D.Docs({ x: U.b.x, y: U.b.y, highlight: lt < L[1] }) +
        D.Table({ x: U.top.x, y: U.top.y, rows: 4, cols: 2, hl: fixed ? [0] : (lt >= L[1] ? [0, 1] : []), status: fixed ? ['ok', 'ok', null, null] : (lt >= L[1] ? ['ok', 'bad', null, null] : null) });
      var over = name(U.a, 'AutoPay page') + name(U.b, 'AutoPay copy') + name(U.top, fixed ? 'Top results: new information' : 'Top results', fixed ? 'mint' : 'plain');
      over += rail('The same text twice', 'violet', inA(lt, L[0] + 2));
      over += rail('Two slots, one message', 'danger', span(lt, L[1] + .4, L[2]), 1);
      over += rail('One chunk per content hash', 'mint', inA(lt, L[2] + .3), 1);
      var pk = ride(Lk.at.pts, lt, L[1] + .2, .9, 'req') + ride(Lk.bt.pts, lt, L[1] + .2, .9, 'req') + ride(Lk.at.pts, lt, L[2] + .2, .9, 'back');
      return { links: joined(Lk, { bt: fixed ? .3 : 1 }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var x = X({ hi: { log: during(lt, L[1], L[2]), vdb: during(lt, L[1], L[2]) }, names: { cache: lt < L[2] ? 'Answer cache: $25' : 'Answer cache: next' },
        tones: { cache: lt < L[2] ? 'danger' : 'sand' } });
      var over = x.over + rail('The drawer never looked at the binder', 'danger', span(lt, L[0] + 2.4, L[1]));
      over += note(-1, 0, 'events in a log', 'mint', inA(lt, L[1] + 2));
      over += note(-1, 1, 'vectors by fingerprint', 'mint', inA(lt, L[1] + 3.2));
      over += note(1, 0, 'a version on every chunk', 'mint', inA(lt, L[1] + 4.6));
      over += note(1, 1, 'a filter on the live list', 'mint', inA(lt, L[1] + 6));
      over += rail('Next: check each photocopy', 'sand', inA(lt, L[2] + 1.6));
      var pk = ride(x.Lk.lv.pts, lt, L[1] + .4, 1, 'write') + trip(x.Lk, 'ca', 'ac', lt, L[2] + .6, 'req', .7);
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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 4.5); };
})();
