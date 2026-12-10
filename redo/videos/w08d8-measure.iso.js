/* House 3D frames for "Does the agent beat the pipeline?" (w08d8-measure).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Agentic RAG: the pipeline and the agent as models, the router as a signpost, scores as bar charts. The library comes back: the request slip and the reference librarian are two desks, and the router sends each question to the better desk. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Agent or pipeline?', study: 'Better queries', rerank: 'Better documents, lower cost', verdict: 'Neither wins everywhere', azure: 'More latency', desks: 'Two desks, one router', compare: 'Run both on the same cases', split: 'Expect a split', moral: 'The moral' };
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
  // trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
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
  // bars(lt, T, bars, cap, hiT, ax): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  // ax 'U' runs the chart base down-right, for a falling series; the default 'V' runs it up-right.
  function bars(lt, T, B, cap, hiT, ax) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax || 'V'), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, axis: ax || 'V', gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: ax === 'U' ? od.x - 28 : od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Fixed pipeline' }, { k: 'scales', n: 'Which wins?', hi: true }, { k: 'model', n: 'The agent' });
      r.over += col(0, 'agentic RAG costs more', 'sand', inA(lt, f(0, .4)));
      r.over += col(1, 'it does not always win', 'plain', inA(lt, f(0, .85)));
      return r;
    },

    study: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .5) ? 0 : 2;
      var B = [{ label: 'agent', p: .556, t: '55.6' }, { label: 'pipeline', p: .528, t: '52.8' }];
      var r = bars(lt, { n: 'NDCG@10: the queries', rows: 4 }, B.slice(0, n), n ? 'a ranking score' : '', lt < L[1], 'U');
      r.over += col(0, 'Ferrazzi and others', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'GPT-4o agent vs tuned pipeline', 'plain', inA(lt, f(0, .65)));
      r.over += col(2, 'four public datasets', 'plain', inA(lt, f(0, .9)));
      return r;
    },

    rerank: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .35) ? 0 : (lt < f(1, .75) ? 1 : 2);
      var B = [{ label: 'cost', p: 1, t: 'up to 3.6x' }, { label: 'time', p: .42, t: 'about 1.5x' }];
      var r = bars(lt, { n: 'Agent vs pipeline', rows: 3 }, B.slice(0, n), n ? 'the agent, per question' : '', false, 'U');
      r.over += col(0, 'pipeline: better documents', 'mint', inA(lt, f(0, .35)));
      r.over += col(1, 'thanks to its reranker', 'plain', inA(lt, f(0, .75)));
      return r;
    },

    verdict: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Enhanced RAG' }, { k: 'scales', n: 'Neither, always', hi: true }, { k: 'model', n: 'Agentic RAG' });
      r.over += col(0, 'neither wins everywhere', 'violet', inA(lt, f(0, .4)));
      r.over += col(1, 'Enhanced: the tuned pipeline', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'one study, one tool', 'sand', inA(lt, f(1, .4)));
      r.over += col(4, 'a reason to measure', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    azure: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Azure docs' }, { k: 'stopwatch', n: 'Added latency', hi: true }, { k: 'model', n: 'Agentic retrieval' });
      r.over += col(0, 'slower than a single query', 'sand', inA(lt, f(0, .7)));
      return r;
    },

    desks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'form', n: map ? 'The pipeline' : 'Request slip', o: { lines: 2 } }, { k: 'signpost', n: map ? 'Your router' : 'Who sends it', hi: true }, { k: 'person', n: map ? 'The agent' : 'The librarian' });
      r.over += col(0, 'the slip: fast, cheap', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'the librarian: slow, thorough', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'each question, best desk', 'mint', inA(lt, f(0, .9)));
      r.over += col(3, 'slip = the pipeline', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'librarian = the agent', 'violet', inA(lt, f(1, .55)));
      r.over += col(5, 'the sender = your router', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    compare: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'The same cases', o: { rows: 4 }, dx: -26 }, { k: 'app', n: 'compare.py', hi: true }, { k: 'scales', n: 'Both bots' });
      r.over += col(0, '1: your test set', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, '2: compare + 3 multi-hop', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'docs seen and cited', 'plain', inA(lt, f(1, .55)));
      r.over += col(4, '3: calls and seconds', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A question' }, { k: 'signpost', n: 'Router', hi: true }, { k: 'model', n: lt >= L[1] ? 'Agent: multi-hop' : 'Pipeline: one doc' });
      r.over += col(0, 'expect a split', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'single-doc: the pipeline', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'multi-hop, account: agent', 'mint', inA(lt, f(1, .4)));
      r.over += col(4, 'the router holds the choice', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A question' }, { k: 'signpost', n: 'Router', hi: true }, { k: 'model', n: 'The winner' });
      r.over += col(0, 'same evals, both bots', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'route to the winner', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'next: LangGraph hands-on', 'plain', inA(lt, f(1, .5)));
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
