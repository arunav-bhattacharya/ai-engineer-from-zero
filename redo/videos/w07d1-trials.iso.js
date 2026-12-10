/* House 3D frames for "Several trials, two numbers" (w07d1-trials).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Why gut feel fails: the bill-pay bot, one question as a form, trials as dice, and the new payment route. pass@3 and pass^3 are two bars of one chart, worked from 75% right. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One question, several trials', moves: 'The output moves', many: 'Many right answers', name: 'Two numbers', worked: 'Worked: 75% right', bills: 'Three bills, one route', ten: 'By ten trials', tau: 'The same gap in a benchmark', moral: 'The moral' };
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
  // Both series here fall (pass@k, then pass^k), so the chart base runs down-right (axis U).
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, 'U'), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: true, axis: 'U', bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, llm = lt >= L[1];
      var r = trio(lt, { k: 'form', n: 'Same input' }, llm ? { k: 'model', n: 'A language model', hi: true } : { k: 'tool', n: 'Normal code', hi: true },
        llm ? { k: 'dice', n: 'Output that moves', o: { value: 1 + Math.floor(lt / .7) % 6 } } : { k: 'receipt', n: 'Same output', o: { lines: 3 } });
      r.over += col(0, 'normal code: same in, same out', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'one assertion settles it', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(3, 'an LLM breaks both halves', 'danger', inA(lt, f(1, .3)));
      return r;
    },

    moves: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'One question' }, { k: 'model', n: 'Hosted model', hi: lt < L[2] }, { k: 'dice', n: 'The answer moves', o: { value: 1 + Math.floor(lt / .7) % 6 } });
      r.over += col(0, 'temperature 0: not repeatable', 'sand', inA(lt, f(0, .5)));
      r.over += col(1, 'batched with other requests', 'plain', inA(lt, f(1, .3)));
      r.over += col(2, 'rounding flips a close pick', 'danger', inA(lt, f(1, .75)));
      r.over += col(4, 'providers update models', 'sand', inA(lt, f(2, .2)));
      r.over += col(5, 'same code, new behavior', 'sand', inA(lt, f(2, .7)));
      return r;
    },

    many: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fail = lt >= L[1];
      var r = trio(lt, { k: 'model', n: 'The bot' }, { k: 'table', n: 'Two right answers', o: { rows: 2, cols: 1 }, hi: !fail },
        { k: 'gate', n: fail ? 'Exact assert: fails one' : 'Exact assert', tone: fail ? 'danger' : 'plain', o: { state: 'closed' }, hi: fail });
      r.over += col(0, '"2 days before the due date"', 'mint', inA(lt, f(0, .4)));
      r.over += col(1, 'two days ahead: also right', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'exact string: fails one', 'danger', inA(lt, f(1, .2)));
      r.over += col(4, 'one fix can break another', 'sand', inA(lt, f(1, .55)));
      r.over += col(5, 'fixed questions show it', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    name: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'One question' }, { k: 'model', n: 'The bot' }, { k: 'dice', n: 'Each run: a trial', hi: true, o: { value: 1 + Math.floor(lt / .9) % 6 } });
      r.over += col(0, 'ask several times', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'each run: a trial', 'violet', inA(lt, f(0, .6)));
      r.over += col(3, 'pass@k: at least 1 of k passes', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'pass^k: all k pass', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    worked: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .6) ? 0 : lt < f(2, .5) ? 1 : 2;
      var B = [{ label: 'pass@3', p: .98, t: '98%' }, { label: 'pass^3', p: .42, t: '42%' }];
      var r = bars(lt, { n: '3 trials, 75% right each', rows: 3 }, B.slice(0, n), n ? 'same answers, two numbers' : '', lt < L[1]);
      r.over += col(0, 'right 75% of the time', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'asked 3 times', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'all fail: 0.25 x 0.25 x 0.25', 'sand', inA(lt, f(1, .2)));
      r.over += col(4, 'about 1.6% of the time', 'sand', inA(lt, f(1, .45)));
      r.over += col(5, 'pass@3: about 98%', 'mint', inA(lt, f(1, .75)));
      r.over += col(7, 'pass^3: 0.75 x 0.75 x 0.75', 'danger', inA(lt, f(2, .2)));
      r.over += col(8, 'pass^3: about 42%', 'danger', inA(lt, f(2, .45)));
      return r;
    },

    bills: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < L[1] ? -1 : lt < L[2] ? 0 : 1;
      var r = trio(lt, { k: 'person', n: 'A customer', icon: 'user' }, { k: 'gate', n: 'The new route', o: { state: 'open' }, hi: lt < L[1] },
        { k: 'table', n: k < 0 ? 'Three bills' : k === 0 ? '1 of 3 paid' : 'All 3 paid', tone: k === 0 ? 'danger' : k === 1 ? 'mint' : 'plain', o: { rows: 3, cols: 1, hl: k < 0 ? [] : k === 0 ? [0] : [0, 1, 2] }, hi: k >= 0 });
      r.over += col(0, 'one route, three bills', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, '1 of 3 paid: a pass for pass@k', 'sand', inA(lt, f(1, .45)));
      r.over += col(3, 'for the customer: a failure', 'danger', inA(lt, f(1, .85)));
      r.over += col(5, 'all 3 paid: pass^k', 'mint', inA(lt, f(2, .4)), 'check');
      r.over += col(6, 'the customer counts this', 'mint', inA(lt, f(2, .8)));
      return r;
    },

    ten: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .55) ? 0 : lt < f(0, .8) ? 1 : 2;
      var B = [{ label: 'pass@10', p: 1, t: '~100%' }, { label: 'pass^10', p: .06, t: '~6%' }];
      var r = bars(lt, { n: '10 trials, 75% right each', rows: 5 }, B.slice(0, n), n ? 'example: 75% right' : '', lt < f(0, .5));
      r.over += col(0, 'Anthropic eval guide', 'plain', inA(lt, f(0, .2)), 'file');
      r.over += col(1, 'pass@k nears 100%', 'sand', inA(lt, f(0, .6)));
      r.over += col(2, 'pass^k nears 0', 'danger', inA(lt, f(0, .85)));
      r.over += col(4, 'money: right every time', 'violet', inA(lt, f(1, .3)));
      r.over += col(5, 'watch pass^k', 'mint', inA(lt, f(1, .75)), 'check');
      return r;
    },

    tau: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A customer', icon: 'user' }, { k: 'model', n: 'An agent', hi: true }, { k: 'receipt', n: 'A changed order', o: { lines: 3 } });
      r.over += col(0, 'tau-bench: service agents', 'plain', inA(lt, f(0, .3)), 'file');
      r.over += col(1, 'agent: a model that acts', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, 'gpt-4o: under half solved', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'retail tasks, 8 trials each', 'plain', inA(lt, f(1, .6)));
      r.over += col(5, 'all 8 passed: under 25%', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Fixed questions' }, { k: 'model', n: 'The bot' }, { k: 'dice', n: 'Several trials', hi: true, o: { value: 1 + Math.floor(lt / .9) % 6 } });
      r.over += col(0, 'one run proves little', 'sand', inA(lt, f(0, .25)));
      r.over += col(1, 'run several trials', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(2, 'money answers: track pass^k', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'next: evals and your tests', 'plain', inA(lt, f(1, .4)));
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
