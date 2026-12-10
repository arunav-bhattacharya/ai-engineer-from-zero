/* House 3D frames for "Evals: how you know it works" (w00-evals).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso.
   The change: You -U(7)-> your app -V(29)-> the model.
   The gut-feel ship: your app -V(10)-> one customer, -U(10)-> another; an hourglass (apart) for the weeks nobody notices.
   The test: a table of inputs -V(13)-> your AI feature -V(12)-> grading logic (a gate).
   Trials: a task -V(9)-> three dice (three trials) 4 cells apart; two gauges for pass@3 and pass^3.
   Error analysis: traces -V(10)-> a close read -U(9)-> failure types (trays) -V(9)-> a check (a gate).
   Graders, in a zigzag: answers -V(9)-> a code check -U(9)-> an LLM judge -V(9)-> a human reviewer.
   Swiss cheese: four slices as an exploded Stack, holes drawn on their top faces; a failure drops through. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', gut: 'Ship by gut feel', unit: 'A test for answers that vary', trials: 'Tasks and trials',
    read: 'Read first', grade: 'Pick a grader', layers: 'Swiss cheese', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -152 : -184), text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: from === 'bot' ? 'tl' : 'bl', max: 150 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  var during = function (lt, a, b) { return inA(lt, a) * (b == null ? 1 : outA(lt, b)); };
  var at = function (L, k, f) { return L[k] + (L[k + 1] - L[k]) * f; };
  var RX = 262, RY = [-14, 20, 54, 88], LX = -262, TOPY = [-104, -72, -40];

  var C = { you: G.person(-308, 42), app: G.app(-210, 91), llm: G.model(196, -112) };
  var YOU_SAY = { x: -292, y: -30 }, BOT_SAY = { x: 296, y: -150 };
  var U = { app: G.app(-112, 0), c1: G.person(28, -70), c2: G.person(28, 70), wait: G.hourglass(252, 56) };
  var T = { tab: G.table(-238, 91, 5, 3), app: G.app(-56, 0), gate: G.gate(112, -84) };
  var TR = { task: G.docs(-224, 70), d: [G.dice(-98, 7), G.dice(-42, -21), G.dice(14, -49)], g1: G.gauge(126, 63), g2: G.gauge(238, 7) };
  var RUNS = [[1, 1, 0], [1, 1, 1], [0, 1, 1], [1, 0, 1], [1, 1, 1]];
  var E = { log: G.ledger(-252, 28), lens: G.lens(-112, -42), trays: G.trays(14, 21), gate: G.gate(140, -42) };
  var GR = { ans: G.docs(-266, 7), code: G.gate(-140, -56), judge: G.scales(-14, 7), human: G.person(112, -56) };
  var CH = { x: -120, y: -128, hu: 30, hv: 30 };
  var HOLES = [[[4, -14], [-14, 8], [12, 12]], [[4, -14], [16, -6], [-10, -2]], [[-12, 12], [10, 8], [-4, 16]], [[6, -10], [-14, -6], [14, 14]]];

  function chatLine(lt, hi) {
    hi = hi || {}; var k = { ya: D.Connect(C.you, C.app, { variant: 'solid' }), al: D.Connect(C.app, C.llm, { variant: 'solid', heads: 'both' }) };
    var ents = D.Person({ x: C.you.x, y: C.you.y, role: 'engineer', face: 'right', highlight: hi.you }) +
      D.App({ x: C.app.x, y: C.app.y, highlight: hi.app }) + D.Model({ x: C.llm.x, y: C.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm });
    var t = function (key) { return hi[key] ? 'mint' : 'plain'; };
    var over = name(C.you, 'You', 'user', t('you')) + name(C.app, 'Your app', null, t('app')) + name(C.llm, 'The model', null, t('llm'));
    return { k: k, links: k.ya.svg + k.al.svg, ents: ents, over: over };
  }
  function trip(p, lt, t0) {
    return ride(p.k.ya.pts, lt, t0, .8, 'req') + ride(p.k.al.pts, lt, t0 + .8, 1, 'msg') + ride(p.k.al.pts, lt, t0 + 1.9, 1, 'back', true);
  }
  // the test line: inputs -> your AI feature -> grading logic. o: rows, status, gate, hiTab, hiApp, hiGate
  function testLine(lt, o) {
    var k = { ta: D.Connect(T.tab, T.app, { variant: 'solid' }), ag: D.Connect(T.app, T.gate, { variant: 'solid' }) };
    var ents = D.Table({ x: T.tab.x, y: T.tab.y, rows: o.rows, cols: 3, status: o.status, highlight: o.hiTab }) + D.App({ x: T.app.x, y: T.app.y, highlight: o.hiApp }) +
      D.Gate({ x: T.gate.x, y: T.gate.y, state: o.gate || 'open', highlight: o.hiGate });
    var t = function (on) { return on ? 'mint' : 'plain'; };
    var over = name(T.tab, o.tabName || 'Test inputs', null, t(o.hiTab)) + name(T.app, 'Your AI feature', null, t(o.hiApp)) + name(T.gate, o.gateName || 'Grading logic', null, t(o.hiGate));
    return { k: k, links: k.ta.svg + k.ag.svg, ents: ents, over: over };
  }
  function hole(sx, sy, u, v) { var x = sx + u + v, y = sy + (u - v) / 2; return '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="6.5" ry="3.3" fill="#6b5a35" fill-opacity=".55" stroke="#3b3326" stroke-width=".8"/>'; }

  var S = {
    ask: function (lt, L) {
      var p = chatLine(lt, { you: lt < L[1], app: lt >= L[1] && lt < L[2], llm: lt >= L[2] }), over = p.over;
      over += pill(-150, -112, 'prompt v2: fixes one bad answer', 'violet', inA(lt, L[0] + .2));
      over += chat(YOU_SAY.x, YOU_SAY.y, 'Question 1', 'person', during(lt, L[1], at(L, 1, .5)));
      over += chat(YOU_SAY.x, YOU_SAY.y, 'Question 2', 'person', inA(lt, at(L, 1, .5)));
      over += chat(BOT_SAY.x, BOT_SAY.y, 'Better.', 'bot', during(lt, L[1] + 1.8, at(L, 1, .5)), { verdict: 'right' });
      over += chat(BOT_SAY.x, BOT_SAY.y, 'Better.', 'bot', inA(lt, at(L, 1, .5) + 1.8), { verdict: 'right' });
      over += pill(RX, RY[1], 'two questions: it looks better', 'mint', inA(lt, at(L, 1, .5) + 2));
      over += rail('Do you ship?', 'ink', inA(lt, L[2]), 2);
      var pk = trip(p, lt, L[0] + .4) + trip(p, lt, L[1]) + trip(p, lt, at(L, 1, .5));
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    gut: function (lt, L) {
      var broke = lt >= L[1];
      var k = { a1: D.Connect(U.app, U.c1, { variant: 'solid' }), a2: D.Connect(U.app, U.c2, { variant: 'solid' }) };
      var ents = D.App({ x: U.app.x, y: U.app.y, highlight: lt < L[1] }) + D.Person({ x: U.c1.x, y: U.c1.y, role: 'customer', face: 'left' }) +
        D.Person({ x: U.c2.x, y: U.c2.y, role: 'customer', face: 'left', highlight: broke && lt < L[2] }) +
        fade(D.Hourglass({ x: U.wait.x, y: U.wait.y, fill: cl((lt - L[1] - .5) / 2.5), highlight: broke && lt < L[2] }), inA(lt, L[1] + .5));
      var over = name(U.app, 'Your app, shipped', null, lt < L[1] ? 'mint' : 'plain') + name(U.c1, 'A user') + name(U.c2, 'Another user', null, broke && lt < L[2] ? 'danger' : 'plain') +
        fade(name(U.wait, 'Weeks go by', null, 'sand'), inA(lt, L[1] + .5));
      ['1 · change a prompt', '2 · try two questions', '3 · ship'].forEach(function (s, i) { over += pill(LX, TOPY[i], s, 'sand', inA(lt, at(L, 0, .2 + .25 * i))); });
      over += chat(U.c1.x + 16, U.c1.y - 62, 'Works.', 'bot', inA(lt, at(L, 0, .9)), { verdict: 'right' });
      over += chat(U.c2.x + 54, U.c2.y - 40, 'This worked before!', 'person', inA(lt, L[1] + .3));
      over += pill(U.wait.x, U.wait.y + 100, 'nobody notices', 'danger', inA(lt, L[1] + 2));
      over += rail('a regression: fixes one thing, quietly breaks another', 'ink', inA(lt, L[2]), 0);
      over += rail('The wish: catch it before your users do.', 'mint', inA(lt, L[3]), 2);
      var pk = loop(k.a1.pts, lt, L[0] + 2, 1e9, 1.1, 'msg') + loop(k.a2.pts, lt, L[0] + 2.4, 1e9, 1.1, broke ? 'poison' : 'msg');
      return { links: k.a1.svg + k.a2.svg, ents: ents, packets: pk, over: over };
    },
    unit: function (lt, L) {
      var vary = lt >= L[1] && lt < L[2], many = lt >= L[2];
      var p = testLine(lt, { rows: many ? 5 : 1, status: many ? (lt >= L[2] + 1.5 ? ['ok', 'ok', 'bad', 'ok', 'ok'] : null) : null, gate: vary ? 'closed' : 'open',
        hiTab: lt < L[1] || (many && lt < L[2] + 1.5), hiApp: vary, hiGate: (many && lt >= L[2] + 1.5 && lt < L[3]), tabName: many ? 'Realistic inputs' : 'One input',
        gateName: many ? 'Grading logic: a score each' : 'Expect one exact string' }), over = p.over;
      over += rail('start with what you know: a unit test', 'sand', inA(lt, L[0]), 0);
      var texts = ['We waived the fee.', 'The fee is waived.', 'Your fee is waived.'], j = Math.floor(Math.max(0, lt - L[1] - .3) / 1.2) % 3;
      if (vary) over += chat(T.app.x + 16, T.app.y - 64, texts[j], 'bot', inA(lt, L[1] + .3));
      over += pill(RX, RY[1], 'outputs vary: one exact string fails', 'danger', during(lt, L[1] + 1, L[2]));
      over += pill(RX, RY[2], 'a set of inputs, a score for each', 'mint', inA(lt, L[2] + .4));
      over += rail('An eval: a test for answers that vary.', 'mint', inA(lt, L[3]), 2);
      var pk = loop(p.k.ta.pts, lt, L[0] + .4, 1e9, 1, 'req') + loop(p.k.ag.pts, lt, L[0] + 1.2, 1e9, 1, vary ? 'poison' : 'msg');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    trials: function (lt, L) {
      var link = D.Connect(TR.task, TR.d[0], { variant: 'solid' });
      var r = lt < L[1] + .4 ? -1 : Math.min(RUNS.length - 1, Math.floor((lt - L[1] - .4) / 1.3)), res = r < 0 ? null : RUNS[r], reveal = lt >= L[3];
      var ents = D.Docs({ x: TR.task.x, y: TR.task.y, count: 1, highlight: lt < L[1] }) +
        TR.d.map(function (d, i) { return fade(D.Dice({ x: d.x, y: d.y, value: res ? [5, 3, 6, 2, 4][(r + i) % 5] : 1, highlight: res && lt < L[2] }), inA(lt, i ? L[1] + .1 * i : L[0] + 2)); }).join('') +
        fade(D.Gauge({ x: TR.g1.x, y: TR.g1.y, value: .98, highlight: reveal && lt < L[4] }), inA(lt, L[3])) +
        fade(D.Gauge({ x: TR.g2.x, y: TR.g2.y, value: .42, highlight: lt >= L[4] }), inA(lt, at(L, 3, .5)));
      var over = name(TR.task, 'A task: input + what success means', 'file', lt < L[1] ? 'mint' : 'plain') +
        fade(pill(TR.d[0].x + 40, TR.d[0].y + 42, 'a trial: one attempt', 'plain', 1), inA(lt, L[0] + 2));
      if (res && lt < L[3]) TR.d.forEach(function (d, i) { over += pill(d.x, d.y - 44, res[i] ? 'pass' : 'fail', res[i] ? 'mint' : 'danger', 1); });
      if (res && lt < L[3]) over += pill(-150, -112, 'run ' + (r + 1), 'violet', 1);
      over += pill(RX, TOPY[0], 'each trial passes 75% of the time', 'sand', inA(lt, L[1]));
      over += rail('How often do all three pass?', 'ink', during(lt, L[2], L[3]), 2);
      over += fade(name(TR.g1, 'at least once ≈ 98% · pass@3', null, reveal && lt < L[4] ? 'mint' : 'plain'), inA(lt, L[3]));
      over += fade(name(TR.g2, 'all three ≈ 42% · pass^3', null, lt >= L[4] ? 'danger' : 'plain'), inA(lt, at(L, 3, .5)));
      over += rail('Needed every time? The all-three number counts.', 'mint', inA(lt, L[4]), 2);
      var pk = lt >= L[1] && lt < L[3] ? loop(link.pts, lt, L[1] + .2, L[3], .9, 'req') : '';
      return { links: link.svg, ents: ents, packets: pk, over: over };
    },
    read: function (lt, L) {
      var k = { ll: D.Connect(E.log, E.lens, { variant: 'solid' }), lt: D.Connect(E.lens, E.trays, { variant: 'solid' }), tg: D.Connect(E.trays, E.gate, { variant: 'solid' }) };
      var group = lt >= L[2], fix = lt >= L[3], g = cl((lt - L[2]) / 3);
      var ents = D.Ledger({ x: E.log.x, y: E.log.y, rows: 9, highlight: lt < L[2] }) + D.Lens({ x: E.lens.x, y: E.lens.y, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Trays({ x: E.trays.x, y: E.trays.y, bins: [{ n: Math.round(4 * g), hit: fix }, { n: Math.round(2 * g) }, { n: Math.round(1 * g) }], highlight: group && !fix }), inA(lt, L[2])) +
        fade(D.Gate({ x: E.gate.x, y: E.gate.y, state: 'closed', highlight: fix }), inA(lt, at(L, 3, .4)));
      var over = name(E.log, 'Real traces', null, lt < L[2] ? 'mint' : 'plain') + name(E.lens, 'Read each one', null, lt >= L[1] && lt < L[2] ? 'mint' : 'plain') +
        fade(name(E.trays, 'Failure types', null, group && !fix ? 'mint' : 'plain'), inA(lt, L[2])) + fade(name(E.gate, 'A check for each type', null, fix ? 'mint' : 'plain'), inA(lt, at(L, 3, .4)));
      over += rail('read outputs first', 'sand', inA(lt, L[0]), 0);
      over += rail('this step: error analysis', 'violet', inA(lt, at(L, 0, .55)), 1);
      over += pill(RX, RY[1], '30+ real traces; note each failure', 'violet', during(lt, L[1], at(L, 3, .3)));
      over += pill(RX, RY[2], '“wrong doc found”', 'sand', during(lt, L[2] + .8, at(L, 3, .3)));
      over += pill(RX, RY[3], '“ignored the rule”', 'sand', during(lt, L[2] + 1.6, at(L, 3, .3)));
      over += rail('Fix the biggest group first; then it cannot come back unseen.', 'mint', inA(lt, L[3]), 2);
      var pk = loop(k.ll.pts, lt, L[1], L[3], 1, 'req') + (group ? loop(k.lt.pts, lt, L[2], L[3], 1, 'msg') : '') + (lt >= at(L, 3, .4) ? loop(k.tg.pts, lt, at(L, 3, .4) + .3, 1e9, 1, 'msg') : '');
      return { links: k.ll.svg + (group ? k.lt.svg : '') + (lt >= at(L, 3, .4) ? k.tg.svg : ''), ents: ents, packets: pk, over: over };
    },
    grade: function (lt, L) {
      var k = { ac: D.Connect(GR.ans, GR.code, { variant: 'solid' }), cj: D.Connect(GR.code, GR.judge, { variant: 'solid' }), jh: D.Connect(GR.judge, GR.human, { variant: 'solid' }) };
      var hc = lt >= L[1] && lt < L[2], hj = lt >= L[2] && lt < L[3], hh = lt >= L[3] && lt < L[4];
      var ents = D.Docs({ x: GR.ans.x, y: GR.ans.y, count: 9, highlight: lt < L[1] }) + D.Gate({ x: GR.code.x, y: GR.code.y, state: 'open', highlight: hc }) +
        D.Scales({ x: GR.judge.x, y: GR.judge.y, tilt: hj ? 1 : 0, left: 'green', right: 'orange', highlight: hj }) + D.Person({ x: GR.human.x, y: GR.human.y, role: 'staff', face: 'left', highlight: hh });
      var t = function (on) { return on ? 'mint' : 'plain'; };
      var over = name(GR.ans, 'Answers', 'file', t(lt < L[1])) + name(GR.code, 'Code check', null, t(hc)) + name(GR.judge, 'LLM judge', null, t(hj)) + name(GR.human, 'Human review', 'user', t(hh));
      over += rail('each check needs a grader', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[2], 'is it valid JSON? a simple rule', 'mint', during(lt, L[1], L[2]));
      over += pill(RX, RY[2], 'a second model, your criteria', 'violet', during(lt, L[2], L[3]));
      over += pill(RX, RY[3], 'check it: answers that people labeled', 'sand', during(lt, at(L, 2, .55), L[3]));
      over += pill(RX, RY[2], 'slow; you learn the most', 'sand', during(lt, L[3], L[4]));
      over += rail('Grade pass or fail, not 1 to 5.', 'mint', inA(lt, L[4]), 2);
      var pk = loop(k.ac.pts, lt, L[0] + .4, 1e9, 1, 'msg') + (lt >= L[2] ? loop(k.cj.pts, lt, L[2], 1e9, 1, 'msg') : '') + (lt >= L[3] ? loop(k.jh.pts, lt, L[3], 1e9, 1, 'msg') : '');
      return { links: k.ac.svg + k.cj.svg + k.jh.svg, ents: ents, packets: pk, over: over };
    },
    layers: function (lt, L) {
      var all = lt >= L[1], mapped = lt >= L[2];
      var NAMES = ['Code checks', 'LLM judges', 'Human review', 'Production monitoring'];
      var n = all ? 4 : 1, layers = [];
      for (var i = 0; i < n; i++) layers.push({ name: mapped ? NAMES[i] : 'a slice', mat: 'yellow', tone: mapped ? 'violet' : 'plain' });
      var o = { x: CH.x, y: CH.y, hu: CH.hu, hv: CH.hv, explode: true, layers: layers, hot: null };
      var ents = D.Stack(o), gap = CH.hu + CH.hv + 12, step = 10 + gap, holes = '';
      for (var j = 0; j < n; j++) HOLES[j].forEach(function (h) { holes += hole(CH.x, CH.y + j * step, h[0], h[1]); });
      // a failure drops through the holes at (4, -14): through slice 1 and slice 2, caught by slice 3
      var hx = CH.x + 4 - 14, t0 = all ? L[1] + .6 : L[0] + 1.4, stopJ = all ? 2 : 3, y0 = CH.y - 70, y1 = CH.y + stopJ * step + (all ? -2 : 60);
      var f = cl((lt - t0) / (all ? 2.4 : 1.8)), pk = lt >= t0 ? K({ x: hx, y: y0 + (y1 - y0) * ease(f), kind: 'poison' }) : '';
      var over = holes + rail('no single check catches everything', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], one(lt, L) ? 'one slice: a failure slips through' : 'stacked slices cover the gaps', one(lt, L) ? 'danger' : 'mint', inA(lt, L[0] + 2.2));
      over += rail('Do not chase a 100% pass rate.', 'ink', inA(lt, L[3]), 2);
      return { links: '', ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var p = testLine(lt, { rows: 5, status: lt >= L[0] + 1.5 ? ['ok', 'ok', 'ok', 'ok', 'ok'] : null, hiTab: lt < L[1], hiGate: lt >= L[0] + 1.5 && lt < L[1], hiApp: lt >= L[1] && lt < L[2], tabName: 'The eval set' }), over = p.over;
      over += rail('back to the prompt change', 'ink', during(lt, L[0], L[3]), 0);
      over += rail('next: agents, the model asks and your code acts', 'sand', inA(lt, L[3]), 0);
      over += pill(RX, RY[1], 'run the eval set: nothing else broke', 'mint', inA(lt, L[0] + 2));
      over += pill(RX, RY[2], 'on every change: prompt · model · retrieval', 'violet', inA(lt, L[1]));
      over += pill(RX, RY[3], 'like CI on every commit', 'sand', inA(lt, at(L, 1, .6)));
      over += rail('Read first. Then measure every change.', 'mint', inA(lt, L[2]), 2);
      var pk = loop(p.k.ta.pts, lt, L[0] + .3, 1e9, 1, 'req') + loop(p.k.ag.pts, lt, L[0] + 1.1, 1e9, 1, 'msg');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    }
  };
  function one(lt, L) { return lt < L[1]; }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    L.push(s.end - s.start);
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big'); if (big) big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
