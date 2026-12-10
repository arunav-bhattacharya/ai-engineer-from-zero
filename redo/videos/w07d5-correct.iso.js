/* House 3D frames for "Correct the fail rate of the judge" (w07d5-correct).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of LLM as judge: the LLM judge as a model, answers in a ledger, verdicts as forms. Counts and rates are Odds bars (the lesson's own worked numbers). Alert fatigue reuses the fraud team: a person under a pile of flags. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The raw fail rate is off', hundred: '22 fails, not 20', formula: 'Undo it', backwards: 'Run it backwards', coin: 'Beat a coin flip', judgy: 'judgy', rare: 'Rare failures', fatigue: 'Alert fatigue', moral: 'The moral' };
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
  // ax 'U' for the falling series (observed then true); the others keep the V row.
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
      var r = trio(lt, { k: 'ledger', n: 'Answers', o: { rows: 6 } }, { k: 'model', n: 'LLM judge', hi: true }, { k: 'form', n: 'Its fails', tone: 'danger' });
      r.over += col(0, 'a good judge still errs', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'its raw fail rate is off', 'sand', inA(lt, f(0, .7)));
      r.over += col(3, 'real fails that it catches', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'good answers failed by mistake', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    hundred: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .25) ? 0 : lt < f(1, .55) ? 1 : lt < f(1, .8) ? 2 : 3;
      var B = [{ label: 'caught', p: .18, t: '18' }, { label: 'false fails', p: .04, t: '4' }, { label: 'reported', p: .22, t: '22' }];
      var r = bars(lt, { n: '100 answers', rows: 5 }, B.slice(0, n), n ? 'fails, of 100 answers' : '', n === 3);
      r.over += col(0, '20 real fails', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'TPR 90%, TNR 95%', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'catches 18 of 20', 'mint', inA(lt, f(1, .25)));
      r.over += col(4, '5% of 80 good: 4', 'danger', inA(lt, f(1, .55)));
      r.over += col(5, 'reports 22, not 20', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    formula: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Observed: 22%' }, { k: 'tool', n: 'The correction', icon: 'file', hi: true }, { k: 'form', n: 'True fail rate', tone: 'mint', hi: lt >= L[1] });
      r.over += col(0, 'you know both rates', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'top: observed + TNR − 1', 'violet', inA(lt, f(0, .75)));
      r.over += col(2, 'bottom: TPR + TNR − 1', 'violet', inA(lt, f(1, .35)));
      r.over += col(3, 'top ÷ bottom: the true rate', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    backwards: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .75) ? 0 : 2;
      var B = [{ label: 'observed', p: .22, t: '22%' }, { label: 'true', p: .2, t: '20%' }];
      var r = bars(lt, { n: 'The correction', rows: 4, icon: 'file' }, B.slice(0, n), n ? 'fail rate' : '', n === 2, 'U');
      r.over += col(0, 'top: 0.22 + 0.95 − 1', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'top = 0.17', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'bottom: 0.90 + 0.95 − 1', 'violet', inA(lt, f(1, .1)));
      r.over += col(4, 'bottom = 0.85', 'plain', inA(lt, f(1, .3)));
      r.over += col(5, '0.17 ÷ 0.85 = 20%', 'mint', inA(lt, f(1, .75)), 'check');
      return r;
    },

    coin: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'LLM judge' }, { k: 'dice', n: 'A coin flip', o: { value: 2 }, hi: lt >= L[1] }, { k: 'scales', n: 'TPR + TNR > 1', o: { tilt: -1 }, hi: lt < L[1] });
      r.over += col(0, 'the bottom: above 0', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'TPR + TNR must top 1', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'the judge beats a coin flip', 'mint', inA(lt, f(1, .5)), 'check');
      return r;
    },

    judgy: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Your labels' }, { k: 'tool', n: 'judgy', icon: 'file', hi: true }, { k: 'scales', n: 'A range', o: { tilt: 0 } });
      r.over += col(0, 'Shreya Shankar: judgy', 'plain', inA(lt, f(0, .3)), 'file');
      r.over += col(1, 'same formula, pass positive', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'a bootstrap interval', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'redo on random resamples', 'plain', inA(lt, f(1, .7)));
      return r;
    },

    rare: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .8) ? 0 : lt < f(1, .4) ? 1 : 2;
      var B = [{ label: 'real flags', p: .18, t: '18' }, { label: 'false flags', p: .49, t: '49' }];
      var r = bars(lt, { n: '1,000 answers', rows: 5 }, B.slice(0, n), n ? 'flags, of 67' : '', n === 2);
      r.over += col(0, '20 real fails in 1,000', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'caught: 18', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, '5% of 980 good: 49', 'danger', inA(lt, f(1, .4)));
      r.over += col(4, 'about 1 flag in 4 is real', 'sand', inA(lt, f(1, .8)));
      return r;
    },

    fatigue: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'model', n: map ? 'The judge' : 'A fraud model' }, { k: 'ledger', n: map ? 'Judge flags: 67' : 'Alerts: 67', o: { rows: 6 }, tone: 'danger', hi: true }, { k: 'person', n: 'One reader', icon: 'user' });
      r.over += col(0, 'alert fatigue', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'read all 67 flags', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'most: false alarms', 'danger', inA(lt, f(0, .85)));
      r.over += col(4, 'a judge flag: an alert', 'violet', inA(lt, f(1, .25)));
      r.over += col(5, 'rare fails: real ones buried', 'sand', inA(lt, f(1, .75)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Observed rate' }, { k: 'tool', n: 'The correction', hi: true }, { k: 'form', n: 'True rate', tone: 'mint' });
      r.over += col(0, 'correct with TPR and TNR', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'check: beats a coin flip', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'rare fails: many false alarms', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'next: compare two answers', 'plain', inA(lt, f(1, .4)));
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
