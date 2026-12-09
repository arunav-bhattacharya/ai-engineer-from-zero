/* House 3D frames for "The same search in Oracle 26ai" (w05d4-oracle).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy returns to the road map for HNSW: a map needs a desk to unfold on, and in Oracle the desk starts with no room. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Vectors inside Oracle', table: 'Refused at insert', rules: 'Rules of a vector column', exact: 'Exact search first', desk: 'A desk for the map', pool: 'Size the vector pool', approx: 'Approximate, then check', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }


  // the relational data -(U)-> Oracle; a wrong-length vector -(V)-> Oracle
  var Ak = { rel: G.table(-252, -14, 4, 3), db: G.vdb(-112, 56), bad: G.embedder(-252, 126) };
  // the right model -(U)-> the insert check -(V)-> the table; a wrong model -(V)-> the check
  var Tb = { ok: G.embedder(-252, -14), bad: G.embedder(-252, 126), gate: G.gate(-112, 56), tab: G.table(28, -14, 4, 4) };
  // not allowed -(U)-> the column check -(V)-> the vector column; allowed -(V)-> the check
  var Ru = { no: G.form(-252, -14), yes: G.form(-252, 126), gate: G.gate(-112, 56), tab: G.table(28, -14, 4, 4) };
  // a query -(U)-> the table -(V)-> the result
  var Ex = { app: G.app(-252, -14), tab: G.table(-112, 56, 5, 4), out: G.table(28, -14, 5, 2) };
  // the road map -(V)-> the desk -(V)-> you
  var Dk = { road: G.signpost(-280, 84), desk: { x: -140, y: 14 }, you: G.person(0, -56) };
  // the DBA -(U)-> the vector pool -(V)-> the HNSW index
  var Pl = { dba: G.person(-252, -14), pool: G.gauge(-112, 56), idx: G.funnel(28, -14), sw: G.stopwatch(28, 126) };
  // a query -(U)-> the HNSW index -(V)-> the result
  var Ap = { app: G.app(-252, -14), idx: G.funnel(-112, 56), out: G.table(28, -14, 5, 2), plan: G.form(-252, 126) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bad = inA(lt, L[2]);
      var a = D.Connect(Ak.rel, Ak.db, {}), b = D.Connect(Ak.bad, Ak.db, {});
      var ents = D.Table({ x: Ak.rel.x, y: Ak.rel.y, rows: 4, cols: 3, highlight: lt < L[1] }) + D.VectorDB({ x: Ak.db.x, y: Ak.db.y, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Embedder({ x: Ak.bad.x, y: Ak.bad.y, mat: 'orange', values: [7, 14, 5, 11, 16, 9], highlight: lt >= L[2] }), bad);
      var over = name(Ak.rel, 'Relational data', 'file') + name(Ak.db, 'Oracle AI Database 26ai', 'database') + fade(name(Ak.bad, 'A wrong model', null, 'danger'), bad);
      over += col(0, 'vectors inside Oracle', 'plain', inA(lt, f(0, .7)));
      over += col(1, 'next to relational data', 'plain', inA(lt, f(0, .9)));
      over += col(3, 'one database to back up', 'mint', inA(lt, f(1, .4)), 'check');
      over += col(4, 'and one to secure', 'mint', inA(lt, f(1, .75)), 'lock');
      over += col(6, 'a vector of the wrong length', 'danger', inA(lt, f(2, .3)));
      over += col(7, 'follow it into Oracle', 'violet', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (bad >= 1 ? loop(b.pts, lt, L[2] + .3, 99, 1.3, 'poison') : '');
      return { links: a.svg + fade(b.svg, bad), ents: ents, packets: pk, over: over };
    },

    table: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, wrong = lt < f(1, .9);
      var a = D.Connect(Tb.ok, Tb.gate, {}), c = D.Connect(Tb.bad, Tb.gate, { variant: wrong ? 'solid' : 'dashed' }), b = D.Connect(Tb.gate, Tb.tab, {});
      var ents = D.Embedder({ x: Tb.ok.x, y: Tb.ok.y, values: [7, 12, 5, 9] }) + D.Embedder({ x: Tb.bad.x, y: Tb.bad.y, mat: 'orange', values: [7, 14, 5, 11, 16, 9], highlight: wrong }) +
        D.Gate({ x: Tb.gate.x, y: Tb.gate.y, state: wrong ? 'closed' : 'open', highlight: lt < L[2] }) +
        D.Table({ x: Tb.tab.x, y: Tb.tab.y, rows: 4, cols: 4, hl: lt >= L[2] && lt < L[3] ? [0, 1, 2, 3] : [], highlight: lt >= L[3] });
      var over = name(Tb.ok, '768 numbers') + name(Tb.bad, 'The wrong length', null, 'danger') + name(Tb.gate, 'Checked at insert') + name(Tb.tab, 'The chunks table');
      over += col(0, 'VECTOR(768, FLOAT32)', 'violet', inA(lt, f(0, .5)));
      over += col(1, 'another length: an error', 'danger', inA(lt, f(1, .3)));
      over += col(2, 'a model mix-up stops here', 'mint', inA(lt, f(1, .75)), 'check');
      over += col(4, 'source, product, content', 'plain', inA(lt, f(2, .5)));
      over += col(6, 'FLOAT32: 4 bytes a number', 'plain', inA(lt, f(3, .3)));
      over += col(7, 'INT8: 1 byte', 'plain', inA(lt, f(3, .6)));
      over += col(8, 'BINARY: 1 bit', 'plain', inA(lt, f(3, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + (wrong ? loop(c.pts, lt, .7, 99, 1.3, 'poison') : '') + loop(b.pts, lt, 1.2, 99, 1.3, 'mine');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ok = lt >= L[2];
      var a = D.Connect(Ru.no, Ru.gate, { variant: ok ? 'dashed' : 'solid' }), c = D.Connect(Ru.yes, Ru.gate, { variant: ok ? 'solid' : 'dashed' }), b = D.Connect(Ru.gate, Ru.tab, {});
      var ents = D.Form({ x: Ru.no.x, y: Ru.no.y, title: 'Not allowed', rows: [{ label: 'a key', mark: 'bad' }, { label: 'a B-tree', mark: 'bad' }, { label: 'ORDER BY col', mark: 'bad' }], mat: 'orange', highlight: lt < L[2] }) +
        fade(D.Form({ x: Ru.yes.x, y: Ru.yes.y, title: 'Allowed', rows: [{ label: 'ORDER BY distance', mark: 'ok' }], mat: 'green', highlight: ok }), .35 + .65 * inA(lt, L[2])) +
        D.Gate({ x: Ru.gate.x, y: Ru.gate.y, state: ok ? 'open' : 'closed' }) + D.Table({ x: Ru.tab.x, y: Ru.tab.y, rows: 4, cols: 4 });
      var over = name(Ru.no, 'Raw column use', 'file', 'danger') + fade(name(Ru.yes, 'Distance', 'file', 'mint'), .35 + .65 * inA(lt, L[2])) + name(Ru.gate, 'Oracle checks') + name(Ru.tab, 'A vector column');
      over += col(0, 'not any kind of key', 'danger', inA(lt, f(0, .35)));
      over += col(1, 'no B-tree index', 'danger', inA(lt, f(0, .75)));
      over += col(3, 'not in ORDER BY, GROUP BY', 'danger', inA(lt, f(1, .3)));
      over += col(4, 'not in joins or comparisons', 'danger', inA(lt, f(1, .7)));
      over += col(6, 'ORDER BY VECTOR_DISTANCE', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(7, 'that is how you search', 'mint', inA(lt, f(2, .7)));
      var pk = ok ? loop(c.pts, lt, L[2] + .3, 99, 1.3, 'req') + loop(b.pts, lt, L[2] + 1, 99, 1.3, 'mine') : loop(a.pts, lt, .3, 99, 1.3, 'poison');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    exact: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ex.app, Ex.tab, {}), b = D.Connect(Ex.tab, Ex.out, {});
      var ents = D.App({ x: Ex.app.x, y: Ex.app.y, highlight: lt >= L[1] && lt < L[2] }) + D.Table({ x: Ex.tab.x, y: Ex.tab.y, rows: 5, cols: 4, hl: lt >= L[1] ? [1, 3] : [] }) +
        D.Table({ x: Ex.out.x, y: Ex.out.y, rows: 5, cols: 2, status: ['ok', 'ok', 'ok', 'ok', 'ok'], highlight: lt < L[1] });
      var over = name(Ex.app, 'One statement') + name(Ex.tab, 'Chunks, with product') + name(Ex.out, 'The exact top 5', null, 'mint');
      over += col(0, 'the source of truth', 'mint', inA(lt, f(0, .3)), 'check');
      over += col(1, 'fast for a few thousand rows', 'plain', inA(lt, f(0, .75)));
      over += col(3, 'WHERE picks the product', 'violet', inA(lt, f(1, .45)));
      over += col(4, 'ORDER BY ranks by distance', 'violet', inA(lt, f(1, .8)));
      over += col(6, 'a distance: smaller is closer', 'plain', inA(lt, f(2, .35)));
      over += col(7, 'cosine: the default metric', 'plain', inA(lt, f(2, .75)));
      over += col(9, 'DOT: the negative dot product', 'sand', inA(lt, f(3, .35)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    desk: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, none = lt >= L[1];
      var dk = G.budget(Dk.desk.x, Dk.desk.y, 6);
      var a = D.Connect(Dk.road, dk, { variant: none && lt < L[2] ? 'cut' : 'solid' }), b = D.Connect(dk, Dk.you, {});
      var ents = D.Signpost({ x: Dk.road.x, y: Dk.road.y, arms: [{ dir: 'V', label: 'highway', on: true }, { dir: 'U', label: 'side' }], highlight: lt < L[1] }) +
        D.Budget({ x: Dk.desk.x, y: Dk.desk.y, cap: 6, parts: none ? [] : [{ n: 5, label: 'the map', mat: 'blue' }], dim: none && lt < L[2], highlight: lt >= L[2] }) + D.Person({ x: Dk.you.x, y: Dk.you.y, role: 'engineer', face: 'left' });
      var over = name(Dk.road, 'The road map') + P({ x: dk.x - 56, y: dk.y - 42, text: none ? 'A desk with no room' : 'A desk', tone: none ? 'danger' : 'plain' }) + name(Dk.you, 'You', 'user');
      over += col(0, 'a map needs a desk', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'in Oracle: no room at first', 'danger', inA(lt, f(1, .45)));
      over += rail('Map it', 'violet', inA(lt, L[2]));
      over += col(4, 'the road map = the HNSW index', 'violet', inA(lt, f(2, .35)));
      over += col(5, 'the desk = the vector pool', 'violet', inA(lt, f(2, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, none && lt < L[2] ? 'poison' : 'msg', false, 'rect') + (none && lt < L[2] ? '' : loop(b.pts, lt, 1, 99, 1.3, 'mine'));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    pool: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, set = lt >= f(1, .5), made = lt >= L[2], mis = lt >= L[3];
      var a = D.Connect(Pl.dba, Pl.pool, {}), b = D.Connect(Pl.pool, Pl.idx, { variant: made ? (mis ? 'off' : 'solid') : 'dashed' }), c = D.Connect(Pl.pool, Pl.sw, { variant: mis ? 'solid' : 'off' });
      var ents = D.Person({ x: Pl.dba.x, y: Pl.dba.y, role: 'engineer', face: 'right', highlight: lt >= L[1] && lt < L[2] }) + D.Gauge({ x: Pl.pool.x, y: Pl.pool.y, value: set ? .5 : 0, highlight: lt < L[1] }) +
        fade(D.Funnel({ x: Pl.idx.x, y: Pl.idx.y, in: 7, out: 2, dim: mis, highlight: made && !mis }), .35 + .65 * inA(lt, L[2])) + fade(D.Stopwatch({ x: Pl.sw.x, y: Pl.sw.y, value: .85, highlight: true }), inA(lt, L[3]));
      var over = name(Pl.dba, 'Your DBA', 'user') + name(Pl.pool, set ? 'The vector pool: sized' : 'VECTOR_MEMORY_SIZE: 0', null, set ? 'mint' : 'danger') +
        fade(name(Pl.idx, 'The HNSW index'), .35 + .65 * inA(lt, L[2])) + fade(name(Pl.sw, 'Exact search, slower', null, 'danger'), inA(lt, L[3]));
      over += col(0, 'size the pool first', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'it starts at zero', 'danger', inA(lt, f(0, .75)));
      over += col(3, 'the memory advisor: a size', 'plain', inA(lt, f(1, .3)), 'file');
      over += col(4, 'your DBA sets it', 'mint', inA(lt, f(1, .7)), 'check');
      over += col(6, 'the same metric as the queries', 'mint', inA(lt, f(2, .5)), 'check');
      over += col(8, 'a mismatch: Oracle skips it', 'danger', inA(lt, f(3, .25)));
      over += col(9, 'rows, slower, and no notice', 'danger', inA(lt, f(3, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + (made && !mis ? loop(b.pts, lt, L[2] + .3, 99, 1.3, 'mine') : '') + (mis ? loop(c.pts, lt, L[3] + .3, 99, 2.2, 'poison') : '');
      return { links: a.svg + fade(b.svg, .35 + .65 * inA(lt, L[2])) + c.svg, ents: ents, packets: pk, over: over };
    },

    approx: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, acc = lt >= L[2], par = inA(lt, L[4]);
      var a = D.Connect(Ap.app, Ap.idx, {}), b = D.Connect(Ap.idx, Ap.out, {}), c = D.Connect(Ap.plan, Ap.idx, {});
      var st = acc ? ['ok', 'ok', 'ok', 'bad', 'ok'] : (lt >= L[1] ? ['ok', 'ok', 'ok', '', ''] : ['ok', 'ok', 'ok', 'ok', 'ok']);
      var ents = D.App({ x: Ap.app.x, y: Ap.app.y }) + D.Funnel({ x: Ap.idx.x, y: Ap.idx.y, in: 7, out: 2, highlight: lt < L[1] }) +
        D.Table({ x: Ap.out.x, y: Ap.out.y, rows: 5, cols: 2, status: st, highlight: lt >= L[1] && lt < L[4] }) +
        D.Form({ x: Ap.plan.x, y: Ap.plan.y, title: 'The plan', rows: [{ label: 'HNSW scan', mark: 'ok' }], mat: 'green', highlight: lt < f(0, .9) && lt >= f(0, .4) });
      var over = name(Ap.app, 'FETCH APPROX') + name(Ap.idx, 'The HNSW index') + name(Ap.out, acc ? 'Accuracy: 80%' : (lt >= L[1] ? 'Maybe fewer than 5' : 'The top 5'), null, acc ? 'sand' : 'plain') + name(Ap.plan, 'VECTOR INDEX HNSW SCAN', 'file');
      over += col(0, 'a filter: fewer than 5 rows', 'danger', inA(lt, f(1, .3)));
      over += col(1, 'handle a short list', 'mint', inA(lt, f(1, .7)), 'check');
      over += col(3, '4 of the exact 5 = 80%', 'violet', inA(lt, f(2, .6)));
      over += col(5, 'Oracle blog: 90', 'plain', inA(lt, f(3, .35)), 'file');
      over += col(6, 'Spring AI docs: 95', 'plain', inA(lt, f(3, .6)), 'file');
      over += col(7, 'so set the target yourself', 'mint', inA(lt, f(3, .85)), 'check');
      over += col(9, 'parallel DML: one worker', 'danger', inA(lt, f(4, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'mine') + loop(c.pts, lt, .7, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Tb.ok, Tb.gate, {}), c = D.Connect(Tb.bad, Tb.gate, {}), b = D.Connect(Tb.gate, Tb.tab, {});
      var ents = D.Embedder({ x: Tb.ok.x, y: Tb.ok.y, values: [7, 12, 5, 9] }) + D.Embedder({ x: Tb.bad.x, y: Tb.bad.y, mat: 'orange', values: [7, 14, 5, 11, 16, 9], highlight: lt < L[1] }) +
        D.Gate({ x: Tb.gate.x, y: Tb.gate.y, state: lt < L[1] ? 'closed' : 'open', highlight: lt < L[1] }) + D.Table({ x: Tb.tab.x, y: Tb.tab.y, rows: 4, cols: 4, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Tb.ok, '768 numbers') + name(Tb.bad, 'The wrong length', null, 'danger') + name(Tb.gate, 'Stopped at insert', null, 'mint') + name(Tb.tab, 'Oracle 26ai');
      over += col(0, 'that check is a gift', 'mint', inA(lt, f(0, .6)), 'check');
      over += col(2, 'exact search first', 'violet', inA(lt, f(1, .1)));
      over += col(3, 'size the pool', 'violet', inA(lt, f(1, .3)));
      over += col(4, 'match the metric', 'violet', inA(lt, f(1, .5)));
      over += col(5, 'read the plan, and compare', 'violet', inA(lt, f(1, .75)));
      over += rail('Next: the scores, and which way each one points', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + loop(c.pts, lt, .7, L[1], 1.3, 'poison') + (lt >= L[1] ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
