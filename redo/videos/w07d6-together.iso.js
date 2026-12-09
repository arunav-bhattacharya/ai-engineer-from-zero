/* House 3D frames for "Read the two scores together" (w07d6-together).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Evaluating RAG: search as the vector database, the LLM as a model, the answer as a form, the slow payment hops (gateway, service, database query) with a stopwatch. The four quadrants are one trio each, with the broken half in danger tone. MIN_SCORE is a gate between search and the model. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Two results, side by side', goodbad: 'Search good, answer bad', badbad: 'Both bad', badgood: 'Search bad, answer good', goodgood: 'Both good', hops: 'Time each hop', threshold: 'The score threshold', tradeoff: 'Too high, too low', sweep: 'A sweep', pick: 'Pick, then hold', moral: 'The moral' };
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
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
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


  var Q = function (lt, s, a, n1, n2) {
    return trio(lt, { k: 'vdb', n: n1, tone: s ? 'mint' : 'danger', hi: !s }, { k: 'model', n: 'LLM' }, { k: 'form', n: n2, tone: a ? 'mint' : 'danger', hi: s && !a });
  };

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'vdb', n: 'Retrieval result' }, { k: 'model', n: 'LLM' }, { k: 'form', n: 'Answer result' });
      r.over += col(0, 'put the two results together', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'the pair: where to look', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'no fix in the wrong half', 'mint', inA(lt, f(1, .5)), 'check');
      return r;
    },

    goodbad: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = Q(lt, true, false, 'Retrieval: good', 'Answer: bad');
      r.over += col(0, 'the problem: prompt or model', 'sand', inA(lt, f(0, .35)));
      r.over += col(1, 'fix the instructions', 'mint', inA(lt, f(0, .65)));
      r.over += col(2, 'try a stronger model', 'mint', inA(lt, f(0, .9)));
      return r;
    },

    badbad: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = Q(lt, false, false, 'Retrieval: bad', 'Answer: bad');
      r.over += col(0, 'fix search first', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'unseen chunk: no prompt helps', 'sand', inA(lt, f(0, .8)));
      return r;
    },

    badgood: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = Q(lt, false, true, 'Retrieval: bad', 'Answer: good');
      r.over += col(0, 'a win? no', 'sand', inA(lt, f(0, .4)));
      r.over += col(1, 'the model used its memory', 'danger', inA(lt, f(0, .8)));
      r.over += col(3, 'a hidden failure', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'memory goes stale', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    goodgood: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = Q(lt, true, true, 'Retrieval: good', 'Answer: good');
      r.over += col(0, 'keep it: a regression case', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'unsure? start with retrieval', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'cheaper, often the cause', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    hops: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'app', n: map ? 'Search' : 'Gateway: fast', tone: 'mint' }, { k: 'stopwatch', n: map ? 'Two scores' : 'Time each hop', o: { value: .7 }, hi: true }, { k: 'table', n: map ? 'The answer' : 'Query: slow', tone: 'danger', o: { rows: 3, cols: 2 } });
      r.over += col(0, 'fast gateway, slow query', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'you tune the query', 'mint', inA(lt, f(0, .6)));
      r.over += col(2, 'the gateway stays', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, 'two scores: two hop times', 'violet', inA(lt, f(1, .35)));
      r.over += col(5, 'they point at the hop to fix', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    threshold: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'vdb', n: 'Search' }, { k: 'gate', n: 'MIN_SCORE', o: { state: 'closed' }, hi: true }, { k: 'model', n: 'No model call' });
      r.over += col(0, 'any chunks at all?', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'none clears it: a refusal', 'sand', inA(lt, f(0, .7)));
      r.over += col(3, 'lowest score that counts', 'violet', inA(lt, f(1, .5)));
      return r;
    },

    tradeoff: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, low = lt >= L[1];
      var r = trio(lt, { k: 'form', n: low ? 'Off-topic question' : 'Real question' }, { k: 'gate', n: low ? 'MIN_SCORE: too low' : 'MIN_SCORE: too high', o: { state: low ? 'open' : 'closed' }, tone: 'danger', hi: true },
        { k: 'model', n: low ? 'Answers anyway' : 'Refuses', tone: 'danger' });
      r.over += col(0, 'one number, two failures', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'too high: no chunks', 'danger', inA(lt, f(0, .6)));
      r.over += col(2, 'real questions refused', 'danger', inA(lt, f(0, .9)));
      r.over += col(4, 'too low: weak chunks', 'danger', inA(lt, f(1, .4)));
      r.over += col(5, 'off-topic answered', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    sweep: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Saved scores', o: { rows: 4, cols: 2 } }, { k: 'tool', n: 'retrieval_eval.py', icon: 'file', hi: true }, { k: 'table', n: 'Thresholds, side by side', o: { rows: 4, cols: 3 } });
      r.over += col(0, 'answer cases: a right chunk', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'off-topic cases: no chunks', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'both, for a threshold sweep', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'search once per case', 'mint', inA(lt, f(1, .3)));
      r.over += col(5, 'each threshold: saved scores', 'mint', inA(lt, f(1, .6)));
      r.over += col(6, 'the sweep runs fast', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    pick: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'The sweep', o: { rows: 4, cols: 3 } }, { k: 'gate', n: 'MIN_SCORE: picked', o: { state: 'open' }, hi: lt < L[1] }, { k: 'vdb', n: 'New embedder?', hi: lt >= L[1] });
      r.over += col(0, 'both numbers acceptable', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(1, 'keep the cases to hold it', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'new embedder or reranker', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'sweep again', 'violet', inA(lt, f(1, .75)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'vdb', n: 'Retrieval score', hi: true }, { k: 'gate', n: 'MIN_SCORE', o: { state: 'open' } }, { k: 'form', n: 'Answer score', hi: true });
      r.over += col(0, 'read the two as a pair', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'fix the half that it shows', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'sweep the threshold', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'again after each change', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: a bigger retrieval set', 'plain', inA(lt, f(1, .4)));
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
