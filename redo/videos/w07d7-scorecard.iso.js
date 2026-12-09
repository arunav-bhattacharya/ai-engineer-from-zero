/* House 3D frames for "Read the scorecard, and run it in CI" (w07d7-scorecard).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Build: eval suite: the scorecard as a ledger, the runner as a tool, the gate (Gate: 80%), the test set as a table, the regression pack. CI layers stack as a trio of tables and tools; the Mac and the runner are two apps. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Not the big number', order: 'Read from the top', bottom: 'The last lines', typos: 'Test-set fixes first', advisory: 'The judge advises', layers: 'Layer by layer', local: 'Your Mac first', nightly: 'The nightly run', pack: 'Never lower the gate', raise: 'Raise it instead', moral: 'The moral' };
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
      var r = trio(lt, { k: 'tool', n: 'Runner' }, { k: 'ledger', n: 'Scorecard: 40 lines', o: { rows: 6 }, hi: lt >= L[1] }, { k: 'podium', n: 'The big number', hi: lt < L[1] });
      r.over += col(0, 'your eye goes to the bottom', 'sand', inA(lt, f(0, .7)));
      r.over += col(2, 'big number: something moved', 'plain', inA(lt, f(1, .4)));
      r.over += col(3, 'lines above: what, and why', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Runner' }, { k: 'ledger', n: 'Scorecard', o: { rows: 6 }, hi: true }, { k: 'lens', n: 'You read, top down' });
      r.over += col(0, '1. FAIL lines + reasons', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, '2. a rate for each check', 'violet', inA(lt, f(0, .75)));
      r.over += col(2, '3. a rate for each tag', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'weak spot: multi-chunk', 'plain', inA(lt, f(1, .45)));
      r.over += col(4, '4. FLIP lines: since last run', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    bottom: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Runner' }, { k: 'ledger', n: 'Scorecard', o: { rows: 6 }, hi: true }, { k: 'gate', n: 'BLOCKED?', o: { state: 'closed' }, hi: lt >= L[1] });
      r.over += col(0, '5. judge: raw fail rate', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'calibrated: corrected rate', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, '6. pass rate ± margin', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'last: any BLOCKED reason', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    typos: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < f(1, .45) ? 0 : 1;
      var r = trio(lt, { k: 'table', n: 'Test set: a typo', o: { rows: 3, cols: 2 }, tone: 'danger', hi: k === 0 }, { k: 'docs', n: 'Docs open' }, { k: 'app', n: 'Bot fix: apart', hi: k === 1 });
      r.over += col(0, 'some fails: the test set', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'a fact typed unlike the doc', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'fix those first, commit alone', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(4, 'bot fixes: their own commit', 'mint', inA(lt, f(1, .65)), 'check');
      r.over += col(5, 'each change: before, after', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    advisory: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Judge: advisory', hi: true }, { k: 'ledger', n: 'Scorecard', o: { rows: 5 } }, { k: 'gate', n: 'Build: not its call', o: { state: 'open' } });
      r.over += col(0, 'shown on the scorecard', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'never fails the build', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'until TPR, TNR pass 90%', 'mint', inA(lt, f(0, .85)));
      return r;
    },

    layers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < f(0, .45) ? 0 : lt < L[1] ? 1 : 2;
      var r = trio(lt, { k: 'tool', n: 'Unit tests: checks', hi: k === 0 }, { k: 'tool', n: 'Lint: broken cases', hi: k === 1 }, { k: 'app', n: 'Integration: real bot', hi: k === 2 });
      r.over += col(0, 'next to your backend tests', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'unit: the checks, no model', 'violet', inA(lt, f(0, .45)));
      r.over += col(2, 'lint: broken cases', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'integration: a local model', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'regression: the test set', 'violet', inA(lt, f(1, .65)));
      r.over += col(5, 'must-pass tags block', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    local: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your Mac', hi: true }, { k: 'tool', n: 'ci_local.sh', icon: 'file' }, { k: 'app', n: 'GitHub runner' });
      r.over += col(0, 'run it before you push', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'same steps, same order', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'stops at the first failure', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, 'Ollama on your Mac: GPU', 'mint', inA(lt, f(1, .45)));
      r.over += col(5, 'a standard runner: no GPU', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    nightly: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Every pull request' }, { k: 'stopwatch', n: 'Nightly', o: { value: .5 }, hi: true }, { k: 'model', n: 'Claude judge' });
      r.over += col(0, 'pull requests: the free parts', 'mint', inA(lt, f(0, .3)));
      r.over += col(1, 'nightly: 3 trials + judge', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, '18 judge calls a night', 'plain', inA(lt, f(1, .35)));
      r.over += col(4, 'usually under 5 cents', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    pack: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'table', n: map ? 'A red build' : 'A failed release', o: { rows: 3, cols: 2 }, tone: 'danger' }, { k: 'gate', n: map ? 'MIN_PASS: 0.8' : 'The pass mark', o: { state: 'closed' }, hi: true }, { k: 'tool', n: map ? 'Fix the bot' : 'Fix the code' });
      r.over += col(0, 'nobody edits the pass mark', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'fix the code, or prove a test', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'pass mark: MIN_PASS', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'tempting: MIN_PASS = 0.70', 'danger', inA(lt, f(1, .5)));
      r.over += col(5, 'never lower the gate', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    raise: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'A better bot' }, { k: 'gate', n: 'MIN_PASS: up', o: { state: 'closed' }, hi: true }, { k: 'table', n: 'A case per bug', o: { rows: 4, cols: 2 } });
      r.over += col(0, 'raise MIN_PASS over time', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'new bug: a new case', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'in the pull request of the fix', 'plain', inA(lt, f(0, .9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Scorecard', o: { rows: 6 }, hi: true }, { k: 'app', n: 'Mac and CI' }, { k: 'gate', n: 'Gate: never lower', o: { state: 'closed' } });
      r.over += col(0, 'read from the top', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'test-set fixes: apart', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'same steps: Mac and CI', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'next: a grid of settings', 'plain', inA(lt, f(1, .4)));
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
