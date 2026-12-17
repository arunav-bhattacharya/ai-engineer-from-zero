/* w12d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d3 · Build the core: the lesson stage. All six steps are iso, on the floor grid (x = 14i, y = 7j, i + j even),
   with links only along U and V:
   - Step 1: a thin slice. The user (U) asks the router; the router sends the message (V) to a stub; the stub writes
     the trace (U).
   - Step 2: one stub at a time. The router sends policy (V), account (U) and other (-V) to three stubs; the RAG bot
     and then the small agent replace two of them.
   - Step 3: same seed, same data. The seed dice (U) and the pinned version key (V) feed Faker; Faker builds the
     database (V); an eval reads it (U).
   - Step 4: only the last 4 digits. The real-data vault has a cut link (U) to the database; a test card feeds it (V);
     the helper (V) writes a masked trace (U).
   - Step 5: a router that fails safe. The model (U) replies to the label match; the match sends policy (V),
     account (U) or other (-V).
   - Step 6: shape, not rules. The model (U) fills the schema form; the form passes (V) to the rules gate; the gate
     stays closed in front of the payments (U).
   Each step is a run of beats (content/w12d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'A thin slice, end to end', short: 'Stubs', sec: 0 },
    { t: 'One stub at a time', short: 'Fake data', sec: 0 },
    { t: 'Same seed, same data', short: 'Cards', sec: 1 },
    { t: 'Only the last 4 digits', short: 'The router', sec: 1 },
    { t: 'A router that fails safe', short: 'Schemas', sec: 2 },
    { t: 'Shape, not rules', short: '', sec: 3 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes stand in two columns at the same distance left and right of the stage centre line x = 0
  var LROW = [-200, -170].map(function (y) { return { x: -280, y: y }; }), RROW = [-200, -170].map(function (y) { return { x: 280, y: y }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var bot = function (o, h, face, dim, en) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h, dim: dim, enter: en }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h, en) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h, enter: en }); };
  var blkAt = function (x, y) { return { x: x, y: y, a: 30, t: 24 }; };
  var stub = function (o, h, dim) { return D.Block({ x: o.x, y: o.y, a: 30, t: 24, mat: 'slab', icon: 'file', highlight: h, dim: dim }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Step 1: a thin slice ----
  var A = { user: G.person(-210, -21), route: G.signpost(-70, 49), stub: blkAt(70, -21), log: G.ledger(210, 49) };
  function slice(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ur: D.Connect(A.user, A.route, { id: 'ur' }) };
    if (at(1)) L.rs = D.Connect(A.route, A.stub, { id: 'rs' });
    if (at(3)) L.sl = D.Connect(A.stub, A.log, { id: 'sl' });
    var ents = D.Person({ x: A.user.x, y: A.user.y, role: 'customer', face: 'right', highlight: now(0) }) +
      D.Signpost({ x: A.route.x, y: A.route.y, highlight: now(1), arms: [{ dir: 'V', label: 'policy', on: at(1) }, { dir: 'U', label: 'account' }] }) +
      (at(1) ? stub(A.stub, now(2)) : '') + (at(3) ? D.Ledger({ x: A.log.x, y: A.log.y, rows: 1, highlight: true, enter: true }) : '');
    var over = name(A.user, 'User') + name(A.route, 'Router: one cheap call', now(1) ? 'mint' : 'plain');
    if (at(1)) over += name(A.stub, 'Stub: fixed text', now(2) ? 'sand' : 'plain');
    if (at(3)) over += name(A.log, 'Trace: one line per turn', 'mint');
    over += S({ x: -260, y: -157, text: 'When does AutoPay run?', from: 'person', tail: 'bl', max: 200 });
    if (at(2)) over += S({ x: -22, y: -177, text: 'Policy answers arrive later.', from: 'bot', tail: 'bl', max: 200 });
    if (at(3)) over += note(b, 3, RROW[0], 'route, message, answer, ms', 'mint');
    var k = kit();
    if (now(0)) k.go('ur', 'm', 'req', { duration: 1200 });
    if (now(1)) k.go('rs', 'r', 'req', { duration: 1100 });
    if (now(3)) k.go('sl', 't', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A user asks when AutoPay runs. The router signpost sends the message to a stub, which answers with fixed text, and the stub writes one line to the trace ledger.' }, k.out());
  }

  // ---- Step 2: one stub at a time ----
  var B = { route: G.signpost(-70, 21), pol: blkAt(70, -49), acc: blkAt(70, 91), oth: blkAt(-210, 91), tools: G.tool(210, 21) };
  function stubs(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { rp: D.Connect(B.route, B.pol, { id: 'rp' }), ra: D.Connect(B.route, B.acc, { id: 'ra' }), ro: D.Connect(B.route, B.oth, { id: 'ro' }) };
    if (at(2)) L.at = D.Connect(B.acc, B.tools, { id: 'at', heads: 'both' });
    var ents = D.Signpost({ x: B.route.x, y: B.route.y, arms: [{ dir: 'V', label: 'policy' }, { dir: 'U', label: 'account' }, { dir: '-V', label: 'other' }] }) +
      (at(1) ? D.Shelf({ x: B.pol.x, y: B.pol.y, highlight: now(1), enter: now(1) }) : stub(B.pol, now(0))) +
      (at(2) ? bot(B.acc, now(2), 'right', false, now(2)) + D.Tool({ x: B.tools.x, y: B.tools.y, enter: now(2) }) : stub(B.acc, now(0))) +
      stub(B.oth, now(0));
    var over = name(B.route, 'Router') + name(B.pol, at(1) ? 'The RAG bot' : 'Policy stub', at(1) ? 'mint' : 'plain') +
      name(B.acc, at(2) ? 'A small agent' : 'Account stub', at(2) ? 'violet' : 'plain') + name(B.oth, 'Other: a handoff') +
      (at(2) ? name(B.tools, 'Read tools') : '');
    over += note(b, 0, LROW[0], 'Three stubs, all working', 'sand');
    if (at(1)) over += note(b, 1, LROW[1], 'Add RAG: the policy path', 'mint');
    if (at(2)) over += note(b, 2, RROW[0], 'Add tools: the account path', 'violet');
    if (at(3)) over += note(b, 3, RROW[1], 'Still runs end to end', 'mint');
    var k = kit();
    if (now(1)) k.go('rp', 'p', 'req', { duration: 1100 });
    if (now(2)) k.go('at', 'a', 'req', { duration: 1100 });
    if (now(3)) { k.go('rp', 'p3', 'req', { duration: 1000 }); k.go('ra', 'a3', 'req', { duration: 1000 }); k.go('ro', 'o3', 'msg', { duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The router sends messages to three stubs: policy, account and other. The cited RAG bot replaces the policy stub, then a small agent with tools replaces the account stub. The skeleton still runs.' }, k.out());
  }

  // ---- Step 3: same seed, same data ----
  var C = { dice: G.dice(-210, -49), key: G.key(-210, 91), faker: G.app(-70, 21), db: dbAt(70, -49), evals: G.table(210, 21, 4, 2) };
  function seed(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { fd: D.Connect(C.faker, C.db, { id: 'fd' }) };
    if (at(1)) L.df = D.Connect(C.dice, C.faker, { id: 'df' });
    if (at(2)) L.kf = D.Connect(C.key, C.faker, { id: 'kf' });
    if (at(3)) L.de = D.Connect(C.db, C.evals, { id: 'de' });
    var ents = D.App({ x: C.faker.x, y: C.faker.y, highlight: now(0) }) + db(C.db, now(0)) +
      (at(1) ? D.Dice({ x: C.dice.x, y: C.dice.y, value: 4, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Key({ x: C.key.x, y: C.key.y, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Table({ x: C.evals.x, y: C.evals.y, rows: 4, cols: 2, status: ['ok', 'ok', 'ok', 'ok'], highlight: true, enter: true }) : '');
    var over = name(C.faker, 'fakedata.py') + name(C.db, 'Users, bills, payments', now(0) ? 'mint' : 'plain');
    if (at(1)) over += name(C.dice, 'Seed: 4321', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(C.key, 'Pin: faker==40.43.0', now(2) ? 'mint' : 'plain');
    if (at(3)) over += name(C.evals, 'Eval: BILL-1004 is u-101', 'mint');
    if (at(1)) over += note(b, 1, LROW[0], 'Same seed: same rows', 'mint');
    if (at(2)) over += note(b, 2, LROW[1], 'Same version: same output', 'mint');
    if (at(3)) over += note(b, 3, RROW[0], 'Passes next month too', 'violet');
    var k = kit();
    if (now(0)) k.go('fd', 'w', 'write', { duration: 1100 });
    if (now(1)) k.go('df', 's', 'msg', { duration: 1000 });
    if (now(3)) k.go('de', 'e', 'back', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The fake data script builds a database of users, bills and payments. A seed die and a pinned version key feed it, so an eval table that reads the database passes on every run.' }, k.out());
  }

  // ---- Step 4: only the last 4 digits ----
  var F = { vault: G.vault(-210, -49), card: G.card(-210, 91), db: dbAt(-70, 21), app: G.app(70, -49), log: G.ledger(210, 21) };
  function cards(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { vd: D.Connect(F.vault, F.db, { id: 'vd', variant: 'cut' }) };
    if (at(1)) L.cd = D.Connect(F.card, F.db, { id: 'cd' });
    if (at(3)) { L.da = D.Connect(F.db, F.app, { id: 'da' }); L.al = D.Connect(F.app, F.log, { id: 'al' }); }
    var ents = D.Vault({ x: F.vault.x, y: F.vault.y, highlight: now(0) }) + db(F.db, now(2)) +
      (at(1) ? D.Card({ x: F.card.x, y: F.card.y, last4: '4242', highlight: now(1), enter: now(1) }) : '') +
      (at(3) ? D.App({ x: F.app.x, y: F.app.y, enter: true }) + D.Ledger({ x: F.log.x, y: F.log.y, rows: 2, highlight: true, enter: true }) : '');
    var over = name(F.vault, 'Real card data', 'danger') + name(F.db, 'helper.db', now(2) ? 'mint' : 'plain');
    if (at(1)) over += name(F.card, 'Test card: last 4 only', 'mint');
    if (at(3)) over += name(F.app, 'Helper') + name(F.log, 'Trace: [CARD]', 'mint');
    over += note(b, 0, LROW[0], 'No real card numbers', 'danger');
    if (at(2)) over += note(b, 2, LROW[1], 'No full number stored', 'mint');
    if (at(3)) over += note(b, 3, RROW[0], 'The trace masks card shapes', 'violet');
    var k = kit();
    if (now(1)) k.go('cd', 'c', 'write', { duration: 1100 });
    if (now(3)) k.go('al', 't', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A vault of real card data has a cut link to the database. A test card adds only its last 4 digits. The helper writes a trace in which a card number shows as [CARD].' }, k.out());
  }

  // ---- Step 5: a router that fails safe ----
  var R = { llm: G.model(-140, -70), match: G.signpost(0, 0), pol: G.shelf(140, -70), acc: G.person(140, 70), oth: G.person(-140, 70) };
  function safe(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var safeNow = at(2);
    var L = { lm: D.Connect(R.llm, R.match, { id: 'lm' }), mp: D.Connect(R.match, R.pol, { id: 'mp', variant: 'dashed' }),
      ma: D.Connect(R.match, R.acc, { id: 'ma', variant: b === 0 ? 'solid' : 'dashed' }), mo: D.Connect(R.match, R.oth, { id: 'mo', variant: safeNow ? 'solid' : 'dashed' }) };
    var ents = D.Model({ x: R.llm.x, y: R.llm.y, mat: 'orange', highlight: b < 2 }) +
      D.Signpost({ x: R.match.x, y: R.match.y, highlight: now(1), arms: [{ dir: 'V', label: 'policy' }, { dir: 'U', label: 'account', on: b === 0 }, { dir: '-V', label: 'other', on: safeNow }] }) +
      D.Shelf({ x: R.pol.x, y: R.pol.y, dim: safeNow }) + bot(R.acc, b === 0, 'right', safeNow) +
      D.Person({ x: R.oth.x, y: R.oth.y, role: 'person', face: 'right', highlight: safeNow });
    var over = name(R.llm, 'Router model') + name(R.match, 'intent.py: match the label') + name(R.pol, 'Policy') +
      name(R.acc, 'Account', b === 0 ? 'mint' : 'plain') + name(R.oth, 'Other: no action', safeNow ? 'mint' : 'plain');
    if (b === 0) over += S({ x: -126, y: -125, text: 'Account.', from: 'bot', tail: 'bl', max: 200 });
    if (b >= 1) over += S({ x: -45, y: -125, text: 'This is about policy, or maybe account.', from: 'bot', tail: 'bl', max: 240 });
    over += note(b, 0, LROW[0], 'Case does not matter', 'mint');
    if (at(1)) over += note(b, 1, LROW[1], 'Two labels match', 'danger');
    if (at(2)) over += note(b, 2, RROW[0], 'Unclear: other', 'mint');
    if (at(3)) over += note(b, 3, RROW[1], 'No payment can start', 'violet');
    var k = kit();
    if (now(0)) k.go('ma', 'a', 'req', { duration: 1100 });
    if (now(1)) k.go('lm', 'l', 'msg', { duration: 1100 });
    if (now(2)) k.go('mo', 'o', 'msg', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The router model replies with a label, and intent.py matches it. A clear label, in any case, goes to its path. A reply with two labels goes to other, the path that takes no action.' }, k.out());
  }

  // ---- Step 6: shape, not rules ----
  var T = { llm: G.model(-210, -21), form: G.form(-70, 49), gate: G.gate(70, -21), pay: dbAt(210, 49) };
  function shape(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { lf: D.Connect(T.llm, T.form, { id: 'lf' }), fg: D.Connect(T.form, T.gate, { id: 'fg' }), gp: D.Connect(T.gate, T.pay, { id: 'gp', variant: at(3) ? 'cut' : 'dashed' }) };
    var rows = [{ label: 'bill_id', mark: at(1) ? 'ok' : null }, { label: 'amount', mark: at(1) ? 'ok' : null }, { label: 'pay_date', mark: at(1) ? 'ok' : null }];
    var ents = D.Model({ x: T.llm.x, y: T.llm.y, mat: 'orange', highlight: now(0) }) +
      D.Form({ x: T.form.x, y: T.form.y, title: 'schema', rows: rows, highlight: now(1) || now(2) }) +
      D.Gate({ x: T.gate.x, y: T.gate.y, state: 'closed', highlight: now(3) }) + db(T.pay, false);
    var over = name(T.llm, 'Model') + name(T.form, at(1) ? 'Shape: ok' : 'Strict schema', at(1) ? 'mint' : 'plain') +
      name(T.gate, 'Rules, in code', now(3) ? 'mint' : 'plain') + name(T.pay, 'Payments');
    over += S({ x: -100, y: -150, text: '{"amount_usd": 20000, "pay_date": "2020-01-01"}', from: 'bot', tail: 'bl', max: 260 });
    if (at(2)) over += note(b, 2, LROW[0], 'No maximum, no minimum', 'danger');
    if (at(3)) over += note(b, 3, RROW[0], 'Over $10,000: refused', 'mint') + note(b, 3, RROW[1], 'Date in the past: refused', 'mint');
    var k = kit();
    if (now(0)) k.go('lf', 'j', 'req', { duration: 1100 });
    if (now(1)) k.go('fg', 'f', 'req', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A model proposes a payment of 20,000 dollars as JSON. The strict schema form accepts its shape. The rules gate in code stays closed, so the payment never reaches the payments table.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [slice, stubs, seed, cards, safe, shape][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['Which path?', b < 1 ? 'Not labelled yet' : 'Policy', b < 1 ? 'warn' : 'good'], ['The answer?', b < 2 ? 'Not yet' : 'A stub: fixed text', b < 2 ? 'warn' : 'warn'],
        ['Trace line?', b < 3 ? 'Not written yet' : 'Written', b < 3 ? 'warn' : 'good']],
      [['Real parts so far?', ['0 of 3', '1 of 3', '2 of 3', '2 of 3'][b], b < 1 ? 'warn' : 'good'], ['Still runs end to end?', 'Yes', 'good'],
        ['Parts changed per swap?', 'One', 'good']],
      [['Same data each run?', b < 1 ? 'Not sure yet' : 'Yes: a fixed seed', b < 1 ? 'warn' : 'good'], ['Same data next month?', b < 2 ? 'Not sure yet' : 'Yes: a pinned version', b < 2 ? 'warn' : 'good'],
        ['Eval cases?', b < 3 ? 'Not run yet' : 'Stable', b < 3 ? 'warn' : 'good']],
      [['Real card numbers?', 'None', 'good'], ['Digits stored per card?', b < 1 ? 'Not set yet' : 'The last 4', b < 1 ? 'warn' : 'good'],
        ['Card numbers in the trace?', b < 3 ? 'Not checked yet' : 'Masked: [CARD]', b < 3 ? 'warn' : 'good']],
      [['The label?', ['account', 'policy and account', 'other', 'other'][b], b === 1 ? 'bad' : 'good'], ['Case matters?', 'No', 'good'],
        ['Can it start a payment?', b < 2 ? (b ? 'Unclear' : 'Only after approval') : 'No: no action', b === 1 ? 'warn' : 'good']],
      [['Shape valid?', b < 1 ? 'Not checked yet' : 'Yes', b < 1 ? 'warn' : 'good'], ['Amount limit in the schema?', b < 2 ? 'Not checked yet' : 'None', b < 2 ? 'warn' : 'bad'],
        ['Payment written?', b < 3 ? 'Not yet' : 'No: refused in code', b < 3 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w12d3', title: 'Build the core', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['message', '#efb041', 1], ['write', '#5d5466', 1]],
    viewBox: [-440, -226, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.056, "beats": [{"t": 0.5, "d": 3.437, "text": "A message goes in: when does AutoPay run?"}, {"t": 4.687, "d": 3.547, "text": "One cheap router call puts the label policy on it."}, {"t": 8.983, "d": 5.324, "text": "A stub answers with fixed text, because the real policy path does not exist yet."}, {"t": 15.057, "d": 5.699, "text": "The code writes one trace line for the turn: the route, the message, the answer and the time."}], "rule": ["next", "Rule", "Make it run from end to end first."]}, {"dur": 21.519, "beats": [{"t": 0.5, "d": 4.003, "text": "Each path starts as a stub, a placeholder with a fixed answer."}, {"t": 5.253, "d": 4.687, "text": "In the lesson Add RAG, the cited RAG bot replaces the policy stub."}, {"t": 10.691, "d": 4.765, "text": "In the lesson Add tools, a small agent with tools replaces the account stub."}, {"t": 16.206, "d": 4.014, "text": "Each swap changes one part. The skeleton keeps working the whole time."}], "rule": ["insight", "Key idea", "The skeleton never stops running."]}, {"dur": 23.407, "beats": [{"t": 0.5, "d": 5.072, "text": "fakedata.py builds the fake database: users, bills and payments."}, {"t": 6.322, "d": 4.977, "text": "A fixed seed, 4321, gives the same users and bills on every run."}, {"t": 12.05, "d": 3.594, "text": "A pinned Faker version keeps the output the same next month too."}, {"t": 16.393, "d": 5.713, "text": "So an eval can rely on BILL-1004 and user u-101, and still pass."}], "rule": ["tip", "Tip", "Pin the version as well as the seed."]}, {"dur": 18.301, "beats": [{"t": 0.5, "d": 4.665, "text": "Real card numbers stay out. The vault of real data has no link."}, {"t": 5.915, "d": 3.945, "text": "Each fake card keeps only the last 4 digits of a Stripe test card."}, {"t": 10.61, "d": 2.682, "text": "A full card number never exists in this database."}, {"t": 14.041, "d": 2.96, "text": "And the trace masks anything that looks like a card, as [CARD]."}], "rule": ["warn", "Watch out", "The database cannot leak a number that it never stores."]}, {"dur": 23.633, "beats": [{"t": 0.5, "d": 6.524, "text": "The router replies Account, with a capital letter and a period. The code ignores case and accepts it."}, {"t": 7.774, "d": 5.085, "text": "Now the router replies: policy, or maybe account. Two labels match."}, {"t": 13.609, "d": 4.995, "text": "Two labels, or no label at all, become other: the path that takes no action."}, {"t": 19.354, "d": 2.979, "text": "So a confused label can never start a payment."}], "rule": ["next", "Rule", "When the label is unclear, take the path that does nothing."]}, {"dur": 21.387, "beats": [{"t": 0.5, "d": 3.833, "text": "A model proposes a payment of $20,000 as JSON."}, {"t": 5.083, "d": 4.929, "text": "The strict schema checks the shape. The amount is a number, so the schema accepts it."}, {"t": 10.762, "d": 4.753, "text": "The schema cannot say at most $10,000. It has no number limits."}, {"t": 16.265, "d": 3.822, "text": "So a check in code refuses the amount, and the date in the past too."}], "rule": ["warn", "The trap", "A schema checks shape. Code checks rules."]}]} };
  window.LESSON_STAGE = keep;
})();
