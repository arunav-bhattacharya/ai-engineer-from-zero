/* House 3D frames for "One check, one function, with its own tests" (w07d4-check).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Code checks: the bill-pay bot, checks.py as a tool, one case as a form, the verdict as a receipt, and the database constraint as a gate on the payments table. Weighted blend vs pass-all are Odds bars (illustrative weights). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One check, one function', habits: 'One rule, one name, a reason', pertype: 'Checks per case type', blend: 'A weighted blend', passall: 'Pass all', buggy: 'Checks have bugs', tests: 'test_checks.py', rows: 'A constraint gets a test', rerun: 'Run it again on old results', rechat: 'Hundreds of small checks', endstate: 'Grade the end state', moral: 'The moral' };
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
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'form', n: map ? 'A request' : 'Case + output' }, { k: 'tool', n: map ? 'A validator' : 'One check', icon: 'file', hi: true }, { k: 'receipt', n: map ? 'Valid? A message' : 'Pass flag + reason', o: { lines: 2 } });
      r.over += col(0, 'in: the case, the output', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'out: pass, plus a reason', 'mint', inA(lt, f(0, .75)));
      r.over += col(3, 'the shape of a validator', 'violet', inA(lt, f(1, .5)));
      return r;
    },

    habits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'One case' }, { k: 'tool', n: 'has_citation', icon: 'file', hi: true }, { k: 'receipt', n: 'A reason', o: { lines: 2 }, hi: lt >= L[1] });
      r.over += col(0, 'one rule per check', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'a failure has one meaning', 'plain', inA(lt, f(0, .45)));
      r.over += col(2, 'named after its rule', 'violet', inA(lt, f(0, .7)));
      r.over += col(3, 'scorecard reads like a spec', 'plain', inA(lt, f(0, .9)));
      r.over += col(5, "reason: missing ['$30']", 'mint', inA(lt, f(1, .4)));
      return r;
    },

    pertype: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Case types', o: { rows: 2, cols: 2 } }, { k: 'tool', n: 'checks.py', icon: 'file', hi: true }, { k: 'receipt', n: 'Every verdict', o: { lines: 4 }, hi: lt >= L[1] });
      r.over += col(0, 'answer: citation, facts', 'violet', inA(lt, f(0, .5)));
      r.over += col(1, 'refuse: a refusal check', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'every check, every case', 'mint', inA(lt, f(1, .3)));
      r.over += col(4, 'even after one fails', 'plain', inA(lt, f(1, .6)));
      return r;
    },

    blend: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, drop = lt >= f(1, .35);
      var B = [{ label: 'citations', p: 1, t: '100%' }, { label: 'facts', p: drop ? .5 : 1, t: drop ? '50%' : '100%' }, { label: 'blend', p: drop ? .7 : 1, t: drop ? '70' : '100' }];
      var r = bars(lt, { n: 'Weighted score', rows: 3 }, B, 'example: 40/60 weights', drop);
      r.over += col(0, 'citations: 40%', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'facts: 60%', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'facts drop to half', 'danger', inA(lt, f(1, .35)));
      r.over += col(4, 'the blend: 100 to 70', 'sand', inA(lt, f(1, .65)));
      r.over += col(5, 'which rule moved? hidden', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    passall: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Every check' }, { k: 'gate', n: 'Pass all', o: { state: 'open' }, hi: true }, { k: 'table', n: 'Rate per check', o: { rows: 4, cols: 2 }, hi: lt >= f(1, .5) });
      r.over += col(0, 'FAQ: no weighted composite', 'sand', inA(lt, f(0, .25)), 'file');
      r.over += col(1, 'pass all: every check passes', 'mint', inA(lt, f(0, .75)));
      r.over += col(3, 'Promptfoo: the same default', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'a rate for each check', 'violet', inA(lt, f(1, .7)));
      return r;
    },

    buggy: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'One case' }, { k: 'tool', n: 'A buggy check', tone: 'danger', hi: true }, { k: 'receipt', n: 'Wrong, but sure', tone: 'danger', o: { lines: 2 } });
      r.over += col(0, 'a check is code', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'code can have bugs', 'sand', inA(lt, f(0, .45)));
      r.over += col(2, 'wrong verdicts, fully sure', 'danger', inA(lt, f(0, .8)));
      return r;
    },

    tests: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: '3 outputs' }, { k: 'tool', n: 'test_checks.py', icon: 'file', hi: true }, { k: 'gate', n: 'CI job', o: { state: 'open' }, hi: lt >= L[1] });
      r.over += col(0, 'a good one: must pass', 'mint', inA(lt, f(0, .45)));
      r.over += col(1, 'a bad one: must fail', 'danger', inA(lt, f(0, .65)));
      r.over += col(2, 'one tricky case', 'sand', inA(lt, f(0, .85)));
      r.over += col(4, 'under a second, no model', 'plain', inA(lt, f(1, .3)));
      r.over += col(5, 'same CI job as unit tests', 'violet', inA(lt, f(1, .75)));
      return r;
    },

    rows: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'form', n: map ? 'Good output' : 'Row: accepted' }, { k: 'gate', n: map ? 'The check' : 'A constraint', o: { state: 'closed' }, hi: true }, { k: 'form', n: map ? 'Bad output' : 'Row: rejected', tone: 'danger' });
      r.over += col(0, 'one row: must go in', 'mint', inA(lt, f(0, .6)));
      r.over += col(1, 'one row: must stay out', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'accepted row: good output', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'rejected row: bad output', 'violet', inA(lt, f(1, .4)));
      r.over += col(5, 'tricky: an amount of 0', 'sand', inA(lt, f(1, .8)));
      return r;
    },

    rerun: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Saved outputs', o: { rows: 6 } }, { k: 'tool', n: 'A changed check', hi: true }, { k: 'receipt', n: 'Flipped verdicts', o: { lines: 3 }, hi: lt >= f(0, .7) });
      r.over += col(0, 'checks run on saved outputs', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'changed check: run it again', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'read the flipped verdicts', 'mint', inA(lt, f(0, .85)));
      r.over += col(4, 'every eval run: saved', 'mint', inA(lt, f(1, .4)), 'check');
      return r;
    },

    rechat: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Rechat assistant' }, { k: 'receipt', n: 'Reply with an ID', tone: 'danger', o: { lines: 3 } }, { k: 'tool', n: 'One regex', hi: lt >= L[1] });
      r.over += col(0, 'CRM: internal IDs', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, '3f2a9c1e-...', 'sand', inA(lt, f(0, .55)));
      r.over += col(2, 'prompt: never show them', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'leaked ID: the reply fails', 'mint', inA(lt, f(1, .3)));
      r.over += col(5, 'hundreds of small checks', 'violet', inA(lt, f(1, .75)));
      return r;
    },

    endstate: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'An agent' }, { k: 'tool', n: 'Tool calls' }, { k: 'table', n: 'payments table', o: { rows: 3, cols: 2, hl: lt >= L[1] ? [1] : [] }, hi: lt >= L[1] });
      r.over += col(0, 'agent: a model that acts', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'grade the end state', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'the payment row exists?', 'mint', inA(lt, f(1, .3)));
      r.over += col(4, 'call order matters less', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'One rule each', hi: true }, { k: 'gate', n: 'Pass all', o: { state: 'open' } }, { k: 'receipt', n: 'Tested, rerun', o: { lines: 3 } });
      r.over += col(0, 'one rule per function', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'a reason with every verdict', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(2, 'combine with pass all', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(3, 'every check: its own tests', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(4, 'rerun on old results', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(6, 'next: text traps', 'plain', inA(lt, f(1, .4)));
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
