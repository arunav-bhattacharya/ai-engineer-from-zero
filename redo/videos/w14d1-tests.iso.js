/* House 3D frames for "What each round tests, and how the team decides" (w14d1-tests).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The loop is the one from w14d1-loop: candidate -V-> screen -U-> take-home -V-> live coding -U-> system design -V-> deep dive
   -U-> values -(-V)-> debrief. The release pipeline: build -U-> tests -V-> review -U-> deploy. The analogy: a card -V-> card
   check -U-> fraud score -V-> balance -U-> approval, in a zigzag. The votes: a table of votes -U-> the debrief -V-> the hiring
   manager. Sources: Elicit on Latent Space (four skills), Eugene Yan and Jason Liu (votes before the debrief). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'Study the theory?', analogy: 'A check per stage', predict: 'Make a guess', name: 'One round, one vote', guard: 'Where you count', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, gap) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // R: the loop, as in w14d1-loop and on the lesson stage
  var R = { cand: G.person(-336, 28), screen: G.person(-224, -28), take: G.docs(-112, 28), code: G.app(0, -28),
    design: G.server(112, 28), deep: G.lens(224, -28), values: G.person(336, 28), debrief: G.scales(224, 84) };
  var UP = { screen: 1, code: 1, deep: 1 };
  var RN = { cand: 'candidate', screen: 'screen', take: 'take-home', code: 'live coding', design: 'system design', deep: 'deep dive', values: 'values', debrief: 'debrief' };
  var CHAIN = [['cand', 'screen'], ['screen', 'take'], ['take', 'code'], ['code', 'design'], ['design', 'deep'], ['deep', 'values'], ['values', 'debrief']];
  // F: a release pipeline: build -U-> tests -V-> review -U-> deploy
  var F = { build: G.app(-280, -14), tests: G.form(-168, 42), review: G.person(-56, -14), deploy: G.container(56, 42) };
  // B: the theory plan: you -V-> the theory (dashed); you -U-> the coding round -V-> a flaky service
  var B = { cand: G.person(-308, 28), docs: G.docs(-196, -28), code: G.app(-196, 84), svc: G.server(-84, 28) };
  // M: the payment checks: card -V-> card check -U-> fraud score -V-> balance -U-> approval
  var M = { card: G.card(-350, 63), c1: G.form(-238, 7), c2: G.gauge(-126, 63), c3: G.receipt(-14, 7), ok: G.gate(98, 63) };
  // V: the votes: a table of votes -U-> the debrief -V-> the hiring manager
  var V = { tbl: G.table(-224, -28, 5, 2), deb: G.scales(-112, 28), mgr: G.person(0, -28) };

  function rname(k, tone, a) {  // the name of a round of the loop: above a top-row round, below the others
    var o = R[k], y = k === 'debrief' ? o.y + 40 : UP[k] ? o.y - 40 : G.under(o), x = k === 'debrief' ? o.x + 74 : o.x;
    return fade(P({ x: x, y: y, text: RN[k], tone: tone || 'plain' }), a == null ? 1 : a);
  }
  function rtag(k, text, tone, a) {  // a second pill on a round, past its name
    var o = R[k], y = UP[k] ? o.y - 66 : G.under(o) + 26;
    if (k === 'debrief') return fade(P({ x: o.x + 74, y: o.y + 66, text: text, tone: tone }), a);
    return fade(P({ x: o.x, y: y, text: text, tone: tone }), a);
  }
  function theLoop(lt, o) {  // the interview loop; o.hi, o.dim: maps of round keys; o.a: a fade per round key
    o = o || {}; var hi = o.hi || {}, dim = o.dim || {}, a = o.a || {};
    var L = {};
    CHAIN.forEach(function (c) { L[c[0] + c[1]] = D.Connect(R[c[0]], R[c[1]], { variant: dim[c[0]] || dim[c[1]] ? 'dashed' : 'solid' }); });
    var f = function (k) { return a[k] == null ? 1 : a[k]; };
    var ents = fade(D.Person({ x: R.cand.x, y: R.cand.y, role: 'student', face: 'right', highlight: hi.cand, dim: dim.cand }), f('cand')) +
      fade(D.Person({ x: R.screen.x, y: R.screen.y, role: 'person', face: 'left', hold: 'phone', highlight: hi.screen, dim: dim.screen }), f('screen')) +
      fade(D.Docs({ x: R.take.x, y: R.take.y, highlight: hi.take, dim: dim.take }), f('take')) +
      fade(D.App({ x: R.code.x, y: R.code.y, highlight: hi.code, dim: dim.code }), f('code')) +
      fade(D.Server({ x: R.design.x, y: R.design.y, highlight: hi.design, dim: dim.design }), f('design')) +
      fade(D.Lens({ x: R.deep.x, y: R.deep.y, highlight: hi.deep, dim: dim.deep }), f('deep')) +
      fade(D.Person({ x: R.values.x, y: R.values.y, role: 'teacher', face: 'left', highlight: hi.values, dim: dim.values }), f('values')) +
      fade(D.Scales({ x: R.debrief.x, y: R.debrief.y, tilt: o.tilt || 0, highlight: hi.debrief, dim: dim.debrief }), f('debrief'));
    var over = Object.keys(RN).map(function (k) { return dim[k] ? '' : rname(k, hi[k] ? 'mint' : 'plain', f(k)); }).join('');
    var lk = '';
    CHAIN.forEach(function (c) { lk += fade(L[c[0] + c[1]].svg, Math.min(f(c[0]), f(c[1]))); });
    return { L: L, links: lk, ents: ents, over: over };
  }
  var ROUNDS = ['screen', 'take', 'code', 'design', 'deep', 'values'];
  function walk(lt, t0, step) {  // light one round after another, from t0
    var k = Math.floor((lt - t0) / step), h = {}; if (lt >= t0 && k < ROUNDS.length) h[ROUNDS[k]] = true; return h;
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = theLoop(lt, { hi: on(1) && !on(2) ? walk(lt, L[1] + .4, .7) : on(2) ? { debrief: true } : {} });
      var over = c.over + rail('Company B: every AI rule in writing', 'mint', span(lt, .3, L[1]));
      over += rail('What does each round test?', 'ink', inA(lt, L[1] + .3));
      over += rail('Can a great round save a weak one?', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(c.L.candscreen.pts, lt, .6, L[1], 1, 'req', false, .3) + loop(c.L.valuesdebrief.pts, lt, L[2] + .4, 99, 1.2, 'mine', false, .6);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var red = on(2);
      var Lk = { bt: D.Connect(F.build, F.tests, { variant: 'solid' }), tr: D.Connect(F.tests, F.review, { variant: red ? 'cut' : 'solid' }), rd: D.Connect(F.review, F.deploy, { variant: red ? 'dashed' : 'solid' }) };
      var ents = D.App({ x: F.build.x, y: F.build.y, highlight: on(1) && lt < L[1] + 1.4 }) +
        D.Form({ x: F.tests.x, y: F.tests.y, title: 'tests', rows: [{ label: 'unit', mark: 'ok' }, { label: 'e2e', mark: red ? 'bad' : 'ok' }], highlight: red }) +
        D.Person({ x: F.review.x, y: F.review.y, role: 'engineer', face: 'left', dim: red }) +
        D.Container({ x: F.deploy.x, y: F.deploy.y, label: 'v2', dim: red });
      var over = P({ x: F.build.x, y: F.build.y - 40, text: 'build', tone: 'plain' }) + name(F.tests, 'tests', red ? 'danger' : 'plain') +
        P({ x: F.review.x, y: F.review.y - 40, text: 'review', tone: 'plain' }) + name(F.deploy, red ? 'deploy: waits' : 'deploy', red ? 'sand' : 'plain');
      over += rail('What you know: a release pipeline', 'ink', inA(lt, .3));
      over += col([['each stage checks one thing', 'sand'], ['each stage writes its own result', 'sand']], 250, -64, lt, L[1] + .3, 1.6);
      over += col([['build: green', 'mint'], ['one test: red', 'danger']], 250, 20, lt, L[2] + .3, 1);
      over += rail('Green does not cover red', 'violet', inA(lt, L[2] + 2.4), 1);
      var pk = loop(Lk.bt.pts, lt, .6, L[2], 1, 'req', false, .3) + (red ? '' : loop(Lk.tr.pts, lt, L[1] + .4, L[2], 1, 'req', false, .3) + loop(Lk.rd.pts, lt, L[1] + 1, L[2], 1, 'req', false, .3)) +
        loop(Lk.tr.pts, lt, L[2] + .2, L[2] + 1.4, 1.1, 'poison', false, 9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var flaky = on(1);
      var Lk = {
        cd: D.Connect(B.cand, B.docs, { variant: on(2) ? 'dashed' : 'solid' }),
        cc: D.Connect(B.cand, B.code, { variant: on(1) ? 'solid' : 'dashed' }),
        cs: D.Connect(B.code, B.svc, { heads: 'both', variant: flaky && !on(3) ? 'cut' : 'solid' })
      };
      var ents = D.Person({ x: B.cand.x, y: B.cand.y, role: 'student', face: 'right', highlight: lt < L[1] }) +
        D.Docs({ x: B.docs.x, y: B.docs.y, count: 6, highlight: lt < L[1], dim: on(2) }) +
        D.App({ x: B.code.x, y: B.code.y, highlight: flaky }) +
        fade(D.Server({ x: B.svc.x, y: B.svc.y, highlight: flaky && !on(2) }), inA(lt, L[1] + .2));
      var over = name(B.cand, 'you') + P({ x: B.docs.x, y: B.docs.y - 34, text: 'how teams train models', tone: on(2) ? 'plain' : 'sand' }) +
        name(B.code, 'the coding round', on(1) ? 'mint' : 'plain') + fade(name(B.svc, 'a slow, flaky service', 'danger'), inA(lt, L[1] + .4));
      over += rail('The obvious plan: study the theory', 'sand', inA(lt, .3));
      over += col([['asynchronous calls', 'plain'], ['retries', 'plain'], ['clean error handling', 'plain']], 250, -64, lt, L[1] + 1.6, .9);
      over += rail('The round tests the work itself', 'danger', inA(lt, L[2] + 2), 1);
      over += col([['Elicit: AI engineers are not ML experts', 'violet'], ['a realistic simulation of the work', 'violet']], 230, 52, lt, L[3] + .4, 2.6);
      var pk = loop(Lk.cd.pts, lt, .6, L[1], 1.1, 'req', false, .4) + loop(Lk.cc.pts, lt, L[1] + .2, 99, 1.1, 'req', false, .8) +
        loop(Lk.cs.pts, lt, L[1] + .8, L[3], 1, 'poison', false, .5) + loop(Lk.cs.pts, lt, L[3] + .4, 99, 1, 'req', false, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var empty = on(2);
      var Lk = { a: D.Connect(M.card, M.c1, { variant: 'solid' }), b: D.Connect(M.c1, M.c2, { variant: 'solid' }), c: D.Connect(M.c2, M.c3, { variant: 'solid' }), d: D.Connect(M.c3, M.ok, { variant: empty ? 'cut' : 'solid' }) };
      var ents = D.Card({ x: M.card.x, y: M.card.y, last4: '4242', highlight: lt < L[1] }) +
        D.Form({ x: M.c1.x, y: M.c1.y, rows: [{ label: 'card', mark: on(1) ? 'ok' : null }], highlight: on(1) && lt < L[1] + 1.2 }) +
        D.Gauge({ x: M.c2.x, y: M.c2.y, value: on(1) ? .18 : .5, highlight: on(1) && lt >= L[1] + 1.2 && lt < L[1] + 2.6 }) +
        D.Receipt({ x: M.c3.x, y: M.c3.y, lines: 2, total: on(1) && lt >= L[1] + 2.6 ? '$0.00' : '', mat: empty ? 'orange' : null, highlight: lt >= L[1] + 2.6 && lt < L[3] }) +
        D.Gate({ x: M.ok.x, y: M.ok.y, state: empty ? 'closed' : 'open', highlight: on(3) });
      var over = rail('A payment pipeline, with its checks', 'ink', inA(lt, .3));
      over += name(M.card, 'a payment') + P({ x: M.c1.x, y: M.c1.y - 34, text: 'card number', tone: 'plain' }) + name(M.c2, 'fraud score') +
        P({ x: M.c3.x, y: M.c3.y - 26, text: 'balance', tone: 'plain' }) + name(M.ok, 'approval', on(3) ? 'mint' : 'plain');
      over += col([['card number: ok', 'mint'], ['fraud risk: low', 'mint'], ['balance: empty', 'danger']], 270, -64, lt, L[1] + .3, 1.3);
      over += fade(P({ x: M.ok.x, y: G.under(M.ok) + 28, text: 'declined', tone: 'danger' }), inA(lt, L[2] + 1.6));
      over += rail('A perfect score does not cover an empty balance', 'violet', span(lt, L[2] + .3, L[3]), 1);
      over += col([['a round = a check', 'violet'], ['what it reads = what it tests', 'violet'], ['the approval = the debrief', 'mint']], 270, 48, lt, L[3] + .3, 1.6);
      over += rail('Where it breaks: an interviewer is a person', 'danger', inA(lt, L[4] + .3), 1);
      var pk = loop(Lk.a.pts, lt, .6, L[2], 1, 'req', false, .3) + loop(Lk.b.pts, lt, L[1] + .4, L[2], 1, 'req', false, .3) +
        loop(Lk.c.pts, lt, L[1] + 1.6, L[2], 1, 'req', false, .3) + loop(Lk.d.pts, lt, L[2] + .2, L[2] + 1.4, 1.1, 'poison', false, 9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var hi = on(5) ? { deep: true, values: true } : on(3) ? { design: true } : on(2) ? { code: true } : on(1) ? { screen: true } : {};
      var c = theLoop(lt, { hi: hi });
      var over = c.over + rail('Five rounds, one line each', 'ink', inA(lt, .3));
      over += rtag('screen', 'why this company', 'mint', inA(lt, L[1] + .4));
      over += rtag('code', 'runs, with tests', 'mint', inA(lt, L[2] + .4));
      over += rail('Make a guess: boxes or numbers first?', 'sand', span(lt, L[3] + .3, L[4]), 1);
      over += rtag('design', on(4) ? 'numbers first' : '?', on(4) ? 'mint' : 'sand', inA(lt, L[3] + .6));
      over += rail('Then failures, then evals', 'violet', inA(lt, L[4] + 1.6), 1);
      over += rtag('deep', 'what broke, and how you measured', 'mint', inA(lt, L[5] + .4));
      over += fade(P({ x: R.values.x, y: R.values.y - 56, text: 'judgment', tone: 'mint' }), inA(lt, L[5] + 3));
      var pk = loop(c.L.candscreen.pts, lt, .6, L[1] + 2, 1, 'req', false, .3) + loop(c.L.codedesign.pts, lt, L[3] + .4, L[5], 1.1, 'req', false, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { td: D.Connect(V.tbl, V.deb, { variant: on(2) ? 'solid' : 'dashed' }), dm: D.Connect(V.deb, V.mgr, { variant: on(2) ? 'solid' : 'dashed' }) };
      var rows = on(1) ? Math.min(5, 1 + Math.floor((lt - L[1]) / .5)) : 0, st = ['ok', 'ok', 'bad', 'ok', 'ok'].map(function (s, i) { return i < rows ? s : ''; });
      var ents = D.Table({ x: V.tbl.x, y: V.tbl.y, rows: 5, cols: 2, status: st, highlight: on(1) && !on(2) }) +
        D.Scales({ x: V.deb.x, y: V.deb.y, tilt: on(2) ? -1 : 0, highlight: on(2) && lt < L[2] + 2.4 }) +
        D.Person({ x: V.mgr.x, y: V.mgr.y, role: 'person', face: 'left', highlight: on(2) && lt >= L[2] + 2.4 });
      var over = rail('Eugene Yan and Jason Liu: a common pattern', 'ink', span(lt, .3, L[3]));
      over += P({ x: V.tbl.x, y: V.tbl.y - 34, text: 'one vote per interviewer', tone: 'plain' }) + name(V.deb, 'the debrief') + P({ x: V.mgr.x, y: V.mgr.y - 52, text: 'the hiring manager', tone: 'plain' });
      over += col([['feedback and a vote, alone', 'sand'], ['before anyone talks', 'sand']], 250, -64, lt, L[1] + .3, 1.6);
      over += col([['the team reads the votes', 'plain'], ['the hiring manager decides', 'mint']], 250, 20, lt, L[2] + .3, 2.2);
      over += rail('One round, one vote', 'violet', inA(lt, L[3] + .3));
      var pk = loop(Lk.td.pts, lt, L[2] + .3, 99, 1.1, 'mine', false, .5) + loop(Lk.dm.pts, lt, L[2] + 1.6, 99, 1.1, 'mine', false, .7);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var last = on(3);
      var c = theLoop(lt, { hi: last ? { screen: true, values: true } : on(0) ? { design: true, deep: true } : {}, dim: last ? { design: true, deep: true } : {} });
      var over = c.over + rail('Where your backend years count most', 'ink', span(lt, .3, L[3]));
      if (!last) {
        over += rtag('design', 'idempotency', 'mint', inA(lt, L[1] + .4));
        over += rtag('deep', 'retries · durable workflows', 'mint', inA(lt, L[1] + 4.2));
        over += rail('A durable workflow: the run continues after a crash', 'violet', inA(lt, L[2] + .3), 1);
      }
      over += rail('One limit: the screen and the values round', 'sand', inA(lt, L[3] + .3));
      over += rtag('screen', 'ask: what does strong look like?', 'sand', inA(lt, L[3] + 2.6));
      var pk = last ? '' : loop(c.L.codedesign.pts, lt, .6, L[3], 1.1, 'req', false, .4) + loop(c.L.designdeep.pts, lt, L[1] + .4, L[3], 1.1, 'req', false, .4);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = theLoop(lt, { hi: on(1) ? { debrief: true } : {}, tilt: on(1) ? -1 : 0 });
      var over = c.over + rail('Can a great round save a weak one?', 'violet', span(lt, .3, L[1]));
      over += rail('No. Each interviewer votes alone', 'danger', span(lt, L[1] + .3, L[2]));
      over += rail('Prepare each round for what it tests', 'ink', inA(lt, L[2] + .3));
      over += rail('Backend years: design and the deep dive', 'mint', inA(lt, L[2] + 3.4), 1);
      over += fade(P({ x: 0, y: 182, text: 'next: System design: RAG chatbot at scale', tone: 'sand' }), inA(lt, L[3] + .3));
      var pk = loop(c.L.valuesdebrief.pts, lt, L[1] + .3, 99, 1.2, 'mine', false, .6);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
