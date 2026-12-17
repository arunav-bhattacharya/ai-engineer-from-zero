/* House 3D frames for "A job can run two times, so make the second run harmless" (w06d11-queue).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   Claim (w06d11 part 3): a job can run two times; a fixed chunk ID and an upsert make the second run harmless.
   Form: isometric, because the idea has places: a queue, two workers and a chunk store, and a job that moves between them.
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - The queue (0, -84), alone on the centre line at the top; the chunk store (pgvector, 0, 84) alone at the bottom.
   - Worker 1 (-168, 0) and worker 2 (168, 0): a mirror pair. Worker 1 stops (red lights) in the first two scenes.
   Highlight (explainer-video rules): the part in speech is at full strength with one accent bar under its name card;
   the other parts stay visible at 0.45. One part in speech per line; a line with none keeps every part at full strength.
   Facts (w06d11 part 2 and 3): the lease is 30 seconds; at-least-once delivery; a plain INSERT turned three chunks into
   six, the top three held the fee chunk two times, and one useful chunk fell out, with no error; the ID comes from the
   file (late-fees.md#1); ON CONFLICT (id) DO UPDATE; the upsert left three chunks; in Postgres the chunks and the end of
   the job are one transaction; with SQS the delete is a separate call, and the upsert is the only protection. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450], ACCENT = '#F5B400', RED = ['#e5534b', '#e5534b', '#e5534b'];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}; TL.scenes.forEach(function (s, i) { SC[s.id] = s; s.i = i; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= .999 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }

  // ---- the places ------------------------------------------------------------------------------------------------------
  var Q = G.form(0, -84), W1 = G.server(-168, 0), W2 = G.server(168, 0), ST = G.vdb(0, 84);
  var NOTE_Y = 150, RAIL_Y = -184;
  var NAMES = { q: 'Queue: jobs', w1: 'Worker 1', w2: 'Worker 2', st: 'pgvector: chunks' };
  var NAMEAT = { q: [0, -112], w1: [-168, 70], w2: [168, 70], st: [0, G.under(ST)] };

  var NOW = { ask: ['w1', 'w1', null], lease: ['q', 'w2', 'q'], insert: ['st', 'st', 'st'], fixed: ['st', 'st', 'st'],
    again: ['w2', 'st'], txn: ['st', 'st', 'q'], moral: ['q', 'st'] };
  var RAIL = { ask: 'A worker stops before it deletes the job', lease: 'At least once, not exactly once',
    insert: 'A plain insert: three chunks become six', fixed: 'A fixed ID and an upsert', again: 'The second run changes nothing',
    txn: 'Chunks and the end of the job: one transaction', moral: 'Make the second run harmless' };

  function card(text, x, y, now) {   // a name card; the part in speech gets the accent bar under it
    var s = P({ x: x, y: y, text: text, tone: 'plain' });
    if (now) s += '<rect x="' + (x - 17.5) + '" y="' + (y + 14) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>';
    return s;
  }
  function pair(a, b, al, ta, tb) {   // two notes on the bottom row, a mirror pair
    return fade(P({ x: -250, y: NOTE_Y, text: a, tone: ta || 'plain' }) + P({ x: 250, y: NOTE_Y, text: b, tone: tb || 'plain' }), al);
  }

  function frame(sid, lt, L) {
    var k = 0; L.forEach(function (t, i) { if (lt >= t - .15) k = i; });
    var now = NOW[sid][k];
    var dim = function (p) { return now == null || now === p ? 1 : .45; };
    var Lk = { a: D.Connect(Q, W1, {}), b: D.Connect(Q, W2, {}), c: D.Connect(W1, ST, {}), d: D.Connect(W2, ST, {}) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = fade(Lk.a.svg, lk('q', 'w1')) + fade(Lk.b.svg, lk('q', 'w2')) + fade(Lk.c.svg, lk('w1', 'st')) + fade(Lk.d.svg, lk('w2', 'st'));
    var stopped = (sid === 'ask' && k >= 1) || sid === 'lease';
    var rows = [{ label: 'late fees' }];
    if (sid === 'moral' && k >= 1) rows[0].mark = 'ok';
    var ents = fade(D.Form({ x: Q.x, y: Q.y, title: 'jobs', rows: rows, mat: 'blue' }), dim('q')) +
      fade(D.Server({ x: W1.x, y: W1.y, mat: 'green', leds: stopped ? RED : null }), dim('w1')) +
      fade(D.Server({ x: W2.x, y: W2.y, mat: 'green' }), dim('w2')) +
      fade(D.VectorDB({ x: ST.x, y: ST.y }), dim('st'));
    var over = '';
    ['q', 'w1', 'w2', 'st'].forEach(function (p) { over += fade(card(NAMES[p], NAMEAT[p][0], NAMEAT[p][1], now === p), dim(p)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    var inA = function (i, d) { return cl((lt - L[i] - (d || .3)) / .4); };
    if (sid === 'ask') over += pair('3 chunks saved', 'job not deleted', inA(1));
    if (sid === 'lease') over += k === 0 ? pair('lease: 30 seconds', 'then the job comes back', inA(0)) : pair('first run: 3 chunks', 'second run: 3 more', k === 1 ? inA(1) : 1);
    if (sid === 'insert') over += k === 0 ? pair('plain INSERT', '6 chunks', inA(0), 'plain', 'danger') : pair('top 3: the fee chunk two times', 'a useful chunk fell out', k === 1 ? inA(1) : 1, 'danger', 'danger');
    if (sid === 'fixed') over += k < 2 ? pair('ID: late-fees.md#1', 'same input, same ID', inA(0)) : pair('ON CONFLICT (id)', 'DO UPDATE', inA(2));
    if (sid === 'again') over += pair('upsert: 3 chunks', 'top 3: three different chunks', inA(1), 'mint', 'mint');
    if (sid === 'txn') over += k < 2 ? pair('the chunks', 'the end of the job', inA(0)) : pair('SQS: a separate delete', 'the upsert protects you', inA(2));
    if (sid === 'moral') over += pair('a fixed ID', 'an upsert', inA(1), 'mint', 'mint');
    // packets: a job goes to a worker, then its chunks go to the store
    var run = function (a, c, t0) { return ride(a.pts, lt, t0, .8, 'req') + ride(c.pts, lt, t0 + .9, .8, 'heavy'); };
    var pk = '';
    if (sid === 'ask') pk += run(Lk.a, Lk.c, L[0] + .4);
    if (sid === 'lease' && k >= 1) pk += run(Lk.b, Lk.d, L[1] + .4);
    if (sid === 'again') pk += run(Lk.b, Lk.d, L[0] + .3);
    return { links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = frame(s.id, lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = RAIL[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '';   // no corner label: the frame stays a mirror image
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
