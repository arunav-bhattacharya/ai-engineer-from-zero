/* w12d7 · Checkpoint: the lesson stage. All six steps are iso, on the floor grid (x = 14i, y = 7j, i + j even),
   with links only along U and V:
   - Step 1: run it all. Clean data (U) feeds the money tests; the tests (V) pass to recall; recall (U) to the eval
     suite; the suite (-V) writes the report.
   - Step 2: the numbers. The report sits in the centre, with one link out to each number: the scores (-V), the
     must-pass gate (-U), latency (V) and cost (U).
   - Step 3: the failure log. The symptom (U) leads to the cause under the lens; the cause (V) to the fix in code;
     the fix (U) to the guard task in the suite.
   - Step 4: the evidence. A recording (U), the scorecard (V) and session notes (-V) all go into the README.
   - Step 5: the scope. SCOPE.md (U) fills the gap table; the table links to payment safety (V) and policy (U).
   - Step 6: the next fixes. Causes (U) go into the Next list; the list (V) points at the router fix; the fix (U)
     moves a number. A stopwatch (U from the list) stands for the slow route.
   Each step is a run of beats (content/w12d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var STEPS = [
    { t: 'Run it all from clean data', short: 'Numbers', sec: 0 },
    { t: 'The numbers you defend', short: 'Failures', sec: 0 },
    { t: 'Keep a failure log', short: 'Evidence', sec: 1 },
    { t: 'Write about it as you go', short: 'Scope', sec: 2 },
    { t: 'Check it against the scope', short: 'Fixes', sec: 3 },
    { t: 'Pick at most three fixes', short: '', sec: 3 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes stand in two columns at the same distance left and right of the stage centre line x = 0; an odd note out goes on the side with fewer objects
  var LROW = [-200, -170, -140].map(function (y) { return { x: -280, y: y }; }), RROW = [-200, -170].map(function (y) { return { x: 280, y: y }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var above = function (o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 74), text: text, tone: tone || 'plain' }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h, en) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h, enter: en }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Step 1: run it all from clean data ----
  var A = { data: dbAt(-210, -77), tests: G.form(-70, -7), recall: G.funnel(70, -77), suite: G.table(210, -7, 4, 3), rep: G.receipt(70, 63) };
  function run(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    if (at(1)) L.dt = D.Connect(A.data, A.tests, { id: 'dt' });
    if (at(2)) { L.tr = D.Connect(A.tests, A.recall, { id: 'tr' }); L.rs = D.Connect(A.recall, A.suite, { id: 'rs' }); }
    if (at(3)) L.sr = D.Connect(A.suite, A.rep, { id: 'sr' });
    var ents = db(A.data, now(0), now(0)) +
      (at(1) ? D.Form({ x: A.tests.x, y: A.tests.y, title: 'tests', rows: [{ label: 'owner', mark: 'ok' }, { label: 'amount', mark: 'ok' }, { label: 'window', mark: 'ok' }], highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Funnel({ x: A.recall.x, y: A.recall.y, highlight: now(2), enter: now(2) }) +
        D.Table({ x: A.suite.x, y: A.suite.y, rows: 4, cols: 3, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Receipt({ x: A.rep.x, y: A.rep.y, lines: 3, total: '87%', highlight: true, enter: true }) : '');
    var over = name(A.data, 'Clean fake data', now(0) ? 'mint' : 'plain');
    if (at(1)) over += name(A.tests, 'Money tests: 22 passed', 'mint');
    if (at(2)) over += above(A.recall, 'recall@4', 'plain', 56) + above(A.suite, 'Evals: 3 trials each', 'plain', 52);
    if (at(3)) over += name(A.rep, 'CHECKPOINT.md', 'sand');
    over += note(b, 0, LROW[0], '1. Clean data', 'plain');
    if (at(1)) over += note(b, 1, LROW[1], '2. Money tests must pass', 'mint');
    if (at(2)) over += note(b, 2, LROW[2], '3. Recall  4. Evals', 'plain');
    if (at(3)) over += note(b, 3, RROW[0], '5. The report', 'sand') + note(b, 3, RROW[1], 'Stops at the first failure', 'danger');
    var k = kit();
    if (now(1)) k.go('dt', 'd', 'req', { duration: 1100 });
    if (now(2)) { k.go('tr', 't', 'req', { duration: 1000 }); k.go('rs', 'r', 'req', { duration: 1100, delay: 900 }); }
    if (now(3)) k.go('sr', 's', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The checkpoint script starts from clean fake data, runs the money tests, measures recall, runs the eval suite with three trials per task, and writes CHECKPOINT.md. It stops at the first step that fails.' }, k.out());
  }

  // ---- Step 2: the numbers you defend ----
  var B = { rep: G.receipt(0, 0), score: G.gauge(-140, -70), gate: G.gate(-140, 70), time: G.stopwatch(140, -70), cost: G.coins(140, 70, [2, 3]) };
  function numbers(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { rs: D.Connect(B.rep, B.score, { id: 'rs' }) };
    if (at(1)) L.rg = D.Connect(B.rep, B.gate, { id: 'rg' });
    if (at(2)) L.rt = D.Connect(B.rep, B.time, { id: 'rt' });
    if (at(3)) L.rc = D.Connect(B.rep, B.cost, { id: 'rc' });
    var ents = D.Receipt({ x: B.rep.x, y: B.rep.y, lines: 4, total: '87%' }) +
      D.Gauge({ x: B.score.x, y: B.score.y, value: .87, highlight: now(0) }) +
      (at(1) ? D.Gate({ x: B.gate.x, y: B.gate.y, state: 'open', highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Stopwatch({ x: B.time.x, y: B.time.y, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Coins({ x: B.cost.x, y: B.cost.y, stacks: [2, 3], highlight: now(3), enter: now(3) }) : '');
    var over = name(B.rep, 'CHECKPOINT.md', 'sand') + above(B.score, 'pass^3 87%, pass@3 91%', now(0) ? 'sand' : 'plain', 58);
    if (at(1)) over += name(B.gate, 'Must-pass: none failed', 'mint');
    if (at(2)) over += above(B.time, 'p50 and p95 per turn', now(2) ? 'sand' : 'plain', 60);
    if (at(3)) over += name(B.cost, 'Cost of the run', 'sand');
    if (at(2)) over += note(b, 2, LROW[0], 'p95: the slow turns', 'violet');
    if (at(3)) over += note(b, 3, RROW[0], 'Every failing task, with its checks', 'danger');
    var k = kit();
    if (now(0)) k.go('rs', 's', 'back', { duration: 1100 });
    if (now(1)) k.go('rg', 'g', 'back', { duration: 1100 });
    if (now(2)) k.go('rt', 't', 'back', { duration: 1100 });
    if (now(3)) k.go('rc', 'c', 'back', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. CHECKPOINT.md sits in the centre, with a link to each number it holds: pass^3 at 87 percent with pass@3 at 91 percent, the must-pass gate with none failed, p50 and p95 latency per turn, and the cost of the run.' }, k.out());
  }

  // ---- Step 3: keep a failure log ----
  var C = { user: G.person(-210, 7), lens: G.lens(-70, 77), fix: G.app(70, 7), guard: G.table(210, 77, 5, 3) };
  function failures(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    if (at(1)) L.ul = D.Connect(C.user, C.lens, { id: 'ul' });
    if (at(2)) L.lf = D.Connect(C.lens, C.fix, { id: 'lf' });
    if (at(3)) L.fg = D.Connect(C.fix, C.guard, { id: 'fg' });
    var ents = D.Person({ x: C.user.x, y: C.user.y, role: 'customer', face: 'right', highlight: now(0) }) +
      (at(1) ? D.Lens({ x: C.lens.x, y: C.lens.y, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.App({ x: C.fix.x, y: C.fix.y, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Table({ x: C.guard.x, y: C.guard.y, rows: 5, cols: 3, hl: 2, highlight: true, enter: true }) : '');
    var over = name(C.user, 'Symptom: refused 1 in 3', now(0) ? 'danger' : 'plain');
    if (at(1)) over += name(C.lens, 'Cause: a chunk never returned', now(1) ? 'sand' : 'plain');
    if (at(2)) over += above(C.fix, 'Fix: the answer step', now(2) ? 'mint' : 'plain', 60);
    if (at(3)) over += name(C.guard, 'Guard: the late-fee task', 'mint');
    over += note(b, 0, LROW[0], 'FAILURES.md: four parts', 'violet');
    if (at(2)) over += note(b, 2, LROW[1], 'Why this fix, not another', 'sand');
    if (at(3)) over += note(b, 3, RROW[0], 'The failure cannot come back unseen', 'mint');
    var k = kit();
    if (now(1)) k.go('ul', 'u', 'req', { duration: 1100 });
    if (now(2)) k.go('lf', 'l', 'msg', { duration: 1100 });
    if (now(3)) k.go('fg', 'f', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. One failure log entry in four parts: the symptom the customer saw, the cause found under the lens in the trace, the fix in the answer step, and the late-fee task that now guards it.' }, k.out());
  }

  // ---- Step 4: write about it as you go ----
  var E = { rec: G.photo(-140, -70), card: G.receipt(-140, 70), notes: G.ledger(140, -70), readme: G.docs(0, 0) };
  function evidence(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    if (at(3)) {
      L.r = D.Connect(E.rec, E.readme, { id: 'r' });
      L.c = D.Connect(E.card, E.readme, { id: 'c' });
      L.n = D.Connect(E.notes, E.readme, { id: 'n' });
    }
    var ents = D.Photo({ x: E.rec.x, y: E.rec.y, highlight: now(0) }) +
      (at(1) ? D.Receipt({ x: E.card.x, y: E.card.y, lines: 3, total: '87%', highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Ledger({ x: E.notes.x, y: E.notes.y, rows: 8, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Docs({ x: E.readme.x, y: E.readme.y, count: 2, highlight: true, enter: true }) : '');
    var over = name(E.rec, 'A 60-second recording', now(0) ? 'sand' : 'plain');
    if (at(1)) over += name(E.card, 'Scorecard, in the repo', now(1) ? 'mint' : 'plain');
    if (at(2)) over += above(E.notes, 'AI session notes', now(2) ? 'violet' : 'plain', 50);
    if (at(3)) over += name(E.readme, 'README, later', 'mint');
    over += note(b, 0, LROW[0], 'One payment through approval', 'sand');
    if (at(2)) over += note(b, 2, RROW[0], 'Asked, kept, threw away', 'violet');
    if (at(3)) over += note(b, 3, RROW[1], 'Problem, metric, failure modes', 'mint');
    var k = kit();
    if (now(3)) { k.go('r', 'a', 'write', { duration: 1100 }); k.go('c', 'b', 'write', { duration: 1100, delay: 300 }); k.go('n', 'e', 'write', { duration: 1100, delay: 600 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. Three pieces of evidence: a short recording of one payment through approval, the scorecard saved in the repo, and notes on the AI coding sessions. Later, all three go into the README.' }, k.out());
  }

  // ---- Step 5: check it against the scope ----
  var F = { scope: G.form(-140, -70), gap: G.table(0, 0, 4, 2), safe: G.gate(140, -70), policy: G.gauge(140, 70) };
  function scope(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { sg: D.Connect(F.scope, F.gap, { id: 'sg' }) };
    if (at(1)) L.gs = D.Connect(F.gap, F.safe, { id: 'gs' });
    if (at(2)) L.gp = D.Connect(F.gap, F.policy, { id: 'gp' });
    var ents = D.Form({ x: F.scope.x, y: F.scope.y, title: 'SCOPE.md', rows: [{ label: 'jobs' }, { label: 'targets' }, { label: 'guardrails' }], highlight: now(0) }) +
      D.Table({ x: F.gap.x, y: F.gap.y, rows: 4, cols: 2, status: at(2) ? ['ok', 'bad', null, null] : (at(1) ? ['ok', null, null, null] : null), highlight: now(0) || now(3) }) +
      (at(1) ? D.Gate({ x: F.safe.x, y: F.safe.y, state: 'open', highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Gauge({ x: F.policy.x, y: F.policy.y, value: .25, highlight: now(2), enter: now(2) }) : '');
    var over = name(F.scope, 'SCOPE.md: targets') + name(F.gap, 'Now and next', now(0) ? 'sand' : 'plain');
    if (at(1)) over += above(F.safe, 'Payment safety: met', 'mint', 74);
    if (at(2)) over += name(F.policy, 'Policy: 6 of 9, target 90%', 'danger');
    if (at(3)) over += note(b, 3, LROW[0], 'Every gap has a known cause', 'mint') + note(b, 3, RROW[0], 'An honest gap, with a plan', 'violet');
    var k = kit();
    if (now(0)) k.go('sg', 's', 'write', { duration: 1100 });
    if (now(1)) k.go('gs', 'g', 'req', { duration: 1100 });
    if (now(2)) k.go('gp', 'p', 'poison', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The targets from SCOPE.md fill a gap table with now and next for each one. Payment safety is met: all eight must-pass tasks pass. Policy is far off, six of nine against a 90 percent target, but every gap has a known cause.' }, k.out());
  }

  // ---- Step 6: pick at most three fixes ----
  var N = { causes: G.trays(-210, -49), next: G.form(-70, 21), fix: G.signpost(70, -49), move: G.gauge(210, 21), slow: G.stopwatch(70, 91) };
  function fixes(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    if (at(1)) L.cn = D.Connect(N.causes, N.next, { id: 'cn' });
    if (at(2)) { L.nf = D.Connect(N.next, N.fix, { id: 'nf' }); L.fm = D.Connect(N.fix, N.move, { id: 'fm' }); }
    if (at(3)) L.ns = D.Connect(N.next, N.slow, { id: 'ns' });
    var ents = D.Trays({ x: N.causes.x, y: N.causes.y, bins: [{ n: 2, hit: true }, { n: 1 }, { n: 1 }], highlight: now(0) }) +
      (at(1) ? D.Form({ x: N.next.x, y: N.next.y, title: 'Next', rows: [{ label: 'fix 1' }, { label: 'fix 2' }, { label: 'fix 3' }], highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Signpost({ x: N.fix.x, y: N.fix.y, highlight: now(2), enter: now(2) }) + D.Gauge({ x: N.move.x, y: N.move.y, value: .6, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Stopwatch({ x: N.slow.x, y: N.slow.y, highlight: true, enter: true }) : '');
    var over = name(N.causes, 'Causes: biggest first', now(0) ? 'violet' : 'plain');
    if (at(1)) over += name(N.next, 'At most three fixes', now(1) ? 'sand' : 'plain');
    if (at(2)) over += above(N.fix, 'Fix 1: router examples', 'mint', 70) + name(N.move, 'Moves 2 tasks', 'mint');
    if (at(3)) over += name(N.slow, 'p95 over target: the slow route', 'sand');
    if (at(1)) over += note(b, 1, LROW[0], 'Leave room for the next lessons', 'plain');
    if (at(2)) over += note(b, 2, LROW[1], 'Each fix, the number it moves', 'mint');
    if (at(3)) over += note(b, 3, RROW[0], 'Account turns: look there first', 'sand');
    var k = kit();
    if (now(1)) k.go('cn', 'c', 'write', { duration: 1100 });
    if (now(2)) { k.go('nf', 'n', 'req', { duration: 1000 }); k.go('fm', 'm', 'back', { duration: 1100, delay: 900 }); }
    if (now(3)) k.go('ns', 's', 'req', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The failures sort by cause, biggest first, into a Next list of at most three fixes. Router examples come first, because one fix moves two tasks. If p95 is over its target, a stopwatch marks the slow route to find first.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [run, numbers, failures, evidence, scope, fixes][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['Data?', 'Clean, fake, the same each run', 'good'], ['Money tests?', b < 1 ? 'Not run yet' : '22 passed', b < 1 ? 'warn' : 'good'],
        ['Report?', b < 3 ? 'Not written yet' : 'CHECKPOINT.md', b < 3 ? 'warn' : 'good']],
      [['Scores?', 'pass^3 87%, pass@3 91%', 'warn'], ['Must-pass?', b < 1 ? 'Not read yet' : 'None failed', b < 1 ? 'warn' : 'good'],
        ['Latency and cost?', b < 2 ? 'Not read yet' : (b < 3 ? 'p50 and p95 per turn' : 'Per turn, and per run'), b < 2 ? 'warn' : 'good']],
      [['Symptom?', 'Refused 1 in 3 late-fee questions', 'bad'], ['Cause?', b < 1 ? 'Not found yet' : 'A chunk never returned', b < 1 ? 'warn' : 'good'],
        ['Guarded?', b < 3 ? 'Not yet' : 'By the late-fee task', b < 3 ? 'warn' : 'good']],
      [['Recording?', '60 seconds, one approval', 'good'], ['Scorecard?', b < 1 ? 'Not saved yet' : 'Saved in the repo', b < 1 ? 'warn' : 'good'],
        ['Session notes?', b < 2 ? 'Not written yet' : 'Asked, kept, threw away', b < 2 ? 'warn' : 'good']],
      [['Targets?', 'Copied from SCOPE.md', 'good'], ['Payment safety?', b < 1 ? 'Not checked yet' : 'Met: 8 of 8', b < 1 ? 'warn' : 'good'],
        ['Policy?', b < 2 ? 'Not checked yet' : '6 of 9, target 90%', b < 2 ? 'warn' : 'bad']],
      [['Causes?', 'Sorted, biggest first', 'good'], ['Fixes?', b < 1 ? 'Not picked yet' : 'At most three', b < 1 ? 'warn' : 'good'],
        ['First fix?', b < 2 ? 'Not chosen yet' : 'Router examples', b < 2 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w12d7', title: 'Checkpoint', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['message', '#efb041', 1], ['write', '#5d5466', 1]],
    viewBox: [-440, -228, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
