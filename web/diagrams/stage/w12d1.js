/* w12d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d1 · Pick and scope the project: the lesson stage. All six steps are iso, on the floor grid (x = 14i, y = 7j,
   i + j even), with links only along U and V:
   - Step 1: what the capstone has to prove. The README sits in the middle of a diamond: the eval table (V), the
     stopwatch (U) and the failure log (-V) feed it, and the reviewer reads it (-U). A thin wrapper (an app and one
     model on V) sits apart, dimmed.
   - Step 2: three jobs, from parts you built. The user asks the helper (U); the helper reaches the policy docs (V),
     the read tools (U) and the approval gate (-V), and the gate pays into the payments table (U); the eval suite
     stands on the centre line above the helper.
   - Step 3: every step can fail. A big plan (two agents, a cluster and a microphone on one V line), a conveyor of
     steps, and bars for the share of turns that work after 1, 3, 5, 8 and 12 steps.
   - Step 4: one canvas, then SCOPE.md. You ask whether it needs AI (a SQL table on V); the canvas (U) becomes the
     scope file (U), and the lint reads it (V).
   - Step 5: metrics at three levels. A stack of three levels, and two guardrail gauges.
   - Step 6: fake data only. The docs (-U), Faker (-V) and a test card (U) feed the fake database; the real data
     in the vault has a cut link.
   Each step is a run of beats (content/w12d1.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'What the capstone has to prove', short: 'Three jobs', sec: 0 },
    { t: 'Three jobs, from parts you built', short: 'Small', sec: 1 },
    { t: 'Every step can fail', short: 'The canvas', sec: 2 },
    { t: 'One canvas, then SCOPE.md', short: 'Metrics', sec: 3 },
    { t: 'Metrics at three levels', short: 'Fake data', sec: 4 },
    { t: 'Fake data only', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes stand in two columns at the same distance left and right of the stage centre line x = 0 (step 2: at x = ± 300, clear of its shelf)
  var LROW = [-200, -170].map(function (y) { return { x: -280, y: y }; }), RROW = [-200, -170].map(function (y) { return { x: 280, y: y }; });
  var LTOP = [-200, -170].map(function (y) { return { x: -300, y: y }; }), RTOP = [-200, -170].map(function (y) { return { x: 300, y: y }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var bot = function (o, h, face, dim) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h, dim: dim }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h, en) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h, enter: en }); };
  var srvAt = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Step 1: what the capstone has to prove ----
  var A = { boss: G.person(-308, -42), readme: G.docs(-196, 14), evals: G.table(-84, -42, 4, 3), watch: G.stopwatch(-84, 70),
    log: G.ledger(-308, 70), coins: G.coins(0, 14, [1, 2]), app: G.app(140, 42), llm: G.model(252, -14) };
  function prove(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { rb: D.Connect(A.readme, A.boss, { id: 'rb' }) };
    if (at(1)) L.er = D.Connect(A.evals, A.readme, { id: 'er' });
    if (at(2)) { L.wr = D.Connect(A.watch, A.readme, { id: 'wr' }); L.lr = D.Connect(A.log, A.readme, { id: 'lr' }); }
    if (at(3)) L.am = D.Connect(A.app, A.llm, { id: 'am', heads: 'both' });
    var ents = D.Person({ x: A.boss.x, y: A.boss.y, role: 'person', face: 'right', highlight: now(0) }) + D.Docs({ x: A.readme.x, y: A.readme.y, count: 3, highlight: now(0) }) +
      (at(1) ? D.Table({ x: A.evals.x, y: A.evals.y, rows: 4, cols: 3, status: ['ok', 'ok', 'bad', 'ok'], highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Stopwatch({ x: A.watch.x, y: A.watch.y, value: .3, highlight: now(2), enter: now(2) }) + D.Ledger({ x: A.log.x, y: A.log.y, rows: 3, highlight: now(2), enter: now(2) }) +
        D.Coins({ x: A.coins.x, y: A.coins.y, stacks: [1, 2], highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.App({ x: A.app.x, y: A.app.y, highlight: now(3), enter: now(3) }) + D.Model({ x: A.llm.x, y: A.llm.y, mat: 'orange', enter: now(3) }) : '');
    var over = name(A.boss, 'Hiring manager', now(0) ? 'mint' : 'plain') + name(A.readme, 'README', now(0) ? 'mint' : 'plain');
    if (at(1)) over += name(A.evals, 'Eval numbers', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(A.watch, 'p95 latency', now(2) ? 'mint' : 'plain') + name(A.log, 'A failure story', now(2) ? 'mint' : 'plain') + name(A.coins, 'Cost per request', now(2) ? 'mint' : 'plain');
    if (at(3)) over += name(A.app, 'Thin wrapper', 'danger') + name(A.llm, 'One model call');
    if (now(0)) over += S({ x: -272, y: -150, text: 'What did you measure?', from: 'person', tail: 'bl', max: 170, enter: true });
    over += note(b, 0, LROW[0], 'A few minutes, README first', 'ink');
    if (at(1)) over += note(b, 1, LROW[1], 'Eval: metric, baseline, result', 'mint');
    if (at(2)) over += note(b, 2, RROW[0], 'Cost, p95 latency, a failure fixed', 'sand');
    if (at(3)) over += note(b, 3, RROW[1], 'One call, no numbers: proves little', 'danger');
    var k = kit();
    if (now(0)) k.go('rb', 'r', 'msg', { duration: 1200 });
    if (now(1)) k.go('er', 'e', 'back', { duration: 1100 });
    if (now(2)) { k.go('wr', 'w', 'back', { duration: 1100 }); k.go('lr', 'l', 'write', { delay: 500, duration: 1100 }); }
    if (now(3)) { k.go('am', 'q', 'req', { duration: 900 }); k.go('am', 'a', 'back', { back: true, delay: 1000, duration: 900 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A hiring manager reads the README of your capstone. Eval numbers, a latency stopwatch, a cost stack and a failure story feed the README. Apart from them, a thin wrapper: one app and one model call, with nothing around it.' }, k.out());
  }

  // ---- Step 2: three jobs, from parts you built ----
  var B2 = { user: G.person(-168, -112), helper: G.app(0, -28), docs: G.shelf(168, -112), tools: G.tool(168, 56), gate: G.gate(-168, 56),
    pay: dbAt(-84, 98), kit: G.form(0, -140) };
  function jobs(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { uh: D.Connect(B2.user, B2.helper, { id: 'uh', heads: 'both' }), hd: D.Connect(B2.helper, B2.docs, { id: 'hd', heads: 'both' }) };
    if (at(1)) L.ht = D.Connect(B2.helper, B2.tools, { id: 'ht', heads: 'both' });
    if (at(2)) { L.hg = D.Connect(B2.helper, B2.gate, { id: 'hg' }); L.gp = D.Connect(B2.gate, B2.pay, { id: 'gp' }); }
    var ents = D.Person({ x: B2.user.x, y: B2.user.y, role: 'customer', face: 'right', highlight: now(0) || now(2) }) + D.App({ x: B2.helper.x, y: B2.helper.y, highlight: now(3) }) +
      D.Shelf({ x: B2.docs.x, y: B2.docs.y, highlight: now(0) }) +
      (at(1) ? D.Tool({ x: B2.tools.x, y: B2.tools.y, enter: now(1) }) : '') +
      (at(2) ? D.Gate({ x: B2.gate.x, y: B2.gate.y, state: 'open', enter: now(2) }) + db(B2.pay, now(2), now(2)) : '') +
      (at(3) ? D.Form({ x: B2.kit.x, y: B2.kit.y, title: 'evals', rows: [{ label: 'case 1', mark: 'ok' }, { label: 'case 2', mark: 'ok' }, { label: 'case 3', mark: 'ok' }], highlight: now(3), enter: now(3) }) : '');
    var src = at(3);
    var over = name(B2.user, 'User', now(0) ? 'mint' : 'plain') + name(B2.helper, 'Bill-pay helper', now(3) ? 'mint' : 'plain') +
      name(B2.docs, src ? 'From the RAG bot' : 'Policy docs: cite or refuse', now(0) || src ? 'mint' : 'plain');
    if (at(1)) over += name(B2.tools, src ? 'From the 3-tool agent' : 'Read tools: bills', now(1) || src ? 'mint' : 'plain');
    if (at(2)) over += name(B2.gate, src ? 'From approvals' : 'Approval gate', now(2) || src ? 'mint' : 'plain') + P({ x: B2.pay.x + 100, y: B2.pay.y + 20, text: 'Payments table', tone: 'plain' });  // beside the table, clear of the bottom edge
    if (at(3)) over += name(B2.kit, 'From the eval suite', 'mint');
    if (now(0)) over += S({ x: -100, y: -192, text: 'When does AutoPay run?', from: 'person', tail: 'bl', max: 180, enter: true });
    if (now(2)) over += S({ x: -100, y: -192, text: 'Yes, pay BILL-1001.', from: 'person', tail: 'bl', max: 180, enter: true });
    over += note(b, 0, LTOP[0], 'Job 1: answer, with a source', 'violet');
    if (at(1)) over += note(b, 1, LTOP[1], 'Job 2: look up bills', 'violet');
    if (at(2)) over += note(b, 2, RTOP[0], 'Job 3: one payment, after a yes', 'violet');
    if (at(3)) over += note(b, 3, RTOP[1], 'Import in place: copy nothing', 'mint');
    var k = kit();
    if (now(0)) { k.go('uh', 'q', 'req', { duration: 900 }); k.go('hd', 'c', 'req', { delay: 1000, duration: 900 }); k.go('hd', 'r', 'back', { back: true, delay: 2000, duration: 900 }); }
    if (now(1)) { k.go('ht', 'c', 'req', { duration: 900 }); k.go('ht', 'r', 'back', { back: true, delay: 1000, duration: 900 }); }
    if (now(2)) { k.go('hg', 'p', 'req', { duration: 1000 }); k.go('gp', 'w', 'write', { delay: 1100, duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A user asks the Bill-pay helper. The helper reaches the policy docs, the read tools and an approval gate, and the gate pays into the payments table. Then each part shows where it comes from: the RAG bot, the 3-tool agent, approvals and the eval suite.' }, k.out());
  }

  // ---- Step 3: every step can fail ----
  var C = { a1: G.person(-280, -42), a2: G.person(-224, -70), srv: srvAt(-168, -98), mic: G.mic(-112, -126), belt: G.conveyor(-112, 70, 6, 'U'),
    odds: G.odds(196, 42, 5, 3), form: G.form(-252, 70) };
  var RATES = [{ label: ' 1', p: .95, t: '95%' }, { label: ' 3', p: .86, t: '86%' }, { label: ' 5', p: .77, t: '77%' }, { label: ' 8', p: .66, t: '66%' }, { label: ' 12', p: .54, t: '54%' }];
  function small(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var cut = at(3);
    var ents = bot(C.a1, now(0), 'right', cut) + bot(C.a2, now(0), 'right', cut) + D.Server({ x: C.srv.x, y: C.srv.y, units: 2, highlight: now(0), dim: cut }) +
      D.Mic({ x: C.mic.x, y: C.mic.y, highlight: now(0), dim: cut }) +
      D.Conveyor({ x: C.belt.x, y: C.belt.y, cells: 6, axis: 'U', items: ['blue', 'green', 'orange'], highlight: now(0) }) +
      (at(1) ? D.Odds({ x: C.odds.x, y: C.odds.y, gap: 3, max: 90, pct: true, bars: RATES, kept: at(2) ? 5 : 2, highlight: now(1) || now(2), enter: now(1) }) : '') +
      (cut ? D.Form({ x: C.form.x, y: C.form.y, title: 'scope', rows: [{ label: '3 jobs', mark: 'ok' }, { label: '1 write', mark: 'ok' }, { label: 'rest: out', mark: 'ok' }], highlight: true, enter: true }) : '');
    var over = P({ x: 30, y: -136, text: cut ? 'Big plan: cut' : 'Big plan: 5 agents, a cluster, voice', tone: cut ? 'danger' : 'sand' }) +
      name(C.belt, 'Steps of one turn', now(0) ? 'mint' : 'plain');
    if (at(1)) over += P({ x: C.odds.x - 30, y: C.odds.y + 76, text: 'Turns that work, by steps', tone: now(1) || now(2) ? 'mint' : 'plain' });
    if (cut) over += name(C.form, 'The capstone scope', 'mint');
    over += note(b, 0, LROW[0], 'Every step can fail', 'sand');
    if (at(1)) over += note(b, 1, LROW[1], '95% a step: 3 steps give 86%', 'sand');
    if (at(2)) over += note(b, 2, RROW[0], '12 steps give 54%', 'danger');
    if (at(3)) over += note(b, 3, RROW[1], 'At most 3 jobs, 1 write action', 'mint');
    return { links: '', ents: ents, over: over, packets: '', anims: [],
      label: 'An isometric floor. A big plan of five agents, a cluster and voice. A conveyor holds the steps of one turn. Bars show the share of turns that work: 95% for 1 step, 86% for 3, 77% for 5, 66% for 8 and 54% for 12. Then the big plan is cut, and a scope form keeps 3 jobs and 1 write action.' };
  }

  // ---- Step 4: one canvas, then SCOPE.md ----
  var Dn = { you: G.person(-224, -28), sql: G.table(-112, -84, 3, 3), canvas: G.form(-112, 28), scope: G.docs(0, 84), lint: G.app(112, 28), watch: G.stopwatch(224, -28) };
  function canvas(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ys: D.Connect(Dn.you, Dn.sql, { id: 'ys', variant: at(1) ? 'dashed' : 'solid' }) };
    if (at(1)) L.yc = D.Connect(Dn.you, Dn.canvas, { id: 'yc' });
    if (at(2)) L.cs = D.Connect(Dn.canvas, Dn.scope, { id: 'cs' });
    if (at(3)) L.sl = D.Connect(Dn.scope, Dn.lint, { id: 'sl' });
    var ents = D.Person({ x: Dn.you.x, y: Dn.you.y, role: 'engineer', face: 'right', highlight: now(0) }) +
      D.Table({ x: Dn.sql.x, y: Dn.sql.y, rows: 3, cols: 3, highlight: now(0), dim: at(1) }) +
      (at(1) ? D.Form({ x: Dn.canvas.x, y: Dn.canvas.y, title: 'canvas', rows: [{ label: 'Risks', mark: at(2) ? 'ok' : null }, { label: 'Human', mark: at(2) ? 'ok' : null }, { label: 'Cost', mark: at(2) ? 'ok' : null }, { label: 'Upkeep', mark: at(2) ? 'ok' : null }], highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Docs({ x: Dn.scope.x, y: Dn.scope.y, count: 2, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.App({ x: Dn.lint.x, y: Dn.lint.y, highlight: now(3), enter: now(3) }) + D.Stopwatch({ x: Dn.watch.x, y: Dn.watch.y, value: .05, enter: now(3) }) : '');
    var over = name(Dn.you, 'You', now(0) ? 'mint' : 'plain') + name(Dn.sql, 'A SQL query does it?', now(0) ? 'sand' : 'plain');
    if (at(1)) over += name(Dn.canvas, 'Canvas: 9 short fields', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(Dn.scope, 'SCOPE.md', now(2) ? 'mint' : 'plain');
    if (at(3)) over += name(Dn.lint, 'scope_lint.py', 'mint') + name(Dn.watch, 'One second');
    if (now(0)) over += S({ x: -188, y: -150, text: 'Does this need AI at all?', from: 'person', tail: 'bl', max: 190, enter: true });
    if (now(3)) over += S({ x: 152, y: -76, text: 'PASS: 3 jobs, scope looks testable', from: 'bot', tail: 'bl', max: 190, verdict: 'right', enter: true });
    over += note(b, 0, LROW[0], 'Plain code first, if it does the job', 'sand');
    if (at(1)) over += note(b, 1, LROW[1], 'Most care: risks, human, cost, upkeep', 'violet');
    if (at(2)) over += note(b, 2, RROW[0], 'Adds: metrics and out of scope', 'mint');
    if (at(3)) over += note(b, 3, RROW[1], 'Lint the scope before any code', 'mint');
    var k = kit();
    if (now(0)) k.go('ys', 'q', 'req', { duration: 1100 });
    if (now(1)) k.go('yc', 'w', 'write', { duration: 1100 });
    if (now(2)) k.go('cs', 's', 'write', { duration: 1100 });
    if (now(3)) k.go('sl', 'r', 'req', { duration: 1000 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. You ask first whether a SQL query does the job. Then you fill in a canvas with nine short fields, turn it into SCOPE.md, and a lint script checks the scope in one second.' }, k.out());
  }

  // ---- Step 5: metrics at three levels ----
  var St = { x: -280, y: -70, hu: 50, hv: 50, t: 12, gap: 34 };
  var Ga = { pay: G.gauge(168, 28), card: G.gauge(280, 84) };
  function metrics(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var layers = [{ name: at(1) ? 'Outcome: fewer tickets (a guess)' : 'Outcome', mat: 'orange' },
      { name: at(2) ? 'Product: 80% solved, no hand-off' : 'Product', mat: 'green' },
      { name: at(2) ? 'Model and system: 90% pass, p95 under 4 s' : 'Model and system', mat: 'blue' }];
    var ents = (at(1) ? D.Stack(Object.assign({ layers: layers, hot: now(1) ? 0 : now(2) ? 2 : null, enter: now(1) }, St)) : '') +
      (at(3) ? D.Gauge({ x: Ga.pay.x, y: Ga.pay.y, value: .1, highlight: true, enter: true }) + D.Gauge({ x: Ga.card.x, y: Ga.card.y, value: .1, highlight: true, enter: true }) : '');
    var over = '';
    if (at(3)) over += name(Ga.pay, '0 payments without a yes', 'mint') + name(Ga.card, '0 card numbers in replies', 'mint');
    if (now(0)) over += S({ x: -330, y: -150, text: 'Our goal: fast answers.', from: 'person', tail: 'bl', max: 180, enter: true });
    over += note(b, 0, LROW[0], 'Fast answers: can never fail', 'danger');
    over += note(b, 0, RROW[0], 'p95 under 4 seconds: can fail', 'mint');
    if (at(3)) over += note(b, 3, RROW[1], 'Guardrails: must not get worse', 'sand');
    return { links: '', ents: ents, over: over, packets: '', anims: [],
      label: 'An isometric floor. "Fast answers" can never fail a test, but "p95 under 4 seconds" can. A stack of three levels: outcome on top, then product, then model and system, each with a number. Two guardrail gauges: no payment without a yes, and no card numbers in replies.' };
  }

  // ---- Step 6: fake data only ----
  var F = { db: dbAt(0, 0), docs: G.docs(-168, -84), dice: G.dice(-168, 84), card: G.card(168, 84), vault: G.vault(168, -84) };
  function fake(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { vd: D.Connect(F.vault, F.db, { id: 'vd', variant: 'cut' }) };
    if (at(1)) L.dd = D.Connect(F.docs, F.db, { id: 'dd' });
    if (at(2)) L.fd = D.Connect(F.dice, F.db, { id: 'fd' });
    if (at(3)) L.cd = D.Connect(F.card, F.db, { id: 'cd' });
    var ents = db(F.db, now(2)) + D.Vault({ x: F.vault.x, y: F.vault.y, highlight: now(0) }) +
      (at(1) ? D.Docs({ x: F.docs.x, y: F.docs.y, count: 4, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Dice({ x: F.dice.x, y: F.dice.y, value: 4, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Card({ x: F.card.x, y: F.card.y, last4: '4242', highlight: now(3), enter: now(3) }) : '');
    var over = name(F.db, 'helper.db: all fake', now(2) ? 'mint' : 'plain') + name(F.vault, 'Real data: keep out', 'danger');
    if (at(1)) over += name(F.docs, 'Made-up Acme BillPay docs', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(F.dice, 'Faker, a fixed seed', now(2) ? 'mint' : 'plain');
    if (at(3)) over += name(F.card, 'Test card: last 4 only', 'mint');
    over += note(b, 0, LROW[0], 'No employer docs or code', 'danger');
    over += note(b, 0, RROW[0], 'No real customers, no real cards', 'danger');
    if (at(2)) over += note(b, 2, LROW[1], 'Same seed: the same data each run', 'mint');
    var k = kit();
    if (now(1)) k.go('dd', 'd', 'write', { duration: 1100 });
    if (now(2)) k.go('fd', 'f', 'write', { duration: 1100 });
    if (now(3)) k.go('cd', 'c', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A vault of real data has a cut link: it stays out. The made-up Acme BillPay docs, Faker with a fixed seed and the last 4 digits of a test card feed the fake database of the helper.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [prove, jobs, small, canvas, metrics, fake][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['What does a reviewer read first?', 'The README', 'good'], ['Eval numbers?', b < 1 ? 'Not shown yet' : 'Metric, baseline, result', b < 1 ? 'warn' : 'good'],
        ['A failure story?', b < 2 ? 'Not written yet' : 'Found and fixed', b < 2 ? 'warn' : 'good']],
      [['Jobs so far?', ['1 of 3', '2 of 3', '3 of 3', '3 of 3'][b], b < 2 ? 'warn' : 'good'], ['Who approves the payment?', b < 2 ? 'Not asked yet' : 'The user', b < 2 ? 'warn' : 'good'],
        ['New code for the parts?', b < 3 ? 'Not checked yet' : 'None: import in place', b < 3 ? 'warn' : 'good']],
      [['Turns that work, 3 steps?', b < 1 ? 'Not measured yet' : '86%', b < 1 ? 'warn' : 'warn'], ['Turns that work, 12 steps?', b < 2 ? 'Not measured yet' : '54%', b < 2 ? 'warn' : 'bad'],
        ['The scope?', b < 3 ? 'Too big' : '3 jobs, 1 write action', b < 3 ? 'bad' : 'good']],
      [['Does it need AI?', b < 1 ? 'Ask first' : 'Yes: plain code is not enough', b < 1 ? 'warn' : 'good'], ['Canvas fields?', b < 1 ? 'Not started' : '9 short answers', b < 1 ? 'warn' : 'good'],
        ['Scope checked?', b < 3 ? 'Not yet' : 'PASS in one second', b < 3 ? 'warn' : 'good']],
      [['Can "fast answers" fail?', 'Never: no number', 'bad'], ['Levels with a number?', ['0 of 3', '1 of 3', '3 of 3', '3 of 3'][b], b < 2 ? 'warn' : 'good'],
        ['Guardrails?', b < 3 ? 'Not set yet' : 'Must not get worse', b < 3 ? 'warn' : 'good']],
      [['Real data in the repo?', 'None', 'good'], ['Same data each run?', b < 2 ? 'Not set yet' : 'Yes: a fixed seed', b < 2 ? 'warn' : 'good'],
        ['Card digits kept?', b < 3 ? 'Not set yet' : 'The last 4 only', b < 3 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w12d1', title: 'Pick and scope the project', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['message', '#efb041', 1], ['write', '#5d5466', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.408, "beats": [{"t": 0.5, "d": 5.496, "text": "A hiring manager opens your repo and gives it a few minutes. The README comes first."}, {"t": 6.746, "d": 4.01, "text": "They look for eval numbers: the metric, the baseline and the result."}, {"t": 11.506, "d": 5.603, "text": "Then the cost per request, the p95 latency, and a failure that you found and fixed."}, {"t": 17.859, "d": 4.249, "text": "A thin wrapper is one model call with nothing around it. It proves little."}], "rule": ["warn", "The trap", "One model call with nothing around it proves little."]}, {"dur": 26.832, "beats": [{"t": 0.5, "d": 6.995, "text": "The Bill-pay helper has three jobs. First, it answers policy questions from the docs, with a cited source."}, {"t": 8.245, "d": 3.493, "text": "Second, it looks up the bills of the user through read tools."}, {"t": 12.488, "d": 6.466, "text": "Third, it prepares one payment. The user must approve it before it runs."}, {"t": 19.703, "d": 5.829, "text": "Each part comes from an earlier project. The helper imports it in place and copies nothing."}], "rule": ["insight", "Key idea", "Reuse the parts in place. Copy nothing."]}, {"dur": 24.194, "beats": [{"t": 0.5, "d": 6.953, "text": "Picture a big plan: five agents, a vector database cluster and voice. Every step of a turn can fail."}, {"t": 8.203, "d": 5.912, "text": "Say each step works 95% of the time. Three steps in a row work 86% of the time."}, {"t": 14.865, "d": 2.653, "text": "Twelve steps in a row work only 54% of the time."}, {"t": 18.269, "d": 4.625, "text": "So the capstone keeps at most three jobs, and exactly one write action: the payment."}], "rule": ["next", "Rule", "At most three jobs, and exactly one write action."]}, {"dur": 28.33, "beats": [{"t": 0.5, "d": 8.002, "text": "First, ask one question: does this need AI at all? If a SQL query does the job, write that."}, {"t": 9.252, "d": 7.057, "text": "Then fill in the canvas: nine short fields. Risks, the human step, cost and upkeep get the most care."}, {"t": 17.059, "d": 5.567, "text": "Turn the canvas into SCOPE.md. It adds success metrics, and a list of what you leave out."}, {"t": 23.376, "d": 3.654, "text": "A lint script checks the scope in one second, before any code."}], "rule": ["tip", "Tip", "A cut on a page costs a minute. A cut in a half-built repo costs days."]}, {"dur": 32.097, "beats": [{"t": 0.5, "d": 5.113, "text": "A metric without a number is a wish. \"Fast answers\" can never fail a test."}, {"t": 6.363, "d": 7.178, "text": "At the top, the outcome: fewer tickets that ask when a payment is due. In a capstone, it stays a guess."}, {"t": 14.291, "d": 10.596, "text": "Then the product: 80% of questions solved with no hand-off. Then model and system: 90% of eval cases pass, and p95 stays under 4 seconds."}, {"t": 25.636, "d": 5.16, "text": "Guardrails must not get worse: zero payments without approval, and zero card numbers in replies."}], "rule": ["next", "Rule", "A metric without a number is a wish."]}, {"dur": 24.053, "beats": [{"t": 0.5, "d": 6.771, "text": "Build on fake data only. Keep out employer documents, real customer data and real card numbers."}, {"t": 8.021, "d": 3.447, "text": "The policy docs are the made-up Acme BillPay docs."}, {"t": 12.218, "d": 5.299, "text": "Users and bills come from Faker, with a fixed seed. Every run gives the same data."}, {"t": 18.267, "d": 4.486, "text": "Cards keep only the last four digits of a test card, such as 4242."}], "rule": ["warn", "Watch out", "No employer documents, no real customers, no real card numbers."]}]} };
  window.LESSON_STAGE = keep;
})();
