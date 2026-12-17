/* w08d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d9 · LangGraph hands-on: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The agent node (the model) sits where two axis lines cross. Ana is 10 cells up the -U line, with route (a signpost)
   halfway, at 5 cells. Tools sit 12 cells along V, and check (a funnel) 7 cells along -V.
   Two parallel V lines join agent and tools, one cell to each side of their centres: the direct edge on the +U side,
   and the payment path on the -U side, with approve (a gate) 6 cells up it, at (14, -49). The gate stands with its
   floor on that line (drawn 16 px higher, at (14, -65)), so the direct edge passes clear of its base. Its arm lies
   along -U and opens upward, away from the direct edge.
   So no link bends. Raj, who deploys, stands at (140, 84). The checkpointer (a ledger) stands below the graph.
   Bubbles stand in a column top left (x 56 - 256) and notes in its mirror top right (x 56 + 256); a step that ends with no
   bubble puts its last note where the bubbles stand (LN0).
   The story, in seven lines:
   1. The place: the support server of Acme BillPay, where the bill-pay agent of Agentic RAG answers customers.
   2. The people: Ana, a customer, and Raj, the engineer on call.
   3. The stake: Ana asks to pay her power bill, $84.20, and the agent waits for her yes. Raj deploys, the chat in a Python
      list is gone, and her y meets a process with 0 messages.
   4. The search: Raj rebuilds the loop as a graph and reads what it keeps: one state, nodes that return their changes,
      edges that pick the next node.
   5. The first fix: InMemorySaver. The next restart still starts with 0 messages. SqliteSaver keeps thread t7: 7
      checkpoints after one turn.
   6. The turn: interrupt() stops at approve, and SQLite saves it. After a restart the next node is still approve, Ana types
      y, approve runs again from its first line, and tools pays once. The repeat finds nothing left (20 of 20 tries right).
   7. The return: Ana's next question streams as a draft (the check replaced 7 of 22 drafts) under a limit of 14 steps.
      Raj deploys again while a payment waits, and the thread keeps it. The hidden part: a 4b checker replaced 18 of 22
      drafts. Then the learner's own agent: where does it keep a payment that waits for a yes?
   Each step is a run of beats (content/w08d9.tour.json). New steps play silent until they are voiced. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { user: G.person(-196, -70), route: G.signpost(-126, -35), agent: G.model(-56, 0), tools: G.tool(112, -84),
    approve: G.gate(14, -65), check: G.funnel(-154, 49), ck: G.ledger(-56, 112), raj: G.person(140, 84) };
  // the same outline, aimed at a point k cells along U from its centre: two parallel links can then reach one object
  // approve for links: its floor point (14, -49) on the payment line; the parts give the gate drawn 16 px higher
  var AP = { x: 14, y: -49, a: 24, t: 14, parts: [{ z: -16, hu: 5, hv: 5, t: 26 }, { z: 10, hu: 12, hv: 12, t: 4 }] };
  var side = function (o, k, h) { h = h || o.a / 2; return { x: o.x + 14 * k, y: o.y + 7 * k, a: o.a, t: o.t, parts: [{ u: -14 * k, v: 0, hu: h, hv: h, t: o.t }] }; };
  var C = 56, LX = C - 256, RX = C + 256;
  var USER_SAY = { x: LX, y: -146 }, BOT_SAY = { x: LX, y: -138 }, ROUTE_NAME = { x: -198, y: 3 }, LN0 = { x: LX, y: -150 };   // the two bubbles never show at once
  var R = function (i) { return { x: RX, y: -150 + i * 28 }; };   // the right column of notes, the mirror of the bubbles
  var STEPS = [
    { t: 'A deploy erases the payment that waits for a yes', short: 'The graph', sec: 0 },
    { t: 'One state, and each node returns its changes', short: 'Threads', sec: 1 },
    { t: 'A thread in memory dies too, and SQLite keeps it', short: 'interrupt()', sec: 2 },
    { t: 'The stop survives the restart, and the payment runs once', short: 'Stream and limit', sec: 3 },
    { t: 'Drafts stream as drafts, and 14 steps end each turn', short: 'Gains and costs', sec: 4 },
    { t: 'The next deploy keeps the payment, and some things hide', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['user'], ['approve'], ['raj'], ['user']], [['agent'], ['approve'], ['agent'], ['route']], [['ck'], ['raj'], ['ck'], ['user']],
    [['approve'], ['ck'], ['approve'], ['tools']], [['user'], ['check'], ['agent'], ['agent']], [['raj'], ['ck'], ['check'], ['user']]];
  var HOT = [[['ur', 'ra', 'at'], ['ap'], [], ['ur']], [['ra', 'at'], ['ap'], ['at', 'ap', 'ac'], []], [['ra', 'at'], [], ['ra', 'at', 'ac'], ['ur', 'ra']],
    [['ur', 'ra', 'ap'], ['ap'], ['ur', 'ap'], ['pt']], [['ur', 'ra', 'at'], ['ac'], ['at', 'ac'], ['at']], [['ap'], ['ap'], ['ac'], []]];
  var ROWS = [[0, 0, 0, 0], [0, 0, 0, 0], [3, 0, 6, 6], [6, 6, 6, 6], [6, 6, 6, 6], [6, 6, 6, 6]];   // checkpoints that the ledger shows (6 at most)

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var old = s === 0, lost = (s === 0 && b >= 2) || (s === 2 && b === 1), open = s === 3 && b >= 2;
    var L = {
      ur: D.Connect(O.user, O.route, { id: 'ur', heads: 'end', variant: v('ur') }),
      ra: D.Connect(O.route, O.agent, { id: 'ra', heads: 'end', variant: v('ra') }),
      at: D.Connect(side(O.agent, 1), side(O.tools, 1), { id: 'at', g1: 0,   // g1 0: the line meets the chip near its corner
      heads: 'both', variant: v('at') }),
      ap: D.Connect(side(O.agent, -1), AP, { id: 'ap', heads: 'end', variant: v('ap') }),
      pt: D.Connect(AP, side(O.tools, -1), { id: 'pt', heads: 'end', variant: v('pt') }),
      ac: D.Connect(O.agent, O.check, { id: 'ac', heads: 'end', variant: v('ac') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = ROWS[s][b];
    var ents = (rows ? D.Ledger({ x: O.ck.x, y: O.ck.y, rows: rows, fresh: s === 2 && (b === 0 || b === 2) || s === 3 && b === 1, highlight: hi.ck }) : '') +
      D.Gate({ x: O.approve.x, y: O.approve.y, arm: '-U', state: open ? 'open' : 'closed', highlight: hi.approve, dim: lost }) +
      D.Tool({ x: O.tools.x, y: O.tools.y, highlight: hi.tools, dim: lost }) +
      D.Funnel({ x: O.check.x, y: O.check.y, in: 3, out: 1, highlight: hi.check, dim: lost }) +
      D.Signpost({ x: O.route.x, y: O.route.y, highlight: hi.route, dim: lost, arms: [{ dir: 'V', label: 'direct' }, { dir: '-V', label: 'docs' }, { dir: 'U', label: 'account', on: s === 3 }] }) +
      D.Model({ x: O.agent.x, y: O.agent.y, highlight: hi.agent, glow: hi.agent, dim: lost }) +
      D.Person({ x: O.raj.x, y: O.raj.y, role: 'engineer', face: 'left', highlight: hi.raj }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: O.user.x - 54, y: O.user.y + 20, text: 'Ana', tone: tone('user') }) +
      P({ x: O.raj.x + 54, y: O.raj.y + 20, text: 'Raj', tone: tone('raj') }) +
      P({ x: ROUTE_NAME.x, y: ROUTE_NAME.y, text: 'route', tone: hi.route ? 'violet' : 'plain' }) +
      P({ x: O.agent.x, y: G.under(O.agent), text: old ? 'Agentic RAG loop' : 'agent', tone: tone('agent') }) +
      P({ x: O.tools.x, y: G.under(O.tools), text: 'tools', tone: tone('tools') }) +
      P({ x: O.approve.x - 66, y: O.approve.y + 10, text: 'approve', tone: hi.approve ? (open ? 'mint' : 'danger') : 'plain' }) +
      P({ x: O.check.x, y: G.under(O.check), text: 'check', tone: tone('check') });
    if (rows) over += P({ x: O.ck.x, y: G.under(O.ck), text: s === 2 && b < 2 ? 'InMemorySaver: thread t7' : 'SqliteSaver: thread t7', tone: tone('ck') });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 250, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    var PAY = 'Pay my power bill in full today.';
    if (s === 0) {
      over += note(R(0), 'the chat: a Python list, in memory', 'sand', 0);
      if (now(0)) over += say(USER_SAY, PAY, 'ask', 0);
      if (at(1)) over += note(R(1), 'BILL-1001 · $84.20 · waits for a yes', 'sand', 1);
      if (at(2)) over += note(R(2), 'Raj deploys · the server restarts', 'danger', 2);
      if (at(3)) { over += note(R(3), 'new process: 0 messages', 'danger', 3); over += say(USER_SAY, 'y', 'ask', 3); }
      if (now(0)) { go('ur', 'q', 'req'); go('ra', 'q2', 'req', { delay: 1000 }); go('at', 'c', 'msg', { delay: 2000 }); go('at', 'c2', 'back', { back: true, delay: 3000 }); }
      if (now(1)) go('ap', 'p', 'msg');
      if (now(3)) go('ur', 'y', 'poison');
    }
    if (s === 1) {
      over += note(R(0), 'state: messages, route, hits, approved', 'violet', 0);
      if (at(1)) over += note(R(1), 'approve returns {"approved": True}', 'mint', 1);
      if (at(2)) over += note(R(2), 'after agent: approve, tools or check', 'violet', 2);
      if (at(3)) over += note(R(3), 'prompts, gates, tools: from Agentic RAG', 'mint', 3);
      if (now(0)) { go('ra', 'q', 'mine'); go('at', 'c', 'mine', { delay: 1000 }); }
      if (now(1)) go('ap', 'b', 'mine');
      if (now(2)) { go('at', 'a', 'msg'); go('ap', 'b', 'msg', { delay: 600 }); go('ac', 'c', 'msg', { delay: 1200 }); }
    }
    if (s === 2) {
      over += note(R(0), 'InMemorySaver · saves after each node', 'violet', 0);
      if (at(1)) over += note(R(1), 'restart: 0 messages again', 'danger', 1);
      if (at(2)) over += note(R(2), 'SqliteSaver · 7 checkpoints after turn 1', 'mint', 2);
      if (at(3)) over += note(R(3), 'restart: the saved messages load', 'mint', 3);
      if (now(0)) { go('ra', 'q', 'req'); go('at', 'c', 'msg', { delay: 1000 }); go('at', 'c2', 'back', { back: true, delay: 2000 }); }
      if (now(2)) { go('ra', 'q', 'req'); go('at', 'c', 'msg', { delay: 1000 }); go('ac', 'd', 'msg', { delay: 2000 }); }
      if (now(3)) { over += say(USER_SAY, 'Is it ever waived?', 'ask', 3); go('ur', 'q', 'req'); go('ra', 'q2', 'req', { delay: 1000 }); }
    }
    if (s === 3) {
      if (now(0)) over += say(USER_SAY, PAY, 'ask', 0);
      over += note(R(0), 'model: billpay_schedule_payment', 'violet', 0);
      if (at(1)) over += note(R(1), 'interrupt(): stop · state saved', 'danger', 1);
      if (now(2)) over += say(USER_SAY, 'y', 'ask', 2);
      if (at(2)) over += note(R(2), 'restart · next: approve · line 1 again', 'violet', 2);
      if (at(3)) { over += note(R(3), 'one payment · right in 20 of 20 tries', 'mint', 3); over += say(BOT_SAY, 'Scheduled as PAY-E51F4A: $84.20.', 'good', 3); }
      if (now(0)) { go('ur', 'q', 'req'); go('ra', 'q2', 'req', { delay: 1000 }); go('ap', 'p', 'msg', { delay: 2000 }); }
      if (now(2)) { go('ur', 'y', 'req'); go('ap', 'p2', 'msg', { delay: 1000 }); }
      if (now(3)) { go('pt', 'w', 'mine', { duration: 1400 }); go('at', 'r', 'back', { back: true, delay: 1400 }); }
    }
    if (s === 4) {
      if (now(0)) over += say(USER_SAY, 'What is the late fee, and how do I change my due date?', 'ask', 0);
      over += note(R(0), 'stream: node updates + tokens', 'violet', 0);
      if (at(1)) over += note(R(1), 'the check replaced 7 of 22 drafts', 'sand', 1);
      if (at(2)) over += note(R(2), 'draft> first · the text after check', 'mint', 2);
      if (at(3)) over += note(R(3), 'limit 14 · 9 node runs · default 10,007', 'danger', 3);
      if (now(0)) { go('ur', 'q', 'req'); go('ra', 'q2', 'req', { delay: 1000 }); go('at', 'c', 'msg', { delay: 2000 }); go('at', 'c2', 'back', { back: true, delay: 3000 }); }
      if (now(1)) go('ac', 'd', 'poison');
      if (now(2)) { go('at', 'c', 'msg'); go('ac', 'd2', 'msg', { delay: 1000 }); }
      if (now(3)) { go('at', 'c', 'msg'); go('at', 'c2', 'back', { back: true, delay: 1000 }); go('at', 'c3', 'msg', { delay: 2000 }); go('at', 'c4', 'back', { back: true, delay: 3000 }); }
    }
    if (s === 5) {
      over += note(R(0), 'deploy again · t7 keeps the stop', 'mint', 0);
      if (at(1)) over += note(R(1), 'gain: threads · a stop · a stream', 'mint', 1);
      if (at(2)) over += note(R(2), 'hidden: 4b checker · 18 of 22 replaced', 'danger', 2);
      if (at(3)) over += note(LN0, 'your agent: where does a yes wait?', 'sand', 3);
      if (now(0)) { go('ap', 'p', 'msg'); go('pt', 'w', 'mine', { delay: 1200, duration: 1400 }); }
      if (now(1)) go('ap', 'p', 'msg');
      if (now(2)) go('ac', 'd', 'poison');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay agent as a LangGraph graph on an isometric floor. Ana talks to route, then the agent node. The agent node loops with tools, sends payment calls through approve, and sends a final draft to check. Raj, the engineer on call, stands beside the graph. A checkpointer below the graph saves the state after each node.' };
  }
  // Readouts: questions a newcomer asks, answered in a few words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['A Python list', 'warn'], ['Your loop', 'good'], b < 2 ? ['Not tested yet', 'warn'] : ['Nothing', 'bad']],
      [['In the graph state', 'good'], b < 2 ? ['The edges decide', 'good'] : ['approve, tools or check', 'good'], ['Not saved yet', 'warn']],
      [b < 2 ? ['In memory', 'warn'] : ['In SQLite, thread t7', 'good'], ['The edges decide', 'good'], b < 2 ? (b < 1 ? ['Not tested yet', 'warn'] : ['Nothing', 'bad']) : ['The saved thread', 'good']],
      [['In SQLite, thread t7', 'good'], b < 2 ? ['approve: a stop', 'warn'] : ['approve again, then tools', 'good'], ['The stop, too', 'good']],
      [['In SQLite, thread t7', 'good'], b < 3 ? ['The edges decide', 'good'] : ['At most 14 steps', 'good'], ['The thread', 'good']],
      [['In SQLite, thread t7', 'good'], ['The edges decide', 'good'], ['Threads and stops', 'good']]
    ][s];
    return [['Where is the chat?', C[0][0], C[0][1]], ['What runs next?', C[1][0], C[1][1]], ['What survives a restart?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d9', title: 'LangGraph hands-on', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['tool call', '#efb041', 1], ['state update', '#b79ce6'], ['refused or lost', '#e5534b', 1]],
    viewBox: [-384, -180, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 30.746, "beats": [{"t": 0.5, "d": 6.538, "text": "Ana asks the bill-pay agent: pay my power bill in full today. The agent finds BILL-1001, $84.20."}, {"t": 7.288, "d": 7.308, "text": "The model asks for the payment tool. So the agent stops, and it waits for Ana to say yes."}, {"t": 14.846, "d": 5.769, "text": "Raj, the engineer on call, deploys a fix. The server restarts while the payment waits."}, {"t": 20.865, "d": 9.231, "text": "The chat lived in a Python list, in memory. Ana types y, and the new process has 0 messages. What must the agent keep?"}], "silent": true, "rule": ["warn", "Problem", "A chat in a Python list dies with the process."]}, {"dur": 34.208, "beats": [{"t": 0.5, "d": 9.231, "text": "Raj rebuilds the agent as a LangGraph graph. The state of a thread holds the messages, the route, the hits and the approved flag."}, {"t": 9.981, "d": 5.385, "text": "Each node is a plain function. The approve node returns only one key: approved."}, {"t": 15.615, "d": 8.846, "text": "Edges pick the next node. After agent, an edge picks approve for a payment, tools for a search or check for a reply."}, {"t": 24.712, "d": 8.846, "text": "The prompts, the gates and the tools come from Agentic RAG. Only the loop moves into LangGraph. But where does the state live?"}], "silent": true, "rule": ["insight", "Key idea", "Nodes return changes. Edges pick the next node."]}, {"dur": 29.208, "beats": [{"t": 0.5, "d": 5.769, "text": "Raj adds InMemorySaver, a checkpointer. It saves the state after each node, under thread t7."}, {"t": 6.519, "d": 7.692, "text": "He restarts the server to test it. The thread starts with 0 messages again, because memory goes with the process."}, {"t": 14.462, "d": 6.154, "text": "He uses SqliteSaver instead. After the first turn, thread t7 holds 7 checkpoints in a file."}, {"t": 20.865, "d": 7.692, "text": "A restart now loads the saved messages, and Ana sends only her new message. But who stops the payment now?"}], "silent": true, "rule": ["tip", "Rule", "Memory to learn, SQLite or Postgres to keep."]}, {"dur": 32.285, "beats": [{"t": 0.5, "d": 6.538, "text": "Ana asks again. The model asks for schedule_payment, so the edge goes to approve, not to tools."}, {"t": 7.288, "d": 6.538, "text": "The approve node calls interrupt(). The graph stops, and SQLite saves the state with the waiting call."}, {"t": 14.077, "d": 8.846, "text": "Raj restarts the server. The next node of t7 is still approve. Ana types y, and approve runs again from its first line."}, {"t": 23.173, "d": 8.462, "text": "The tools node pays $84.20 once. A repeat for tomorrow finds nothing left. The table was right in 20 of 20 tries."}], "silent": true, "rule": ["warn", "Rule", "Change nothing before the stop."]}, {"dur": 31.515, "beats": [{"t": 0.5, "d": 8.462, "text": "Ana asks: what is the late fee, and how do I change my due date? The stream sends node updates and tokens."}, {"t": 9.212, "d": 6.923, "text": "The tokens are a draft. On 22 questions, the check node replaced 7 drafts, most with the refusal."}, {"t": 16.385, "d": 6.154, "text": "So the runner labels the tokens as a draft. The final text comes after the check."}, {"t": 22.788, "d": 8.077, "text": "The step limit is 14, and her question takes 9 node runs. The LangGraph default is 10,007 steps. Raj keeps 14."}], "silent": true, "rule": ["warn", "Rule", "Set your own step limit on each run."]}, {"dur": 30.362, "beats": [{"t": 0.5, "d": 6.923, "text": "Raj deploys again while another payment waits. Thread t7 keeps the stop, and Ana approves after the restart."}, {"t": 7.673, "d": 6.538, "text": "The graph gave threads, a stop that survives a restart and a stream, with no history code."}, {"t": 14.462, "d": 8.462, "text": "It also hides things. The router and the checker read LLM_MODEL. With the 4b default, the check replaced 18 of 22 drafts."}, {"t": 23.173, "d": 6.538, "text": "Now look at your own agent. Where does it keep a payment that waits for a yes?"}], "silent": true, "rule": ["next", "Key idea", "Read the trace to see what the framework hides."]}]} };
  window.LESSON_STAGE = keep;
})();
