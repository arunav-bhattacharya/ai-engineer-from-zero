/* House 3D frames for "Hybrid search inside Postgres" (w06d1-postgres).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Postgres is one vector store with both ranked lists inside it. The join scene: two tables (the keyword list and the vector list) meet at a funnel, a full outer join, and leave as one fused table. The analogy is the month-end match of a bank statement (a receipt) and your own ledger, joined on the payment id. The trap scenes reuse the lens: Postgres full-text search reads one chunk at a time. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { db: 'Both searches in the database', join: 'One join, one sum', match: 'A month-end match', result: 'The same numbers', trap: 'Full-text search is not BM25', funcs: 'Traps in the query functions', ext: 'True BM25 in Postgres', moral: 'The moral' };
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


  // the question -(U)-> Postgres -(V)-> one fused list
  var Db = { q: G.person(-252, -14), pg: G.vdb(-112, 56), out: G.podium(28, -14) };
  // keyword table -(U)-> the join <-(V)- vector table; the join -(V)-> the fused table
  var Jn = { kw: G.table(-252, -14, 4, 2), vec: G.table(-252, 126, 4, 2), join: G.funnel(-112, 56), out: G.table(28, -14, 4, 3) };
  // the bank statement -(U)-> the match <-(V)- your ledger; the match -(V)-> the matched list
  var Mt = { bank: G.receipt(-252, -14), led: G.ledger(-252, 126), join: G.funnel(-112, 56), out: G.table(28, -14, 4, 3) };
  // the chunks -(U)-> full-text search -(V)-> its rank
  var Tr = { docs: G.docs(-252, -14), lens: G.lens(-112, 56), rank: G.odds(28, -14, 2, 3) };
  // the user -(U)-> the query function -(V)-> the keyword list
  var Fn = { user: G.person(-252, -14), fn: G.tool(-112, 56), tab: G.table(28, -14, 4, 2) };
  // Postgres -(U)-> an extension -(V)-> BM25 ranks
  var Ex = { pg: G.vdb(-252, -14), ext: G.socket(-112, 56), out: G.podium(28, -14) };

  function join(lt, o) {
    var J = o.bank ? Mt : Jn;
    var a = D.Connect(J === Mt ? J.bank : J.kw, J.join, {}), b = D.Connect(J === Mt ? J.led : J.vec, J.join, {}), c = D.Connect(J.join, J.out, {});
    var ents = (J === Mt ? D.Receipt({ x: J.bank.x, y: J.bank.y, lines: 4, total: 'bank', highlight: o.hi === 'a' }) + D.Ledger({ x: J.led.x, y: J.led.y, rows: 5, highlight: o.hi === 'b' })
      : D.Table({ x: J.kw.x, y: J.kw.y, rows: 4, cols: 2, hl: [0], highlight: o.hi === 'a' }) + D.Table({ x: J.vec.x, y: J.vec.y, rows: 4, cols: 2, hl: [2], highlight: o.hi === 'b' })) +
      D.Funnel({ x: J.join.x, y: J.join.y, in: 2, out: 1, highlight: o.hi === 'j' }) + D.Table({ x: J.out.x, y: J.out.y, rows: 4, cols: 3, hl: o.first ? [0] : [], highlight: o.hi === 'out' });
    var over = (J === Mt ? name(J.bank, o.map ? 'Keyword list' : 'Bank statement', 'file') + name(J.led, o.map ? 'Vector list' : 'Your ledger', 'file')
      : name(J.kw, 'Keyword ranks', 'database') + name(J.vec, 'Vector ranks', 'database')) +
      name(J.join, J === Mt ? (o.map ? 'Join on chunk id' : 'Join on payment id') : 'Full outer join', null, 'plain', -28) + name(J.out, o.out || 'Fused list');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    db: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Db.q, Db.pg, {}), b = D.Connect(Db.pg, Db.out, {});
      var ents = D.Person({ x: Db.q.x, y: Db.q.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Db.pg.x, y: Db.pg.y, highlight: true }) + D.Podium({ x: Db.out.x, y: Db.out.y });
      var over = name(Db.q, 'What does R03 mean?', 'user') + name(Db.pg, 'Postgres: both searches', 'database') + name(Db.out, 'One fused list');
      over += col(0, 'the fusion moves inside', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'where the chunks live', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'the shape: hybrid.sql', 'plain', inA(lt, f(0, .85)), 'file');
      over += col(4, 'one ranked list per search', 'sand', inA(lt, f(1, .3)));
      over += col(5, 'same R03 question', 'plain', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    join: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = join(lt, { hi: lt < L[1] ? 'j' : 'out' });
      r.over += col(0, 'FULL OUTER JOIN on id', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'found by either: kept', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(2, 'each side: 1 / (60 + rank)', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'missing side: COALESCE to 0', 'sand', inA(lt, f(1, .3)));
      r.over += col(5, 'two lists, one join, one sum', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    match: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .25);
      var r = join(lt, { bank: true, map: map, hi: lt < f(0, .5) ? 'a' : lt < L[1] ? 'b' : 'j', out: map ? 'Fused list' : 'Matched payments' });
      r.over += col(0, 'month-end: bank vs ledger', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'join on the payment id', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'missing on one side: 0', 'sand', inA(lt, f(0, .85)));
      r.over += col(4, 'statements: ranked lists', 'violet', inA(lt, f(1, .35)));
      r.over += col(5, 'payment id: chunk id', 'violet', inA(lt, f(1, .6)));
      r.over += col(6, 'missing: one search missed it', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    result: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = join(lt, { hi: 'out', first: lt >= f(0, .6), out: 'R03 first' });
      r.over += col(0, 'runs in the course Postgres', 'plain', inA(lt, f(0, .15)), 'file');
      r.over += col(1, 'same numbers as by hand', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'R03 first: 0.0323', 'mint', inA(lt, f(0, .75)), 'check');
      return r;
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var BARS = [{ label: 'r03', p: .5 }, { label: 'payment', p: .5 }];
      var a = D.Connect(Tr.docs, Tr.lens, {}), b = D.Connect(Tr.lens, Tr.rank, {});
      var ents = D.Docs({ x: Tr.docs.x, y: Tr.docs.y }) + D.Lens({ x: Tr.lens.x, y: Tr.lens.y, highlight: lt < L[2] }) +
        D.Odds({ x: Tr.rank.x, y: Tr.rank.y, gap: 3, max: 90, pct: false, bars: lt >= L[2] ? BARS : [], highlight: lt >= L[2] });
      var over = name(Tr.docs, 'One chunk at a time', 'file') + name(Tr.lens, 'Postgres full-text search') + P({ x: Tr.rank.x, y: Tr.rank.y + 44, text: 'Same weight', tone: 'plain' });
      over += col(0, 'Postgres FTS is not BM25', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'ts_rank, ts_rank_cd', 'plain', inA(lt, f(1, .3)), 'file');
      over += col(3, 'no global information', 'danger', inA(lt, f(1, .75)));
      over += col(5, 'BM25: counts all chunks', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(6, 'ts_rank: r03 = payment', 'danger', inA(lt, f(2, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    funcs: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, empty = lt >= f(1, .45) && lt < L[2];
      var a = D.Connect(Fn.user, Fn.fn, {}), b = D.Connect(Fn.fn, Fn.tab, { variant: empty ? 'dashed' : undefined });
      var ents = D.Person({ x: Fn.user.x, y: Fn.user.y, role: 'customer', face: 'right' }) + D.Tool({ x: Fn.fn.x, y: Fn.fn.y, mat: lt >= L[1] && lt < L[2] ? 'orange' : 'green', highlight: true }) +
        D.Table({ x: Fn.tab.x, y: Fn.tab.y, rows: 4, cols: 2, hl: empty ? [] : [0], highlight: lt >= L[2] });
      var over = name(Fn.user, 'Raw user input', 'user') + name(Fn.fn, lt < L[1] ? 'websearch_to_tsquery' : 'plainto_tsquery') + name(Fn.tab, empty ? 'Empty keyword list' : 'Keyword list');
      over += col(0, 'use websearch_to_tsquery', 'mint', inA(lt, f(0, .45)), 'check');
      over += col(1, 'never a syntax error', 'mint', inA(lt, f(0, .85)));
      over += col(3, 'plainto_tsquery: AND', 'danger', inA(lt, f(1, .2)));
      over += col(4, 'no chunk: r03 AND mean', 'danger', inA(lt, f(1, .45)));
      over += col(5, 'R03 falls to 3rd: 0.0159', 'danger', inA(lt, f(1, .8)));
      over += col(7, 'the demo: AND to OR', 'mint', inA(lt, f(2, .2)), 'check');
      over += col(8, 'length norm: off by default', 'sand', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + (empty ? '' : loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect'));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    ext: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ex.pg, Ex.ext, {}), b = D.Connect(Ex.ext, Ex.out, {});
      var ents = D.VectorDB({ x: Ex.pg.x, y: Ex.pg.y }) + D.Socket({ x: Ex.ext.x, y: Ex.ext.y, ports: 4, plugged: [0], highlight: lt < L[2] }) + D.Podium({ x: Ex.out.x, y: Ex.out.y, highlight: lt >= f(1, .1) && lt < f(1, .5) });
      var over = name(Ex.pg, 'Postgres', 'database') + name(Ex.ext, 'An extension') + name(Ex.out, 'BM25 ranks');
      over += col(0, 'pg_textsearch (Tiger Data)', 'violet', inA(lt, f(0, .45)), 'file');
      over += col(1, 'v1.0, Postgres 17 and 18', 'plain', inA(lt, f(0, .85)));
      over += col(3, 'a special sort operator', 'plain', inA(lt, f(1, .15)));
      over += col(4, 'negative scores: lower wins', 'sand', inA(lt, f(1, .35)));
      over += col(5, 'engines: RRF built in', 'violet', inA(lt, f(1, .65)));
      over += col(6, 'Redis: since 8.4', 'plain', inA(lt, f(1, .9)), 'file');
      over += col(8, 'check current docs first', 'mint', inA(lt, f(2, .3)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = join(lt, { hi: 'out', first: true, out: 'R03 first' });
      r.over += col(0, 'fuse by rank: one query', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'built-in rank: not BM25', 'danger', inA(lt, f(0, .55)));
      r.over += col(2, 'quality: use an extension', 'violet', inA(lt, f(0, .85)));
      r.over += col(4, 'finds R03 and "bounced"', 'mint', inA(lt, f(1, .2)), 'check');
      r.over += col(5, 'next: Reranking', 'plain', inA(lt, f(1, .6)));
      return r;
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
