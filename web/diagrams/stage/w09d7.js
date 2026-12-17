/* w09d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d7 · Review: the lesson stage. All five steps are iso, on the floor grid (x = 14i, y = 7j, i + j even), with
   links only along U and V:
   - Step 1: one agent, from demo to production. Two mirror pairs about the agent: the customer (-U) and the payment
     gate (U) at 4 cells, the MCP tools (V) and the Temporal server (-V) at 5; the gate pays into the payments table
     (V, 5 cells) and logs to a ledger (U).
   - Step 2: from one agent to a team. The coordinator routes to billing (U) and help (V); only billing reaches the
     gate (U), which pays into the table (V). A scorecard sits on the -V of the coordinator; a globe marks the
     other team behind A2A.
   - Step 3: built on Weeks 7 and 8. The Temporal server retries the payment tool (U); the idempotency key sits on
     the -V of the tool; the table (V) keeps one payment; a gauge (no link, on the V of the table) caps the steps; an
     end-state check reads the table (U).
   - Step 4: numbers. A lead and two workers in a diamond with a checker (scales); coins for the tokens, a
     stopwatch for the retry gaps and a tool for code execution.
   - Step 5: three debates, three scales on one V line, and the interviewer, centred as one group; its notes stand
     in two columns.
   A short object (a tool or a gate) gets no ring while an arrow lands on it, so the arrowhead shows.
   Each step is a run of beats (content/w09d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'One agent, from demo to production', short: 'The team', sec: 0 },
    { t: 'From one agent to a team', short: 'Earlier sections', sec: 1 },
    { t: 'Built on earlier sections', short: 'Numbers', sec: 2 },
    { t: 'Numbers worth remembering', short: 'Debates', sec: 3 },
    { t: 'Where the evidence disagrees', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ROW = [-200, -170, -140, -110, -80, -50].map(function (y) { return { x: 300, y: y }; });
  // two note columns at x -300 and 300, filled left then right (rule 1: the odd note goes on the side with fewer objects)
  var CL = function (i, d) { return { x: -(d || 300), y: -200 + 34 * i }; }, CR = function (i, d) { return { x: d || 300, y: -200 + 34 * i }; };
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var srvAt = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  var onLink = function (L, text, tone, dy, dx) { var m = G.pathMid(L.pts); return P({ x: m[0] + (dx || 0), y: m[1] + (dy || -30), text: text, tone: tone }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Step 0: one agent, from demo to production ----
  var A = { you: G.person(-224, -70), agent: G.person(-112, -14), tools: G.tool(28, -84), gate: G.gate(0, 42),
    pay: dbAt(140, -28), srv: srvAt(-252, 56), log: G.ledger(112, 98) };
  function oneAgent(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ya: D.Connect(A.you, A.agent, { id: 'ya', heads: 'both' }), at: D.Connect(A.agent, A.tools, { id: 'at', heads: 'both', variant: now(0) ? 'solid' : 'dashed' }) };
    if (at(2)) { L.ag = D.Connect(A.agent, A.gate, { id: 'ag' }); L.gp = D.Connect(A.gate, A.pay, { id: 'gp', variant: at(2) ? 'solid' : 'dashed' }); }
    if (at(3)) { L.as = D.Connect(A.srv, A.agent, { id: 'as', heads: 'both' }); L.gl = D.Connect(A.gate, A.log, { id: 'gl' }); }
    var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'customer', face: 'right', highlight: now(2) }) + bot(A.agent, now(1)) +
      D.Tool({ x: A.tools.x, y: A.tools.y, highlight: false }) +
      (at(2) ? D.Gate({ x: A.gate.x, y: A.gate.y, state: 'open', highlight: false, enter: now(2) }) + db(A.pay, now(2)) : '') +
      (at(3) ? D.Server({ x: A.srv.x, y: A.srv.y, units: 2, highlight: now(3) }) + D.Ledger({ x: A.log.x, y: A.log.y, rows: 3, highlight: now(3) }) : '');
    var over = name(A.you, 'Account holder', now(2) ? 'mint' : 'plain') + name(A.agent, 'One agent', now(1) ? 'mint' : 'plain') +
      name(A.tools, '3 bill-pay tools') + onLink(L.at, 'MCP', 'violet', -26);
    if (at(2)) over += name(A.gate, 'Approval gate: in code', now(2) ? 'mint' : 'plain') + name(A.pay, 'Payments table');
    if (at(3)) over += name(A.srv, 'Temporal', now(3) ? 'mint' : 'plain') + name(A.log, 'Audit log', now(3) ? 'mint' : 'plain');
    if (now(0)) over += S({ x: -56, y: -150, text: 'Pay my power bill, please.', from: 'person', tail: 'bl', max: 200, enter: true });
    if (now(2)) over += S({ x: -56, y: -150, text: 'Yes: BILL-1001, $84.20', from: 'person', tail: 'bl', max: 200, enter: true });
    over += note(b, 0, CL(0, 290), 'MCP: one server, any host', 'violet');
    if (at(1)) over += note(b, 1, CL(1, 290), 'One agent: each step needs the last', 'sand');
    if (at(2)) over += note(b, 2, CL(2, 290), 'The yes: one request, exact arguments', 'mint');
    if (at(2)) over += note(b, 2, CR(0, 290), 'Silence means no', 'danger');
    if (at(3)) over += note(b, 3, CR(1, 290), 'Temporal: a crash loses nothing', 'mint');
    if (at(3)) over += note(b, 3, CR(2, 290), 'Log: proposal, decision, payment', 'ink');
    var k = kit();
    if (now(0)) { k.go('ya', 'q', 'req', { duration: 1000 }); k.go('at', 'c', 'req', { delay: 1100, duration: 900 }); k.go('at', 'r', 'back', { back: true, delay: 2100, duration: 900 }); }
    if (now(1)) { k.go('at', 'c', 'req', { duration: 900 }); k.go('at', 'r', 'back', { back: true, delay: 1000, duration: 900 }); }
    if (now(2)) { k.go('ag', 'p', 'req', { duration: 1000 }); k.go('gp', 'w', 'write', { delay: 1100, duration: 1000 }); }
    if (now(3)) { k.go('as', 's', 'msg', { duration: 1100 }); k.go('gl', 'l', 'write', { delay: 600, duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The account holder asks one agent to pay a bill. The agent reaches three bill-pay tools over MCP. Then an approval gate in code opens on the yes, and the payment reaches the payments table. Last, a Temporal server runs the agent, and an audit log records each step.' }, k.out());
  }

  // ---- Step 1: from one agent to a team ----
  var T = { coord: G.person(-252, -28), bill: G.person(-112, 42), help: G.person(-112, -98), gate: G.gate(0, 98), pay: dbAt(112, 42),
    card: G.form(-364, 28), far: G.globe(0, -154) };
  function team(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { cb: D.Connect(T.coord, T.bill, { id: 'cb' }), ch: D.Connect(T.coord, T.help, { id: 'ch', variant: at(3) ? 'solid' : 'solid' }),
      bg: D.Connect(T.bill, T.gate, { id: 'bg', variant: at(1) ? 'solid' : 'dashed' }), gp: D.Connect(T.gate, T.pay, { id: 'gp', variant: at(1) ? 'solid' : 'dashed' }) };
    var rows = [{ label: 'route', mark: at(2) ? 'ok' : null }, { label: 'handoff', mark: at(2) ? 'ok' : null }, { label: 'end state', mark: at(2) ? 'ok' : null }];
    var ents = D.Form({ x: T.card.x, y: T.card.y, title: 'checks', rows: rows, highlight: now(2) }) + bot(T.coord, now(0)) + bot(T.help, now(3), 'left') +
      bot(T.bill, now(1)) + D.Gate({ x: T.gate.x, y: T.gate.y, state: at(1) ? 'open' : 'closed', highlight: false }) + db(T.pay, now(1)) +
      (at(3) ? D.Globe({ x: T.far.x, y: T.far.y, highlight: now(3), enter: now(3) }) : '');
    var over = name(T.coord, 'Coordinator', now(0) ? 'mint' : 'plain') + name(T.bill, 'Billing agent: can pay', now(1) ? 'mint' : 'plain') +
      name(T.help, 'Help agent', now(3) ? 'mint' : 'plain') + name(T.gate, 'Approval gate') + name(T.pay, 'Payments table') +
      name(T.card, 'Scorecard', now(2) ? 'mint' : 'plain');
    if (at(3)) over += name(T.far, 'Another team', 'sand') + onLink(L.ch, 'A2A', 'ink', -30, -16);
    over += note(b, 0, CL(0, 290), 'Coordinator: routes, never pays', 'violet');
    if (at(1)) over += note(b, 1, CL(1, 290), 'Only billing reaches the gate', 'mint');
    if (at(2)) over += note(b, 2, CR(0, 290), 'Score: route, handoff, agent, end state', 'sand');
    if (at(2)) over += note(b, 2, CR(1, 290), 'First failing check: the agent to blame', 'sand');
    if (at(3)) over += note(b, 3, CR(2, 290), 'A2A: your code checks every token', 'danger');
    var k = kit();
    if (now(0)) { k.go('cb', 'q', 'req', { duration: 1000 }); k.go('ch', 'h', 'req', { delay: 1200, duration: 1000 }); }
    if (now(1)) { k.go('bg', 'p', 'req', { duration: 1000 }); k.go('gp', 'w', 'write', { delay: 1100, duration: 1000 }); }
    if (now(3)) { k.go('ch', 'm', 'msg', { duration: 1200 }); k.go('ch', 'a', 'back', { back: true, delay: 1300, duration: 1200 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A coordinator routes work to a billing agent and a help agent. Only the billing agent reaches the approval gate and the payments table. A scorecard ticks route, handoff and end state. A globe marks another team, and the link to the help agent becomes A2A.' }, k.out());
  }

  // ---- Step 2: built on Weeks 7 and 8 ----
  var W = { srv: srvAt(-280, -14), tool: G.tool(-168, 42), key: G.key(-280, 98), pay: dbAt(-56, -14), cap: G.gauge(84, -84), check: G.form(84, 56) };
  function weeks(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { st: D.Connect(W.srv, W.tool, { id: 'st' }), kt: D.Connect(W.key, W.tool, { id: 'kt', heads: 'none', variant: 'dashed' }),
      tp: D.Connect(W.tool, W.pay, { id: 'tp', variant: at(1) ? 'solid' : 'dashed' }) };
    if (at(3)) L.pc = D.Connect(W.pay, W.check, { id: 'pc' });
    var rows = [{ label: 'payment row', mark: at(3) ? 'ok' : null }, { label: 'approval row', mark: at(3) ? 'ok' : null }, { label: 'all k tries', mark: at(3) ? 'ok' : null }];
    var ents = D.Server({ x: W.srv.x, y: W.srv.y, highlight: now(0) }) + D.Key({ x: W.key.x, y: W.key.y, highlight: now(0) }) +
      D.Tool({ x: W.tool.x, y: W.tool.y, highlight: false }) + db(W.pay, now(1)) +
      (at(2) ? D.Gauge({ x: W.cap.x, y: W.cap.y, value: .8, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Form({ x: W.check.x, y: W.check.y, title: 'end state', rows: rows, highlight: now(3), enter: now(3) }) : '');
    var over = name(W.srv, 'Temporal: retries', now(0) ? 'mint' : 'plain') + name(W.key, 'Idempotency key: Tools and agents', now(0) ? 'mint' : 'sand') +
      name(W.tool, 'Payment tool') + name(W.pay, at(1) ? 'Payments: 1 row' : 'Payments table', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(W.cap, 'Step cap: 8 model calls', now(2) ? 'mint' : 'sand');
    if (at(3)) over += name(W.check, 'End-state check: Evals', now(3) ? 'mint' : 'plain');
    over += note(b, 0, CL(0), 'A retry sends the same key', 'sand');
    if (at(1)) over += note(b, 1, CL(1), 'Same key: no second payment', 'mint');
    if (at(2)) over += note(b, 2, CR(0), 'MAX_STEPS = 8, still in the workflow', 'ink');
    if (at(3)) over += note(b, 3, CR(1), 'Grade the table, not the reply', 'mint');
    if (at(3)) over += note(b, 3, CR(2), 'pass^k: every try must pass', 'violet');
    var k = kit();
    if (now(0)) { k.go('st', 'a', 'req', { duration: 900 }); k.go('st', 'b', 'req', { delay: 1300, duration: 900 }); }
    if (now(1)) { k.go('tp', 'w', 'write', { duration: 1000 }); k.go('tp', 'd', 'req', { delay: 1300, duration: 1000 }); }
    if (now(3)) k.go('pc', 'r', 'back', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A Temporal server retries a payment tool, and an idempotency key sits beside the tool, so the payments table keeps one row. A gauge shows the step cap of eight model calls. An end-state check reads the payments table.' }, k.out());
  }

  // ---- Step 3: numbers worth remembering ----
  var N = { lead: G.person(-308, -14), w1: G.person(-196, -70), w2: G.person(-196, 42), check: G.scales(-84, -14), coins: G.coins(-308, 98, [3, 6, 9]),
    watch: G.stopwatch(56, -70), code: G.tool(56, 56) };
  function numbers(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { l1: D.Connect(N.lead, N.w1, { id: 'l1', heads: 'both' }), l2: D.Connect(N.lead, N.w2, { id: 'l2', heads: 'both' }) };
    if (at(2)) { L.c1 = D.Connect(N.w1, N.check, { id: 'c1' }); L.c2 = D.Connect(N.w2, N.check, { id: 'c2' }); }
    var ents = bot(N.lead, now(0)) + bot(N.w1, now(1), 'left') + bot(N.w2, now(1)) + D.Coins({ x: N.coins.x, y: N.coins.y, stacks: [3, 6, 9], highlight: now(0) }) +
      (at(2) ? D.Scales({ x: N.check.x, y: N.check.y, highlight: now(2), enter: now(2) }) : '') +
      (at(2) ? D.Stopwatch({ x: N.watch.x, y: N.watch.y, value: .55, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Tool({ x: N.code.x, y: N.code.y, highlight: false, enter: now(3) }) : '');
    var over = name(N.lead, 'Lead') + name(N.w1, 'Worker') + name(N.w2, 'Worker') + name(N.coins, 'About 15x the tokens', now(0) ? 'mint' : 'sand');
    if (at(2)) over += name(N.check, 'Checker: errors 4.4x', now(2) ? 'mint' : 'plain') + name(N.watch, 'Retry gaps: up to 100 s', now(2) ? 'mint' : 'sand');
    if (at(3)) over += name(N.code, 'Code execution with MCP', 'mint');
    over += note(b, 0, CL(0), 'Anthropic: +90.2%, 15x the tokens', 'sand');
    if (at(1)) over += note(b, 1, CL(1), 'No checker: errors up to 17.2x', 'danger');
    if (at(2)) over += note(b, 2, CR(0), 'With a checker: 4.4x', 'mint');
    if (at(2)) over += note(b, 2, CR(1), 'Retry: 1 s, 2 s, 4 s ... 100 s', 'violet');
    if (at(3)) over += note(b, 3, CR(2), '150,000 tokens down to 2,000', 'mint');
    var k = kit();
    if (now(0)) { k.go('l1', 'a', 'req', { duration: 1000 }); k.go('l2', 'b', 'req', { duration: 1000 }); }
    if (now(1)) { k.go('l1', 'x', 'poison', { back: true, duration: 1100 }); k.go('l2', 'y', 'poison', { back: true, delay: 300, duration: 1100 }); }
    if (now(2)) { k.go('c1', 'x', 'poison', { duration: 1000 }); k.go('c2', 'r', 'back', { delay: 300, duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A lead sends work to two workers, next to a stack of coins for the token cost. Errors come back unchecked. Then a pair of scales checks the work of each worker, a stopwatch shows the retry gaps, and a tool stands for code execution with MCP.' }, k.out());
  }

  // ---- Step 4: where the evidence disagrees ----
  var E = { mcp: G.scales(-168, 42), many: G.scales(-56, -14), loop: G.scales(56, -70), ask: G.person(196, 28) };
  var R5 = [[-300, -200], [-300, -170], [-300, -140], [300, -200], [300, -170]].map(function (p) { return { x: p[0], y: p[1] }; });
  function debates(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var ents = D.Scales({ x: E.mcp.x, y: E.mcp.y, highlight: now(0) }) + (at(1) ? D.Scales({ x: E.many.x, y: E.many.y, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Scales({ x: E.loop.x, y: E.loop.y, highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Person({ x: E.ask.x, y: E.ask.y, role: 'teacher', face: 'left', highlight: now(3), enter: now(3) }) : '');
    var over = name(E.mcp, 'MCP or command lines', now(0) ? 'mint' : 'plain');
    if (at(1)) over += name(E.many, 'One agent or many', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(E.loop, 'Framework or own loop', now(2) ? 'mint' : 'plain');
    if (at(3)) over += name(E.ask, 'Interviewer', 'mint') + S({ x: 254, y: -76, text: 'Which one, and why?', from: 'person', tail: 'bl', max: 180, enter: now(3) });
    over += note(b, 0, R5[0], 'Local tools: fewer tokens', 'sand');
    over += note(b, 0, R5[1], 'Shared tools with logins: MCP', 'sand');
    if (at(1)) over += note(b, 1, R5[2], 'The shape of the task decides', 'violet');
    if (at(2)) over += note(b, 2, R5[3], 'Decide per feature', 'mint');
    if (at(3)) over += note(b, 3, R5[4], 'One number, one failure story', 'ink');
    return { links: '', ents: ents, over: over, packets: '', anims: [],
      label: 'An isometric floor with three pairs of scales on one line: MCP or command lines, one agent or many, and a framework or your own loop. Then an interviewer asks which one, and why.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [oneAgent, team, weeks, numbers, debates][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['Who serves the tools?', 'An MCP server', 'good'], ['Who says yes to a payment?', b < 2 ? 'Not asked yet' : 'The account holder', b < 2 ? 'warn' : 'good'],
        ['What if a worker crashes?', b < 3 ? 'Not covered yet' : 'Temporal resumes the run', b < 3 ? 'warn' : 'good']],
      [['Who routes the work?', 'The coordinator', 'good'], ['Who can pay?', b < 1 ? 'Not set yet' : 'Only the billing agent', b < 1 ? 'warn' : 'good'],
        ['Who gets the blame?', b < 2 ? 'Not checked yet' : 'The first failing check names it', b < 2 ? 'warn' : 'good']],
      [['Can a retry pay twice?', b < 1 ? 'Not checked yet' : 'No: the same key', b < 1 ? 'warn' : 'good'], ['How many model calls?', b < 2 ? 'No cap yet' : 'At most 8', b < 2 ? 'warn' : 'good'],
        ['What do the evals grade?', b < 3 ? 'Not set yet' : 'The end state', b < 3 ? 'warn' : 'good']],
      [['Tokens for a team?', 'About 15 times a chat', 'warn'], ['Errors with no checker?', b < 1 ? 'Not measured yet' : 'Up to 17.2 times', b < 1 ? 'warn' : 'bad'],
        ['With a checker?', b < 2 ? 'Not added yet' : '4.4 times', b < 2 ? 'warn' : 'good']],
      [['MCP or command lines?', 'Local or shared decides', 'good'], ['One agent or many?', b < 1 ? 'Not asked yet' : 'The task shape decides', b < 1 ? 'warn' : 'good'],
        ['A framework or your own loop?', b < 2 ? 'Not asked yet' : 'Decide per feature', b < 2 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w09d7', title: 'Review', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['message', '#efb041', 1], ['payment or log', '#5d5466', 1], ['error', '#e5534b', 1]],
    viewBox: [-440, -221, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 27.124, "beats": [{"t": 0.5, "d": 6.366, "text": "The bill-pay agent calls three tools in a loop. First, serve the tools from an MCP server."}, {"t": 7.616, "d": 4.543, "text": "Keep one agent for the payment flow, because each step depends on the last."}, {"t": 12.909, "d": 4.815, "text": "A gate in code holds the payment until the account holder approves the exact request."}, {"t": 18.474, "d": 7.35, "text": "Temporal runs the loop, so a crash loses nothing. A log links each proposal, decision and payment."}], "rule": ["insight", "Key idea", "Each control sits outside the model, in code that you own."]}, {"dur": 24.644, "beats": [{"t": 0.5, "d": 4.33, "text": "A coordinator routes each question to the billing agent or the help agent."}, {"t": 5.58, "d": 4.701, "text": "Only the billing agent can pay, and the gate still waits for the yes of a person."}, {"t": 11.031, "d": 5.613, "text": "A scorecard checks each place: the route, the handoff, each agent and the end state."}, {"t": 17.394, "d": 5.951, "text": "The help agent of another team sits behind A2A. Your own code checks its token."}], "rule": ["next", "Rule", "Approval and the money move stay in your code, for a team too."]}, {"dur": 22.724, "beats": [{"t": 0.5, "d": 4.006, "text": "A retry sends the payment again, with the same idempotency key."}, {"t": 5.256, "d": 4.53, "text": "The database finds the first payment, so the retry does not pay twice."}, {"t": 10.536, "d": 3.703, "text": "The step cap of the agent loop still stops it at 8 model calls."}, {"t": 14.989, "d": 6.434, "text": "The end-state check from your evals reads the payments table. A case counts only if every try passes."}], "rule": ["tip", "Tip", "Count a case as passed only when every try passes."]}, {"dur": 26.143, "beats": [{"t": 0.5, "d": 3.613, "text": "A team of agents uses about 15 times the tokens of a chat."}, {"t": 4.863, "d": 7.032, "text": "With no checker, errors grew up to 17.2 times. A checker cut that to 4.4 times."}, {"t": 12.645, "d": 5.689, "text": "Temporal retries after 1 second, then 2, then 4, and never waits more than 100 seconds."}, {"t": 19.084, "d": 5.759, "text": "Code execution with MCP cut one example from about 150,000 tokens to 2,000."}], "rule": ["warn", "Watch out", "Each number comes from one study or one doc page. Check the source before you quote it."]}, {"dur": 29.869, "beats": [{"t": 0.5, "d": 8.738, "text": "MCP or command lines? Local tools cost fewer tokens. Shared tools with logins suit an MCP server."}, {"t": 9.988, "d": 6.456, "text": "One agent or many? Both sides have data. The shape of the task decides."}, {"t": 17.194, "d": 6.415, "text": "Build your own loop, or use a framework? Decide per feature, and keep the approval in your code."}, {"t": 24.359, "d": 4.21, "text": "In an interview, answer each debate with one number and one failure story."}], "rule": ["next", "Rule", "Answer each debate with one number and one failure story."]}]} };
  window.LESSON_STAGE = keep;
})();
