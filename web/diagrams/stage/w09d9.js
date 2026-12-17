/* w09d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d9 · Build a multi-agent system: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One scene for all six steps. The coordinator stands on the centre line. Ana (the customer) and Raj (the engineer) stand
   above it as a mirror pair, the help agent and the billing agent below it as a mirror pair. The help docs stand off help,
   and the approve gate off billing, as a mirror pair. The shared state (a ledger) is on the centre line under the two
   workers, with the checkpoints (SQLite) and the gauge of model calls off it as a mirror pair.
   Notes stand in a column top left (x -300) and its mirror top right (x 300).
   The story, in seven lines:
   1. The place: the support desk of Acme BillPay, where a small team of agents answers customers.
   2. The people: Ana, a customer, and Raj, the engineer who runs the team.
   3. The stake: Ana writes one message with two jobs: the late fee, and pay her power bill, $84.20, on its due date.
      Only one agent may move money.
   4. The search: Raj reads the shared state of the run: who wrote which key, and what billing keeps private.
   5. The first fix: the coordinator tells billing to get Ana's yes. Billing asks in text, no stop comes, and an answer
      claims a payment while the payments table is empty. One prompt line fixes the ticket.
   6. The turn: limits in code stop a loop on a gas bill that does not exist, and the person at the stop says no to the
      wrong bill. The checkpointer keeps a waiting payment across a restart, and the run waits at approve.
   7. The return: Ana asks only about the fee, and the team spends 2 more calls than one agent. The split pays only for
      permission. Then the learner's own code: which agent holds a tool that it never needs?
   Each step is a run of beats (content/w09d9.tour.json). New steps play silent until they are voiced. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    coord: G.person(0, -42), ana: G.person(140, -112), raj: G.person(-140, -112),
    help: G.person(-112, 14), bill: G.person(112, 14), docs: G.shelf(-224, -42), gate: G.gate(224, -42),
    state: G.ledger(0, 70), ckpt: { x: 112, y: 126, a: 34, t: 30 }, calls: G.gauge(-112, 126)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var ASK = { x: 230, y: -150 };
  var STEPS = [
    { t: 'One message holds two jobs, and only billing may move money', short: 'Shared state', sec: 0 },
    { t: 'Each key has one owner, and the billing scratchpad stays private', short: 'Tickets', sec: 1 },
    { t: 'A ticket asks for a yes in text, and the stop never comes', short: 'Limits', sec: 2 },
    { t: 'A bill that does not exist, and the visit guard ends the loop', short: 'A restart', sec: 3 },
    { t: 'A restart keeps the payment waiting at the approve node', short: 'One or a team', sec: 4 },
    { t: 'One docs question costs the team 2 more calls than one agent', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['ana'], ['help'], ['bill'], ['gate']], [['state'], ['coord'], ['bill'], ['raj']], [['coord'], ['bill'], ['ana'], ['raj']],
    [['bill'], ['coord'], ['gate'], ['calls']], [['gate'], ['ckpt'], ['coord'], ['gate']], [['ana'], ['help'], ['coord'], ['bill']]];
  var HOT = [[['ac'], ['ch', 'hd'], ['cb'], ['bg']], [['hs', 'bs'], ['ac'], ['bs'], []], [['cb'], ['ac'], ['ac'], ['cb']],
    [['cb'], ['cb'], ['bg'], ['sg']], [['bg'], ['sk'], ['rc'], ['bg']], [['ac'], ['ch', 'hd'], ['ac'], ['bg']]];
  var ROWS = [[0, 1, 2, 3], [4, 4, 4, 4], [4, 4, 4, 4], [3, 4, 5, 5], [4, 4, 4, 5], [2, 3, 3, 3]];   // keys that the state shows

  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var show = { ckpt: true, calls: true, raj: s >= 1 || b === 3 };   // the checkpointer saves and the gauge counts in every step
    var open = (s === 0 && b === 3) || (s === 4 && b === 3);
    var wrong = s === 3 && b === 2;
    var NAMES = {
      coord: s === 2 && b < 2 ? 'Coordinator: asks for a yes' : s === 3 && b === 1 ? 'Coordinator: again' : 'Coordinator',
      ana: 'Ana', raj: 'Raj', help: 'Help agent', bill: s === 2 && b === 1 ? 'Billing: asks in text' : s === 3 && b < 2 ? 'Billing: no gas bill' : 'Billing agent',
      docs: 'Help docs', gate: wrong ? 'Stop: City Power?' : open ? 'Approve: yes' : 'Approve node', state: 'Shared state',
      ckpt: 'Checkpoints', calls: s === 5 ? 'Calls: 6 vs 4' : 'Model calls'
    };
    var bad = { coord: s === 2 && b < 2, bill: (s === 2 && b === 1) || (s === 3 && b < 2), gate: wrong };
    var hi = {}, hot = {};
    HI[s][b].forEach(function (k) { hi[k] = true; }); HOT[s][b].forEach(function (k) { hot[k] = true; });
    var v = function (id) { return hot[id] ? 'solid' : 'dashed'; };
    var L = {
      ac: D.Connect(O.ana, O.coord, { id: 'ac', heads: 'both', variant: v('ac') }),
      ch: D.Connect(O.coord, O.help, { id: 'ch', heads: 'both', variant: v('ch') }),
      cb: D.Connect(O.coord, O.bill, { id: 'cb', heads: 'both', variant: v('cb') }),
      hd: D.Connect(O.help, O.docs, { id: 'hd', heads: 'both', variant: v('hd') }),
      bg: D.Connect(O.bill, O.gate, { id: 'bg', g2: 16, variant: (s === 2 && b === 1) ? 'cut' : v('bg') }),
      hs: D.Connect(O.help, O.state, { id: 'hs', variant: v('hs') }),
      bs: D.Connect(O.bill, O.state, { id: 'bs', variant: v('bs') })
    };
    if (show.raj) L.rc = D.Connect(O.raj, O.coord, { id: 'rc', variant: v('rc') });
    if (show.ckpt) L.sk = D.Connect(O.state, O.ckpt, { id: 'sk', variant: v('sk') });
    if (show.calls) L.sg = D.Connect(O.state, O.calls, { id: 'sg', heads: 'none', variant: v('sg') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Person({ x: O.raj.x, y: O.raj.y, role: 'engineer', face: 'right', highlight: hi.raj, dim: !show.raj }) +
      D.Person({ x: O.ana.x, y: O.ana.y, role: 'customer', face: 'left', highlight: hi.ana }) +
      D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: open ? 'open' : 'closed', highlight: hi.gate, arm: '-V' }) +
      D.Person({ x: O.coord.x, y: O.coord.y, role: 'bot', face: 'right', highlight: hi.coord }) +
      D.Person({ x: O.help.x, y: O.help.y, role: 'bot', face: 'left', highlight: hi.help }) +
      D.Person({ x: O.bill.x, y: O.bill.y, role: 'bot', face: 'right', highlight: hi.bill }) +
      D.Ledger({ x: O.state.x, y: O.state.y, rows: ROWS[s][b], highlight: hi.state, enter: s === 0 && now(1) }) +
      (show.calls ? D.Gauge({ x: O.calls.x, y: O.calls.y, value: s === 5 ? .4 : s === 3 ? [.3, .45, .55, .8][b] : .3 + .1 * b, highlight: hi.calls }) : '') +
      (show.ckpt ? D.Cylinder({ x: O.ckpt.x, y: O.ckpt.y, rx: 34, h: 30, icon: 'database', highlight: hi.ckpt }) : '');
    var over = Object.keys(NAMES).map(function (k) {
      if (show[k] === false) return '';
      var o = O[k];
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: bad[k] ? 'danger' : hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var say = function (text, from, tail, k) { return S({ x: ASK.x, y: ASK.y, text: text, from: from, tail: tail, max: 220, enter: now(k) }); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'two jobs: docs and money', 'sand');
      if (now(0)) over += say('How much is the late fee, and pay my power bill on its due date?', 'person', 'bl', 0);
      if (at(1)) over += note(b, 1, ROW[1], 'help: the late fee is $30', 'mint');
      if (at(2)) over += note(b, 2, ROW[2], 'billing: BILL-1001 · $84.20', 'violet');
      if (at(3)) over += note(b, 3, ROW[3], 'Ana says yes · one payment', 'mint');
      if (now(0)) go('ac', 'q', 'req');
      if (now(1)) { go('ch', 't', 'msg'); go('hd', 'd', 'req', { delay: 1100 }); go('ch', 'n', 'back', { back: true, delay: 2200 }); }
      if (now(2)) { go('cb', 't', 'msg'); go('bg', 'p', 'mine', { delay: 1100 }); }
      if (now(3)) { go('bg', 'y', 'write'); go('ac', 'a', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'one owner for each key', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'coordinator: task and answer', 'violet');
      if (at(2)) over += note(b, 2, ROW[2], 'billing_msgs: private', 'sand');
      if (at(3)) over += note(b, 3, ROW[3], 'user_id: from config, not the state', 'mint');
      if (now(0)) { go('hs', 'n1', 'msg'); go('bs', 'n2', 'msg', { delay: 1100 }); }
      if (now(1)) go('ac', 'a', 'back', { back: true });
      if (now(2)) go('bs', 'm', 'mine');
      if (now(3)) go('rc', 'u', 'req');
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'ticket: get a yes from the user', 'danger');
      if (at(1)) over += note(b, 1, ROW[1], 'billing asks in text · no stop', 'danger');
      if (at(2)) over += note(b, 2, ROW[2], 'answer claims a payment · 0 rows', 'danger');
      if (at(3)) over += note(b, 3, ROW[3], 'one prompt line: the app asks', 'mint');
      if (now(0)) go('cb', 't', 'poison');
      if (now(1)) go('cb', 'q', 'back', { back: true });
      if (now(2)) go('ac', 'a', 'poison', { back: true });
      if (now(3)) { go('rc', 'f', 'req'); go('cb', 't2', 'msg', { delay: 1100 }); go('bg', 'p', 'mine', { delay: 2200 }); }
    }
    if (s === 3) {
      if (now(0)) over += say('Pay my gas bill.', 'person', 'bl', 0);
      over += note(b, 0, ROW[0], 'no gas bill for Ana', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'MAX_VISITS = 2: the guard stops it', 'mint');
      if (at(2)) over += note(b, 2, ROW[2], 'stop shows City Power · Ana says no', 'danger');
      if (at(3)) over += note(b, 3, ROW[3], 'MAX_MODEL_CALLS = 16 · limit 40', 'violet');
      if (now(0)) { go('ac', 'q', 'req'); go('cb', 't', 'msg', { delay: 1100 }); go('cb', 'e', 'poison', { back: true, delay: 2200 }); }
      if (now(1)) { go('cb', 't2', 'msg'); go('cb', 'e2', 'poison', { back: true, delay: 1100 }); }
      if (now(2)) go('bg', 'w', 'poison');
      if (now(3)) go('sg', 'c', 'msg');
    }
    if (s === 4) {
      if (now(0)) over += say('Pay my water bill in full today.', 'person', 'bl', 0);
      over += note(b, 0, ROW[0], 'stop: BILL-1002 · $41.75', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'process ends · the thread stays', 'sand');
      if (at(2)) over += note(b, 2, ROW[2], 'same thread id · next: approve', 'mint');
      if (at(3)) over += note(b, 3, ROW[3], 'one payment · 0 calls again', 'mint');
      if (now(0)) go('bg', 'p', 'mine');
      if (now(1)) go('sk', 's', 'write');
      if (now(2)) { go('rc', 'r', 'req'); go('sk', 'l', 'back', { back: true, delay: 1100 }); }
      if (now(3)) go('bg', 'y', 'write');
    }
    if (s === 5) {
      if (now(0)) over += say('How much is the late fee?', 'person', 'bl', 0);
      over += note(b, 0, ROW[0], 'a docs question only', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'help alone: 4 model calls', 'mint');
      if (at(2)) over += note(b, 2, ROW[2], 'team: +2 coordinator calls', 'sand');
      if (at(3)) over += note(b, 3, ROW[3], 'your code: which tool is not needed?', 'violet');
      if (now(0)) go('ac', 'q', 'req');
      if (now(1)) { go('ch', 't', 'msg'); go('hd', 'd', 'req', { delay: 1100 }); go('ch', 'n', 'back', { back: true, delay: 2200 }); }
      if (now(2)) go('ac', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A small team of agents on an isometric floor. The coordinator stands in the middle. Ana, the customer, and Raj, the engineer, stand above it. The help agent with the help docs and the billing agent with the approve gate stand below it. The shared state lies under the two workers, with the checkpoints and a gauge of model calls beside it.' };
  }
  // Readouts: questions a newcomer asks, answered in a few words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var who = [
      [['The coordinator', 'good'], ['Help: the docs', 'good'], ['Billing: the bill', 'good'], ['Billing, after a yes', 'good']][b],
      ['The owner of each key', 'good'],
      b < 3 ? ['Billing, by the ticket', 'bad'] : ['The app, at the stop', 'good'],
      b === 2 ? ['A person, at the stop', 'warn'] : ['The limits in code', 'good'],
      b === 1 ? ['The thread in SQLite', 'good'] : ['The approve node', 'good'],
      ['Help, then the coordinator', 'warn']
    ][s];
    var calls = [
      ['3 + 4 + 3 for both jobs', 'good'],
      ['Counted in model_calls', 'good'],
      b < 3 ? ['No stop, no payment', 'bad'] : ['Stop in 8 of 10', 'good'],
      ['Up to 16 for a question', 'warn'],
      b === 3 ? ['2 more, 0 again', 'good'] : ['3 before the stop', 'good'],
      ['6 against 4', 'warn']
    ][s];
    var risk = [
      ['Money moved by the wrong agent', 'warn'],
      ['A note that steers the answer', 'warn'],
      ['An answer that claims a payment', b === 2 ? 'bad' : 'warn'],
      ['A wrong bill at the stop', b === 2 ? 'bad' : 'warn'],
      ['A new thread id loses the stop', 'warn'],
      ['A team with no reason', 'warn']
    ][s];
    return [['Who decides the next step?', who[0], who[1]], ['How many model calls?', calls[0], calls[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w09d9', title: 'Build a multi-agent system', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['ticket or note', '#efb041', 1], ['payment request', '#b79ce6'], ['payment', '#5d5466', 1], ['failed or wrong', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 460],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 31.9, "beats": [{"t": 0.5, "d": 7.692, "text": "Ana writes to Acme BillPay: how much is the late fee, and pay my power bill on its due date?"}, {"t": 8.442, "d": 7.308, "text": "The coordinator sends help a ticket with only the fee. Help reads the docs, and its note says $30."}, {"t": 16.0, "d": 7.308, "text": "Then billing gets a ticket with only the bill. Billing finds BILL-1001, $84.20, and asks for the payment tool."}, {"t": 23.558, "d": 7.692, "text": "The approve node waits for Ana. She says yes, and one payment runs. But who wrote what on the way?"}], "silent": true, "rule": ["insight", "Key idea", "Split this job by permission: only billing holds the payment tool."]}, {"dur": 29.977, "beats": [{"t": 0.5, "d": 6.923, "text": "Raj, the engineer of the team, opens the shared state of the run. Each worker added one note."}, {"t": 7.673, "d": 5.769, "text": "The coordinator wrote the ticket and the answer. No worker can change those two keys."}, {"t": 13.692, "d": 5.385, "text": "Billing keeps its scratchpad private. The coordinator reads only the last note from billing."}, {"t": 19.327, "d": 10.0, "text": "Ana's user id is not in the state. Raj passes it in config, so no agent can change it. But the tickets also steer the agents."}], "silent": true, "rule": ["warn", "Rule", "Give every key of the shared state one owner, and keep each scratchpad private."]}, {"dur": 29.208, "beats": [{"t": 0.5, "d": 5.769, "text": "In the first version, the coordinator told billing to get a yes from the user."}, {"t": 6.519, "d": 6.154, "text": "So billing asked Ana in text, and it never called the payment tool. No stop came."}, {"t": 12.923, "d": 7.308, "text": "One answer claimed a scheduled payment. The payments table was empty. Only 1 of 5 runs reached the stop."}, {"t": 20.481, "d": 8.077, "text": "Raj adds one line to each prompt: the app asks for the yes. Now 8 of 10 runs reach the stop."}], "silent": true, "rule": ["warn", "Watch out", "A ticket steers the worker. Leave the approval to the app."]}, {"dur": 35.746, "beats": [{"t": 0.5, "d": 7.692, "text": "Ana asks the team to pay her gas bill. She has no gas bill, so the tool returns an error."}, {"t": 8.442, "d": 8.077, "text": "The coordinator sends the same work again. The visit guard allows 2 tickets for one worker, and it ends the run."}, {"t": 16.769, "d": 8.462, "text": "In 3 of 15 earlier runs, billing asked to pay City Power instead. The stop shows the payee, and Ana says no."}, {"t": 25.481, "d": 9.615, "text": "Behind the guard wait a budget of 16 calls and a limit of 40 steps. LangGraph alone allows 10,007. But what if the process stops?"}], "silent": true, "rule": ["next", "Rule", "Stack your limits in code, because the model does not stop itself."]}, {"dur": 28.438, "beats": [{"t": 0.5, "d": 6.154, "text": "Ana asks to pay her water bill today. Billing stops for her yes on BILL-1002, $41.75."}, {"t": 6.904, "d": 6.538, "text": "Raj restarts the runner while the payment waits. The checkpointer saved each step under the thread id."}, {"t": 13.692, "d": 6.923, "text": "The new runner loads the same thread id. The next node is approve, in 10 of 10 tries."}, {"t": 20.865, "d": 6.923, "text": "Ana says yes, and one payment runs. Two more model calls follow, and no earlier call runs again."}], "silent": true, "rule": ["next", "Rule", "Keep interrupt() in its own node, and resume with the same thread id."]}, {"dur": 31.131, "beats": [{"t": 0.5, "d": 6.923, "text": "The next morning, Ana asks only about the late fee. The question needs the docs and nothing else."}, {"t": 7.673, "d": 6.538, "text": "The help agent alone answers it with 4 model calls: a router, the loop and a checker."}, {"t": 14.462, "d": 8.462, "text": "The team adds 2 coordinator calls, one to route and one to answer. The split pays only because only billing can pay."}, {"t": 23.173, "d": 7.308, "text": "Now look at your own code. Which agent holds a tool that it never needs? Take that tool away."}], "silent": true, "rule": ["insight", "Key idea", "Split for permissions, owners or too many tools. Speed alone is no reason here."]}]} };
  window.LESSON_STAGE = keep;
})();
