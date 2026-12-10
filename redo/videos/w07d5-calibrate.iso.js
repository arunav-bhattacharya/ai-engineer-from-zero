/* House 3D frames for "Measure the judge against your labels" (w07d5-calibrate).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of LLM as judge: the LLM judge as a model, verdicts as forms, you as a person checking the judge. The fraud model analogy is a lens (the fraud model) over a ledger of payments. TPR and TNR are Odds bars from the FAQ example. The label split is three tables. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Measure the judge', fraud: 'A fraud model', rates: 'Two rates', example: 'An example', raw: 'Why not agreement?', split: 'Train, dev, test', counts: 'How many labels', tune: 'Tune, then test once', honeycomb: 'Critiques as examples', again: 'Calibrate again', moral: 'The moral' };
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
  // bars(lt, T, bars, cap, hiT, ax): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  // ax 'U' for a falling series (agreement then fails caught, dev then test); the rising one keeps the V row.
  function bars(lt, T, B, cap, hiT, ax) {
    ax = ax;
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: true, axis: ax, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Your labels' }, { k: 'model', n: 'LLM judge', hi: true }, { k: 'person', n: 'You check the judge', icon: 'user' });
      r.over += col(0, 'a judge is a classifier', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'it sorts: pass or fail', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'never ship one unmeasured', 'sand', inA(lt, f(1, .5)));
      return r;
    },

    fraud: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: map ? 'Answers' : 'Payments', o: { rows: 6 } }, { k: 'lens', n: map ? 'The judge' : 'A fraud model', hi: true }, { k: 'form', n: map ? 'Your labels' : 'Confirmed cases' });
      r.over += col(0, 'real frauds: caught?', 'violet', inA(lt, f(0, .4)));
      r.over += col(1, 'good payments: let through?', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, 'a fail: plays the fraud', 'mint', inA(lt, f(1, .25)));
      r.over += col(4, 'the judge: the fraud model', 'mint', inA(lt, f(1, .55)));
      r.over += col(5, 'labels: confirmed cases', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    rates: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[1];
      var r = trio(lt, { k: 'form', n: k ? 'You: pass' : 'You: fail', tone: k ? 'mint' : 'danger' }, { k: 'model', n: 'LLM judge', hi: true }, { k: 'form', n: k ? 'Judge: pass too?' : 'Judge: fail too?', hi: true });
      r.over += col(0, 'TPR: true positive rate', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'of your fails: judge fails too', 'plain', inA(lt, f(0, .7)));
      r.over += col(3, 'TNR: true negative rate', 'violet', inA(lt, f(1, .25)));
      r.over += col(4, 'of your passes: judge passes', 'plain', inA(lt, f(1, .7)));
      return r;
    },

    example: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .5) ? 0 : lt < f(1, .5) ? 1 : 2;
      var B = [{ label: 'TPR', p: .8, t: '80%' }, { label: 'TNR', p: .95, t: '95%' }];
      var r = bars(lt, { n: 'Your labels', rows: 4 }, B.slice(0, n), n ? 'the FAQ example' : '', false);
      r.over += col(0, 'catches 8 of 10 real fails', 'violet', inA(lt, f(0, .5)));
      r.over += col(1, 'passes 95 of 100 good ones', 'violet', inA(lt, f(1, .5)));
      return r;
    },

    raw: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .3) ? 0 : lt < f(1, .7) ? 1 : 2;
      var B = [{ label: 'agreement', p: .95, t: '95%' }, { label: 'fails caught', p: 0, t: '0%' }];
      var r = bars(lt, { n: '95% passes', rows: 4 }, B.slice(0, n), n ? 'a judge that passes all' : '', n === 2, 'U');
      r.over += col(0, 'why not one agreement score?', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'say 95% are passes', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'pass all: agrees 95%', 'danger', inA(lt, f(1, .35)));
      r.over += col(4, 'it catches nothing', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < f(0, .4) ? -1 : lt < L[1] ? 0 : lt < f(1, .5) ? 1 : 2;
      var r = trio(lt, { k: 'table', n: 'Train: 10-20%', o: { rows: 1, cols: 2 }, hi: k === 0 }, { k: 'table', n: 'Dev: 40-45%', o: { rows: 3, cols: 2 }, hi: k === 1 }, { k: 'table', n: 'Test: 40-45%', o: { rows: 3, cols: 2 }, hi: k === 2 });
      r.over += col(0, 'split the labels in three', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'train: examples in the prompt', 'plain', inA(lt, f(0, .7)));
      r.over += col(3, 'dev: where you tune', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'test: once, at the end', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    counts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Dev', o: { rows: 3, cols: 2 } }, { k: 'model', n: 'LLM judge' }, { k: 'table', n: 'Test: untouched', o: { rows: 3, cols: 2 }, hi: lt >= L[1] });
      r.over += col(0, 'FAQ: 30-50 passes, 30-50 fails', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'in each of dev and test', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'Eugene Yan: 75% dev, 25% test', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'test: untouched until the end', 'mint', inA(lt, f(1, .5)), 'check');
      return r;
    },

    tune: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, over = lt >= L[1];
      var B = [{ label: 'dev', p: .93, t: '> 90%' }, { label: 'test', p: over ? .7 : .92, t: over ? 'worse' : 'once' }];
      var r = bars(lt, { n: 'Tune, then test', rows: 4 }, B, 'example', over, 'U');
      r.over += col(0, 'tune until both pass 90%', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'test: run once, at the end', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'test much worse than dev?', 'danger', inA(lt, f(1, .2)));
      r.over += col(4, 'you overfit the judge', 'danger', inA(lt, f(1, .5)));
      r.over += col(5, 'fit to dev rows, not the rule', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    honeycomb: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Expert critiques', hi: lt >= L[1] }, { k: 'model', n: 'LLM judge' }, { k: 'scales', n: 'Agreement', o: { tilt: 0 }, hi: lt < L[1] });
      r.over += col(0, 'Honeycomb: a judge project', 'plain', inA(lt, f(0, .3)), 'file');
      r.over += col(1, '3 rounds: over 90% agreement', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'expert critiques as examples', 'mint', inA(lt, f(1, .35)));
      r.over += col(4, 'agreement: up 15% to 20%', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    again: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'A new judge model' }, { k: 'form', n: 'A new prompt' }, { k: 'ledger', n: 'New traffic', o: { rows: 5 }, hi: true });
      r.over += col(0, 'any change: calibrate again', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'an old score: an old judge', 'sand', inA(lt, f(0, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Your labels' }, { k: 'model', n: 'LLM judge', hi: true }, { k: 'table', n: 'Test, once', o: { rows: 3, cols: 2 } });
      r.over += col(0, 'two rates, not one', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'tune on dev', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(2, 'touch test once', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(4, 'next: correct the fail rate', 'plain', inA(lt, f(1, .4)));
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
