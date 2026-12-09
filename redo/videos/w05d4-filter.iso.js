/* House 3D frames for "Why a filtered top 10 returns 4 rows" (w05d4-filter).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a fishing boat: a net that holds forty fish, one salmon in ten, and about four salmon on deck. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Ten AutoPay chunks', four: 'About four rows', net: 'A net of forty fish', demo: 'The filter demo', fixes: 'Keep scanning', narrow: 'Narrow the search first', moral: 'The moral' };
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


  // a customer -(U)-> your code -(V)-> the chunks table
  var Ak = { cust: G.person(-252, -14), app: G.app(-112, 56), tab: G.table(28, -14, 5, 3) };
  // the index -(U)-> the filter -(V)-> the result
  var Fo = { idx: G.vdb(-252, -14), fil: G.funnel(-112, 56), out: G.table(28, -14, 4, 2) };
  // the fisher -(U)-> the net -(V)-> the deck
  var Nt = { boat: G.person(-252, -14), net: G.funnel(-112, 56), deck: G.bucket(28, -14) };
  // random vectors -(U)-> the demo -(V)-> the index result; the demo -(U)-> the exact result
  var Dm = { docs: G.docs(-252, -14), app: G.app(-112, 56), a: G.table(28, -14, 10, 2), b: G.table(28, 126, 10, 2) };
  // the chunks -(U)-> a partial index -(V)-> the result; partitions -(V)-> the index; a B-tree -(U)-> the result
  var Nw = { tab: G.table(-252, -14, 5, 3), part: G.funnel(-112, 56), out: G.table(28, -14, 4, 2), trays: G.trays(-252, 126), bt: G.table(-112, -84, 3, 2) };
  function rows(k, n) { var s = []; for (var i = 0; i < n; i++) s.push(i < k ? 'ok' : ''); return s; }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.cust, Ak.app, {}), b = D.Connect(Ak.app, Ak.tab, {});
      var ents = D.Person({ x: Ak.cust.x, y: Ak.cust.y, role: 'customer', face: 'right', highlight: lt < f(0, .4) }) + D.App({ x: Ak.app.x, y: Ak.app.y, highlight: lt >= f(0, .4) && lt < L[1] }) +
        D.Table({ x: Ak.tab.x, y: Ak.tab.y, rows: 5, cols: 3, hl: lt >= L[1] ? [2] : [], highlight: lt >= L[1] });
      var over = name(Ak.cust, 'A customer: AutoPay', 'user') + name(Ak.app, 'Top 10, AutoPay only') + name(Ak.tab, 'The chunks table');
      over += col(0, 'the ten closest chunks', 'plain', inA(lt, f(0, .65)));
      over += col(1, 'where product = AutoPay', 'plain', inA(lt, f(0, .9)));
      over += col(3, 'one chunk in ten: AutoPay', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'count the rows', 'violet', inA(lt, f(1, .65)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    four: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Fo.idx, Fo.fil, {}), b = D.Connect(Fo.fil, Fo.out, {});
      var ents = D.VectorDB({ x: Fo.idx.x, y: Fo.idx.y, highlight: lt >= L[1] && lt < L[2] }) + D.Funnel({ x: Fo.fil.x, y: Fo.fil.y, in: 10, out: 4, highlight: lt >= L[2] && lt < L[3] }) +
        D.Table({ x: Fo.out.x, y: Fo.out.y, rows: 4, cols: 2, status: ['ok', 'ok', 'ok', 'ok'], highlight: lt < L[1] || lt >= L[3] });
      var over = name(Fo.idx, 'The index scan', 'database') + name(Fo.fil, 'The where clause') + name(Fo.out, 'About 4 rows', null, 'danger');
      over += col(0, 'nothing failed', 'sand', inA(lt, f(0, .5)));
      over += col(2, 'the filter runs after the scan', 'danger', inA(lt, f(1, .45)));
      over += col(4, 'ef_search: 40 candidates', 'plain', inA(lt, f(2, .35)));
      over += col(5, 'the filter drops most of them', 'danger', inA(lt, f(2, .75)));
      over += col(7, '10% match: about 4 rows', 'violet', inA(lt, f(3, .4)));
      over += col(8, 'even with a limit of 10', 'violet', inA(lt, f(3, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    net: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, haul = lt >= L[1];
      var a = D.Connect(Nt.boat, Nt.net, {}), b = D.Connect(Nt.net, Nt.deck, {});
      var ents = D.Person({ x: Nt.boat.x, y: Nt.boat.y, role: 'person', face: 'right', highlight: lt < L[1] }) + D.Funnel({ x: Nt.net.x, y: Nt.net.y, in: 10, out: haul ? 4 : 0, mat: 'blue', highlight: haul && lt < L[2] }) +
        D.Bucket({ x: Nt.deck.x, y: Nt.deck.y, fill: haul ? .35 : .05, mat: 'orange', highlight: lt >= L[3] });
      var over = name(Nt.boat, 'The crew', 'user') + name(Nt.net, 'A net: 40 fish') + name(Nt.deck, haul ? 'About 4 salmon' : 'The deck', null, haul ? 'sand' : 'plain');
      over += col(0, 'you want 10 salmon', 'plain', win(lt, f(0, .3), L[2]));
      over += col(1, 'one fish in ten: a salmon', 'plain', win(lt, f(0, .7), L[2]));
      over += col(2, 'one haul, throw the rest back', 'sand', win(lt, f(1, .4), L[2]));
      over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
      over += col(0, 'the net = ef_search', 'violet', inA(lt, f(2, .25)));
      over += col(1, 'one haul = one index scan', 'violet', inA(lt, f(2, .55)));
      over += col(2, 'salmon = rows that pass', 'violet', inA(lt, f(2, .85)));
      over += col(4, 'four rows, and no warning', 'danger', inA(lt, f(3, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + (haul ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    demo: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ex = inA(lt, L[1]), k = [4, 2, 7, 5, 8, 3][Math.floor(lt / 2.5) % 6];
      var a = D.Connect(Dm.docs, Dm.app, {}), b = D.Connect(Dm.app, Dm.a, {}), c = D.Connect(Dm.app, Dm.b, {});
      var ents = D.Docs({ x: Dm.docs.x, y: Dm.docs.y }) + D.App({ x: Dm.app.x, y: Dm.app.y }) +
        D.Table({ x: Dm.a.x, y: Dm.a.y, rows: 10, cols: 2, status: rows(k, 10), highlight: lt < L[1] || (lt >= L[2] && lt < L[3]) }) +
        fade(D.Table({ x: Dm.b.x, y: Dm.b.y, rows: 10, cols: 2, status: rows(10, 10), highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * ex);
      var over = name(Dm.docs, 'Random vectors', 'file') + name(Dm.app, 'The filter demo') + name(Dm.a, 'Index: ' + k + ' rows', null, 'danger') + fade(name(Dm.b, 'Exact: 10 rows', null, 'mint'), .3 + .7 * ex);
      over += col(0, 'our test Postgres', 'plain', inA(lt, f(0, .3)), 'file');
      over += col(1, 'with the index: 2 to 8 rows', 'danger', inA(lt, f(0, .7)));
      over += col(3, 'exact: 10 rows', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(4, 'random: it moves each run', 'plain', inA(lt, f(1, .7)));
      over += col(6, 'fewer, and maybe not the best', 'danger', inA(lt, f(2, .4)));
      over += col(8, 'check every row count', 'mint', inA(lt, f(3, .4)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'poison') + (ex >= 1 ? loop(c.pts, lt, L[1] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg + fade(c.svg, .3 + .7 * ex), ents: ents, packets: pk, over: over };
    },

    fixes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, it = lt >= L[1], n = it ? Math.min(10, 4 + Math.floor((lt - L[1]) * 1.2)) : 4;
      var a = D.Connect(Fo.idx, Fo.fil, { busy: it }), b = D.Connect(Fo.fil, Fo.out, {});
      var ents = D.VectorDB({ x: Fo.idx.x, y: Fo.idx.y, highlight: it }) + D.Funnel({ x: Fo.fil.x, y: Fo.fil.y, in: 10, out: Math.min(7, n), highlight: lt < L[1] }) +
        D.Table({ x: Fo.out.x, y: Fo.out.y, rows: 4, cols: 2, status: n >= 10 ? ['ok', 'ok', 'ok', 'ok'] : ['ok', 'ok', '', ''], highlight: n >= 10 });
      var over = name(Fo.idx, it ? 'Scan again, and again' : 'The index scan', 'database') + name(Fo.fil, 'The where clause') + name(Fo.out, n + ' rows', null, n >= 10 ? 'mint' : 'danger');
      over += col(0, 'the pgvector readme: 4 fixes', 'plain', inA(lt, f(0, .3)), 'file');
      over += col(1, 'iterative scans: 0.8.0 and up', 'mint', inA(lt, f(0, .75)), 'check');
      over += col(3, 'strict order, or relaxed order', 'violet', inA(lt, f(1, .3)));
      over += col(4, 'until enough rows pass', 'violet', inA(lt, f(1, .6)));
      over += col(5, 'up to 20,000 rows by default', 'plain', inA(lt, f(1, .85)));
      over += col(7, 'haul again: 10 on deck', 'mint', inA(lt, f(2, .5)), 'check');
      var pk = loop(a.pts, lt, .3, 99, it ? .9 : 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    narrow: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, pt = inA(lt, L[1]), bt = inA(lt, L[2]);
      var a = D.Connect(Nw.tab, Nw.part, {}), b = D.Connect(Nw.part, Nw.out, {}), c = D.Connect(Nw.trays, Nw.part, {}), d = D.Connect(Nw.bt, Nw.out, {});
      var ents = D.Table({ x: Nw.tab.x, y: Nw.tab.y, rows: 5, cols: 3, hl: [2] }) + D.Funnel({ x: Nw.part.x, y: Nw.part.y, in: 4, out: 4, highlight: lt < L[1] }) +
        D.Table({ x: Nw.out.x, y: Nw.out.y, rows: 4, cols: 2, status: ['ok', 'ok', 'ok', 'ok'] }) +
        fade(D.Trays({ x: Nw.trays.x, y: Nw.trays.y, bins: [{ n: 2 }, { n: 1, hit: true }, { n: 3 }, { n: 1 }, { n: 2 }, { n: 1 }], highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * pt) +
        fade(D.Table({ x: Nw.bt.x, y: Nw.bt.y, rows: 3, cols: 2, highlight: lt >= L[2] }), .3 + .7 * bt);
      var over = name(Nw.tab, 'The chunks', 'file') + name(Nw.part, 'A partial index') + name(Nw.out, 'Enough rows', null, 'mint') +
        fade(name(Nw.trays, 'Partitions'), .3 + .7 * pt) + fade(name(Nw.bt, 'A B-tree index'), .3 + .7 * bt);
      over += col(0, 'narrow the search first', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'partial: AutoPay only', 'mint', inA(lt, f(0, .65)), 'check');
      over += col(3, 'partitions: one per tenant', 'mint', inA(lt, f(1, .4)), 'check');
      over += col(4, 'a tenant: one customer company', 'plain', inA(lt, f(1, .8)));
      over += col(6, 'B-tree: few matching rows', 'mint', inA(lt, f(2, .35)), 'check');
      over += col(7, 'then an exact search', 'plain', inA(lt, f(2, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine') + (pt >= 1 ? loop(c.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') : '') + (bt >= 1 ? loop(d.pts, lt, L[2] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg + fade(c.svg, .3 + .7 * pt) + fade(d.svg, .3 + .7 * bt), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var a = D.Connect(Fo.idx, Fo.fil, {}), b = D.Connect(Fo.fil, Fo.out, {});
      var ents = D.VectorDB({ x: Fo.idx.x, y: Fo.idx.y }) + D.Funnel({ x: Fo.fil.x, y: Fo.fil.y, in: 10, out: fix ? 7 : 4, highlight: lt < L[1] }) +
        D.Table({ x: Fo.out.x, y: Fo.out.y, rows: 4, cols: 2, status: fix ? ['ok', 'ok', 'ok', 'ok'] : ['ok', 'ok', '', ''], highlight: fix && lt < L[2] });
      var over = name(Fo.idx, 'The index scan', 'database') + name(Fo.fil, 'The filter, after') + name(Fo.out, fix ? 'Count the rows' : 'Four rows', null, fix ? 'mint' : 'danger');
      over += col(0, 'the filter ran after the scan', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'keep scanning', 'violet', inA(lt, f(1, .2)));
      over += col(3, 'or narrow the search first', 'violet', inA(lt, f(1, .5)));
      over += col(4, 'and check the row count', 'mint', inA(lt, f(1, .8)), 'check');
      over += rail('Next: the same search in Oracle', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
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
