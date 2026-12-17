/* w12d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d2 · Design: the lesson stage. All six steps are iso, on the floor grid (x = 14i, y = 7j, i + j even), with
   links only along U and V:
   - Step 1: build in layers. A stack grows from the model and its context up to the write actions; a trace ledger
     beside it stands for observability from the first day.
   - Step 2: workflow first. The user sends a message (U) to the router; the router sends policy questions (V) to the
     docs, bill questions (U) to a small agent with its tools (V), and the rest (-V) to a person.
   - Step 3 (point-symmetric about the stage centre): where the money rules live. The prompt (dashed, -V) asks the agent; the agent proposes (U) to the
     executor; the rules form (-U) feeds the executor; the executor asks the gate (V), a person approves (-V), and
     the gate writes the payment (U).
   - Step 4: least privilege. The agent holds a token (U); the token pays (V); scope, time and cap objects stand
     around it, and the revoke switch cuts the link.
   - Step 5: a design doc and ADRs. DESIGN.md (U), ADR 0001 (-V), ADR 0002 (V) and ADR 0005 (-U) feed the design
     check in the middle.
   - Step 6: budget before you build. budget.py prices a turn on Haiku (U) and on Sonnet (V); the Haiku eval run (U)
     goes into the README (V).
   Each step is a run of beats (content/w12d2.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'Build in layers, write actions last', short: 'Workflow first', sec: 0 },
    { t: 'Workflow first, one small agent', short: 'Money rules', sec: 1 },
    { t: 'Where the money rules live', short: 'Least privilege', sec: 2 },
    { t: 'Least privilege', short: 'Design doc', sec: 2 },
    { t: 'A design doc and ADRs', short: 'Budget', sec: 3 },
    { t: 'Budget before you build', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes stand in two columns at the same distance left and right of the stage centre line x = 0
  var LROW = [-200, -170, -140].map(function (y) { return { x: -280, y: y }; }), RROW = [-200, -170, -140].map(function (y) { return { x: 280, y: y }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var bot = function (o, h, face, dim, en) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h, dim: dim, enter: en }); };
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

  // ---- Step 1: build in layers ----
  var LAY = [{ name: 'Write actions', tone: 'danger' }, { name: 'A cache' }, { name: 'A router and a gateway' }, { name: 'Guardrails' }, { name: 'Model + context: retrieval', tone: 'mint' }];
  var St = { x: 0, hu: 50, hv: 50, t: 10, gap: 22, base: 98 }, TR = G.ledger(-280, 98);
  function layers(b) {
    var n = [1, 4, 5, 5][b], ls = LAY.slice(LAY.length - n);
    var y = St.base - (n - 1) * (St.t + St.gap);
    var ents = D.Stack({ x: St.x, y: y, hu: St.hu, hv: St.hv, t: St.t, gap: St.gap, layers: ls, hot: b === 2 ? 0 : b === 0 ? n - 1 : null, enter: b < 3 }) +
      (b >= 3 ? D.Ledger({ x: TR.x, y: TR.y, rows: 5, highlight: true, enter: true }) : '');
    var over = '';
    if (b >= 3) over += name(TR, 'Trace: every layer', 'mint');
    over += note(b, 0, LROW[0], 'Start simple, measure each layer', 'mint');
    if (b >= 1) over += note(b, 1, LROW[1], 'One layer at a time', 'sand');
    if (b >= 2) over += note(b, 2, LROW[2], 'Write actions: last', 'danger');
    if (b >= 3) over += note(b, 3, RROW[0], 'Observability: from the first day', 'mint') + note(b, 3, RROW[1], 'A framework: later', 'plain');
    return { links: '', ents: ents, over: over, packets: '', anims: [],
      label: 'An isometric stack of layers. The model with retrieval sits at the bottom; guardrails, a router and gateway, and a cache go on top of it; write actions go on top, last. A trace ledger beside the stack records every layer.' };
  }

  // ---- Step 2: workflow first ----
  var B = { user: G.person(-168, -56), route: G.signpost(-28, 14), docs: G.shelf(112, -56), agent: G.person(112, 84), tools: G.tool(252, 14), hand: G.person(-168, 84) };
  function paths(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ur: D.Connect(B.user, B.route, { id: 'ur' }) };
    if (at(1)) L.rd = D.Connect(B.route, B.docs, { id: 'rd' });
    if (at(2)) { L.ra = D.Connect(B.route, B.agent, { id: 'ra' }); L.at = D.Connect(B.agent, B.tools, { id: 'at', heads: 'both' }); }
    if (at(3)) L.rh = D.Connect(B.route, B.hand, { id: 'rh' });
    var ents = D.Person({ x: B.user.x, y: B.user.y, role: 'customer', face: 'right' }) +
      D.Signpost({ x: B.route.x, y: B.route.y, highlight: now(0), arms: [{ dir: 'V', label: 'policy', on: now(1) }, { dir: 'U', label: 'account', on: now(2) }, { dir: '-V', label: 'other', on: now(3) }] }) +
      (at(1) ? D.Shelf({ x: B.docs.x, y: B.docs.y, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? bot(B.agent, now(2), 'right', false, now(2)) + D.Tool({ x: B.tools.x, y: B.tools.y, enter: now(2) }) : '') +
      (at(3) ? D.Person({ x: B.hand.x, y: B.hand.y, role: 'person', face: 'right', highlight: now(3), enter: now(3) }) : '');
    var over = name(B.user, 'User') + name(B.route, 'Router: one cheap call', now(0) ? 'mint' : 'plain');
    if (at(1)) over += name(B.docs, 'Policy: a fixed workflow', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(B.agent, 'Account: a small agent', now(2) ? 'violet' : 'plain') + name(B.tools, 'Read tools');
    if (at(3)) over += name(B.hand, 'Other: a polite handoff', now(3) ? 'sand' : 'plain');
    if (now(0)) over += S({ x: -152, y: -164, text: 'When is my water bill due?', from: 'person', tail: 'bl', max: 200 });
    if (at(1)) over += note(b, 1, LROW[0], 'Retrieve, answer, check', 'mint');
    if (at(2)) over += note(b, 2, LROW[1], 'Steps depend on the tools', 'violet');
    if (at(3)) over += note(b, 3, RROW[0], 'No model call at all', 'sand');
    var k = kit();
    if (now(0)) k.go('ur', 'm', 'req', { duration: 1200 });
    if (now(1)) k.go('rd', 'p', 'req', { duration: 1100 });
    if (now(2)) k.go('at', 'a', 'req', { duration: 1100 });
    if (now(3)) k.go('rh', 'h', 'msg', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A user sends a message to a router signpost. The router sends policy questions to the docs shelf, bill questions to a small robot agent with its read tools, and other messages to a person.' }, k.out());
  }

  // ---- Step 3: where the money rules live ----
  var C = { prompt: G.docs(-56, -98), agent: G.person(-168, -42), exec: G.app(-56, 14), rules: G.form(56, 70), gate: G.gate(56, -42), ok: G.person(168, -98), pay: dbAt(168, 14) };
  function rules(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { pa: D.Connect(C.prompt, C.agent, { id: 'pa', variant: 'dashed' }), ae: D.Connect(C.agent, C.exec, { id: 'ae' }) };
    if (at(1)) L.re = D.Connect(C.rules, C.exec, { id: 're' });
    if (at(2)) { L.eg = D.Connect(C.exec, C.gate, { id: 'eg' }); L.og = D.Connect(C.ok, C.gate, { id: 'og' }); }
    if (at(3)) L.gp = D.Connect(C.gate, C.pay, { id: 'gp' });
    var rows = [{ label: 'amount', mark: at(1) ? 'ok' : null }, { label: 'date', mark: at(1) ? 'ok' : null }, { label: 'owner', mark: at(1) ? 'ok' : null }];
    var ents = D.Docs({ x: C.prompt.x, y: C.prompt.y, count: 1, dim: at(1) }) + bot(C.agent, now(0)) + D.App({ x: C.exec.x, y: C.exec.y, highlight: now(1) }) +
      (at(1) ? D.Form({ x: C.rules.x, y: C.rules.y, title: 'rules', rows: rows, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Gate({ x: C.gate.x, y: C.gate.y, state: at(3) ? 'open' : 'closed', highlight: now(2), enter: now(2) }) + D.Person({ x: C.ok.x, y: C.ok.y, role: 'customer', face: 'left', highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? db(C.pay, now(3), now(3)) : '');
    var over = name(C.prompt, 'Prompt', at(1) ? 'danger' : 'plain') + name(C.agent, 'Agent: proposes') + name(C.exec, 'Executor', now(1) ? 'mint' : 'plain');
    if (at(1)) over += name(C.rules, 'Money rules, in code', 'mint');
    if (at(2)) over += name(C.gate, 'Approval gate') + name(C.ok, 'A person says yes', now(2) ? 'mint' : 'plain');
    if (at(3)) over += name(C.pay, 'Payments: once', 'mint');
    if (now(0)) over += S({ x: -162, y: -150, text: 'Pay $9,000 on the power bill', from: 'bot', tail: 'bl', max: 200 });
    over += note(b, 0, LROW[0], 'The prompt says: max $10,000', 'sand');
    if (at(1)) over += note(b, 1, LROW[1], 'A prompt can be ignored', 'danger');
    if (at(1)) over += note(b, 1, RROW[0], 'Code checks every rule', 'mint');
    if (at(3)) over += note(b, 3, RROW[1], 'Only the executor moves money', 'violet');
    var k = kit();
    if (now(0)) k.go('ae', 'p', 'req', { duration: 1200 });
    if (now(2)) k.go('og', 'y', 'msg', { duration: 1100 });
    if (now(3)) k.go('gp', 'w', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A prompt with a dashed link asks the agent. The agent proposes a payment to the executor. A rules form feeds the executor: amount, date and owner, checked in code. A person approves at the gate, and the gate writes the payment once.' }, k.out());
  }

  // ---- Step 4: least privilege ----
  var T = { agent: G.person(-140, -42), key: G.key(0, 28), pay: dbAt(140, -42), scope: G.form(-140, 70), watch: G.stopwatch(140, 70), coins: G.coins(0, -112, [2, 4]) };
  function token(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ak: D.Connect(T.agent, T.key, { id: 'ak' }), kp: D.Connect(T.key, T.pay, { id: 'kp', variant: at(3) ? 'cut' : 'solid' }) };
    var ents = bot(T.agent, false) + D.Key({ x: T.key.x, y: T.key.y, highlight: now(0) }) + db(T.pay, false) +
      (at(1) ? D.Form({ x: T.scope.x, y: T.scope.y, title: 'scope', rows: [{ label: 'bills', mark: 'ok' }, { label: 'refunds', mark: 'bad' }], highlight: now(1), enter: now(1) }) +
        D.Stopwatch({ x: T.watch.x, y: T.watch.y, value: .7, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Coins({ x: T.coins.x, y: T.coins.y, stacks: [2, 4], highlight: now(2), enter: now(2) }) : '');
    var over = name(T.agent, 'Agent') + name(T.key, 'Payment token', now(0) ? 'mint' : 'plain') + name(T.pay, 'Payments');
    if (at(1)) over += name(T.scope, 'A scope', now(1) ? 'violet' : 'plain') + name(T.watch, 'A time limit', now(1) ? 'violet' : 'plain');
    if (at(2)) over += name(T.coins, 'An amount cap', now(2) ? 'violet' : 'plain');
    if (at(3)) over += P({ x: G.pathMid(L.kp.pts)[0], y: G.pathMid(L.kp.pts)[1] - 30, text: 'Revoked', tone: 'danger' });
    over += note(b, 0, LROW[0], 'Four limits on one token', 'sand');
    if (at(3)) over += note(b, 3, RROW[0], 'Only the access it needs', 'mint');
    var k = kit();
    if (now(0)) k.go('kp', 'k', 'write', { duration: 1200 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A robot agent holds a payment token, and the token pays into the payments table. A scope form, a stopwatch and a coin stack stand for the scope, the time limit and the amount cap. At the end, the revoke switch cuts the link.' }, k.out());
  }

  // ---- Step 5: a design doc and ADRs ----
  var E = { chk: G.app(0, 14), design: G.docs(-112, -42), a1: G.form(112, -42), a2: G.form(-112, 70), a5: G.form(112, 70) };  // a diamond of 8-cell spokes
  var adr = function (o, t, h, en, dim) { return D.Form({ x: o.x, y: o.y, title: t, rows: [{ label: 'context' }, { label: 'decision' }, { label: 'good, bad', mark: 'ok' }], highlight: h, enter: en, dim: dim }); };
  function docs(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { dc: D.Connect(E.design, E.chk, { id: 'dc' }) };
    if (at(1)) { L.a1 = D.Connect(E.a1, E.chk, { id: 'a1' }); L.a2 = D.Connect(E.a2, E.chk, { id: 'a2' }); }
    if (at(2)) L.a5 = D.Connect(E.a5, E.chk, { id: 'a5' });
    var ents = D.Docs({ x: E.design.x, y: E.design.y, count: 5, highlight: now(0) }) + D.App({ x: E.chk.x, y: E.chk.y, highlight: now(3) }) +
      (at(1) ? adr(E.a1, 'ADR 1', now(1), now(1)) + adr(E.a2, 'ADR 2', now(1), now(1), at(2)) : '') +
      (at(2) ? adr(E.a5, 'ADR 5', now(2), now(2)) : '');
    var over = name(E.design, 'DESIGN.md', now(0) ? 'mint' : 'plain') + name(E.chk, 'design_check.py', now(3) ? 'mint' : 'plain');
    if (at(1)) over += name(E.a1, 'Workflow first') + name(E.a2, at(2) ? 'Superseded by 5' : 'Model: Haiku', at(2) ? 'sand' : 'plain');
    if (at(2)) over += name(E.a5, 'Model: Sonnet', now(2) ? 'mint' : 'plain');
    over += note(b, 0, LROW[0], 'Why, what and how', 'mint');
    if (at(1)) over += note(b, 1, LROW[1], 'Every ADR lists a Bad line', 'sand');
    if (at(2)) over += note(b, 2, RROW[0], 'Old ADRs stay, marked', 'violet');
    if (at(3)) over += note(b, 3, RROW[1], '16/16 design checks pass', 'mint');
    var k = kit();
    if (now(0)) k.go('dc', 'd', 'msg', { duration: 1100 });
    if (now(3)) { k.go('a1', 'x1', 'back', { duration: 1000 }); k.go('a5', 'x5', 'back', { duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. DESIGN.md and three decision records feed the design check in the middle. ADR 2 is marked superseded by ADR 5, and it stays in the repo.' }, k.out());
  }

  // ---- Step 6: budget before you build ----
  var F = { bud: G.app(-210, -7), hk: G.coins(-70, 63, [1]), sn: G.coins(-70, -77, [9, 10]), rc: G.receipt(70, -7), rd: G.docs(210, 63) };
  function budget(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    if (at(1)) L.bh = D.Connect(F.bud, F.hk, { id: 'bh' });
    if (at(2)) L.bs = D.Connect(F.bud, F.sn, { id: 'bs' });
    if (at(3)) { L.hr = D.Connect(F.hk, F.rc, { id: 'hr' }); L.rr = D.Connect(F.rc, F.rd, { id: 'rr' }); }
    var ents = D.App({ x: F.bud.x, y: F.bud.y, highlight: now(0) }) +
      (at(1) ? D.Coins({ x: F.hk.x, y: F.hk.y, stacks: [1], highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Coins({ x: F.sn.x, y: F.sn.y, stacks: [9, 10], highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Receipt({ x: F.rc.x, y: F.rc.y, lines: 3, total: '$0.12', highlight: true, enter: true }) + D.Docs({ x: F.rd.x, y: F.rd.y, count: 3, enter: true }) : '');
    var over = name(F.bud, 'budget.py', now(0) ? 'mint' : 'plain');
    if (at(1)) over += name(F.hk, 'Haiku 5.5: $0.001 a turn', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(F.sn, 'Sonnet 5.5: $0.0195 a turn', now(2) ? 'sand' : 'plain');
    if (at(3)) over += name(F.rc, 'One eval run on Haiku', 'mint') + name(F.rd, 'README');
    over += note(b, 0, LROW[0], 'Prices: October 2026', 'plain');
    if (at(2)) over += note(b, 2, RROW[0], 'About 20 times the cost', 'sand');
    if (at(3)) over += note(b, 3, RROW[1], 'Then real counts from traces', 'violet');
    var k = kit();
    if (now(1)) k.go('bh', 'h', 'msg', { duration: 1100 });
    if (now(2)) k.go('bs', 's', 'msg', { duration: 1100 });
    if (now(3)) k.go('rr', 'r', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. budget.py prices one turn: one coin for Haiku 5.5, two tall stacks for Sonnet 5.5. A receipt for one eval run on Haiku, twelve cents, goes into the README.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [layers, paths, rules, token, docs, budget][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['Layers so far?', ['1 of 5', '4 of 5', '5 of 5', '5 of 5'][b], b < 2 ? 'warn' : 'good'], ['Write actions?', b < 2 ? 'Not yet' : 'Last, on top', b < 2 ? 'warn' : 'good'],
        ['Traces?', b < 3 ? 'Not shown yet' : 'From the first day', b < 3 ? 'warn' : 'good']],
      [['Which path?', ['Not labelled yet', 'Policy', 'Account', 'Other'][b], b ? 'good' : 'warn'], ['A workflow or an agent?', ['Not decided', 'A workflow', 'A small agent', 'Neither: a handoff'][b], b ? 'good' : 'warn'],
        ['Model calls on this path?', ['1: the router', '2: router, answer', 'Up to 6: the step cap', '1: the router only'][b], 'good']],
      [['Who checks the amount?', b < 1 ? 'Only the prompt' : 'The executor, in code', b < 1 ? 'bad' : 'good'], ['Approved?', b < 2 ? 'Not yet' : 'Yes, by a person', b < 2 ? 'warn' : 'good'],
        ['Payment written?', b < 3 ? 'Not yet' : 'Exactly once', b < 3 ? 'warn' : 'good']],
      [['What can the token pay?', b < 1 ? 'Not limited yet' : 'Bills only', b < 1 ? 'bad' : 'good'], ['Largest payment?', b < 2 ? 'No cap yet' : 'Capped', b < 2 ? 'warn' : 'good'],
        ['Can you stop it?', b < 3 ? 'Not yet' : 'Yes: revoked', b < 3 ? 'warn' : 'good']],
      [['Design written down?', 'DESIGN.md', 'good'], ['Decision records?', ['None yet', '2 ADRs', '3 ADRs, 1 superseded', '3 ADRs, 1 superseded'][b], b < 1 ? 'warn' : 'good'],
        ['Design checks?', b < 3 ? 'Not run yet' : '16 of 16 pass', b < 3 ? 'warn' : 'good']],
      [['Cost of one turn, Haiku?', b < 1 ? 'Not priced yet' : 'A tenth of a cent', b < 1 ? 'warn' : 'good'], ['Cost of one turn, Sonnet?', b < 2 ? 'Not priced yet' : 'About 2 cents', b < 2 ? 'warn' : 'warn'],
        ['One eval run, Haiku?', b < 3 ? 'Not priced yet' : 'About 12 cents', b < 3 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w12d2', title: 'Design', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['message', '#efb041', 1], ['write', '#5d5466', 1]],
    viewBox: [-440, -226, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.785, "beats": [{"t": 0.5, "d": 4.221, "text": "Start with the simplest version: a model with better context from retrieval."}, {"t": 5.471, "d": 4.364, "text": "Then add guardrails, then a router and a gateway, then a cache."}, {"t": 10.585, "d": 4.296, "text": "Write actions go on top, last, because there a mistake costs money."}, {"t": 15.631, "d": 5.854, "text": "Observability runs across every layer from the first day. A framework waits."}], "rule": ["next", "Rule", "Add one layer at a time. Add the write action last."]}, {"dur": 25.62, "beats": [{"t": 0.5, "d": 4.347, "text": "A message arrives. One cheap router call puts a label on it."}, {"t": 5.597, "d": 7.648, "text": "A policy question always takes the same steps: retrieve, answer, check. So it runs as a fixed workflow."}, {"t": 13.994, "d": 5.999, "text": "A bill question depends on the user and on what the tools return. So a small agent handles it."}, {"t": 20.744, "d": 3.577, "text": "Anything else gets a polite handoff, with no model call at all."}], "rule": ["insight", "Key idea", "If you can map the decision tree, use a workflow."]}, {"dur": 25.308, "beats": [{"t": 0.5, "d": 6.951, "text": "The agent proposes a payment of $9,000. The prompt says the limit is $10,000."}, {"t": 8.201, "d": 7.105, "text": "But the model can ignore a prompt. So the executor checks the amount, the date and the owner in code."}, {"t": 16.056, "d": 2.845, "text": "Then the executor waits for the approval of a person."}, {"t": 19.651, "d": 4.357, "text": "Only after the yes does the executor write the payment, exactly once."}], "rule": ["warn", "The trap", "A prompt is a request. The model can ignore it."]}, {"dur": 18.837, "beats": [{"t": 0.5, "d": 3.621, "text": "The agent pays with a token, and the token has four limits."}, {"t": 4.871, "d": 4.599, "text": "A scope says what it can pay for. A time limit makes it expire."}, {"t": 10.22, "d": 3.716, "text": "An amount cap stops a large payment, even with a valid token."}, {"t": 14.686, "d": 2.851, "text": "And a revoke switch cuts the token off at any moment."}], "rule": ["tip", "Tip", "Give each part only the access that it needs."]}, {"dur": 24.447, "beats": [{"t": 0.5, "d": 5.007, "text": "DESIGN.md answers three questions: why you build it, what it does and how."}, {"t": 6.257, "d": 5.549, "text": "Each big choice gets a short, numbered ADR: context, decision and consequences."}, {"t": 12.556, "d": 6.341, "text": "Later, a new ADR replaces an old one. The old record stays, marked superseded."}, {"t": 19.647, "d": 3.5, "text": "A script checks the design doc and the ADRs, line by line."}], "rule": ["next", "Rule", "Supersede an old ADR. Never delete it."]}, {"dur": 22.338, "beats": [{"t": 0.5, "d": 4.502, "text": "Before you build, price one turn on each model with budget.py."}, {"t": 5.752, "d": 4.321, "text": "On Haiku 5.5, one account turn costs about a tenth of a cent."}, {"t": 10.823, "d": 4.214, "text": "On Sonnet 5.5, the same turn costs about twenty times as much."}, {"t": 15.787, "d": 5.252, "text": "One eval run on Haiku costs about twelve cents. Put that number in your README."}], "rule": ["tip", "Tip", "Put the cost of one eval run in your README."]}]} };
  window.LESSON_STAGE = keep;
})();
