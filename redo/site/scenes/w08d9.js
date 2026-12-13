/* w08d9 · LangGraph hands-on: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The agent node (the model) sits where two axis lines cross. The customer is 10 cells up the -U line, with route (a signpost)
   halfway, at 5 cells (the shortest run that keeps both arrows visible, nearest to the 7 cells of tools, its mirror).
   Tools sit 7 cells along V, approve (a gate) 7 cells along U, and check (a funnel) 7 cells along -V, the mirror of approve.
   approve reaches tools with one bend along the axes, at (140, 0), so agent, tools, the bend and approve make a diamond.
   No layout can drop that bend: agent, tools and approve link in a triangle, and three points cannot link pairwise
   along only two axis directions. The checkpointer (a ledger) stands below the graph: a row per save.
   Bubbles stand in a column top left (x 56 - 256) and notes in its mirror top right (x 56 + 256), from the bubble's row;
   a step that ends with no bubble puts its last note where the bubbles stand (LN0).
   Each step is a run of beats (content/w08d9.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { user: G.person(-196, -70), route: G.signpost(-126, -35), agent: G.model(-56, 0), tools: G.tool(42, -49),
    approve: G.gate(42, 49), check: G.funnel(-154, 49), ck: G.ledger(-56, 112) };
  var C = 56, LX = C - 256, RX = C + 256;
  var USER_SAY = { x: LX, y: -146 }, BOT_SAY = { x: LX, y: -138 }, ROUTE_NAME = { x: -198, y: 3 }, LN0 = { x: LX, y: -150 };   // the two bubbles never show at once
  var R = function (i) { return { x: RX, y: -150 + i * 28 }; };   // the right column of notes, the mirror of the bubbles
  var STEPS = [
    { t: 'State in a list dies with the process', short: 'The graph', sec: 0 },
    { t: 'A graph is state, nodes and edges', short: 'Threads', sec: 1 },
    { t: 'A checkpointer saves each thread', short: 'interrupt()', sec: 2 },
    { t: 'interrupt() pauses for a person', short: 'Stream and limit', sec: 3 },
    { t: 'Stream the steps, and set your own limit', short: 'Gains and costs', sec: 4 },
    { t: 'The framework helps, and it hides', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['agent'], ['approve'], ['agent'], ['user']], [['agent'], ['agent'], ['agent'], ['route']], [['ck'], ['user'], ['ck'], ['ck']],
    [['approve'], ['approve', 'ck'], ['approve'], ['tools']], [['agent'], ['check'], ['agent'], ['agent']], [['ck'], ['approve'], ['agent'], ['ck']]];
  var HOT = [[['ra', 'at'], ['ap'], [], ['ur']], [['ur', 'ra'], ['at'], ['at', 'ap', 'ac'], []], [['ra', 'at'], ['ur', 'ra'], [], []],
    [['ap'], ['ap'], ['ur', 'ap'], ['pt']], [['ra', 'at', 'ac'], ['ac'], ['at'], ['at']], [['ra'], ['ap'], ['at'], []]];
  var ROWS = [[0, 0, 0, 0], [0, 0, 0, 0], [3, 5, 5, 5], [6, 7, 7, 9], [9, 9, 9, 9], [9, 9, 9, 9]];   // checkpoints saved so far

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var old = s === 0, lost = s === 0 && b >= 2, open = s === 3 && b >= 2;
    var L = {
      ur: D.Connect(O.user, O.route, { id: 'ur', heads: 'end', variant: v('ur') }),
      ra: D.Connect(O.route, O.agent, { id: 'ra', heads: 'end', variant: v('ra') }),
      at: D.Connect(O.agent, O.tools, { id: 'at', heads: 'both', variant: v('at') }),
      ap: D.Connect(O.agent, O.approve, { id: 'ap', heads: 'end', variant: v('ap') }),
      pt: D.Connect(O.approve, O.tools, { id: 'pt', heads: 'end', prefer: 'V', variant: v('pt') }),
      ac: D.Connect(O.agent, O.check, { id: 'ac', heads: 'end', variant: v('ac') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = ROWS[s][b];
    var ents = (rows ? D.Ledger({ x: O.ck.x, y: O.ck.y, rows: Math.min(rows, 6), fresh: s === 2 && b === 0 || s === 3 && (b === 1 || b === 3), highlight: hi.ck }) : '') +
      D.Gate({ x: O.approve.x, y: O.approve.y, state: open ? 'open' : 'closed', highlight: hi.approve, dim: lost }) +
      D.Tool({ x: O.tools.x, y: O.tools.y, highlight: hi.tools, dim: lost }) +
      D.Funnel({ x: O.check.x, y: O.check.y, in: 3, out: 1, highlight: hi.check, dim: lost }) +
      D.Signpost({ x: O.route.x, y: O.route.y, highlight: hi.route, dim: lost, arms: [{ dir: 'V', label: 'direct' }, { dir: '-V', label: 'docs' }, { dir: 'U', label: 'account', on: s === 3 }] }) +
      D.Model({ x: O.agent.x, y: O.agent.y, highlight: hi.agent, glow: hi.agent, dim: lost }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: O.user.x - 64, y: O.user.y + 20, text: 'Customer', tone: tone('user') }) +
      P({ x: ROUTE_NAME.x, y: ROUTE_NAME.y, text: 'route', tone: hi.route ? 'violet' : 'plain' }) +
      P({ x: O.agent.x, y: G.under(O.agent), text: old ? 'Your agent loop' : 'agent', tone: tone('agent') }) +
      P({ x: O.tools.x, y: G.under(O.tools), text: 'tools', tone: tone('tools') }) +
      P({ x: O.approve.x, y: G.under(O.approve), text: 'approve', tone: hi.approve ? (open ? 'mint' : 'danger') : 'plain' }) +
      P({ x: O.check.x, y: G.under(O.check), text: 'check', tone: tone('check') });
    if (rows) over += P({ x: O.ck.x, y: G.under(O.ck), text: 'Checkpointer: thread t7', tone: tone('ck') });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 250, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    var PAY = 'Pay my power bill in full today.';
    if (s === 0) {
      over += note(R(0), 'the chat: a Python list, in memory', 'sand', 0);
      if (now(1)) over += say(USER_SAY, PAY, 'ask', 1);
      if (at(1)) over += note(R(1), 'the payment waits for a yes', 'sand', 1);
      if (at(2)) over += note(R(2), 'a deploy restarts the server', 'danger', 2);
      if (at(3)) { over += note(R(3), 'the list is gone · the request too', 'danger', 3); over += say(BOT_SAY, 'Yes to what? I have no request.', 'bad', 3); }
      if (now(0)) { go('ra', 'q', 'req'); go('at', 'c', 'msg', { delay: 1000 }); go('at', 'c2', 'back', { back: true, delay: 2000 }); }
      if (now(1)) { go('ur', 'q', 'req'); go('ra', 'q2', 'req', { delay: 1000 }); go('ap', 'p', 'msg', { delay: 2000 }); }
      if (now(3)) go('ur', 'y', 'req');
    }
    if (s === 1) {
      over += note(R(0), 'state: messages, route, approved', 'violet', 0);
      if (at(1)) over += note(R(1), 'a node returns only its changes', 'mint', 1);
      if (at(2)) over += note(R(2), 'after agent: tools, approve or check', 'violet', 2);
      if (at(3)) over += note(R(3), 'the nodes: your agentic RAG code', 'mint', 3);
      if (now(0)) { go('ur', 'q', 'mine'); go('ra', 'q2', 'mine', { delay: 1000 }); }
      if (now(1)) { go('at', 'c', 'msg'); go('at', 'c2', 'mine', { back: true, delay: 1000 }); }
      if (now(2)) { go('at', 'a', 'msg'); go('ap', 'b', 'msg', { delay: 600 }); go('ac', 'c', 'msg', { delay: 1200 }); }
    }
    if (s === 2) {
      over += note(R(0), 'saved after every node · thread t7', 'violet', 0);
      if (now(1)) over += say(USER_SAY, 'Is it ever waived?', 'ask', 1);
      if (at(1)) over += note(R(1), 'send only the new message', 'mint', 1);
      if (at(2)) over += note(R(2), 'in memory: gone · SQLite: kept', 'sand', 2);
      if (at(3)) over += note(LN0, 'production: Postgres · delete old threads', 'sand', 3);
      if (now(0)) { go('ra', 'q', 'req'); go('at', 'c', 'msg', { delay: 1000 }); go('at', 'c2', 'back', { back: true, delay: 2000 }); }
      if (now(1)) { go('ur', 'q', 'req'); go('ra', 'q2', 'req', { delay: 1000 }); }
    }
    if (s === 3) {
      if (now(0)) over += say(USER_SAY, PAY, 'ask', 0);
      over += note(R(0), 'model: billpay_schedule_payment', 'violet', 0);
      if (at(1)) over += note(R(1), 'interrupt(): stop · the state is saved', 'danger', 1);
      if (now(2)) over += say(USER_SAY, 'y', 'ask', 2);
      if (at(2)) over += note(R(2), 'resume: approve runs from line 1', 'violet', 2);
      if (at(3)) { over += note(R(3), 'tools: the payment · the key guards a repeat', 'mint', 3); over += say(BOT_SAY, 'Scheduled: PAY-7F3A21, $84.20.', 'good', 3); }
      if (now(0)) go('ap', 'p', 'msg');
      if (now(2)) { go('ur', 'y', 'req'); go('ap', 'p2', 'msg', { delay: 1000 }); }
      if (now(3)) { go('pt', 'w', 'mine', { duration: 1400 }); go('at', 'r', 'back', { back: true, delay: 1400 }); }
    }
    if (s === 4) {
      over += note(R(0), 'stream: node updates + model tokens', 'violet', 0);
      if (at(1)) over += note(R(1), 'draft> tokens: the check may replace them', 'sand', 1);
      if (at(2)) over += note(R(2), '1 node run = 1 step · default: 10,007', 'danger', 2);
      if (at(3)) { over += note(R(3), 'recursion_limit = 14 · then a polite stop', 'mint', 3); over += say(BOT_SAY, 'Sorry, I could not finish that. A person from support can help.', 'good', 3); }
      if (now(0)) { go('ra', 'q', 'req'); go('at', 'c', 'msg', { delay: 1000 }); go('at', 'c2', 'back', { back: true, delay: 2000 }); go('ac', 'd', 'msg', { delay: 3000 }); }
      if (now(1)) go('ac', 'd', 'poison');
      if (now(2)) { go('at', 'c', 'msg'); go('at', 'c2', 'back', { back: true, delay: 1000 }); go('at', 'c3', 'msg', { delay: 2000 }); go('at', 'c4', 'back', { back: true, delay: 3000 }); }
    }
    if (s === 5) {
      over += note(R(0), 'gain: threads that survive a restart', 'mint', 0);
      if (at(1)) over += note(R(1), 'gain: a pause for days · a stream', 'mint', 1);
      if (at(2)) over += note(R(2), 'hidden: the request · the history grows', 'danger', 2);
      if (at(3)) over += note(LN0, 'trace it: LangSmith or trace.jsonl', 'violet', 3);
      if (now(0)) go('ra', 'q', 'req');
      if (now(1)) go('ap', 'p', 'msg');
      if (now(2)) { go('at', 'c', 'msg'); go('at', 'c2', 'back', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay agent as a LangGraph graph on an isometric floor. The customer talks to route, then the agent node. The agent node loops with tools, sends payment calls through approve, and sends a final draft to check. A checkpointer below the graph saves the state after every node.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['A Python list', 'warn'], ['Your loop', 'good'], b < 3 ? ['Nothing yet', 'warn'] : ['Nothing', 'warn']],
      [['In the graph state', 'good'], b < 2 ? ['The edges decide', 'good'] : ['tools, approve or check', 'good'], ['Not yet', 'warn']],
      [['Saved per thread', 'good'], ['The edges decide', 'good'], b < 2 ? ['The saved thread', 'good'] : ['SQLite or Postgres', 'good']],
      [['Saved per thread', 'good'], b < 2 ? ['approve: a pause', 'warn'] : ['approve again, then tools', 'good'], ['The pause, too', 'good']],
      [['Saved per thread', 'good'], b < 2 ? ['The edges decide', 'good'] : ['At most 14 steps', 'good'], ['The thread', 'good']],
      [['Saved per thread', 'good'], ['The edges decide', 'good'], ['Threads and pauses', 'good']]
    ][s];
    return [['Where is the state?', C[0][0], C[0][1]], ['What runs next?', C[1][0], C[1][1]], ['What survives a restart?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d9', title: 'LangGraph hands-on', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['tool call', '#efb041', 1], ['state update', '#b79ce6'], ['refused or lost', '#e5534b', 1]],
    viewBox: [-384, -180, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
