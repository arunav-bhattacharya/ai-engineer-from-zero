/* House 3D frames for "Evaluator-optimizer: write, grade, repeat" (w08d5-evaluator).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Agent patterns: the writer and the judge as models, the draft as a form, the person as a person. Maker-checker approval in a back office maps to the writer and the evaluator; scales show the judge. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Shape five: a taster', fits: 'When it fits', maker: 'Maker-checker', file: 'Draft, then a code check', judge: 'The judge and its rubric', rounds: 'Three rounds', flag: 'No pass: a person', agree: 'Risk one: shared mistakes', rates: 'Calibrate the judge', cap: 'Risk two: no round cap', moral: 'The moral' };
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
  // bars(lt, T, bars, cap): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The writer' }, { k: 'form', n: 'A draft', o: { lines: 3 }, hi: true }, { k: 'scales', n: 'The evaluator' });
      r.over += col(0, 'a taster sends it back', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'evaluator-optimizer', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'grade on clear criteria', 'plain', inA(lt, f(1, .45)));
      r.over += col(4, 'say what to fix', 'plain', inA(lt, f(1, .65)));
      r.over += col(5, 'the writer tries again', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    fits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The writer' }, { k: 'form', n: 'A draft', o: { lines: 3 } }, { k: 'scales', n: 'The evaluator', hi: true });
      r.over += col(0, 'two conditions for a fit', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'the criteria are clear', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'feedback measurably helps', 'mint', inA(lt, f(0, .9)), 'check');
      return r;
    },

    maker: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'The writer' : 'The maker' }, { k: 'form', n: map ? 'A draft' : 'A payment', o: { lines: 2 } }, { k: 'person', n: map ? 'The evaluator' : 'The checker', hi: true, o: { role: 'person', face: 'left' } });
      r.over += col(0, 'one clerk makes it', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'a second clerk checks it', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'maker = the writer', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'checker = the evaluator', 'violet', inA(lt, f(1, .45)));
      r.over += col(5, 'sent back = FAIL + a note', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    file: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The writer' }, { k: 'form', n: 'A reply draft', o: { lines: 3 } }, { k: 'gate', n: 'Code check', o: { state: 'closed' }, hi: lt >= L[1] });
      r.over += col(0, 'evaluator_optimizer.py', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'a reply: scheduled payment', 'plain', inA(lt, f(0, .6)));
      r.over += col(3, 'over 80 words: FAIL', 'danger', inA(lt, f(1, .5)));
      r.over += col(4, 'no model call: free', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    judge: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The draft', o: { lines: 3 } }, { k: 'scales', n: 'The judge', hi: true }, { k: 'model', n: 'The writer' });
      r.over += col(0, 'a rubric', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'the amount and the date?', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'no extra promises?', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, 'FAIL + one line to fix', 'sand', inA(lt, f(1, .4)));
      return r;
    },

    rounds: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r3 = lt >= f(1, .55), r2 = lt >= f(0, .55);
      var r = trio(lt, { k: 'model', n: 'The writer' }, { k: 'form', n: r3 ? 'Round 3' : (r2 ? 'Round 2' : 'Round 1'), o: { lines: 3 }, tone: r3 ? 'mint' : 'danger', hi: true }, { k: 'scales', n: 'Code check, judge' });
      r.over += col(0, '1: too long, code FAIL', 'danger', inA(lt, f(0, .25)));
      r.over += col(1, '2: no date, judge FAIL', 'danger', inA(lt, f(0, .85)));
      r.over += col(2, '"FAIL: state the date"', 'sand', inA(lt, f(1, .3)));
      r.over += col(3, '3: PASS, reply sent', 'mint', inA(lt, f(1, .75)), 'check');
      return r;
    },

    flag: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The last draft', o: { lines: 3 } }, { k: 'gate', n: 'Round cap: 3', o: { state: 'closed' }, hi: true }, { k: 'person', n: 'A person' });
      r.over += col(0, '3 rounds, no PASS', 'sand', inA(lt, f(0, .35)));
      r.over += col(1, 'flagged for a person', 'violet', inA(lt, f(0, .8)));
      return r;
    },

    agree: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var r = trio(lt, { k: 'model', n: 'Writer: small model', dx: -14 }, { k: 'form', n: 'A wrong draft', o: { lines: 2 }, tone: fix ? null : 'danger' }, { k: 'scales', n: fix ? 'Judge: Claude' : 'Judge: same model', hi: true, tone: fix ? 'mint' : 'danger' });
      r.over += col(0, 'both agree on a mistake', 'danger', inA(lt, f(0, .5)));
      r.over += col(2, 'JUDGE_PROVIDER=claude', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'calibrate on your labels', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    rates: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .3) ? 0 : (lt < f(0, .55) ? 1 : 2);
      var B = [{ label: 'bad: FAIL', p: .9, t: '' }, { label: 'good: PASS', p: .85, t: '' }];
      var r = bars(lt, { n: 'Your labeled drafts', rows: 4 }, B.slice(0, n), n ? 'example rates' : '', false);
      r.over += col(0, 'two rates for the judge', 'violet', inA(lt, f(0, .8)));
      return r;
    },

    cap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The writer' }, { k: 'scales', n: 'Never says PASS', tone: 'danger' }, { k: 'gate', n: 'Round cap', o: { state: 'closed' }, hi: true });
      r.over += col(0, 'risk two: no cap', 'danger', inA(lt, f(0, .2)));
      r.over += col(1, 'a loop alive forever', 'danger', inA(lt, f(0, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The writer' }, { k: 'scales', n: 'A calibrated judge', hi: true }, { k: 'gate', n: 'Round cap', o: { state: 'closed' } });
      r.over += col(0, 'write, grade, repeat', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'clear criteria', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(2, 'a calibrated judge', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(3, 'a round cap', 'mint', inA(lt, f(0, .62)), 'check');
      r.over += col(4, 'no pass: a person', 'plain', inA(lt, f(0, .9)));
      r.over += col(5, 'next: plan, check, run', 'plain', inA(lt, f(1, .5)));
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
