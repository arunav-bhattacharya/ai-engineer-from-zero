/* House 3D frames for "Let a grid pick the settings" (w07d7-ci).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Build: eval suite: the test set as a table, the scorecard as a ledger. grid.py is a tool feeding a 24-row table. The load-test analogy uses a stopwatch and two pool sizes (bars). Hybrid search is the vector database plus a keyword lens. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Good enough, or best?', knobs: 'Four knobs', cheap: 'Cheap rows first', columns: 'Quality, speed, cost', rule: 'The rule, first', pool: 'Two pool sizes', trap: 'Exact codes', moral: 'The moral' };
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
  // Week 7: trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins] };
  function obj(s, i) {
    var p = s.at || POS[i], o = s.o || {}, out = OBJ[s.k][0](p[0], p[1], o), a = {};
    for (var q in o) a[q] = o[q]; a.x = p[0]; a.y = p[1]; if (s.hi) a.highlight = true;
    if (s.k === 'person' && !a.role) { a.role = 'person'; a.face = 'right'; }
    return { out: out, ent: OBJ[s.k][1](a), name: name(out, s.n, s.icon, s.tone, s.dx != null ? s.dx : (i === 1 ? -24 : 0)) };
  }
  function trio(lt, A, B, C, opt) {
    opt = opt || {}; var r = [A, B, C].map(obj);
    var l1 = D.Connect(r[0].out, r[1].out, {}), l2 = D.Connect(r[1].out, r[2].out, {});
    var pk = loop(l1.pts, lt, .3, 99, 1.3, opt.p1 || 'msg', false, 'rect') + loop(l2.pts, lt, 1, 99, 1.3, opt.p2 || 'mine', false, 'rect');
    return { links: l1.svg + l2.svg, ents: r[0].ent + r[1].ent + r[2].ent, packets: pk, over: r[0].name + r[1].name + r[2].name };
  }
  // bars(lt, T, bars, cap): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Test set', o: { rows: 3, cols: 2 } }, { k: 'gate', n: 'Good enough?', o: { state: 'open' } }, { k: 'podium', n: 'Best settings?', hi: true });
      r.over += col(0, 'the suite: good enough?', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'not: which is best', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'load tests: a few pool sizes', 'violet', inA(lt, f(1, .45)));
      r.over += col(4, 'the numbers pick one', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    knobs: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Four knobs' }, { k: 'tool', n: 'grid.py', icon: 'file', hi: true }, { k: 'table', n: '24 rows', o: { rows: 4, cols: 4 }, hi: lt >= f(1, .8) });
      r.over += col(0, 'chunk size: 200, 400, 800', 'violet', inA(lt, f(0, .45)));
      r.over += col(1, 'top-k: 4 or 6', 'violet', inA(lt, f(0, .85)));
      r.over += col(2, 'hybrid search: on or off', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'reranking: on or off', 'violet', inA(lt, f(1, .6)));
      r.over += col(4, '3 × 2 × 2 × 2 = 24 rows', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    cheap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: '24 rows', o: { rows: 4, cols: 4 }, hi: lt < L[1] }, { k: 'funnel', n: 'Best 4', hi: lt >= L[1] }, { k: 'app', n: 'Bot + code checks' });
      r.over += col(0, 'one index per chunk size', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'in memory: saved index safe', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'retrieval: embeddings only', 'mint', inA(lt, f(0, .85)));
      r.over += col(4, '--answers: best 4 rows only', 'violet', inA(lt, f(1, .4)));
      r.over += col(5, 'all 24: slow and costly', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    columns: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'grid.py' }, { k: 'table', n: 'One row', o: { rows: 1, cols: 3, hl: [0] }, hi: true }, { k: 'coins', n: 'Cost per 1,000', o: { stacks: [2, 4] } });
      r.over += col(0, 'quality: recall@k, MRR', 'violet', inA(lt, f(0, .5)));
      r.over += col(1, 'with --answers: pass rate', 'plain', inA(lt, f(0, .85)));
      r.over += col(2, 'speed: search + answer time', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'cost: per 1,000 questions', 'violet', inA(lt, f(1, .65)));
      r.over += col(4, 'example prices', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    rule: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The rule, written first', hi: lt < L[1] }, { k: 'table', n: 'Within 1 case', o: { rows: 3, cols: 2 } }, { k: 'podium', n: 'Cheapest, fastest', hi: lt >= L[1] });
      r.over += col(0, 'write the rule before you look', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'rows within 1 case of best', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'of those: cheapest, fastest', 'mint', inA(lt, f(1, .3)));
      r.over += col(4, '1 case of 21: noise', 'sand', inA(lt, f(1, .65)));
      r.over += col(5, 'a tie: the simpler setup', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    pool: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var B = [{ label: map ? 'simpler row' : 'pool 40', p: .6, t: map ? 'score' : 'latency' }, { label: map ? 'costlier row' : 'pool 50', p: .6, t: map ? 'score' : 'latency' }];
      var r = bars(lt, { n: map ? 'Grid rows' : 'Load test', rows: 3 }, B, 'example: a tie', false);
      r.over += col(0, 'pool 40 = pool 50: a tie', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'keep 40', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'the extra 10 buy nothing', 'sand', inA(lt, f(0, .9)));
      r.over += col(4, 'pool size: a grid row', 'violet', inA(lt, f(1, .25)));
      r.over += col(5, 'latency: the score', 'violet', inA(lt, f(1, .5)));
      r.over += col(6, 'a tie: the cheaper setup', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Question: R03' }, { k: 'vdb', n: 'Vector search', tone: 'danger', hi: lt >= f(1, .7) }, { k: 'lens', n: 'Keyword search', hi: lt >= f(1, .4) && lt < f(1, .7) });
      r.over += col(0, 'your bot: always hybrid', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'a row with no keyword wins', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'check exact codes first', 'violet', inA(lt, f(1, .25)));
      r.over += col(4, 'keyword: letter for letter', 'mint', inA(lt, f(1, .55)));
      r.over += col(5, 'vector: often misses R03', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The rule, first' }, { k: 'table', n: 'Every row, scored', o: { rows: 4, cols: 4 }, hi: true }, { k: 'podium', n: 'The simpler setup' });
      r.over += col(0, 'write the winning rule first', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'let the grid score every row', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'ties: the simpler setup', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'the suite guards the pick', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: Tool calling', 'plain', inA(lt, f(1, .4)));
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
