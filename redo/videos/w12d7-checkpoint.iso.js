/* House 3D frames for "Checkpoint: measure, log failures, check the scope" (w12d7-checkpoint).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The question (ask): the interviewer (U) asks you; you (V) show a demo, or (-V) a claim with no scorecard.
   - The month-end close (close): the books (U) go to the scales; the scales (V) write down what does not match.
   - Run it all (run): clean data (U) to the money tests; the tests (V) to recall; recall (U) to the evals; the evals
     (-V) write the report.
   - The numbers (numbers): the report in the middle, with one link out to each number: scores (-V), must-pass (-U),
     latency (V) and cost (U).
   - The failure log (log): the symptom (U) to the cause under the lens; the cause (V) to the fix; the fix (U) to the
     guard task.
   - The evidence (evidence): a recording (U), the scorecard (V) and session notes (-V) go into the README.
   - The scope (scope): SCOPE.md (U) to the gap table; the table to payment safety (V) and policy (U); policy (V) to
     the Next list.
   - The moral (moral): the failure log (U) to one number; the number (V) to the interviewer.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist. */
(function () {
  var BEAT = { ask: 'The question', close: 'The month-end close', run: 'Run it all', numbers: 'The numbers you defend',
    log: 'The failure log', evidence: 'The evidence', scope: 'Check the scope', moral: 'The moral' };
  var above = function (o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 60), text: text, tone: tone || 'plain' }); };
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of everything drawn in the scene,
  // fitted with symfit.js), so the drawing is centred. Rails sit on that centre line. Notes take mirror places about
  // it: NL[scene] = [mode, distance, first row y]; 'two' puts note r in the left (r even) or right (r odd) column at
  // the same distance from the centre, 'one' puts the notes in one column on the centre line.
  // CENX: scenes with a hub between a mirror pair keep the hub on the centre line (symfit fits only y there).
  window.CENX = { ask: -140, close: -140, numbers: -140, evidence: -140, moral: -140 };
  window.CEN = { ask: [-140, 4], close: [-140, -13], run: [-66, 5], numbers: [-140, 17], log: [-71, -62], evidence: [-140, 20], scope: [-70, -1], moral: [-140, -59] };
  var CX = 0, CY = 0;
  var NL = { ask: ['one', 0, 160], close: ['two', 292, -130], run: ['one', 0, -160], numbers: ['two', 292, -10], evidence: ['two', 292, -130], scope: ['two', 292, -150], moral: ['two', 292, -130] }, NS = 'ask';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var FLAT = {};
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: row ? -166 : -196, text: text, tone: tone }) + '</g>', a); }
  function note(text, tone, a, r) {
    var m = NL[NS], two = m[0] === 'two';
    return fade('<g class="sym-note">' + P({ x: CX + (two ? (r % 2 ? m[1] : -m[1]) : 0), y: m[2] + 30 * (two ? Math.floor(r / 2) : r), text: text, tone: tone }) + '</g>', a);
  }
  var bot = function (o, h, dim) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h, dim: dim }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var srvAt = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }

  var S = {
    ask: function (lt, L) {
      var A = { ask: G.person(-280, -56), you: G.person(-140, 14), demo: G.app(0, -56), claim: G.receipt(-280, 84) };
      var Lk = { ay: D.Connect(A.ask, A.you, {}), yd: D.Connect(A.you, A.demo, {}), yc: D.Connect(A.you, A.claim, {}) };
      var ents = D.Person({ x: A.ask.x, y: A.ask.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.App({ x: A.demo.x, y: A.demo.y, mat: 'orange' }), inA(lt, L[1] + .2)) +
        fade(D.Receipt({ x: A.claim.x, y: A.claim.y, lines: 2, total: '100%' }), inA(lt, L[1] + 2));
      var over = name(A.ask, 'Interviewer') + name(A.you, 'You') +
        fade(above(A.demo, 'A demo instead', 'sand', 56), inA(lt, L[1] + .5)) + fade(name(A.claim, '100%, no scorecard', null, 'danger'), inA(lt, L[1] + 2.3));
      over += fade(Say({ x: -150, y: -150, text: 'Walk me through a system that broke.', from: 'person', tail: 'bl', max: 280 }), inA(lt, L[0] + .8));
      over += note('Make a guess', 'sand', inA(lt, L[2] + 1.4), 0);
      var pk = ride(Lk.ay.pts, lt, L[0] + 1.2, 1, 'msg') + ride(Lk.yd.pts, lt, L[1] + .4, .9, 'req') + ride(Lk.yc.pts, lt, L[1] + 2.1, .9, 'poison');
      return { links: joined(Lk, { ay: 1, yd: inA(lt, L[1] + .2), yc: inA(lt, L[1] + 2) }), ents: ents, packets: pk, over: over };
    },
    close: function (lt, L) {
      var C = { books: G.ledger(-280, -56), sc: G.scales(-140, 14), diff: G.form(0, -56) };
      var Lk = { bs: D.Connect(C.books, C.sc, {}), sd: D.Connect(C.sc, C.diff, {}) };
      var ents = D.Ledger({ x: C.books.x, y: C.books.y, rows: 10, highlight: lt < L[2] && lt >= L[1] }) +
        fade(D.Scales({ x: C.sc.x, y: C.sc.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Form({ x: C.diff.x, y: C.diff.y, title: 'diffs', rows: [{ label: 'account', mark: 'bad' }, { label: 'account' }, { label: 'account' }], highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]));
      var over = name(C.books, 'The books') + fade(name(C.sc, 'Reconcile every account', null, 'mint'), inA(lt, L[1] + .3)) +
        fade(above(C.diff, 'What does not match', 'sand', 64), inA(lt, L[2] + .3));
      over += note('Month-end close', 'plain', inA(lt, L[0] + .2), 0);
      over += note('New entries: stopped', 'sand', inA(lt, L[1] + .2), 1);
      over += note('A close: zero differences', 'violet', inA(lt, L[3] + 1.6), 2);
      over += note('A checkpoint: an honest list', 'mint', inA(lt, L[3] + 3.6), 3);
      var pk = ride(Lk.bs.pts, lt, L[1] + .3, 1, 'req') + ride(Lk.sd.pts, lt, L[2] + .3, 1, 'write');
      return { links: joined(Lk, { bs: inA(lt, L[1]), sd: inA(lt, L[2]) }), ents: ents, packets: pk, over: over };
    },
    run: function (lt, L) {
      var R = { data: dbAt(-280, -56), tests: G.form(-140, 14), recall: G.funnel(0, -56), suite: G.table(140, 14, 4, 3), rep: G.receipt(0, 84) };
      var Lk = { dt: D.Connect(R.data, R.tests, {}), tr: D.Connect(R.tests, R.recall, {}), rs: D.Connect(R.recall, R.suite, {}), sr: D.Connect(R.suite, R.rep, {}) };
      var ents = db(R.data, lt < L[1]) +
        fade(D.Form({ x: R.tests.x, y: R.tests.y, title: 'tests', rows: [{ label: 'owner', mark: 'ok' }, { label: 'amount', mark: 'ok' }, { label: 'window', mark: 'ok' }], highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Funnel({ x: R.recall.x, y: R.recall.y, highlight: lt >= L[2] && lt < L[2] + 1.5 }), inA(lt, L[2])) +
        fade(D.Table({ x: R.suite.x, y: R.suite.y, rows: 4, cols: 3, highlight: lt >= L[2] + 1.5 && lt < L[3] }), inA(lt, L[2] + 1.2)) +
        fade(D.Receipt({ x: R.rep.x, y: R.rep.y, lines: 3, total: '75%', highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(R.data, 'Clean fake data', null, lt < L[1] ? 'mint' : 'plain') + fade(name(R.tests, 'Money tests: must pass', null, 'mint'), inA(lt, L[1] + .3)) +
        fade(above(R.recall, 'Recall', 'plain', 56), inA(lt, L[2] + .3)) + fade(above(R.suite, 'Evals: 3 trials each', 'plain', 50), inA(lt, L[2] + 1.5)) +
        fade(name(R.rep, 'CHECKPOINT.md', null, 'sand'), inA(lt, L[3] + .3));
      over += note('Stops at the first failure', 'danger', inA(lt, L[3] + 2), 0);
      var pk = ride(Lk.dt.pts, lt, L[1] + .2, 1, 'req') + ride(Lk.tr.pts, lt, L[2] + .1, .9, 'req') + ride(Lk.rs.pts, lt, L[2] + 1.2, .9, 'req') + ride(Lk.sr.pts, lt, L[3] + .2, 1, 'write');
      return { links: joined(Lk, { dt: inA(lt, L[1]), tr: inA(lt, L[2]), rs: inA(lt, L[2] + 1.2), sr: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    numbers: function (lt, L) {
      var N = { rep: G.receipt(-140, 14), score: G.gauge(-280, -56), gate: G.gate(-280, 84), time: G.stopwatch(0, -56), cost: G.coins(0, 84, 2) };
      var Lk = { rs: D.Connect(N.rep, N.score, {}), rg: D.Connect(N.rep, N.gate, {}), rt: D.Connect(N.rep, N.time, {}), rc: D.Connect(N.rep, N.cost, {}) };
      var t1 = L[1] + 2.4;
      var ents = D.Receipt({ x: N.rep.x, y: N.rep.y, lines: 4, total: '75%', highlight: lt < L[1] }) +
        fade(D.Gauge({ x: N.score.x, y: N.score.y, value: .75, highlight: lt >= L[1] && lt < t1 }), inA(lt, L[1])) +
        fade(D.Gate({ x: N.gate.x, y: N.gate.y, state: 'open', highlight: lt >= t1 && lt < L[2] }), inA(lt, t1)) +
        fade(D.Stopwatch({ x: N.time.x, y: N.time.y, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Coins({ x: N.cost.x, y: N.cost.y, stacks: [2, 3], highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(N.rep, 'CHECKPOINT.md', null, 'sand') + fade(above(N.score, 'pass^3 75%, pass@3 83%', 'sand', 56), inA(lt, L[1] + .3)) +
        fade(name(N.gate, 'Must-pass: none failed', null, 'mint'), inA(lt, t1 + .3)) + fade(above(N.time, 'p50 and p95 per turn', 'plain', 58), inA(lt, L[2] + .3)) +
        fade(name(N.cost, 'Cost of the run', null, 'sand'), inA(lt, L[3] + .3));
      over += note('p95: the slow turns', 'violet', inA(lt, L[2] + 2.6), 0);
      over += note('An average hides them', 'sand', inA(lt, L[2] + 4.2), 1);
      var pk = ride(Lk.rs.pts, lt, L[1] + .1, .9, 'back') + ride(Lk.rg.pts, lt, t1 + .1, .9, 'back') + ride(Lk.rt.pts, lt, L[2] + .1, .9, 'back') + ride(Lk.rc.pts, lt, L[3] + .1, .9, 'back');
      return { links: joined(Lk, { rs: inA(lt, L[1]), rg: inA(lt, t1), rt: inA(lt, L[2]), rc: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    log: function (lt, L) {
      var F = { user: G.person(-280, -56), lens: G.lens(-140, 14), fix: G.app(0, -56), guard: G.table(140, 14, 5, 3) };
      var Lk = { ul: D.Connect(F.user, F.lens, {}), lf: D.Connect(F.lens, F.fix, {}), fg: D.Connect(F.fix, F.guard, {}) };
      var t2 = L[2] + 3.4, t3 = L[3] + 2.2;
      var ents = fade(D.Person({ x: F.user.x, y: F.user.y, role: 'customer', face: 'right', highlight: lt >= L[2] && lt < t2 }), inA(lt, L[2])) +
        fade(D.Lens({ x: F.lens.x, y: F.lens.y, highlight: lt >= t2 && lt < L[3] }), inA(lt, t2)) +
        fade(D.App({ x: F.fix.x, y: F.fix.y, highlight: lt >= L[3] && lt < t3 }), inA(lt, L[3])) +
        fade(D.Table({ x: F.guard.x, y: F.guard.y, rows: 5, cols: 3, hl: 2, highlight: lt >= t3 }), inA(lt, t3));
      var over = rail('"The helper was sometimes wrong."', 'danger', span(lt, L[0] + 1.6, L[2]), 0);
      over += rail('Proves nothing. Use four parts.', 'ink', span(lt, L[1] + .2, L[2]), 1);
      over += fade(name(F.user, 'Symptom: refused 1 in 3', null, 'danger'), inA(lt, L[2] + .3)) + fade(name(F.lens, 'Cause: a chunk never returned', null, 'sand'), inA(lt, t2 + .3)) +
        fade(above(F.fix, 'Fix: the answer step', 'mint', 60), inA(lt, L[3] + .3)) + fade(name(F.guard, 'Guard: the late-fee task', null, 'mint'), inA(lt, t3 + .3));
      var pk = ride(Lk.ul.pts, lt, t2 + .1, 1, 'req') + ride(Lk.lf.pts, lt, L[3] + .1, 1, 'msg') + ride(Lk.fg.pts, lt, t3 + .1, 1, 'write');
      return { links: joined(Lk, { ul: inA(lt, t2), lf: inA(lt, L[3]), fg: inA(lt, t3) }), ents: ents, packets: pk, over: over };
    },
    evidence: function (lt, L) {
      var E = { rec: G.photo(-280, -56), card: G.receipt(-280, 84), notes: G.ledger(0, -56), readme: G.docs(-140, 14) };
      var Lk = { r: D.Connect(E.rec, E.readme, {}), c: D.Connect(E.card, E.readme, {}), n: D.Connect(E.notes, E.readme, {}) };
      var t2 = L[2] + 2.4;
      var ents = fade(D.Photo({ x: E.rec.x, y: E.rec.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Receipt({ x: E.card.x, y: E.card.y, lines: 3, total: '75%', highlight: lt >= L[2] && lt < t2 }), inA(lt, L[2])) +
        fade(D.Ledger({ x: E.notes.x, y: E.notes.y, rows: 8, highlight: lt >= t2 && lt < L[3] }), inA(lt, t2)) +
        fade(D.Docs({ x: E.readme.x, y: E.readme.y, count: 2, highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = fade(name(E.rec, 'A 60-second recording', null, 'sand'), inA(lt, L[1] + .3)) + fade(name(E.card, 'Scorecard, in the repo', null, 'mint'), inA(lt, L[2] + .3)) +
        fade(above(E.notes, 'AI session notes', 'violet', 48), inA(lt, t2 + .3)) + fade(name(E.readme, 'README, later', null, 'mint'), inA(lt, L[3] + .3));
      over += note('While it is fresh', 'sand', inA(lt, L[0] + .3), 0);
      over += note('One payment through approval', 'plain', inA(lt, L[1] + 1.2), 1);
      over += note('A screenshot outlives a demo', 'mint', inA(lt, L[3] + 2.4), 2);
      var pk = ride(Lk.r.pts, lt, L[3] + .3, 1, 'write') + ride(Lk.c.pts, lt, L[3] + .6, 1, 'write') + ride(Lk.n.pts, lt, L[3] + .9, 1, 'write');
      return { links: joined(Lk, { r: inA(lt, L[3]), c: inA(lt, L[3]), n: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    scope: function (lt, L) {
      var Q = { scope: G.form(-280, -56), gap: G.table(-140, 14, 4, 2), safe: G.gate(0, -56), pol: G.gauge(0, 84), next: G.form(140, 14) };
      var Lk = { sg: D.Connect(Q.scope, Q.gap, {}), gs: D.Connect(Q.gap, Q.safe, {}), gp: D.Connect(Q.gap, Q.pol, {}), pn: D.Connect(Q.pol, Q.next, {}) };
      var ents = D.Form({ x: Q.scope.x, y: Q.scope.y, title: 'SCOPE.md', rows: [{ label: 'jobs' }, { label: 'targets' }, { label: 'guardrails' }], highlight: lt < L[1] }) +
        D.Table({ x: Q.gap.x, y: Q.gap.y, rows: 4, cols: 2, status: lt >= L[2] ? ['ok', 'bad', null, null] : (lt >= L[1] ? ['ok', null, null, null] : null) }) +
        fade(D.Gate({ x: Q.safe.x, y: Q.safe.y, state: 'open', highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Gauge({ x: Q.pol.x, y: Q.pol.y, value: 6 / 9, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Form({ x: Q.next.x, y: Q.next.y, title: 'Next', rows: [{ label: 'fix 1' }, { label: 'fix 2' }, { label: 'fix 3' }], highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(Q.scope, 'SCOPE.md: targets') + name(Q.gap, 'Now and next') +
        fade(above(Q.safe, 'Payment safety: met', 'mint', 74), inA(lt, L[1] + .3)) + fade(name(Q.pol, 'Policy: 6 of 9, target 90%', null, 'danger'), inA(lt, L[2] + .3)) +
        fade(name(Q.next, 'At most three fixes', null, 'sand'), inA(lt, L[3] + .3));
      over += note('Every gap: a known cause', 'mint', inA(lt, L[2] + 3.6), 0);
      over += note('Each fix: the number it moves', 'violet', inA(lt, L[3] + 2), 1);
      var pk = ride(Lk.sg.pts, lt, L[0] + .4, 1, 'write') + ride(Lk.gs.pts, lt, L[1] + .1, .9, 'req') + ride(Lk.gp.pts, lt, L[2] + .1, .9, 'poison') + ride(Lk.pn.pts, lt, L[3] + .2, 1, 'write');
      return { links: joined(Lk, { sg: 1, gs: inA(lt, L[1]), gp: inA(lt, L[2]), pn: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var M = { log: G.ledger(-280, -56), num: G.gauge(-140, 14), ask: G.person(0, -56) };
      var Lk = { ln: D.Connect(M.log, M.num, {}), na: D.Connect(M.num, M.ask, {}) };
      var ents = fade(D.Ledger({ x: M.log.x, y: M.log.y, rows: 10, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Gauge({ x: M.num.x, y: M.num.y, value: .75, highlight: lt >= L[2] + 2 && lt < L[3] }), inA(lt, L[2] + 2)) +
        D.Person({ x: M.ask.x, y: M.ask.y, role: 'person', face: 'left', highlight: lt >= L[3] });
      var over = name(M.ask, 'Interviewer') + fade(above(M.log, 'One failure, four parts', 'sand', 46), inA(lt, L[2] + .3)) +
        fade(name(M.num, 'One number, before and after', null, 'mint'), inA(lt, L[2] + 2.3));
      over += note('Not a demo', 'danger', inA(lt, L[1] + .2), 0);
      over += note('Not 100% with no scorecard', 'danger', inA(lt, L[1] + 1.2), 1);
      over += rail('Measure first. An honest gap beats a claim.', 'mint', inA(lt, L[3] + .3), 0);
      var pk = ride(Lk.ln.pts, lt, L[2] + 2, 1, 'msg') + ride(Lk.na.pts, lt, L[3] + .3, 1, 'msg');
      return { links: joined(Lk, { ln: inA(lt, L[2] + 2), na: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    }
  };
  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var c = window.CEN[s.id] || [10, -1]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = !FLAT[s.id]; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
