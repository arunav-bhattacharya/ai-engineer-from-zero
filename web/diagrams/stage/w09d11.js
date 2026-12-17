/* w09d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d11 · A2A: agents talking to agents: the lesson stage. All six steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), with links only along U and V:
   - Step 1: a tool and an agent. The coordinator reaches its tool on V (MCP). The help agent of the docs team sits far
     down its U (A2A), with the docs shelf on its own V (MCP) and an hourglass for the slow work.
   - Step 2: the card. The help agent serves its card on -V; the coordinator reads it on -U; a key on the V of the card
     is the bearer token.
   - Step 3: a task. The coordinator sends a message to the task form on U; the help agent works it from the V of the form.
   - Step 4: the server. The coordinator, the token check (a gate) on U, the help agent on V, the docs shelf on U and the
     account tools on V, cut (their name sits above them, clear of the cut link).
   - Step 5: a timeout. The coordinator gives up (a stopwatch); the help agent runs task 1 on V and the retry, task 2,
     on U; both reach the cases table, in a diamond.
   - Step 6: when the hop pays off. On the left, the coordinator and the agent of a partner, with the globe. On the
     right, the coordinator and billing in one process (on V), and a workflow log (on U).
   Steps 1 to 4 stand in the middle of the stage, with their notes in two columns; steps 5 and 6 keep one column.
   A short object (a tool or a gate) gets no ring while an arrow lands on it, so the arrowhead shows.
   Each step is a run of beats (content/w09d11.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'A tool and an agent', short: 'The card', sec: 0 },
    { t: 'Read the card first', short: 'A task', sec: 1 },
    { t: 'The life of a task', short: 'The token', sec: 2 },
    { t: 'The help agent behind a token', short: 'A timeout', sec: 3 },
    { t: 'A timeout runs it twice', short: 'When it pays', sec: 4 },
    { t: 'When the hop pays off', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes in two columns, 304 each side of the middle of the stage (x 14)
  var TWO = [[-290, -200], [-290, -170], [-290, -140], [318, -200], [318, -170], [318, -140]].map(function (p) { return { x: p[0], y: p[1] }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var onLink = function (L, text, tone, dy, dx) { var m = G.pathMid(L.pts); return P({ x: m[0] + (dx || 0), y: m[1] + (dy || -30), text: text, tone: tone }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Step 0: a tool and an agent ----
  var A = { coord: G.person(-140, -14), tool: G.tool(-28, -70), help: G.person(56, 84), docs: G.shelf(168, 28), slow: G.hourglass(-112, 98) };
  function toolAgent(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ct: D.Connect(A.coord, A.tool, { id: 'ct', heads: 'both', variant: now(0) ? 'solid' : 'dashed' }) };
    if (at(1)) L.hd = D.Connect(A.help, A.docs, { id: 'hd', heads: 'both', variant: now(2) ? 'solid' : 'dashed' });
    if (at(3)) L.ch = D.Connect(A.coord, A.help, { id: 'ch', heads: 'both' });
    var ents = bot(A.coord, now(0) || now(3)) + D.Tool({ x: A.tool.x, y: A.tool.y, highlight: false }) +
      (at(1) ? bot(A.help, now(1) || now(2), 'left') + D.Shelf({ x: A.docs.x, y: A.docs.y, highlight: now(2) }) : '') +
      (at(2) ? D.Hourglass({ x: A.slow.x, y: A.slow.y, highlight: now(2), enter: now(2) }) : '');
    var over = name(A.coord, 'Coordinator', now(0) || now(3) ? 'mint' : 'plain') + name(A.tool, 'Late-fee tool') +
      onLink(L.ct, 'MCP', 'violet', -26);
    if (at(1)) over += name(A.help, 'Help agent: docs team', now(1) ? 'mint' : 'plain') + name(A.docs, 'Help docs', now(2) ? 'mint' : 'plain') + onLink(L.hd, 'MCP', 'violet', -26);
    if (at(2)) over += name(A.slow, 'Minutes, not seconds', 'sand');
    if (at(3)) over += onLink(L.ch, 'A2A', 'ink', -30);
    over += note(b, 0, TWO[0], 'A tool: one call, 1 to 2 s', 'sand');
    if (at(1)) over += note(b, 1, TWO[1], 'Its own team, its own releases', 'violet');
    if (at(2)) over += note(b, 2, TWO[2], 'Plans, searches, asks back', 'violet');
    if (at(3)) over += note(b, 3, TWO[3], 'MCP: vertical, agent to tools', 'mint');
    if (at(3)) over += note(b, 3, TWO[4], 'A2A: horizontal, agent to agent', 'mint');
    var k = kit();
    if (now(0)) { k.go('ct', 'q', 'req', { duration: 900 }); k.go('ct', 'a', 'back', { back: true, delay: 1000, duration: 900 }); }
    if (now(2)) { k.go('hd', 'q', 'req', { duration: 1000 }); k.go('hd', 'a', 'back', { back: true, delay: 1100, duration: 1000 }); }
    if (now(3)) { k.go('ch', 'm', 'msg', { duration: 1300 }); k.go('ch', 'r', 'back', { back: true, delay: 1500, duration: 1300 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The coordinator calls a late-fee tool over MCP. The help agent of the docs team appears far away, with its own help docs over MCP and an hourglass for slow work. Then an A2A link joins the coordinator and the help agent.' }, k.out());
  }

  // ---- Step 1: the card ----
  var C = { coord: G.person(-196, 0), card: G.form(-84, 56), help: G.person(140, -56), key: G.key(-196, 112) };
  function card(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { hc: D.Connect(C.help, C.card, { id: 'hc', variant: 'dashed' }), cc: D.Connect(C.card, C.coord, { id: 'cc' }) };
    if (at(2)) L.kc = D.Connect(C.key, C.card, { id: 'kc', heads: 'none', variant: 'dashed' });
    var rows = [{ label: 'name', mark: at(1) ? 'ok' : null }, { label: 'skills', mark: at(2) ? 'ok' : null }, { label: 'auth', mark: at(2) ? 'ok' : null }];
    var ents = bot(C.coord, now(0)) + D.Form({ x: C.card.x, y: C.card.y, title: 'card', rows: rows, highlight: b > 0 }) + bot(C.help, false, 'left') +
      (at(2) ? D.Key({ x: C.key.x, y: C.key.y, highlight: now(2), enter: now(2) }) : '');
    var over = name(C.coord, 'Coordinator', now(0) ? 'mint' : 'plain') + name(C.card, 'Agent Card', b > 0 ? 'mint' : 'plain') + name(C.help, 'Help agent') +
      onLink(L.hc, '/.well-known/agent-card.json', 'ink', -50, -28) + (at(2) ? name(C.key, 'Bearer token', now(2) ? 'mint' : 'sand') : '');
    over += note(b, 0, TWO[0], 'Fetch the card before the first call', 'sand');
    if (at(1)) over += note(b, 1, TWO[1], 'name: billpay-help', 'ink');
    if (at(1)) over += note(b, 1, TWO[2], 'url: help.example.com/a2a', 'ink');
    if (at(2)) over += note(b, 2, TWO[3], 'skill: bill-pay policy questions', 'ink');
    if (at(3)) over += note(b, 3, TWO[4], 'version: 1.0.0 (the agent)', 'violet');
    if (at(3)) over += note(b, 3, TWO[5], 'protocolVersion: 1.0 (the spec)', 'violet');
    var k = kit();
    if (now(0)) { k.go('hc', 'c', 'msg', { duration: 900 }); k.go('cc', 'c2', 'msg', { delay: 1000, duration: 900 }); }
    if (now(2)) k.go('kc', 't', 'mine', { duration: 1000 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The help agent serves its Agent Card at a well-known path, and the coordinator reads it. The card form ticks name, skills and auth, and a key stands for the bearer token. Notes list the name, the URL, the skill and the two versions.' }, k.out());
  }

  // ---- Step 2: a task ----
  var T = { coord: G.person(-84, 0), task: G.form(28, 56), help: G.person(140, 0) };
  var STATE = ['Task t-81: SUBMITTED', 'Task t-81: WORKING', 'Task t-81: INPUT_REQUIRED', 'Task t-81: COMPLETED'];
  function task(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ct: D.Connect(T.coord, T.task, { id: 'ct', heads: 'both' }), ht: D.Connect(T.help, T.task, { id: 'ht', heads: 'both', variant: now(2) ? 'dashed' : 'solid' }) };
    var rows = [{ label: 'state', mark: at(3) ? 'ok' : null }, { label: 'history', mark: at(1) ? 'ok' : null }, { label: 'artifact', mark: at(3) ? 'ok' : null }];
    var ents = bot(T.coord, now(0) || now(2)) + D.Form({ x: T.task.x, y: T.task.y, title: 'task', rows: rows, highlight: now(1) || now(3) }) + bot(T.help, now(1), 'left');
    var over = name(T.coord, 'Coordinator', now(0) || now(2) ? 'mint' : 'plain') + name(T.help, 'Help agent', now(1) ? 'mint' : 'plain') +
      name(T.task, STATE[b], now(2) ? 'sand' : at(3) ? 'mint' : 'violet');
    if (now(0)) over += S({ x: -56, y: -100, text: 'Is there a fee if I pay by debit card?', from: 'bot', tail: 'bl', max: 210, enter: true });
    if (now(2)) over += S({ x: 112, y: -100, text: 'Which card network do you mean?', from: 'bot', tail: 'bl', max: 210, enter: true });
    if (at(3)) over += S({ x: -56, y: -100, text: 'Debit card payments are free. [docs: fees.md]', from: 'bot', tail: 'bl', max: 230, verdict: 'right', enter: now(3) });
    over += note(b, 0, TWO[0], 'A message: one text part', 'sand');
    if (at(1)) over += note(b, 1, TWO[1], 'A task: an id, a state, a history', 'violet');
    if (at(2)) over += note(b, 2, TWO[2], 'Pause: waits for your next message', 'sand');
    if (at(3)) over += note(b, 3, TWO[3], 'Artifact: a text part and a data part', 'mint');
    if (at(3)) over += note(b, 3, TWO[4], 'Wait, stream, or a webhook call', 'ink');
    var k = kit();
    if (now(0)) k.go('ct', 'm', 'req', { duration: 1100 });
    if (now(1)) { k.go('ht', 'w', 'msg', { back: true, duration: 1000 }); k.go('ct', 's', 'back', { back: true, delay: 1100, duration: 1000 }); }
    if (now(2)) k.go('ct', 'i', 'mine', { back: true, duration: 1100 });
    if (now(3)) { k.go('ht', 'r', 'back', { back: true, duration: 1000 }); k.go('ct', 'a', 'back', { back: true, delay: 1100, duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The coordinator sends a message to a task form, and the help agent works the task. The name under the form changes from submitted to working, to input required, to completed. The answer comes back with its source.' }, k.out());
  }

  // ---- Step 3: the server behind a token ----
  var V = { coord: G.person(-154, -7), gate: G.gate(-42, 49), help: G.person(70, -7), docs: G.shelf(182, 49), acct: G.tool(182, -63), key: G.key(-42, -63) };
  function server(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { cg: D.Connect(V.coord, V.gate, { id: 'cg' }), gh: D.Connect(V.gate, V.help, { id: 'gh', variant: at(1) ? 'solid' : 'dashed' }),
      hd: D.Connect(V.help, V.docs, { id: 'hd', heads: 'both', variant: at(2) ? 'solid' : 'dashed' }),
      ha: D.Connect(V.help, V.acct, { id: 'ha', variant: at(3) ? 'cut' : 'dashed' }), kc: D.Connect(V.key, V.coord, { id: 'kc', heads: 'none', variant: 'dashed' }) };
    var ents = D.Key({ x: V.key.x, y: V.key.y, highlight: now(0) }) + bot(V.coord, false) + D.Gate({ x: V.gate.x, y: V.gate.y, state: at(1) ? 'open' : 'closed', highlight: now(1) }) +
      bot(V.help, now(2)) + D.Shelf({ x: V.docs.x, y: V.docs.y, highlight: now(2) }) + D.Tool({ x: V.acct.x, y: V.acct.y, mat: 'blue', highlight: false });
    var over = name(V.key, 'Bearer token', now(0) ? 'mint' : 'sand') + name(V.coord, 'Coordinator') +
      name(V.gate, at(1) ? 'Your code: token OK' : 'Token check', now(1) ? 'mint' : 'plain') + name(V.help, 'Help agent', now(2) ? 'mint' : 'plain') +
      name(V.docs, 'Docs tools only', now(2) ? 'mint' : 'plain') + P({ x: V.acct.x, y: V.acct.y - 38, text: at(3) ? 'Account tools: out of reach' : 'Account tools', tone: at(3) ? 'danger' : 'plain' });
    over += note(b, 0, TWO[0], 'One credential for each caller', 'sand');
    if (at(1)) over += note(b, 1, TWO[1], 'The card only describes the login', 'danger');
    if (at(2)) over += note(b, 2, TWO[3], 'The executor calls ask_agent', 'violet');
    if (at(3)) over += note(b, 3, TWO[4], 'Send the question only', 'mint');
    var k = kit();
    if (now(0)) k.go('cg', 'q', 'req', { duration: 1100 });
    if (now(1)) k.go('gh', 'q', 'req', { duration: 1100 });
    if (now(2)) { k.go('hd', 's', 'req', { duration: 900 }); k.go('hd', 'r', 'back', { back: true, delay: 1000, duration: 900 }); }
    if (now(3)) k.go('ha', 'x', 'poison', { duration: 1000 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The coordinator sends a request with a bearer token to a gate, which your code opens after it checks the token. The help agent then uses the docs tools only. The link to the account tools is cut.' }, k.out());
  }

  // ---- Step 4: a timeout runs it twice ----
  var Q = { coord: G.person(-252, -42), watch: G.stopwatch(-364, 28), help: G.person(-112, 28), t1: G.form(0, -28), t2: G.form(0, 84), cases: dbAt(112, 28) };
  function timeout(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ch: D.Connect(Q.coord, Q.help, { id: 'ch', variant: at(1) ? 'cut' : 'solid' }), h1: D.Connect(Q.help, Q.t1, { id: 'h1' }) };
    if (at(2)) L.h2 = D.Connect(Q.help, Q.t2, { id: 'h2' });
    if (at(3)) { L.c1 = D.Connect(Q.t1, Q.cases, { id: 'c1' }); L.c2 = D.Connect(Q.t2, Q.cases, { id: 'c2' }); }
    var ents = D.Stopwatch({ x: Q.watch.x, y: Q.watch.y, highlight: now(0) }) + bot(Q.coord, now(0) || now(2)) + bot(Q.help, false) +
      D.Form({ x: Q.t1.x, y: Q.t1.y, title: 'task 1', rows: [{ label: 'fee?', mark: at(3) ? 'ok' : null }, {}, { short: true }], highlight: now(1) }) +
      (at(2) ? D.Form({ x: Q.t2.x, y: Q.t2.y, title: 'task 2', rows: [{ label: 'fee?', mark: at(3) ? 'ok' : null }, {}, { short: true }], highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? db(Q.cases, true) : '');
    var over = name(Q.watch, 'Timeout: 0.5 s', 'sand') + name(Q.coord, at(1) ? 'Coordinator: gave up' : 'Coordinator', at(1) ? 'danger' : 'plain') +
      name(Q.help, 'Help agent') + name(Q.t1, at(3) ? 'Task 1: done' : 'Task 1: goes on', now(1) ? 'mint' : 'plain') +
      (at(2) ? name(Q.t2, 'Task 2: the retry', 'danger') : '') + (at(3) ? name(Q.cases, 'Cases filed: 2', 'danger') : '');
    over += note(b, 0, TWO[0], 'The caller waits 0.5 s', 'sand');
    if (at(1)) over += note(b, 1, TWO[1], 'The server never hears it', 'violet');
    if (at(2)) over += note(b, 2, TWO[2], 'Same question, a new task', 'danger');
    if (at(3)) over += note(b, 3, TWO[3], 'Retry only when a repeat is safe', 'mint');
    if (at(3)) over += note(b, 3, TWO[4], 'Or ask GetTask first', 'mint');
    var k = kit();
    if (now(0)) k.go('ch', 'q', 'req', { duration: 1200 });
    if (now(1)) k.go('h1', 'w', 'msg', { duration: 1200 });
    if (now(2)) k.go('h2', 'w2', 'poison', { duration: 1200 });
    if (now(3)) { k.go('c1', 'a', 'write', { duration: 1000 }); k.go('c2', 'b', 'poison', { delay: 500, duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The coordinator times out after half a second, and its link to the help agent is cut. On the server, task 1 goes on. The retry starts task 2. Both tasks finish, and the cases table shows two filed cases.' }, k.out());
  }

  // ---- Step 5: when the hop pays off ----
  var W = { c1: G.person(-308, -42), part: G.person(-168, 28), globe: G.globe(-56, -28), slow: G.hourglass(-280, 84),
    c2: G.person(56, 14), bill: G.person(196, -56), flow: G.ledger(196, 84) };
  function payoff(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { cp: D.Connect(W.c1, W.part, { id: 'cp', heads: 'both' }), pg: D.Connect(W.part, W.globe, { id: 'pg', heads: 'none', variant: 'dashed' }) };
    if (at(1)) L.sp = D.Connect(W.slow, W.part, { id: 'sp', heads: 'none', variant: 'dashed' });
    if (at(2)) L.cb = D.Connect(W.c2, W.bill, { id: 'cb', heads: 'both' });
    if (at(3)) L.cf = D.Connect(W.c2, W.flow, { id: 'cf', heads: 'both' });
    var ents = bot(W.c1, now(0)) + D.Globe({ x: W.globe.x, y: W.globe.y, highlight: now(0) }) + bot(W.part, now(0) || now(1), 'left') +
      (at(1) ? D.Hourglass({ x: W.slow.x, y: W.slow.y, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? bot(W.c2, now(2)) + bot(W.bill, now(2), 'left') : '') + (at(3) ? D.Ledger({ x: W.flow.x, y: W.flow.y, rows: 6, highlight: now(3), enter: now(3) }) : '');
    var over = name(W.c1, 'Coordinator') + name(W.part, 'Partner agent', now(0) ? 'mint' : 'plain') + name(W.globe, 'Another company', 'sand') +
      onLink(L.cp, 'A2A', 'ink', -30);
    if (at(1)) over += name(W.slow, 'Long work, questions back', now(1) ? 'mint' : 'sand');
    if (at(2)) over += name(W.c2, 'Coordinator') + name(W.bill, 'Billing agent', now(2) ? 'mint' : 'plain') + onLink(L.cb, 'a function call', 'violet', -30, -20);
    if (at(3)) over += name(W.flow, 'Temporal workflow', now(3) ? 'mint' : 'plain');
    over += note(b, 0, TWO[0], 'Another team or language: A2A', 'mint');
    if (at(1)) over += note(b, 1, TWO[1], 'Long work, follow-ups: A2A', 'mint');
    if (at(2)) over += note(b, 2, TWO[3], 'One process: a function call', 'violet');
    if (at(3)) over += note(b, 3, TWO[4], 'Must survive a restart: a workflow', 'violet');
    var k = kit();
    if (now(0)) { k.go('cp', 'm', 'msg', { duration: 1200 }); k.go('cp', 'r', 'back', { back: true, delay: 1300, duration: 1200 }); }
    if (now(2)) { k.go('cb', 'm', 'req', { duration: 800 }); k.go('cb', 'r', 'back', { back: true, delay: 900, duration: 800 }); }
    if (now(3)) k.go('cf', 'e', 'write', { duration: 1000 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'Two clusters on an isometric floor. On the left, the coordinator talks over A2A to the agent of a partner, next to a globe for another company and an hourglass for long work. On the right, a coordinator calls billing with a plain function call, and a workflow log keeps the work durable.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [toolAgent, card, task, server, timeout, payoff][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['How fast is a tool?', 'A second or two', 'good'], ['Who owns the help agent?', b < 1 ? 'Not shown yet' : 'The docs team', 'good'],
        ['How do they talk?', b < 3 ? 'Not joined yet' : 'A2A, agent to agent', b < 3 ? 'warn' : 'good']],
      [['What does the caller read first?', 'The Agent Card', 'good'], ['How to log in?', b < 2 ? 'Not read yet' : 'A bearer token', b < 2 ? 'warn' : 'good'],
        ['Which version matters?', b < 3 ? 'Not read yet' : 'The major number', b < 3 ? 'warn' : 'good']],
      [['What comes back?', 'A task, with an id', 'good'], ['State now?', ['Submitted', 'Working', 'Input required', 'Completed'][b], b === 2 ? 'warn' : 'good'],
        ['Where is the answer?', b < 3 ? 'Not ready yet' : 'In an artifact', b < 3 ? 'warn' : 'good']],
      [['Who checks the token?', b < 1 ? 'Nobody yet' : 'Your own code', b < 1 ? 'bad' : 'good'], ['Which tools can it use?', b < 2 ? 'Not set yet' : 'Docs only', b < 2 ? 'warn' : 'good'],
        ['Can a caller read bills?', b < 3 ? 'Not checked yet' : 'No', b < 3 ? 'warn' : 'good']],
      [['Did the timeout stop the work?', b < 1 ? 'Not yet known' : 'No', b < 1 ? 'warn' : 'bad'], ['Tasks on the server?', b < 2 ? '1' : '2', b < 2 ? 'good' : 'bad'],
        ['Cases filed?', b < 3 ? 'Not yet' : '2 for 1 question', b < 3 ? 'warn' : 'bad']],
      [['Another team owns it?', 'A2A fits', 'good'], ['Same process?', b < 2 ? 'Not shown yet' : 'A function call', 'good'],
        ['Must survive a restart?', b < 3 ? 'Not shown yet' : 'A workflow', 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w09d11', title: 'A2A: agents talking to agents (with Google ADK)', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['message or card', '#b79ce6'], ['token or input', '#5d5466', 1], ['error', '#e5534b', 1]],
    viewBox: [-426, -221, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 29.009, "beats": [{"t": 0.5, "d": 8.398, "text": "In Lesson 71: What MCP is, the coordinator called a tool over MCP. A tool returns a result in a second or two."}, {"t": 9.648, "d": 4.909, "text": "Now the docs team runs the help agent as its own service, with its own release cycle."}, {"t": 15.307, "d": 4.737, "text": "It plans, searches the docs and can ask a follow-up question. It can take minutes."}, {"t": 20.794, "d": 6.915, "text": "A2A connects agent to agent across that line. Each agent still reaches its own tools over MCP."}], "rule": ["insight", "Key idea", "MCP is vertical: one agent and its tools. A2A is horizontal: agent to agent."]}, {"dur": 21.77, "beats": [{"t": 0.5, "d": 4.614, "text": "Before the first call, the coordinator fetches the Agent Card from a well-known path."}, {"t": 5.864, "d": 4.278, "text": "The card says who the agent is: its name, its version and its URL."}, {"t": 10.891, "d": 3.699, "text": "It lists the skills, with example requests, and the way to log in."}, {"t": 15.34, "d": 5.13, "text": "Two versions: the card version is the release of the agent, and the protocol version is the spec."}], "rule": ["tip", "Tip", "Check the major version on the card before every first call."]}, {"dur": 23.283, "beats": [{"t": 0.5, "d": 4.92, "text": "The coordinator sends a message with one text part: is there a fee if I pay by debit card?"}, {"t": 6.17, "d": 3.995, "text": "The help agent replies with a task in the state WORKING."}, {"t": 10.915, "d": 4.485, "text": "A task can pause for input or for an approval, and wait for your next message."}, {"t": 16.15, "d": 5.833, "text": "At the end, the task is completed. It holds an artifact: the answer and its sources."}], "rule": ["insight", "Key idea", "A task can pause for input or approval, and wait for your next message."]}, {"dur": 20.443, "beats": [{"t": 0.5, "d": 4.175, "text": "A request arrives at the server of the help agent, with a bearer token."}, {"t": 5.425, "d": 3.588, "text": "Your code checks the token, because the card only describes the login."}, {"t": 9.763, "d": 4.188, "text": "The executor calls the help agent with the docs tools only."}, {"t": 14.701, "d": 4.441, "text": "The account tools stay out of reach, so a caller cannot read the bills of a user."}], "rule": ["warn", "Rule", "The card only describes the login. Check every token in your own code."]}, {"dur": 21.15, "beats": [{"t": 0.5, "d": 2.663, "text": "The caller waits 0.5 seconds, then gives up."}, {"t": 3.913, "d": 5.037, "text": "On the server, the first task goes on. A timeout ends only your wait."}, {"t": 9.701, "d": 3.932, "text": "The client retries, and a second task starts with the same question."}, {"t": 14.383, "d": 5.467, "text": "Both tasks finish. For a payment or a filed case, that means two of them."}], "rule": ["warn", "Rule", "A timeout ends only your wait. Retry only when a repeat is safe."]}, {"dur": 23.364, "beats": [{"t": 0.5, "d": 5.082, "text": "Another team owns the agent, or it runs in another language: A2A fits."}, {"t": 6.332, "d": 4.238, "text": "The work runs long, or asks follow-up questions: A2A fits."}, {"t": 11.319, "d": 4.808, "text": "One team, one codebase, one process: a plain function call wins."}, {"t": 16.878, "d": 5.186, "text": "Work that must survive a restart, inside one codebase: a Temporal workflow wins."}], "rule": ["tip", "Tip", "Inside one codebase, a function call or a workflow is simpler."]}]} };
  window.LESSON_STAGE = keep;
})();
