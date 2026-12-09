/* House 3D frames for "The answer half, in three relationships" (w07d6-faithful).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Evaluating RAG: search as the vector database, the chunks as docs, the LLM as a model, the answer as a form. The 9 pm worked case uses the lesson's own numbers (bars). The expense report analogy: a person (finance), receipts (docs), the report (form). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A score for each half', worked: 'The 9 pm question', liu: 'The answer half', three: 'Three relationships', expense: 'An expense report', ragas: 'Faithfulness, in two steps', correct: 'Correctness, in code', domain: 'Domain errors', moral: 'The moral' };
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
      var r = trio(lt, { k: 'form', n: 'The 9 pm question' }, { k: 'vdb', n: 'Search', hi: true }, { k: 'table', n: 'Top 4 chunks', o: { rows: 4, cols: 1, hl: lt >= L[1] ? [1] : [] } });
      r.over += col(0, 'each half: its own score', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'search: four numbers', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'needs: After the cutoff', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'needs: On-time rule', 'plain', inA(lt, f(1, .45)));
      r.over += col(5, 'top 4: On-time rule, rank 2', 'sand', inA(lt, f(1, .8)));
      return r;
    },

    worked: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .2) ? 0 : lt < f(0, .5) ? 1 : lt < f(0, .8) ? 2 : lt < f(1, .3) ? 3 : 4;
      var B = [{ label: 'hit@4', p: 1, t: '1' }, { label: 'recall@4', p: .5, t: '0.5' }, { label: 'precision@4', p: .25, t: '0.25' }, { label: 'RR', p: .5, t: '0.5' }];
      var r = bars(lt, { n: 'Top 4 chunks', rows: 4 }, B.slice(0, n), n ? 'the 9 pm question' : '', false);
      r.over += col(0, 'hit@4: a right chunk, 1', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'recall@4: 1 of 2 needed', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'precision@4: 1 of 4', 'violet', inA(lt, f(0, .8)));
      r.over += col(4, 'right chunk second: 1/2', 'mint', inA(lt, f(1, .45)));
      return r;
    },

    liu: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The question' }, { k: 'docs', n: 'The chunks' }, { k: 'form', n: 'The answer', hi: true });
      r.over += col(0, 'now: the answer half', 'violet', inA(lt, f(0, .15)));
      r.over += col(1, 'Jason Liu: relationships', 'plain', inA(lt, f(0, .45)), 'file');
      r.over += col(2, 'question, chunks, answer', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'three do most of the work', 'mint', inA(lt, f(1, .5)));
      return r;
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < f(0, .5) ? 0 : lt < L[1] ? 1 : 2;
      var r = trio(lt, { k: 'form', n: 'The question', hi: k !== 1 }, { k: 'docs', n: 'The chunks', hi: k !== 2 }, { k: 'form', n: 'The answer', hi: k !== 0 });
      r.over += col(0, 'context relevance', 'violet', inA(lt, f(0, .1)));
      r.over += col(1, 'chunks fit the question?', 'plain', inA(lt, f(0, .3)));
      r.over += col(2, 'faithfulness', 'violet', inA(lt, f(0, .55)));
      r.over += col(3, 'chunks back every claim?', 'plain', inA(lt, f(0, .8)));
      r.over += col(4, 'answer relevance', 'violet', inA(lt, f(1, .2)));
      r.over += col(5, 'answer meets the question?', 'plain', inA(lt, f(1, .6)));
      return r;
    },

    expense: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'The question' : 'Finance asks', icon: map ? null : 'user' }, { k: 'docs', n: map ? 'The chunks' : 'Receipts' }, { k: 'form', n: map ? 'The answer' : 'The report', hi: true });
      r.over += col(0, 'finance: one trip', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'you: receipts, a report', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'receipts: the chunks', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'report: the answer', 'violet', inA(lt, f(1, .55)));
      r.over += col(5, 'no receipt? fails faithfulness', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    ragas: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Answer: 4 claims' }, { k: 'docs', n: 'The chunks', hi: lt < L[1] }, { k: 'model', n: 'Judge: one verdict', hi: lt >= f(1, .5) });
      r.over += col(0, 'faithfulness: made-up facts', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'Ragas: split into claims', 'plain', inA(lt, f(0, .55)), 'file');
      r.over += col(2, 'check each against chunks', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'supported ÷ all claims', 'mint', inA(lt, f(1, .3)));
      r.over += col(5, 'your judge: pass or fail', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    correct: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The answer' }, { k: 'tool', n: 'includes_facts', icon: 'file', hi: true }, { k: 'gate', n: 'Correct?', o: { state: 'open' } });
      r.over += col(0, 'correctness: its own question', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'each expected fact present?', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'no model call', 'mint', inA(lt, f(1, .5)), 'check');
      return r;
    },

    domain: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Asked: late fee' }, { k: 'docs', n: 'Both fees: in docs' }, { k: 'receipt', n: 'Answer: $25', tone: 'danger', o: { lines: 2 }, hi: lt >= L[1] });
      r.over += col(0, 'medicine: an adult dose', 'sand', inA(lt, f(0, .45)));
      r.over += col(1, 'law: the wrong jurisdiction', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, '$25: returned-payment fee', 'danger', inA(lt, f(1, .45)));
      r.over += col(4, 'asked: the $30 late fee', 'plain', inA(lt, f(1, .8)));
      r.over += col(5, 'faithfulness passes it', 'danger', inA(lt, f(2, .6)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'vdb', n: 'Search: 4 numbers' }, { k: 'model', n: 'LLM' }, { k: 'form', n: 'Answer: 3 relations', hi: true });
      r.over += col(0, 'three relationships', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'lean on faithfulness', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'correctness: a code check', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'domain errors: own checks', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: the two halves together', 'plain', inA(lt, f(1, .4)));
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
