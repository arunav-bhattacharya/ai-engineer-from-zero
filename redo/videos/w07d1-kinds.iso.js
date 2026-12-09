/* House 3D frames for "Evals next to your tests, in two kinds" (w07d1-kinds).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Why gut feel fails: the bill-pay bot and its payment routes. Familiar tests are a ledger of fixed accounts, a fee function and an assert gate. Pass rates are bars (the library Gauge reads high as bad, so no gauge). Two kinds of eval are two payment routes: a pilot and the old route. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Tests you already write', map: 'Test by test', assert: 'Assert on the text?', warn: 'Three warnings', levels: 'Three levels, by cost', two: '40% or 100%?', kinds: 'Two kinds of eval', routes: 'Two payment routes', saturate: 'Saturated', bench: 'Benchmarks are not evals', moral: 'The moral' };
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
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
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


  // payments -(U)-> the new route; payments -(V)-> the old route
  var Rt = { pay: G.person(-252, -14), bot: G.model(-252, -14), nu: G.gate(-112, 56), old: G.gate(-112, -84) };
  function routes(lt, o) {
    var src = o.bot ? Rt.bot : Rt.pay, a = D.Connect(src, Rt.nu, {}), b = D.Connect(src, Rt.old, {});
    var ents = (o.bot ? D.Model({ x: src.x, y: src.y }) : D.Person({ x: Rt.pay.x, y: Rt.pay.y, role: 'person', face: 'right' })) + D.Gate({ x: Rt.old.x, y: Rt.old.y, state: 'open', highlight: o.hi === 2 }) +
      D.Gate({ x: Rt.nu.x, y: Rt.nu.y, state: 'open', mat: 'green', highlight: o.hi === 1 });
    var over = name(src, o.p || 'Payments', o.bot ? null : 'user') + name(Rt.nu, o.n1, null, o.t1 || 'plain') + name(Rt.old, o.n2, null, o.t2 || 'plain');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < f(1, .3) ? 0 : lt < f(1, .6) ? 1 : 2;
      var r = trio(lt, { k: 'ledger', n: 'Fixed accounts', o: { rows: 5 }, hi: k === 0 }, { k: 'tool', n: 'The fee function', hi: k === 1 }, { k: 'gate', n: 'Assert', o: { state: 'open' }, hi: k === 2 });
      r.over += col(0, 'fixed questions, trials, score', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'you write these already', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'load fixed accounts', 'plain', inA(lt, f(1, .2)));
      r.over += col(4, 'call the function', 'plain', inA(lt, f(1, .5)));
      r.over += col(5, 'assert on the result', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    map: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'The test set', o: { rows: 4, cols: 1 }, hi: lt >= f(2, .6) }, { k: 'app', n: 'The whole bot', hi: lt >= f(1, .5) && lt < L[2] }, { k: 'gate', n: 'Code checks', o: { state: 'open' }, hi: lt >= L[1] && lt < f(1, .5) });
      r.over += col(0, 'an eval: a repeatable test', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'fixed inputs, a score each', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'a pass rate to track', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'unit test: a code check', 'mint', inA(lt, f(1, .3)));
      r.over += col(5, 'integration: a whole-bot run', 'mint', inA(lt, f(1, .75)));
      r.over += col(6, 'regression suite: past bugs', 'mint', inA(lt, f(2, .3)));
      r.over += col(7, 'fixtures: the test set', 'mint', inA(lt, f(2, .75)));
      return r;
    },

    assert: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fact = lt >= L[1];
      var r = trio(lt, { k: 'model', n: 'The bot' }, { k: 'receipt', n: 'Right, in other words', o: { lines: 3 } },
        { k: 'gate', n: fact ? 'Check: the fee is $30' : 'Exact assert', tone: fact ? 'mint' : 'danger', o: { state: fact ? 'open' : 'closed' }, hi: true });
      r.over += col(0, '"$30" vs "thirty dollars"', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'exact assert: a false fail', 'danger', inA(lt, f(0, .75)));
      r.over += col(3, 'check the one fact', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(4, 'any wording passes', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    warn: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = bars(lt, { n: 'Your test set', rows: 4 }, lt < f(0, .5) ? [] : [{ label: 'pass rate', p: .7, t: '70%' }], lt < f(0, .5) ? '' : 'can be a good sign', false);
      r.over += col(0, '1. below 100% can be normal', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, '70%: evals that really test', 'plain', inA(lt, f(0, .7)));
      r.over += col(3, '2. a case can flip per run', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, '3. a grader can be wrong', 'violet', inA(lt, f(1, .75)));
      return r;
    },

    levels: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < f(1, .3) ? -1 : lt < f(1, .6) ? 0 : lt < f(1, .85) ? 1 : 2;
      var r = trio(lt, { k: 'gate', n: 'Cheap assertions', o: { state: 'open' }, hi: k === 0 }, { k: 'lens', n: 'Trace reviews', hi: k === 1 }, { k: 'scales', n: 'A/B tests', hi: k === 2 });
      r.over += col(0, 'three levels, by cost', 'violet', inA(lt, f(0, .4)));
      r.over += col(2, '1. assertions: every change', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, '2. trace reviews: scheduled', 'plain', inA(lt, f(1, .6)));
      r.over += col(4, '3. A/B tests: a mature product', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    two: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .6) ? 0 : lt < f(0, .85) ? 1 : 2;
      var B = [{ label: 'eval A', p: .4, t: '40%' }, { label: 'eval B', p: 1, t: '100%' }];
      var r = bars(lt, { n: 'Monday report', rows: 4 }, B.slice(0, n), n ? 'one report, two scores' : '', lt < f(0, .5));
      r.over += col(0, 'one rate hides a question', 'sand', inA(lt, f(0, .25)));
      r.over += col(2, 'which one is bad news?', 'violet', inA(lt, f(1, .2)));
      r.over += col(3, 'it depends on the question', 'plain', inA(lt, f(1, .7)));
      return r;
    },

    kinds: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .5) ? 0 : lt < L[1] ? 1 : 2;
      var B = [{ label: 'capability', p: .4, t: '40%' }, { label: 'regression', p: 1, t: '100%' }];
      var r = bars(lt, { n: 'Two kinds of eval', rows: 2 }, B.slice(0, n), n ? 'low on purpose, or near 100%' : '', false);
      r.over += col(0, 'capability: what is weak?', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'starts low: a hill to climb', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'regression: still works?', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'stays near 100%', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    routes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = routes(lt, { hi: lt < f(0, .5) ? 1 : lt < L[1] ? 2 : 0, bot: map, p: map ? 'The bill-pay bot' : 'Payments', n1: map ? 'Two-part answers: 40%' : 'New route: a pilot', n2: map ? '$30 late fee: 100%' : 'Old route: real money', t1: map ? 'violet' : 'plain', t2: map ? 'mint' : 'plain' });
      r.over += col(0, 'pilot: success rate climbs', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'old route: must never drop', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'pilot: a capability eval', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'old route: a regression eval', 'mint', inA(lt, f(1, .7)));
      r.over += col(6, '40%: a plan', 'violet', inA(lt, f(2, .25)));
      r.over += col(7, 'below 100%: the bad news', 'danger', inA(lt, f(2, .7)));
      return r;
    },

    saturate: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .55) ? 0 : lt < f(1, .8) ? 1 : 2;
      var B = [{ label: 'at first', p: .3, t: '~30%' }, { label: 'a year on', p: .82, t: '80%+' }];
      var r = bars(lt, { n: 'SWE-bench Verified', rows: 4, icon: 'file' }, B.slice(0, n), n ? 'a public coding test' : '', lt >= L[1] && lt < f(1, .5));
      r.over += col(0, 'at 100%: saturated', 'sand', inA(lt, f(0, .2)));
      r.over += col(1, 'no hill left to climb', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'move it to regression', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(4, 'about 30% to over 80%', 'violet', inA(lt, f(1, .65)));
      r.over += col(5, 'in about a year', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    bench: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, own = lt >= L[1];
      var r = trio(lt, own ? { k: 'form', n: 'Your questions' } : { k: 'docs', n: 'Exam questions' }, { k: 'model', n: own ? 'Your bot' : 'A model' },
        own ? { k: 'receipt', n: 'The $30 fee?', o: { lines: 3 }, hi: true } : { k: 'podium', n: 'A benchmark rank' });
      r.over += col(0, 'benchmarks: general tasks', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'such as MMLU, GPQA Diamond', 'plain', inA(lt, f(0, .55)), 'file');
      r.over += col(2, 'use: pick a starting model', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'product evals: your task', 'mint', inA(lt, f(1, .25)));
      r.over += col(5, 'prompts, retrieval and code', 'mint', inA(lt, f(1, .55)));
      r.over += col(6, 'knows physics, forgets $30', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = routes(lt, { hi: 1, bot: true, p: 'The bill-pay bot', n1: 'A hill to climb', n2: 'A floor that holds', t1: 'violet', t2: 'mint' });
      r.over += col(0, 'map evals onto your tests', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'capability: a hill to climb', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'regression: a floor to hold', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'next: when to write evals', 'plain', inA(lt, f(1, .4)));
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
