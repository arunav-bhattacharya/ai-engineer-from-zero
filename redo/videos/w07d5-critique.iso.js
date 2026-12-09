/* House 3D frames for "Pass or fail, with a written critique" (w07d5-critique).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of LLM as judge: the judge as a model, the critique as a form, the maker and the checker as two people (the maker-checker callback). The three answers come from the lesson's "Read three critiques" (judge_three.py). The verdict is a gate; sub-checks are a table. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Read what it writes', order: 'Why first?', checker: 'Maker and checker', three: 'Three answers', support: 'Support, not the right fee', vague: 'The leniency trap', read: 'Read the critiques', prompt: 'The prompt', binary: 'Why pass or fail', limit: 'The limit', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'The judge' }, { k: 'form', n: 'Critique', hi: true }, { k: 'gate', n: 'Then the verdict', o: { state: 'open' }, hi: lt >= L[1] });
      r.over += col(0, 'a critique: a written reason', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'critique first, verdict after', 'mint', inA(lt, f(1, .5)));
      return r;
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The judge' }, { k: 'form', n: 'Reason first', hi: true }, { k: 'gate', n: 'Verdict second', o: { state: 'open' } });
      r.over += col(0, 'it reasons before it decides', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'docs for Claude, OpenAI guide', 'plain', inA(lt, f(1, .3)), 'file');
      r.over += col(3, 'both: reason, then verdict', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    checker: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'Maker = the bot' : 'Maker' }, { k: 'form', n: map ? 'Reason = critique' : 'Reason: no match', hi: true },
        { k: 'person', n: map ? 'Checker = the judge' : 'Checker', o: { role: 'engineer', face: 'left' } });
      r.over += col(0, 'the reason, then the stamp', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'amount ≠ invoice', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'reason = critique', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'stamp = verdict', 'violet', inA(lt, f(1, .4)));
      r.over += col(5, 'the reason shows the fix', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'How much is the late fee?' }, { k: 'docs', n: 'Two chunks', hi: lt < L[1] }, { k: 'receipt', n: 'Three answers', o: { lines: 3 }, hi: lt >= L[1] });
      r.over += col(0, 'chunk 1: late fee $30', 'plain', inA(lt, f(0, .6)), 'file');
      r.over += col(1, 'chunk 2: returned, $25', 'plain', inA(lt, f(0, .85)), 'file');
      r.over += col(3, 'A: thirty dollars [1]', 'mint', inA(lt, f(1, .25)));
      r.over += col(4, 'B: the late fee is $25 [2]', 'sand', inA(lt, f(1, .55)));
      r.over += col(5, 'C: a fee if you pay late', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    support: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: lt < L[1] ? 'Answer A' : 'Answer B: $25', o: { lines: 2 }, tone: lt < L[1] ? null : 'danger' }, { k: 'model', n: 'Grounding judge' }, { k: 'gate', n: 'PASS', o: { state: 'open' }, hi: true });
      r.over += col(0, 'rule: every fact in a chunk', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'A: PASS, as it must', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(2, 'B: PASS, $25 is in chunk 2', 'sand', inA(lt, f(1, .6)));
      r.over += col(4, 'it checks support only', 'danger', inA(lt, f(2, .3)));
      r.over += col(5, 'includes_facts catches B', 'mint', inA(lt, f(2, .85)), 'check');
      return r;
    },

    vague: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'Answer C: no amount', o: { lines: 1 } }, { k: 'model', n: 'Grounding judge' }, { k: 'gate', n: 'PASS', o: { state: 'open' }, tone: 'danger', hi: true });
      r.over += col(0, 'C: PASS as well', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'no fact, so no fact fails', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'the leniency trap', 'danger', inA(lt, f(1, .4)));
      return r;
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gate', n: 'Verdicts', o: { state: 'open' } }, { k: 'form', n: 'Critiques', hi: true }, { k: 'lens', n: 'You read' });
      r.over += col(0, 'read the critiques too', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'C: "all facts supported"', 'sand', inA(lt, f(0, .6)));
      r.over += col(2, 'true, and empty', 'danger', inA(lt, f(0, .9)));
      r.over += col(4, 'each fail names its claim', 'mint', inA(lt, f(1, .3)));
      r.over += col(5, 'disagree? fix the prompt', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    prompt: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The rule, in plain words' }, { k: 'model', n: 'The judge', hi: true }, { k: 'receipt', n: 'Critique, then verdict', o: { lines: 2 } });
      r.over += col(0, '1. critique first', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'name each unsupported fact', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, '2. one verdict: pass or fail', 'violet', inA(lt, f(0, .9)));
      r.over += col(4, 'one fail example + critique', 'mint', inA(lt, f(1, .6)));
      return r;
    },

    binary: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'scales', n: 'A score from 1 to 5', o: { tilt: 0 }, tone: 'danger', hi: lt < L[2] }, { k: 'gate', n: 'Pass or fail', o: { state: 'open' } },
        { k: 'table', n: 'Sub-checks: 4 of 5', o: { rows: 5, cols: 1 }, hi: lt >= L[2] });
      r.over += col(0, 'FAQ: three reasons', 'plain', inA(lt, f(0, .6)), 'file');
      r.over += col(1, 'uneven gaps: 3 vs 4', 'sand', inA(lt, f(1, .2)));
      r.over += col(2, 'scales need bigger samples', 'sand', inA(lt, f(1, .5)));
      r.over += col(3, 'everyone hedges in the middle', 'sand', inA(lt, f(1, .85)));
      r.over += col(5, 'sub-checks: pass or fail each', 'mint', inA(lt, f(2, .4)));
      r.over += col(6, 'report a pass-all rate', 'mint', inA(lt, f(2, .85)));
      return r;
    },

    limit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A fluent critique' }, { k: 'gate', n: 'A wrong verdict?', o: { state: 'closed' }, tone: 'danger', hi: lt < L[1] }, { k: 'table', n: 'Your labels', o: { rows: 3, cols: 2 }, hi: lt >= L[1] });
      r.over += col(0, 'fluent can still be wrong', 'danger', inA(lt, f(0, .35)));
      r.over += col(1, 'smart words prove nothing', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'critique: why it decided', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'how often right? measure it', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The judge' }, { k: 'form', n: 'Critique first', hi: true }, { k: 'gate', n: 'Pass or fail', o: { state: 'open' } });
      r.over += col(0, 'critique first', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'one binary verdict', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'read the critiques', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(3, 'fix the prompt', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(5, 'next: measure the judge', 'plain', inA(lt, f(1, .4)));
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
