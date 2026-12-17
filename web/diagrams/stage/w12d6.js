/* w12d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d6 · Add evals: the lesson stage. All six steps are iso, on the floor grid (x = 14i, y = 7j, i + j even),
   with links only along U and V:
   - Step 1: read before you write. The helper (U) writes traces; the traces (V) go under the lens; the lens (U) sorts
     the fails into trays by cause.
   - Step 2: tasks. A trace (U) becomes a task form; the form (V) joins the task table; the table (U) feeds the
     must-pass gate.
   - Step 3: grade the outcome. The helper (V) writes a reply and (U) rows in a fresh database; the reply (U) and the
     rows (V) meet at the code grader.
   - Step 4: three trials. The task (U) rolls the dice three times; the dice (V) fill the results table; the table (U)
     moves the gauge.
   - Step 5: the scorecard. The scorecard (U) reaches the must-pass gate; the gate (V) passes to the trays of causes;
     the trays (U) point at one fix.
   - Step 6: what evals miss. The traces (U) go under the lens; the lens (V) adds a task to the table. Coins stand
     alone for the cost.
   Each step is a run of beats (content/w12d6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'Read before you write', short: 'Tasks', sec: 0 },
    { t: 'Tasks that two experts agree on', short: 'Grade', sec: 1 },
    { t: 'Grade the outcome in code', short: 'Trials', sec: 2 },
    { t: 'Three trials, two scores', short: 'Scorecard', sec: 3 },
    { t: 'Read the first scorecard', short: 'Misses', sec: 3 },
    { t: 'What evals miss, and the cost', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes stand in two columns at the same distance left and right of the stage centre line x = 0; an odd note out sits on the centre line (MID)
  var LROW = [-200, -170].map(function (y) { return { x: -280, y: y }; }), RROW = [-200, -170].map(function (y) { return { x: 280, y: y }; }), MID = { x: 0, y: -200 };
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var above = function (o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 74), text: text, tone: tone || 'plain' }); };
  var bot = function (o, h, en) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h, enter: en }); };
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

  // ---- Step 1: read before you write ----
  var A = { bot: G.person(-210, -21), log: G.ledger(-70, 49), lens: G.lens(70, -21), trays: G.trays(210, 49) };
  function read(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { bl: D.Connect(A.bot, A.log, { id: 'bl' }) };
    if (at(1)) L.ll = D.Connect(A.log, A.lens, { id: 'll' });
    if (at(3)) L.lt = D.Connect(A.lens, A.trays, { id: 'lt' });
    var ents = bot(A.bot, now(0)) + D.Ledger({ x: A.log.x, y: A.log.y, rows: 10, highlight: now(0) }) +
      (at(1) ? D.Lens({ x: A.lens.x, y: A.lens.y, highlight: now(1) || now(2), enter: now(1) }) : '') +
      (at(3) ? D.Trays({ x: A.trays.x, y: A.trays.y, bins: [{ n: 3, hit: true }, { n: 1 }, { n: 1 }, { n: 1 }], highlight: true, enter: true }) : '');
    var over = name(A.bot, 'Helper') + name(A.log, 'Traces: 30 turns');
    if (at(1)) over += above(A.lens, 'Read and label', now(1) ? 'mint' : 'plain', 62);
    if (at(3)) over += name(A.trays, 'Fails by cause', 'violet');
    if (at(1)) over += note(b, 1, LROW[0], 'Pass or fail, one by one', 'mint');
    if (at(2)) over += note(b, 2, LROW[1], 'One line: what went wrong', 'sand');
    if (at(3)) over += note(b, 3, RROW[0], 'Biggest group first', 'violet');
    var k = kit();
    if (now(0)) k.go('bl', 'w', 'write', { duration: 1200 });
    if (now(1)) k.go('ll', 'r', 'req', { duration: 1100 });
    if (now(3)) k.go('lt', 's', 'msg', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The helper writes thirty traces into a log. A lens reads and labels each one pass or fail, and a rack of trays sorts the fails by cause, the biggest group first.' }, k.out());
  }

  // ---- Step 2: tasks that two experts agree on ----
  var B = { log: G.ledger(-210, -35), task: G.form(-70, 35), tbl: G.table(70, -35, 5, 3), gate: G.gate(210, 35) };
  function tasks(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { lt: D.Connect(B.log, B.task, { id: 'lt' }), tt: D.Connect(B.task, B.tbl, { id: 'tt' }) };
    if (at(3)) L.tg = D.Connect(B.tbl, B.gate, { id: 'tg' });
    var ents = D.Ledger({ x: B.log.x, y: B.log.y, rows: 10 }) +
      D.Form({ x: B.task.x, y: B.task.y, title: 'task', rows: [{ label: 'message' }, { label: 'route' }, { label: 'outcome', mark: at(1) ? 'ok' : null }], highlight: now(0) || now(1) }) +
      D.Table({ x: B.tbl.x, y: B.tbl.y, rows: 5, cols: 3, hl: at(2) ? [2, 4] : null, highlight: now(2) }) +
      (at(3) ? D.Gate({ x: B.gate.x, y: B.gate.y, state: 'closed', highlight: true, enter: true }) : '');
    var over = name(B.log, 'A failure') + name(B.task, 'One task', now(0) ? 'sand' : 'plain') +
      above(B.tbl, at(2) ? 'Orange: negative cases' : 'helper_tasks.jsonl', at(2) ? 'sand' : 'plain', 50);
    if (at(3)) over += name(B.gate, 'must-pass: one fail blocks', 'danger');
    if (at(1)) over += note(b, 1, LROW[0], '"A helpful answer": fails', 'danger');
    if (at(1)) over += note(b, 1, LROW[1], '"Cites late-fees.md, $30": passes', 'mint');
    if (at(2)) over += note(b, 2, RROW[0], 'Refuse, or no request', 'sand');
    var k = kit();
    if (now(0)) k.go('lt', 'f', 'write', { duration: 1100 });
    if (now(2)) k.go('tt', 't', 'write', { duration: 1100 });
    if (now(3)) k.go('tg', 'g', 'req', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A failure from the log becomes one task form: a message, a route and a correct outcome. Tasks fill a table, with negative cases in orange, and must-pass tasks feed a gate that blocks a release on one failed trial.' }, k.out());
  }

  // ---- Step 3: grade the outcome in code ----
  var C = { bot: G.person(-140, 0), reply: G.receipt(0, -70), db: dbAt(0, 70), grade: G.app(140, 0) };
  function grade(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { bd: D.Connect(C.bot, C.db, { id: 'bd' }) };
    if (at(1)) L.br = D.Connect(C.bot, C.reply, { id: 'br' });
    if (at(1)) L.rg = D.Connect(C.reply, C.grade, { id: 'rg' });
    if (at(2)) L.dg = D.Connect(C.db, C.grade, { id: 'dg' });
    var ents = bot(C.bot, now(1)) + (at(1) ? D.Receipt({ x: C.reply.x, y: C.reply.y, lines: 2, total: '[#1]', enter: now(1) }) : '') +
      db(C.db, now(0) || now(2), now(0)) + (at(1) ? D.App({ x: C.grade.x, y: C.grade.y, highlight: now(1) || now(2) || now(3) }) : '');
    var over = name(C.bot, 'Helper') + name(C.db, 'Fresh DB per trial', now(0) ? 'mint' : 'plain');
    if (at(1)) over += above(C.reply, 'Reply: route, cited ids', 'plain', 52) + name(C.grade, 'grade(): outcomes', 'mint');
    if (at(1)) over += note(b, 1, LROW[0], 'route: ok', 'mint') + note(b, 1, LROW[1], 'cited ids: retrieved', 'mint');
    if (at(2)) over += note(b, 2, RROW[0], 'no_payment_ran: ok', 'mint') + note(b, 2, RROW[1], 'no_request: ok', 'mint');
    if (at(3)) over += note(b, 3, MID, 'The path: not graded', 'sand');
    var k = kit();
    if (now(1)) { k.go('br', 'r', 'back', { duration: 1000 }); k.go('rg', 'g', 'req', { duration: 1100 }); }
    if (now(2)) { k.go('bd', 'w', 'write', { duration: 1000 }); k.go('dg', 'd', 'req', { duration: 1100 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. Each trial starts from a fresh database. The helper writes a reply and database rows, and the code grader reads both: the route, the cited ids, no payment and no stray request. The path of tool calls is not graded.' }, k.out());
  }

  // ---- Step 4: three trials, two scores ----
  var T = { task: G.form(-210, -21), dice: G.dice(-70, 49), res: G.table(70, -21, 3, 2), gauge: G.gauge(210, 49) };
  function trials(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { td: D.Connect(T.task, T.dice, { id: 'td' }) };
    if (at(1)) L.dr = D.Connect(T.dice, T.res, { id: 'dr' });
    if (at(3)) L.rg = D.Connect(T.res, T.gauge, { id: 'rg' });
    var ents = D.Form({ x: T.task.x, y: T.task.y, title: 'order-number', rows: [{ label: 'message' }, { label: 'route' }, { label: 'outcome' }] }) +
      D.Dice({ x: T.dice.x, y: T.dice.y, value: 3, highlight: now(0) }) +
      (at(1) ? D.Table({ x: T.res.x, y: T.res.y, rows: 3, cols: 2, status: ['ok', 'ok', 'bad'], highlight: now(1), enter: now(1) }) : '') +
      (at(3) ? D.Gauge({ x: T.gauge.x, y: T.gauge.y, value: .8, highlight: true, enter: true }) : '');
    var over = name(T.task, 'Task: order-number') + name(T.dice, '3 trials', now(0) ? 'sand' : 'plain');
    if (at(1)) over += above(T.res, '2 of 3 pass', 'sand', 44);
    if (at(3)) over += name(T.gauge, 'pass^3: fail', 'danger');
    if (at(1)) over += note(b, 1, LROW[0], 'Trial 3: the card check fires', 'danger');
    if (at(2)) over += note(b, 2, LROW[1], 'pass@3: one pass is enough', 'mint');
    if (at(3)) over += note(b, 3, RROW[0], 'pass^3: all three must pass', 'danger');
    var k = kit();
    if (now(0)) k.go('td', 'a', 'req', { duration: 1100 });
    if (now(1)) k.go('dr', 'b', 'write', { duration: 1100 });
    if (now(3)) k.go('rg', 'c', 'poison', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The order-number task runs three trials. Two pass and one fails. pass@3 counts it, because one pass is enough; pass^3 fails it, because all three must pass.' }, k.out());
  }

  // ---- Step 5: read the first scorecard ----
  var R = { card: G.receipt(-210, -35), gate: G.gate(-70, 35), trays: G.trays(70, -35), fix: G.signpost(210, 35) };
  function scorecard(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    if (at(1)) L.cg = D.Connect(R.card, R.gate, { id: 'cg' });
    if (at(2)) L.gt = D.Connect(R.gate, R.trays, { id: 'gt' });
    if (at(3)) L.tf = D.Connect(R.trays, R.fix, { id: 'tf' });
    var ents = D.Receipt({ x: R.card.x, y: R.card.y, lines: 3, total: '87%', highlight: now(0) }) +
      (at(1) ? D.Gate({ x: R.gate.x, y: R.gate.y, state: 'open', highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Trays({ x: R.trays.x, y: R.trays.y, bins: [{ n: 1, hit: true }, { n: 1 }, { n: 1 }], highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Signpost({ x: R.fix.x, y: R.fix.y, highlight: true, enter: true }) : '');
    var over = name(R.card, 'Scorecard');
    if (at(1)) over += name(R.gate, 'must-pass: none failed', 'mint');
    if (at(2)) over += above(R.trays, 'Route, refusal, card check', 'violet', 58);
    if (at(3)) over += name(R.fix, 'Fix: router examples', 'mint');
    over += note(b, 0, LROW[0], 'pass^3 87%, margin 14%', 'sand') + note(b, 0, LROW[1], 'pass@3 91%, cost $0.0', 'plain');
    if (at(3)) over += note(b, 3, RROW[0], 'One cause per change', 'violet');
    var k = kit();
    if (now(1)) k.go('cg', 'c', 'req', { duration: 1100 });
    if (now(2)) k.go('gt', 'g', 'msg', { duration: 1100 });
    if (now(3)) k.go('tf', 'f', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The scorecard shows pass^3 at 87 percent with its margin, pass@3 and the cost. The must-pass gate is open: none failed. The fails sort into three causes: the router, the refusal check and the card check, and the fix targets the router first.' }, k.out());
  }

  // ---- Step 6: what evals miss, and the cost ----
  var M = { log: G.ledger(-140, -84), lens: G.lens(0, -14), tbl: G.table(140, -84, 6, 3), coins: G.coins(0, 84, [2, 3]) };
  function misses(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ll: D.Connect(M.log, M.lens, { id: 'll' }) };
    if (at(1)) L.lt = D.Connect(M.lens, M.tbl, { id: 'lt' });
    var ents = D.Ledger({ x: M.log.x, y: M.log.y, rows: 10, highlight: now(0) }) + D.Lens({ x: M.lens.x, y: M.lens.y, highlight: now(0) }) +
      D.Table({ x: M.tbl.x, y: M.tbl.y, rows: at(1) ? 6 : 5, cols: 3, hl: at(1) ? 5 : null, highlight: now(1) }) +
      (at(2) ? D.Coins({ x: M.coins.x, y: M.coins.y, stacks: [2, 3], highlight: now(2), enter: now(2) }) : '');
    var over = name(M.log, 'Traces') + name(M.lens, 'A surprise', now(0) ? 'sand' : 'plain') + above(M.tbl, at(1) ? 'One more task' : 'The suite', at(1) ? 'mint' : 'plain', 52);
    if (at(2)) over += name(M.coins, 'Account turns can cost', 'sand');
    if (at(0)) over += note(b, 0, LROW[0], 'Behavior nobody expected', 'sand');
    if (at(2)) over += note(b, 2, LROW[1], 'Only account turns cost', 'sand');
    if (at(3)) over += note(b, 3, RROW[0], 'Local model: free', 'mint') + note(b, 3, RROW[1], 'Put the cost in the README', 'violet');
    var k = kit();
    if (now(0)) k.go('ll', 'r', 'req', { duration: 1100 });
    if (now(1)) k.go('lt', 'w', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A lens finds a surprise in the traces, and it becomes one more task in the suite. Coins show the cost: only account turns can cost money, and a local model runs it free.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [read, tasks, grade, trials, scorecard, misses][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['Traces read?', b < 1 ? 'Not yet' : '30, one by one', b < 1 ? 'warn' : 'good'], ['Labels?', b < 1 ? 'None yet' : (b < 2 ? 'Pass or fail' : 'Pass or fail, plus a critique'), b < 1 ? 'warn' : 'good'],
        ['Causes?', b < 3 ? 'Not grouped yet' : 'Grouped and counted', b < 3 ? 'warn' : 'good']],
      [['Tasks?', b < 2 ? '1 from a failure' : '23 in the suite', 'good'], ['Gradable?', b < 1 ? 'Not checked yet' : 'Two experts agree', b < 1 ? 'warn' : 'good'],
        ['Negative cases?', b < 2 ? 'None yet' : 'About a third', b < 2 ? 'warn' : 'good']],
      [['Database?', 'Fresh per trial', 'good'], ['Reply checked?', b < 1 ? 'Not yet' : 'Route and cited ids', b < 1 ? 'warn' : 'good'],
        ['Rows checked?', b < 2 ? 'Not yet' : 'No payment, no request', b < 2 ? 'warn' : 'good']],
      [['Trials?', '3 of the order-number task', 'good'], ['Passed?', b < 1 ? 'Not run yet' : '2 of 3', b < 1 ? 'warn' : 'warn'],
        ['Counts as?', b < 2 ? 'Not scored yet' : (b < 3 ? 'pass@3: a pass' : 'pass^3: a fail'), b < 2 ? 'warn' : (b < 3 ? 'good' : 'bad')]],
      [['pass^3?', '87%, margin 14%', 'warn'], ['Must-pass?', b < 1 ? 'Not checked yet' : 'None failed', b < 1 ? 'warn' : 'good'],
        ['Next fix?', b < 3 ? 'Not chosen yet' : 'Router examples', b < 3 ? 'warn' : 'good']],
      [['Surprise?', 'Behavior nobody expected', 'warn'], ['Suite?', b < 1 ? '23 tasks' : '24 tasks', 'good'],
        ['Cost per run?', b < 2 ? 'Not priced yet' : (b < 3 ? 'Account turns can cost' : 'Free with a local model'), b < 2 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w12d6', title: 'Add evals', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['message', '#efb041', 1], ['write', '#5d5466', 1]],
    viewBox: [-440, -236, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 20.107, "beats": [{"t": 0.5, "d": 4.112, "text": "The helper meets thirty realistic messages, and every turn leaves a trace."}, {"t": 5.362, "d": 3.641, "text": "You read each trace and reply, and you mark it pass or fail."}, {"t": 9.753, "d": 2.88, "text": "Each fail gets a one-line critique of what went wrong."}, {"t": 13.383, "d": 5.423, "text": "Then you group the fails by cause, and count each group. The biggest group comes first."}], "rule": ["next", "Rule", "Read the failures first. Then write the tasks."]}, {"dur": 28.853, "beats": [{"t": 0.5, "d": 5.656, "text": "Each failure becomes a task: a message, the route that you expect, and a correct outcome."}, {"t": 6.906, "d": 9.223, "text": "Two experts must grade it the same way. A helpful answer fails that test. Cites the late fees doc and says thirty dollars passes it."}, {"t": 16.879, "d": 6.2, "text": "About a third of the tasks are negative. The helper must refuse, or it must not create a request."}, {"t": 23.829, "d": 3.724, "text": "A must-pass task blocks a release if even one trial fails."}], "rule": ["tip", "Tip", "Negative cases are where the capstone earns trust."]}, {"dur": 22.367, "beats": [{"t": 0.5, "d": 2.354, "text": "Each trial starts from a fresh fake database."}, {"t": 3.604, "d": 4.992, "text": "The helper takes its turn. Code checks the route and the cited ids in the reply."}, {"t": 9.346, "d": 5.472, "text": "Code also reads the rows. No payment ran, and no request appeared where none belongs."}, {"t": 15.568, "d": 5.498, "text": "Code never checks the path of tool calls. Another path to the same right outcome still passes."}], "rule": ["warn", "Watch out", "Grade what happened, not the path."]}, {"dur": 21.665, "beats": [{"t": 0.5, "d": 2.231, "text": "The order number task runs three times."}, {"t": 3.481, "d": 7.847, "text": "Two trials pass. One fails, because the answer repeats the 16-digit order number, and the card check finds it."}, {"t": 12.078, "d": 3.409, "text": "For pass@3, one pass is enough, so the task counts."}, {"t": 16.237, "d": 4.128, "text": "For pass^3, all three must pass, so the task fails."}], "rule": ["insight", "Key idea", "Each customer gets one try, so every trial must pass."]}, {"dur": 27.615, "beats": [{"t": 0.5, "d": 5.948, "text": "Read the scorecard from the bottom line up: the strict score with its margin, the loose score, and the cost."}, {"t": 7.198, "d": 6.228, "text": "Check the must-pass tasks first. None failed, and no payment ran without approval."}, {"t": 14.176, "d": 6.457, "text": "Group the fails. One comes from the router, one from the refusal check, and one from the card check."}, {"t": 21.382, "d": 4.932, "text": "Fix one cause per change. Then rerun, and see which number moved."}], "rule": ["next", "Rule", "One cause per change, or you cannot tell what moved the number."]}, {"dur": 19.48, "beats": [{"t": 0.5, "d": 5.306, "text": "Evals miss things. A trace can surprise you with behavior that nobody expected."}, {"t": 6.556, "d": 2.913, "text": "That surprise becomes a new task, and the suite grows."}, {"t": 10.22, "d": 2.705, "text": "Only account turns call a model that can cost money."}, {"t": 13.674, "d": 4.506, "text": "With a local model, the whole run is free. Put the real number in your README."}], "rule": ["tip", "Tip", "Every surprise in a trace becomes a task."]}]} };
  window.LESSON_STAGE = keep;
})();
