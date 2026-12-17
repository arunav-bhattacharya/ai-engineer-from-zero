/* House 3D frames for "An empty table is no proof: search the bytes" (w10d14-erase).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   Claim (w10d14 part 4): after a delete, each table had 0 rows and the file still had 17 matches; search the bytes.
   Form: isometric, because the idea has places: the tables, the database file and the other places that keep data.
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - The erase request (0, -84) and its report (0, 84), alone on the centre line.
   - The tables (-168, 0) and the file with its raw bytes (168, 0): a mirror pair.
   Highlight: the part in speech is at full strength with one accent bar under its name card; the rest stays at 0.45.
   Facts (w10d14 part 4): forget_user() left 0 rows in each table; the name and the user ID were in the file 17 times;
   SQLite marks the space as free and does not write over it; VACUUM builds the file again, then 0; erase_request.py
   looks at the other places; the traces lose the lines of the user; the payment record stays with a reason (Article
   17(3): another law); nobody edits a backup, the report gives the day it goes away; use it before then: run again. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450], ACCENT = '#F5B400';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}; TL.scenes.forEach(function (s, i) { SC[s.id] = s; s.i = i; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= .999 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }

  var R = G.app(0, -84), TB = G.table(-168, 0, 4, 3), FL = G.vdb(168, 0), RP = G.form(0, 84);
  var NOTE_Y = 166, RAIL_Y = -184;
  var NAMES = { req: 'The erase request', tbl: 'The tables', file: 'memory.db: the bytes', rep: 'The report' };
  var NAMEAT = { req: [0, G.under(R)], tbl: [-168, 62], file: [168, 82], rep: [0, G.under(RP)] };

  var NOW = { ask: ['req', 'tbl'], bytes: ['file', 'file'], why: ['file', 'file'], places: ['rep', 'rep', 'rep'], backup: ['rep', 'rep'], moral: ['tbl', 'file'] };
  var RAIL = { ask: 'Erase one person', bytes: '0 rows in the tables, 17 matches in the file', why: 'A delete marks the space as free',
    places: 'One result for each place', backup: 'A backup: the day it goes away', moral: 'An empty table is no proof' };

  function card(text, x, y, now) {
    var s = P({ x: x, y: y, text: text, tone: 'plain' });
    if (now) s += '<rect x="' + (x - 17.5) + '" y="' + (y + 14) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>';
    return s;
  }
  function pair(a, b, al, ta, tb) {
    return fade(P({ x: -250, y: NOTE_Y, text: a, tone: ta || 'plain' }) + P({ x: 250, y: NOTE_Y, text: b, tone: tb || 'plain' }), al);
  }

  function frame(sid, lt, L) {
    var k = 0; L.forEach(function (t, i) { if (lt >= t - .15) k = i; });
    var now = NOW[sid][k];
    var dim = function (p) { return now == null || now === p ? 1 : .45; };
    var Lk = { a: D.Connect(R, TB, {}), b: D.Connect(R, FL, {}), c: D.Connect(TB, RP, {}), d: D.Connect(FL, RP, {}) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = fade(Lk.a.svg, lk('req', 'tbl')) + fade(Lk.b.svg, lk('req', 'file')) + fade(Lk.c.svg, lk('tbl', 'rep')) + fade(Lk.d.svg, lk('file', 'rep'));
    var p = sid === 'places' ? k : (sid === 'backup' || sid === 'moral') ? 3 : -1;
    var rows = [{ label: 'tables', mark: p >= 0 ? 'ok' : null }, { label: 'traces', mark: p >= 1 ? 'ok' : null }, { label: 'payments' }, { label: 'backup' }];
    var ents = fade(D.App({ x: R.x, y: R.y }), dim('req')) + fade(D.Table({ x: TB.x, y: TB.y, rows: 4, cols: 3 }), dim('tbl')) +
      fade(D.Cylinder({ x: FL.x, y: FL.y, mat: 'store', icon: 'file' }), dim('file')) +
      fade(D.Form({ x: RP.x, y: RP.y, title: 'report', rows: rows, mat: 'green' }), dim('rep'));
    var over = '';
    ['req', 'tbl', 'file', 'rep'].forEach(function (q) { over += fade(card(NAMES[q], NAMEAT[q][0], NAMEAT[q][1], now === q), dim(q)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    var inA = function (i, d) { return cl((lt - L[i] - (d || .3)) / .4); };
    if (sid === 'ask') over += pair('each table: 0 rows', 'the file: not searched', inA(1));
    if (sid === 'bytes') over += pair('each table: 0 rows', 'the file: 17 matches', inA(1), 'plain', 'danger');
    if (sid === 'why') over += k === 0 ? pair('a deleted row', 'its space: free, not cleared', inA(0)) : pair('VACUUM', 'the file: 0 matches', inA(1), 'plain', 'mint');
    if (sid === 'places') over += k < 2 ? pair('traces', 'erased', inA(1), 'plain', 'mint') : pair('payment record', 'kept, with a reason', inA(2));
    if (sid === 'backup') over += k === 0 ? pair('backup', 'waits: the day it goes away', inA(0)) : pair('backup used early', 'run the request again', inA(1));
    if (sid === 'moral') over += pair('0 rows is not proof', 'search the bytes', inA(1), 'plain', 'mint');
    var pk = '';
    if (sid === 'ask') pk += ride(Lk.a.pts, lt, L[1] + .2, .8, 'req');
    if (sid === 'bytes') pk += ride(Lk.b.pts, lt, L[0] + .3, .8, 'req');
    if (sid === 'places') pk += ride(Lk.d.pts, lt, L[0] + .3, .8, 'back') + ride(Lk.c.pts, lt, L[0] + .3, .8, 'back');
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
    document.getElementById('beat').innerHTML = '';
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
