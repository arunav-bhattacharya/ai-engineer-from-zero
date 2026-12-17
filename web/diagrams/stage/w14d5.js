/* w14d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d5 · Coding drill: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even). Links are 4 cells long.
   The method is a zigzag on the left: the task -(U)-> you -(V)-> a test first -(U)-> the agent (your code). The time box
   -(V)-> you, and you -(U)-> Sam, the interviewer (you talk while you work).
   Step 3: the assistant (a model chip) -(-V)-> your review (a gate) -(-V)-> the agent.
   Step 4: the agent <-(V)-> the local model, and the agent -(U)-> the repeat guard (a gate) -(U)-> the status tool.
   Step 5: the agent -(U)-> the drill log.
   The picture is a mirror about the stage centre line x = -112 (the test and Sam): you mirror the agent, the task mirrors
   the model and the review gate, the time box mirrors the repeat guard and the drill log, all 8 cells from their hubs;
   the assistant and the status tool stand 6 cells further out. Notes stand in two columns at x = -112 ± 295.
   The story, in seven lines:
   1. The place: a live coding round for an AI engineer role, on your laptop with the local model.
   2. The people: you, and Sam, the interviewer.
   3. The stake: Sam's bill-pay agent tells a user that payment PAY-0042 did not go through; PAY-0042 never existed
      (qwen3.5:4b, 9 of 20 runs).
   4. The search: read the task and the tool first, and run one test: 1 failed.
   5. The first fix: the assistant offers an old MCP import and a step cap of 20; the import fails on version 2 of the
      SDK, and the trace has one tool call, so a cap changes nothing.
   6. The turn: the tool returns a structured error with a next step; the model names PAY-0007 (11 and 16 of 20 runs
      on qwen3.5:4b), and guards in code wait for the next bug.
   7. The return: the user asks again and gets the real payment; then the learner's own drills and drill log.
   Each step is a run of beats (content/w14d5.tour.json). New steps play silent until they are voiced. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    spec: G.docs(-336, -56), clock: G.stopwatch(-336, 56), you: G.person(-224, 0), tests: G.form(-112, -56),
    boss: G.person(-112, 56), code: G.app(0, 0),
    ai: G.model(112, -56), asst: G.model(196, -98), review: G.gate(112, -56), guard: G.gate(112, 56), tool: G.tool(196, 98), log: G.ledger(112, 56)
  };
  var STEPS = [
    { t: 'The agent says a payment failed, and that payment never existed', short: 'Read, test, build, verify', sec: 0 },
    { t: 'You read the trace and run one test before you type a fix', short: 'Review the assistant', sec: 1 },
    { t: 'The assistant offers an old import and a cap, and both fail', short: 'Fix the tool', sec: 2 },
    { t: 'A structured error gives the model its next step', short: 'Four drills on the clock', sec: 3 },
    { t: 'The same question gets the real payment, and you drill', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  function left(items, on, from) { return list(-407, -160, items, on, from); }
  function right(items, on, from) { return list(183, -160, items, on, from); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var NAMES = { spec: 'the task', clock: 'time box', you: 'you', tests: 'one test', boss: 'Sam', code: 'the agent' };
  var BASE = [['spec', 'you'], ['clock', 'you'], ['you', 'tests'], ['you', 'boss'], ['tests', 'code']];
  var UP = { spec: 1, tests: 1 };  // names above the object
  var HI = [
    [['spec'], ['code'], ['code'], ['clock']],
    [['spec', 'you'], ['tests'], ['tests', 'code'], ['boss']],
    [['ai'], ['review'], ['ai'], ['review']],
    [['tool'], ['tool'], ['ai'], ['guard']],
    [['code'], ['boss'], ['log'], ['log']]
  ];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {};
    HI[s][b].forEach(function (k) { hi[k] = true; });
    if (s === 0) dim.tests = true;
    if (s === 2) { dim.spec = dim.clock = true; }
    if (s === 3) { dim.spec = dim.clock = dim.tests = true; }
    if (s === 4) dim.spec = true;
    var L = {};
    BASE.forEach(function (c) {
      var id = c[0] + c[1];
      L[id] = D.Connect(O[c[0]], O[c[1]], { id: id, variant: dim[c[0]] || dim[c[1]] ? 'dashed' : 'solid' });
    });
    if (s === 2) {
      L.air = D.Connect(O.asst, O.review, { id: 'air' });
      L.rc = D.Connect(O.review, O.code, { id: 'rc', variant: 'cut' });
    }
    if (s === 3) {
      L.ca = D.Connect(O.code, O.ai, { id: 'ca', heads: 'both', busy: now(0) || now(2) });
      L.cg = D.Connect(O.code, O.guard, { id: 'cg' });
      L.gt = D.Connect(O.guard, O.tool, { id: 'gt' });
    }
    if (s === 4 && at(2)) L.cl = D.Connect(O.code, O.log, { id: 'cl' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var marks = [null, null, null, null];
    if (s === 1 && at(2)) marks = ['bad', null, null, null];
    if (s === 4) marks = at(2) ? ['ok', 'ok', 'ok', 'ok'] : ['ok', null, null, null];
    var ents =
      D.Docs({ x: O.spec.x, y: O.spec.y, count: s === 0 && now(3) ? 4 : null, highlight: hi.spec, dim: dim.spec }) +
      D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: s === 0 ? .1 : s === 1 ? [.15, .25, .35, .45][b] : s === 4 ? [.5, .6, .8, .95][b] : .5, highlight: hi.clock, dim: dim.clock }) +
      D.Form({ x: O.tests.x, y: O.tests.y, rows: marks.map(function (m) { return { mark: m }; }), highlight: hi.tests, dim: dim.tests }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'right', highlight: hi.you, dim: dim.you }) +
      D.Person({ x: O.boss.x, y: O.boss.y, role: 'person', face: 'left', highlight: hi.boss, dim: dim.boss }) +
      D.App({ x: O.code.x, y: O.code.y, highlight: hi.code, dim: dim.code });
    if (s === 2) ents += D.Gate({ x: O.review.x, y: O.review.y, state: 'closed', highlight: hi.review }) +
      D.Model({ x: O.asst.x, y: O.asst.y, label: 'AI', mat: 'orange', highlight: hi.ai });
    if (s === 3) ents += D.Gate({ x: O.guard.x, y: O.guard.y, state: now(3) ? 'closed' : 'open', highlight: hi.guard }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) + D.Model({ x: O.ai.x, y: O.ai.y, label: 'LLM', highlight: hi.ai });
    if (s === 4 && at(2)) ents += D.Ledger({ x: O.log.x, y: O.log.y, rows: now(3) ? 6 : 4, highlight: hi.log, enter: now(2) });

    var over = Object.keys(NAMES).map(function (k) {
      if (dim[k]) return '';
      var tone = hi[k] ? 'mint' : 'plain', o = O[k];
      return P({ x: o.x, y: UP[k] ? o.y - 44 : G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var side = function (k, text) { return P({ x: O[k].x + 84, y: O[k].y, text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    if (s === 2) over += P({ x: O.asst.x + 74, y: O.asst.y + 14, text: 'assistant', tone: hi.ai ? 'mint' : 'plain' }) + P({ x: O.review.x + 88, y: O.review.y + 26, text: 'your review', tone: hi.review ? 'mint' : 'plain' });
    if (s === 3) over += side('ai', 'qwen3.5:4b') + P({ x: O.tool.x + 70, y: O.tool.y + 16, text: 'get_status', tone: hi.tool ? 'mint' : 'plain' }) +
      P({ x: O.guard.x - 14, y: O.guard.y + 46, text: now(3) ? 'call 3: stopped' : 'repeat guard', tone: hi.guard ? 'mint' : 'plain' });
    if (s === 4 && at(2)) over += P({ x: O.log.x, y: G.under(O.log), text: 'drill log', tone: hi.log ? 'mint' : 'plain' });

    var m = mover();
    var say = function (on, x, y, text, from, tail) { return enterG(on, D.Say({ x: x, y: y, text: text, from: from, tail: tail, max: 230 })); };
    if (s === 0) {
      over += left([['applied AI: one of four formats', 'violet']], now(0));
      if (now(0)) m.go('specyou', 't', 'req');
      if (now(1)) over += say(true, 60, -143, 'No, your payment PAY-0042 did not go through.', 'bot', 'bl');
      if (at(2)) over += right([['PAY-0042 never existed', 'danger'], ['qwen3.5:4b: 9 of 20 runs', 'danger']], now(2));
      if (at(3)) over += left([['many files · levels · rules', 'violet']], now(3), 1);
    }
    if (s === 1) {
      over += left([['1. read the task · 2. say it back', 'violet']], now(0));
      if (now(0)) m.go('specyou', 't', 'req');
      if (at(1)) over += right([['test: the answer names PAY-0007', 'violet']], now(1));
      if (now(1)) m.go('youtests', 'y', 'mine');
      if (at(2)) over += right([['pytest -x: 1 failed', 'danger']], now(2), 1);
      if (now(2)) { m.go('testscode', 'y2', 'mine'); m.go('testscode', 'r', 'back', { back: true, delay: 1100 }); }
      if (now(3)) { over += say(true, -330, 142, 'First I test the answer for PAY-0042.', 'person', 'tr'); m.go('youboss', 'v', 'mine'); }
    }
    if (s === 2) {
      if (now(0)) { over += say(true, -55, -143, 'from mcp.server.fastmcp import FastMCP', 'bot', 'br'); m.go('air', 'c', 'mine'); }
      if (at(1)) over += right([['mcp 2.x: FastMCP is now MCPServer', 'danger']], now(1));
      if (now(2)) { over += say(true, -55, -143, 'Raise the step cap to 20.', 'bot', 'br'); m.go('air', 'c2', 'mine'); }
      if (at(2)) over += right([['the trace: 1 call, so a cap changes nothing', 'danger']], now(2), 1);
      if (at(3)) over += left([['read each line · check the version', 'mint']], now(3));
    }
    if (s === 3) {
      if (now(0)) { m.go('ca', 'q', 'req', { back: true }); m.go('cg', 'q2', 'req', { delay: 1100 }); m.go('gt', 'q3', 'req', { delay: 2000 }); }
      over += P({ x: O.tool.x + 4, y: O.tool.y - 98, text: at(1) ? 'error: call billpay_list_payments' : 'None, no error flag', tone: at(1) ? 'mint' : 'sand' });
      if (now(1)) m.go('gt', 'e', 'back', { back: true });
      if (at(2)) over += left([['names PAY-0007: 11 and 16 of 20', 'mint'], ['the other runs: not found', 'sand']], now(2));
      if (now(2)) m.go('ca', 'a', 'back', { back: true });
      if (at(3)) over += right([['step cap · repeat check', 'mint']], now(3));
      if (now(3)) { m.go('cg', 'g1', 'req'); m.go('cg', 'g2', 'poison', { delay: 900 }); }
    }
    if (s === 4) {
      if (now(0)) over += say(true, 60, -143, 'Your only payment, PAY-0007, is settled.', 'bot', 'bl');
      if (now(0)) m.go('testscode', 'r', 'back', { back: true });
      if (at(1)) over += left([['two calls: a retry · three: a loop', 'violet']], now(1));
      if (now(1)) m.go('youboss', 'v', 'mine');
      if (at(2)) over += right([['retry 8 · rag 10 · loop 12 · eval 8 min', 'violet']], now(2));
      if (now(2)) m.go('cl', 'w', 'mine');
      if (at(3)) over += right([['which drill is over time?', 'sand']], now(3), 1);
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A coding round on an isometric floor. The task goes to you, you write one test first, and the test drives the agent, with a time box and Sam, the interviewer, beside you. Later steps add an AI assistant whose code meets your review gate, a local model that calls a status tool behind a repeat guard, and a drill log that keeps your times.' };
  }
  // Readouts: questions a newcomer asks, answered in a few words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var said = s === 4 || (s === 3 && b >= 2) ? ['The real payment', 'good'] : s === 0 && b < 1 ? ['Not seen yet', 'warn'] : ['Did not go through', 'bad'];
    var why = s === 4 || (s === 3 && b >= 1) ? ['A structured error', 'good'] : s === 3 ? ['None, no error flag', 'bad'] : ['Not known yet', 'warn'];
    var risk = s === 0 ? (b < 2 ? ['Not known yet', 'warn'] : ['False answers', 'bad'])
      : s === 1 ? (b < 2 ? ['False answers', 'bad'] : ['A red test shows it', 'good'])
      : s === 2 ? [['An old import', 'bad'], ['It fails at import', 'bad'], ['A cap that does nothing', 'bad'], ['Caught in review', 'good']][b]
      : s === 3 ? (b < 3 ? ['Some runs: not found', 'warn'] : ['A guard stops call 3', 'good'])
      : ['The next bug: guards wait', 'warn'];
    return [['What does the agent say?', said[0], said[1]], ['Why?', why[0], why[1]], ['What can still go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w14d5', title: 'Coding drill', level: 'Intermediate',
    legend: [['a request', '#f3b47f'], ['your code', '#b79ce6'], ['a result', '#9fd28f'], ['a stopped call', '#e5534b', 1]],
    viewBox: [-552, -200, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 33.438, "beats": [{"t": 0.5, "d": 7.308, "text": "Sam runs an applied AI round, one of four formats. She hands you a bill-pay agent and a clock."}, {"t": 8.058, "d": 7.692, "text": "A user asks the agent: did my payment PAY-0042 go through? The agent says no, it did not go through."}, {"t": 16.0, "d": 7.308, "text": "PAY-0042 never existed. On our test Mac, the small model gave that false answer in 9 of 20 runs."}, {"t": 23.558, "d": 9.231, "text": "Other rounds hand you many files, a spec in levels or business rules. This round hands you a broken agent, and the clock runs."}], "silent": true, "rule": ["insight", "Key idea", "The format changes. The method stays."]}, {"dur": 27.285, "beats": [{"t": 0.5, "d": 7.308, "text": "You read the task and the tool first. Then you say the bug back to Sam in two sentences."}, {"t": 8.058, "d": 5.385, "text": "You write one test: the answer for PAY-0042 must name the real payment, PAY-0007."}, {"t": 13.692, "d": 6.923, "text": "pytest -x runs it and stops at the first failure: 1 failed. Now your fix has a target."}, {"t": 20.865, "d": 5.769, "text": "You talk while you work, so Sam hears each reason before she asks for it."}], "silent": true, "rule": ["tip", "Tip", "Read first, test first."]}, {"dur": 27.669, "beats": [{"t": 0.5, "d": 5.0, "text": "The assistant offers a line for an MCP server: from mcp.server.fastmcp import FastMCP."}, {"t": 5.75, "d": 6.538, "text": "Version 2 of the MCP Python SDK renamed FastMCP to MCPServer. So that line fails at import."}, {"t": 12.538, "d": 7.692, "text": "It also offers a step cap of 20. The trace has one tool call, so a higher cap changes nothing."}, {"t": 20.481, "d": 6.538, "text": "You reject both lines, with one sentence of reason for each. Then you open the status tool."}], "silent": true, "rule": ["warn", "Watch out", "Read every line before you run it."]}, {"dur": 34.977, "beats": [{"t": 0.5, "d": 7.692, "text": "The status tool returns the text None, with no error flag. The model reads an empty success, and it guesses."}, {"t": 8.442, "d": 5.385, "text": "You change the tool. It now returns an error: no payment PAY-0042, call billpay_list_payments."}, {"t": 14.077, "d": 10.385, "text": "The model lists the payments and names PAY-0007. The small model did that in 11 and 16 of 20 runs. The other runs said only: not found."}, {"t": 24.712, "d": 9.615, "text": "Then you add guards in code for the next bug. A step cap ends each run, and a repeat check stops the third identical call."}], "silent": true, "rule": ["insight", "Key idea", "Fix the tool first. Then add guards in code."]}, {"dur": 34.208, "beats": [{"t": 0.5, "d": 6.154, "text": "The user asks again. The agent answers: your only payment, PAY-0007, is settled. Your test passes."}, {"t": 6.904, "d": 7.692, "text": "Sam asks: why three repeats? You answer: two identical calls can be a fair retry, and three are a loop."}, {"t": 14.846, "d": 10.385, "text": "At home, four drills train this round: a retry wrapper, a retriever, a tool loop and an eval check. Each one has tests and a time box."}, {"t": 25.481, "d": 8.077, "text": "Each try writes one line with its minutes to your drill log. Which drill in your log is still over time?"}], "silent": true, "rule": ["next", "Next", "Talking about your project: your story, problem first."]}]} };
  window.LESSON_STAGE = keep;
})();
