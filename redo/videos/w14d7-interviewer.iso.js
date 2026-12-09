/* House 3D frames for "Practice with an AI interviewer" (w14d7-interviewer).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The cast: you -U-> a model as the interviewer -V-> six scores; a gate for the live round. A driving test, practice first: you -U-> the simulator -V-> the same sheet. A vague line -U-> the model grader -V-> the evals score. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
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
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins],
    // Backends, deploys, budgets and secrets.
    server: [function (x, y) { return G.server(x, y); }, D.Server], container: [G.container, D.Container], gauge: [G.gauge, D.Gauge],
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], mic: [G.mic, D.Mic], block: [function (x, y, o) { return G.box(x, y, o.a || 44, o.t || 30); }, function (a) { a.a = a.a || 44; a.t = a.t || 30; a.icon = false; return D.Block(a); }], car: [function (x, y) { return G.box(x, y, 44, 26); }, function (a) { a.a = 44; a.t = 26; a.icon = false; a.label = a.label || 'car'; return D.Block(a); }], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { ask: 'Trust that score?', rules: 'The rules', round: 'One practice round', cost: 'Free or sharper', sim: 'A driving simulator', vague: 'One vague line', name: 'Name it', guard: 'Help and harm', moral: 'The moral' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You', o: { role: 'engineer', face: 'right' } }, { k: 'model', n: 'Model as interviewer', hi: true }, { k: 'form', n: 'Scores: 3, 3, 3', dx: 20 });
      r.over += col(0, 'nobody free tonight', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'a model plays the interviewer', 'sand', inA(lt, f(0, .85)));
      r.over += col(2, '3 of 4 on every axis', 'sand', inA(lt, f(1, .6)));
      r.over += col(3, 'trust that score?', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You', o: { role: 'engineer', face: 'right' } }, { k: 'model', n: 'Claude', hi: lt < L[1] }, { k: 'gate', n: 'Live round', o: { state: 'closed' }, tone: 'danger', hi: lt >= L[1] });
      r.over += col(0, 'practice: encouraged', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(1, 'live round: no AI', 'danger', inA(lt, f(1, .3)));
      r.over += col(2, 'unless the company says so', 'plain', inA(lt, f(1, .55)));
      r.over += col(3, 'keep the two apart', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    round: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You', o: { role: 'engineer', face: 'right' } }, { k: 'model', n: 'Interviewer', hi: lt < L[2] }, { k: 'form', n: 'Six axes', hi: lt >= L[2] });
      r.over += col(0, 'a prompt, then your answer', 'plain', inA(lt, f(0, .6)));
      r.over += col(1, 'one follow-up at a time', 'plain', inA(lt, f(1, .2)));
      r.over += col(2, 'numbers, failures, evals, cost', 'sand', inA(lt, f(1, .75)));
      r.over += col(3, '"done": six scores + evidence', 'mint', inA(lt, f(2, .35)));
      r.over += col(4, 'logged: your weakest axis', 'violet', inA(lt, f(2, .8)));
      return r;
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your Mac' }, { k: 'model', n: 'Claude Haiku 5.5', hi: true }, { k: 'coins', n: 'Under a cent', o: { stacks: [1, 2] } });
      r.over += col(0, 'local model: free', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'Haiku: sharper, under a cent', 'plain', inA(lt, f(0, .8)));
      r.over += col(2, 'thinking counts to max_tokens', 'sand', inA(lt, f(1, .35)));
      r.over += col(3, 'max_tokens: 4,096', 'violet', inA(lt, f(1, .7)));
      r.over += col(4, 'the scores arrive whole', 'mint', inA(lt, f(1, .92)), 'check');
      return r;
    },

    sim: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: 'You', o: { role: 'student', face: 'right' } }, { k: 'block', n: map ? 'Simulator = model' : 'Simulator', o: { label: 'sim' }, tone: map ? 'violet' : 'plain', hi: true }, { k: 'form', n: map ? 'Sheet = six scores' : 'The same sheet', tone: map ? 'violet' : 'plain', dx: 30 });
      r.over += rail('A driving test, practice first', 'ink', inA(lt, .3));
      r.over += col(0, 'it plays the examiner', 'plain', inA(lt, f(0, .75)));
      r.over += col(1, 'examiner = interviewer', 'violet', inA(lt, f(1, .6)));
      r.over += col(2, 'on the day: no simulator', 'sand', inA(lt, f(1, .9)));
      r.over += col(3, 'a grader with biases', 'danger', inA(lt, f(2, .55)));
      r.over += col(4, 'two runs, two scores', 'danger', inA(lt, f(2, .85)));
      return r;
    },

    vague: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, real = lt >= L[2];
      var r = trio(lt, { k: 'docs', n: 'A vague line' }, { k: 'scales', n: 'Model grader', hi: !real }, { k: 'form', n: real ? 'Evals: 1' : (lt >= L[1] ? 'Evals: 3' : 'Evals: ?'), tone: real ? 'mint' : (lt >= L[1] ? 'danger' : 'plain'), hi: real });
      r.over += col(0, '"we add guardrails, watch latency"', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'Make a guess', 'sand', win(lt, f(0, .75), L[1]));
      r.over += col(1, 'known bias: passes vague answers', 'danger', inA(lt, f(1, .4)));
      r.over += col(2, 'the evidence: no eval plan', 'sand', inA(lt, f(2, .5)));
      r.over += col(3, 'the real score: 1', 'mint', inA(lt, f(2, .85)), 'check');
      return r;
    },

    name: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You', o: { role: 'engineer', face: 'right' } }, { k: 'model', n: 'Sparring partner', hi: true }, { k: 'form', n: 'Check each score', dx: 30 });
      r.over += col(0, 'a sparring partner', 'mint', inA(lt, f(0, .2)));
      r.over += col(1, 'never the judge', 'sand', inA(lt, f(0, .4)));
      r.over += col(2, 'real follow-ups', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'score vs evidence', 'mint', inA(lt, f(0, .9)), 'check');
      return r;
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You', o: { role: 'engineer', face: 'right' } }, { k: 'model', n: 'AI interviewer', hi: lt < L[1] }, { k: 'gate', n: 'Live round', o: { state: 'closed' }, tone: 'danger', hi: lt >= L[1] && lt < L[2] });
      r.over += col(0, 'helps: nobody free', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(1, 'helps: follow-ups on weak spots', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(2, 'hurts: numbers over evidence', 'danger', inA(lt, f(1, .45)));
      r.over += col(3, 'hurts: in a live round', 'danger', inA(lt, f(1, .85)));
      r.over += col(4, 'believe it with its evidence', 'sand', inA(lt, f(2, .7)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'block', n: 'Simulator', o: { label: 'sim' } }, { k: 'person', n: 'You', o: { role: 'student', face: 'right' }, hi: true }, { k: 'form', n: 'Every score + evidence', tone: 'mint', dx: 36 });
      r.over += col(0, 'practice in the simulator', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'drive alone on the day', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'the weakest axis, many mocks', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'the helper, evals, failure log', 'plain', inA(lt, f(1, .6)));
      r.over += col(4, 'book the next mock', 'sand', inA(lt, f(2, .4)));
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
