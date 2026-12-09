/* House 3D frames for "A delete that frees nothing" (w05d9-delete).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a library: the logbook at the front desk is the WAL, an open cart is the appendable segment, a shelved section is a sealed segment, and a slip on a lost book is a deleted mark. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The Friday cleanup', box: 'Open the box', wal: 'Every write starts in the WAL', segment: 'Appendable, then sealed', library: 'A library with a logbook', merge: 'Every segment, every query', predict: 'Delete, then count', tomb: 'A mark, not a removal', compact: 'Compaction cleans up', moral: 'The moral' };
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


  // the team -(U)-> the store -(V)-> the memory graph
  var Ak = { eng: G.person(-252, -14), vdb: G.vdb(-112, 56), mem: G.gauge(28, -14) };
  // a write -(U)-> the WAL -(V)-> a segment
  var Wl = { app: G.app(-252, -14), wal: G.ledger(-112, 56), seg: G.table(28, -14, 4, 3) };
  // the WAL -(U)-> the appendable segment -(V)-> the sealed segment
  var Sg = { wal: G.ledger(-252, -14), app: G.table(-112, 56, 5, 3), seal: G.container(28, -14) };
  // the librarian -(V)-> the logbook -(U)-> the cart -(V)-> the section, nine cells a hop
  var Lb = { lib: G.person(-280, 28), log: G.ledger(-154, -35), cart: G.conveyor(-28, 28, 4, 'V'), shelf: G.shelf(98, -35) };
  // segment one -(U)-> the merge; segment ten -(V)-> the merge; the merge -(V)-> the top k
  var Mg = { a: G.table(-252, -14, 4, 3), b: G.table(-252, 126, 4, 3), fun: G.funnel(-112, 56), top: { x: 28, y: -14 } };
  // the cleanup -(U)-> the store -(V)-> the memory graph
  var Pr = { job: G.form(-252, -14), tab: G.table(-112, 56, 10, 3), mem: G.gauge(28, -14) };
  // the delete -(U)-> the segment -(V)-> the memory graph; a search -(V)-> the segment
  var Tb = { del: G.app(-252, -14), q: G.person(-252, 126), tab: G.table(-112, 56, 8, 3), mem: G.gauge(28, -14) };
  // the old segment -(U)-> compaction -(V)-> the new segment
  var Cp = { old: G.table(-252, -14, 8, 3), fun: G.funnel(-112, 56), seal: G.container(28, -14) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.eng, Ak.vdb, {}), b = D.Connect(Ak.vdb, Ak.mem, {});
      var ents = D.Person({ x: Ak.eng.x, y: Ak.eng.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) + D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y }) +
        D.Gauge({ x: Ak.mem.x, y: Ak.mem.y, value: .72, highlight: lt >= L[1] });
      var over = name(Ak.eng, 'Your team', 'user') + name(Ak.vdb, 'Support tickets', 'database') + name(Ak.mem, 'The memory graph');
      over += say(-170, -96, 'Delete 30% of the tickets.', inA(lt, f(0, .3)));
      over += col(0, 'Friday: delete 30%', 'sand', inA(lt, f(0, .5)));
      over += col(1, 'Monday: memory unchanged', 'danger', inA(lt, f(1, .25)));
      over += col(3, 'blame the dashboard?', 'violet', inA(lt, f(1, .7)));
      over += rail('Did the delete free nothing? Pause, and make a guess.', 'violet', inA(lt, f(2, .45)));
      var pk = loop(a.pts, lt, .5, 99, 1.4, 'poison', false, 'rect') + loop(b.pts, lt, 1.1, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    box: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var hot = lt < f(0, .45) ? -1 : Math.floor(Math.max(0, lt - f(0, .45)) / 1.6) % 3;
      var st = { x: -168, y: -84, hu: 42, hv: 42, t: 10, gap: 32, hot: hot, layers: [{ name: 'The WAL', mat: 'purple' }, { name: 'Segments', mat: 'blue' }, { name: 'Indexes', mat: 'green' }] };
      var ents = D.Stack(st), pk = '';
      if (lt >= L[1]) { var k = cl(((lt - L[1]) % 2.4) / 2.4); pk = K({ x: st.x, y: G.stackY(st, 0) - 8 + k * (G.stackY(st, 2) - G.stackY(st, 0)), kind: 'msg', shape: 'rect' }); }
      var over = '';
      over += col(0, 'pgvector: out of sight', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'open the box', 'violet', inA(lt, f(0, .55)));
      over += col(3, 'one vector, insert to delete', 'violet', inA(lt, f(0, .85)));
      over += col(5, 'a toy: 10,000 points', 'sand', inA(lt, f(1, .2)));
      return { links: '', ents: ents, packets: pk, over: over };
    },

    wal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = Math.min(12, 2 + Math.floor(Math.max(0, lt) / 1.2));
      var a = D.Connect(Wl.app, Wl.wal, {}), b = D.Connect(Wl.wal, Wl.seg, { variant: 'dashed' });
      var ents = D.App({ x: Wl.app.x, y: Wl.app.y }) + D.Ledger({ x: Wl.wal.x, y: Wl.wal.y, rows: n, highlight: true }) + fade(D.Table({ x: Wl.seg.x, y: Wl.seg.y, rows: 4, cols: 3 }), .35);
      var over = name(Wl.app, 'A write') + name(Wl.wal, 'The WAL', 'file') + fade(name(Wl.seg, 'A segment, next'), .35);
      over += col(0, 'every write: the WAL first', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'a sequence number each', 'plain', inA(lt, f(0, .75)));
      over += col(3, 'power loss: nothing lost', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(4, 'Postgres: the same idea', 'sand', inA(lt, f(1, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    segment: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sealed = lt >= f(2, .3);
      var rows = sealed ? 1 + Math.min(3, Math.floor((lt - f(2, .3)) / 1.5)) : Math.min(5, 1 + Math.floor(Math.max(0, lt - L[1]) / 1.2));
      var a = D.Connect(Sg.wal, Sg.app, {}), b = D.Connect(Sg.app, Sg.seal, { variant: sealed ? undefined : 'dashed' });
      var ents = D.Ledger({ x: Sg.wal.x, y: Sg.wal.y, rows: 10 }) + D.Table({ x: Sg.app.x, y: Sg.app.y, rows: lt < L[1] ? 3 : rows, cols: 3, highlight: lt >= L[1] && lt < f(2, .3) }) +
        fade(D.Container({ x: Sg.seal.x, y: Sg.seal.y, mat: 'blue', label: 'HNSW', highlight: sealed }), sealed ? 1 : .3);
      var over = name(Sg.wal, 'The WAL', 'file') + name(Sg.app, sealed ? 'A new appendable one' : 'Appendable segment') + fade(name(Sg.seal, 'Sealed, with HNSW'), sealed ? 1 : .3);
      over += col(0, 'own vectors, payload, indexes', 'plain', inA(lt, f(0, .35)));
      over += col(1, 'and an ID map', 'plain', inA(lt, f(0, .75)));
      over += col(3, 'new points: appendable', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'no index: a scan is fast', 'sand', inA(lt, f(1, .6)));
      over += col(6, 'past the threshold: HNSW', 'violet', inA(lt, f(2, .25)));
      over += col(7, 'Milvus: growing, sealed', 'plain', inA(lt, f(2, .8)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'msg', false, 'rect') + (sealed ? ride(b.pts, lt, f(2, .2), 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    library: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(2, .15);
      var a = D.Connect(Lb.lib, Lb.log, {}), b = D.Connect(Lb.log, Lb.cart, {}), c = D.Connect(Lb.cart, Lb.shelf, { variant: lt >= L[1] ? undefined : 'dashed' });
      var ents = D.Person({ x: Lb.lib.x, y: Lb.lib.y, role: 'librarian', face: 'right', hold: 'book', highlight: lt < L[1] }) + D.Ledger({ x: Lb.log.x, y: Lb.log.y, rows: 9, highlight: lt < f(0, .6) }) +
        D.Conveyor({ x: Lb.cart.x, y: Lb.cart.y, cells: 4, items: ['purple', 'blue'], highlight: lt >= f(0, .6) && lt < L[1] }) +
        D.Shelf({ x: Lb.shelf.x, y: Lb.shelf.y, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Lb.lib, 'A librarian', 'user') + pill(Lb.log.x, Lb.log.y - 48, map ? 'Logbook: the WAL' : 'The logbook', 'plain', 1, 'file') + name(Lb.cart, map ? 'Cart: appendable' : 'An open cart') + name(Lb.shelf, map ? 'Section: sealed' : 'A new section');
      over += col(0, 'the logbook first', 'plain', inA(lt, f(0, .35)));
      over += col(1, 'then an open cart', 'plain', inA(lt, f(0, .75)));
      over += col(2, 'a lost book: a slip', 'sand', inA(lt, f(1, .6)));
      over += col(4, 'the slip: a deleted mark', 'violet', inA(lt, f(2, .7)));
      over += col(6, 'a reader: one section', 'plain', inA(lt, f(3, .3)));
      over += col(7, 'a query: every section', 'danger', inA(lt, f(3, .65)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.4, 'msg', false, 'rect') + (lt >= L[1] ? loop(c.pts, lt, L[1] + .3, 99, 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    merge: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, top = G.chunks(Mg.top.x, Mg.top.y, 4);
      var a = D.Connect(Mg.a, Mg.fun, {}), b = D.Connect(Mg.b, Mg.fun, {}), c = D.Connect(Mg.fun, top, {});
      var ents = D.Table({ x: Mg.a.x, y: Mg.a.y, rows: 4, cols: 3, highlight: lt >= L[1] && lt < L[2] }) + D.Table({ x: Mg.b.x, y: Mg.b.y, rows: 4, cols: 3, highlight: lt >= L[1] && lt < L[2] }) +
        D.Funnel({ x: Mg.fun.x, y: Mg.fun.y, in: 8, out: 4, highlight: lt >= f(1, .5) && lt < L[2] }) + D.Chunks({ x: top.x, y: top.y, cards: [{ c: GREEN }, { c: GREEN }, { c: BLUE }, { c: BLUE }] });
      var over = name(Mg.a, 'Segment 1 of 10', null, 'plain', -24) + name(Mg.b, 'Segment 10 of 10') + name(Mg.fun, 'Merge') + P({ x: top.x + 42, y: top.y + 50, text: 'One top k', tone: 'plain' });
      over += col(0, 'WAL: 10,000 entries', 'violet', inA(lt, f(0, .3)));
      over += col(1, '10 segments of 1,000 rows', 'plain', inA(lt, f(0, .7)));
      over += col(3, 'search every segment', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'merge into one top k', 'sand', inA(lt, f(1, .6)));
      over += col(6, 'more segments: slower', 'danger', inA(lt, f(2, .2)));
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, .5, 99, 1.2, 'msg', false, 'rect') + loop(c.pts, lt, 1.1, 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    predict: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, shown = lt >= f(1, .3);
      var a = D.Connect(Pr.job, Pr.tab, {}), b = D.Connect(Pr.tab, Pr.mem, {});
      var ents = D.Form({ x: Pr.job.x, y: Pr.job.y, title: 'Cleanup', rows: [{ label: 'delete 30%' }, { label: 'update 10%' }], mat: 'orange', highlight: lt < L[1] }) +
        D.Table({ x: Pr.tab.x, y: Pr.tab.y, rows: shown ? 11 : 10, cols: 3, highlight: shown }) + D.Gauge({ x: Pr.mem.x, y: Pr.mem.y, value: .72 });
      var over = name(Pr.job, 'The cleanup') + name(Pr.tab, shown ? 'The store: 11,000 rows' : 'The store: 10,000 rows', 'database') + name(Pr.mem, 'Memory');
      over += col(0, 'delete 30%, update 10%', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'how many rows now?', 'violet', inA(lt, f(0, .6)));
      over += col(3, 'my guess: about 7,000', 'plain', inA(lt, f(1, .1)));
      over += col(4, 'the store: 11,000 rows', 'danger', inA(lt, f(1, .35)));
      over += rail('How many rows? Pause, and make a guess.', 'violet', win(lt, f(0, .75), L[1]));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'poison', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    tomb: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, upd = lt >= f(2, .3);
      var a = D.Connect(Tb.del, Tb.tab, {}), b = D.Connect(Tb.q, Tb.tab, {}), c = D.Connect(Tb.tab, Tb.mem, {});
      var st = ['', lt >= f(0, .4) ? 'bad' : '', '', '', lt >= f(0, .4) ? 'bad' : '', '', upd ? 'bad' : '', '', ''];
      var ents = D.App({ x: Tb.del.x, y: Tb.del.y, highlight: lt < L[1] || (lt >= L[2] && lt < L[3]) }) +
        fade(D.Person({ x: Tb.q.x, y: Tb.q.y, role: 'customer', face: 'right', highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * inA(lt, L[1])) +
        D.Table({ x: Tb.tab.x, y: Tb.tab.y, rows: upd ? 9 : 8, cols: 3, status: st, hl: upd ? [8] : [] }) + D.Gauge({ x: Tb.mem.x, y: Tb.mem.y, value: .72, highlight: lt >= L[3] });
      var over = name(Tb.del, upd ? 'An update' : 'A delete') + fade(name(Tb.q, 'A search', 'user'), inA(lt, L[1])) + name(Tb.tab, 'A sealed segment', 'database', 'plain', 30) + name(Tb.mem, 'Memory');
      over += col(0, 'a delete: only a mark', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'no wait for slow disk work', 'plain', inA(lt, f(0, .75)));
      over += col(2, 'the mark: a tombstone', 'violet', inA(lt, f(1, .2)));
      over += col(3, 'searches step over it', 'sand', inA(lt, f(1, .6)));
      over += col(5, 'update: new row, old dead', 'sand', inA(lt, f(2, .35)));
      over += col(6, 'sealed: never in place', 'plain', inA(lt, f(2, .75)));
      over += col(7, 'dead: 4,000 rows, 36%', 'danger', inA(lt, f(3, .2)));
      over += col(8, 'Postgres: until VACUUM', 'plain', inA(lt, f(3, .65)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'poison', false, 'rect') + (lt >= L[1] ? loop(b.pts, lt, L[1] + .2, 99, 1.3, 'req') : '') + loop(c.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    compact: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, swap = lt >= f(3, .8);
      var a = D.Connect(Cp.old, Cp.fun, {}), b = D.Connect(Cp.fun, Cp.seal, {});
      var ents = fade(D.Table({ x: Cp.old.x, y: Cp.old.y, rows: 8, cols: 3, status: ['', 'bad', '', '', 'bad', '', 'bad', ''], highlight: lt < f(0, .5) }), swap ? .3 : 1) +
        D.Funnel({ x: Cp.fun.x, y: Cp.fun.y, in: 8, out: 5, mat: 'green', highlight: lt >= f(0, .4) && lt < L[2] }) +
        fade(D.Container({ x: Cp.seal.x, y: Cp.seal.y, mat: 'green', label: 'live', highlight: lt >= L[2] && lt < L[3] }), .35 + .65 * inA(lt, f(0, .6)));
      var over = name(Cp.old, swap ? 'The old one, swapped out' : 'Old segment, tombstones', 'database', 'plain', -28) + name(Cp.fun, 'Compaction') + name(Cp.seal, 'Live rows, new index');
      over += col(0, 'compaction: live rows only', 'violet', inA(lt, f(0, .35)));
      over += col(1, 'and a new index', 'plain', inA(lt, f(0, .75)));
      over += col(3, 'vacuum: over 20% deleted', 'sand', inA(lt, f(1, .3)));
      over += col(4, 'merge: the smallest ones', 'sand', inA(lt, f(1, .75)));
      over += col(6, '7,000 live rows, 7 segments', 'mint', inA(lt, f(2, .5)), 'check');
      over += col(8, 'cost: CPU, disk, extra room', 'danger', inA(lt, f(3, .3)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, back = lt >= f(0, .6);
      var a = D.Connect(Ak.eng, Ak.vdb, {}), b = D.Connect(Ak.vdb, Ak.mem, {});
      var ents = D.Person({ x: Ak.eng.x, y: Ak.eng.y, role: 'engineer', face: 'right' }) + D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y, highlight: lt < f(0, .6) }) +
        D.Gauge({ x: Ak.mem.x, y: Ak.mem.y, value: back ? .45 : .72, highlight: back && lt < L[1] });
      var over = name(Ak.eng, 'Your team', 'user') + name(Ak.vdb, 'Support tickets', 'database') + name(Ak.mem, back ? 'Memory, after compaction' : 'The memory graph');
      over += col(0, 'a delete leaves tombstones', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'memory back after compaction', 'mint', inA(lt, f(0, .7)), 'check');
      over += col(3, 'plan for it', 'sand', inA(lt, f(1, .1)));
      over += col(4, 'watch latency and memory', 'sand', inA(lt, f(1, .35)));
      over += col(6, 'next: a graph on disk', 'plain', inA(lt, f(1, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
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
