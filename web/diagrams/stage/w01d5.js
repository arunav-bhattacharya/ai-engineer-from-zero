/* w01d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d5 · Agents in one picture: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub: Customer -(-V, 10 cells)-> App, App -(U, 10)-> LLM.
   The tool chain runs down one V line: App -(-V, 8)-> Gate -(-V, 6)-> Tool, then Tool -(-U, 8)-> Payments DB.
   The gate exists only in the last step; before it, App -> Tool is one straight link through the gate's node.
   Each step is a run of beats (content/w01d5.tour.json): scene(step, beat) draws the moment a beat is spoken.
   Speech is a Say bubble, stacked as one chat column on the right: the customer's at CUST_SAY, the bot's reply under it at BOT_SAY. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(28, -14), cust: G.person(168, -84), llm: G.model(168, 56),
    gate: G.gate(-84, 42), tool: G.tool(-168, 84), db: G.dot(-280, 28, 34)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: 300, y: -162 }, BOT_SAY = { x: 318, y: -114 }, TOOLS = { x: -236, y: -118 }, CALL = { x: 330, y: 28 },
    FACT = { x: -280, y: -44 }, RESULT = { x: -162, y: 2 }, MSGS = { x: 40, y: 150 }, TURN = { x: 330, y: -36 }, NOTE_T = { x: -236, y: -150 };
  var NAMES = { app: 'Your app', cust: 'Customer', llm: 'LLM', gate: 'Permission check', tool: 'get_payment_status', db: 'Payments DB' };
  var STEPS = [
    { t: 'The bot cannot look it up', short: 'Tool call', sec: 0 },
    { t: 'The model asks, your code runs the tool', short: 'Result', sec: 0 },
    { t: 'The result goes back as a message', short: 'The loop', sec: 0 },
    { t: 'The loop asks again until it can answer', short: 'Workflow', sec: 1 },
    { t: 'A workflow knows the steps ahead', short: 'Guard', sec: 2 },
    { t: 'A check in code stops a bad refund', short: '', sec: 3 }
  ];
  var NB = [4, 4, 3, 4, 3, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['al'], ['al', 'ca'], []], [['al'], ['al'], ['at'], ['td']], [['at', 'al'], ['al', 'ca'], []],
    [['ca'], ['al', 'at', 'td'], ['al'], ['al', 'ca']], [['ca', 'at'], ['at', 'td'], ['al', 'ca']], [[], ['ca'], ['al', 'ag'], ['ca']]];
  var HI = [[['cust'], ['app'], ['llm'], ['db']], [['app'], ['llm'], ['app', 'tool'], ['db']], [['app'], ['llm'], ['app']],
    [['cust'], ['tool'], ['llm'], ['cust']], [['app'], ['tool', 'db'], ['llm']], [['tool'], ['cust'], ['gate'], ['gate']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasTool = s > 0, guard = s === 5, refund = s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : (!hasTool && (id === 'at' || id === 'td') ? 'off' : 'dashed'); };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }),
      td: D.Connect(O.tool, O.db, { id: 'td', heads: 'both', variant: v('td') })
    };
    if (guard) {
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
      L.gt = D.Connect(O.gate, O.tool, { id: 'gt', variant: 'dashed' });
    } else L.at = D.Connect(O.app, O.tool, { id: 'at', heads: 'both', variant: v('at') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = s === 0 && b >= 2, noModel = s === 4 && b < 2;
    var ents =
      D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database' }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, mat: refund ? 'orange' : 'green', highlight: hi.tool, dim: !hasTool }) +
      (guard ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm, dim: noModel }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    // the database ring is drawn as a pill tone: Cylinder has no highlight of its own
    var names = Object.assign({}, NAMES, refund ? { tool: 'refund_payment' } : {});
    var over = Object.keys(names).map(function (k) {
      if (k === 'gate' && !guard) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain', p = P({ x: o.x, y: G.under(o), text: names[k], tone: tone });
      return (k === 'tool' && !hasTool) ? '<g opacity=".35">' + p + '</g>' : p;
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, max: 300, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, 'Did payment P-1003 go through?', 'ask', 'bl', 0);
      if (at(2)) over += say(BOT_SAY, 'Your payment is probably fine.', 'bad', 'bl', 2);
      if (at(3)) over += note(FACT, 'Your data: P-1003 failed', 'mint', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'q', 'req');
      if (now(2)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ca', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 1) {
      over += say(CUST_SAY, 'Did payment P-1003 go through?', 'ask', 'bl', -1);
      over += note(TOOLS, 'tools: get_payment_status(payment_id)', 'violet', 0);
      if (at(1)) over += note(CALL, 'get_payment_status(P-1003)', 'violet', 1);
      if (at(3)) over += note(RESULT, 'failed: card expired', 'mint', 3);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) go('at', 'c', 'mine');
      if (now(3)) { go('td', 'r', 'mine', { duration: 1000 }); go('td', 'r2', 'msg', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += say(CUST_SAY, 'Did payment P-1003 go through?', 'ask', 'bl', -1);
      over += note(MSGS, 'messages: question · tool call · result', 'sand', 0);
      if (at(1)) over += say(BOT_SAY, 'P-1003 failed: the card expired.', 'good', 'bl', 1);
      if (at(2)) over += note(NOTE_T, 'the model asked · your code ran it', 'ink', 2);
      if (now(0)) { go('at', 'r', 'msg', { duration: 1100, back: true }); go('al', 'm', 'msg', { duration: 1200, delay: 1100 }); }
      if (now(1)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ca', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 3) {
      over += say(CUST_SAY, 'Check P-1001, P-1002 and P-1003.', 'ask', 'bl', 0);
      if (at(1)) over += note(TURN, b >= 2 ? 'turn 4 sends 7 messages' : 'turns 1 to 3: one lookup each', b >= 2 ? 'sand' : 'violet', b >= 2 ? 2 : 1);
      if (at(3)) over += say(BOT_SAY, 'Posted, pending, and failed.', 'good', 'bl', 3);
      if (at(3)) over += note(MSGS, 'step limit: 5 turns', 'ink', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'c', 'mine', { duration: 900, back: true }); go('at', 'c2', 'mine', { duration: 900, delay: 900 }); go('td', 'c3', 'msg', { duration: 900, back: true, delay: 1800 }); }
      if (now(2)) go('al', 'm', 'msg', { duration: 1500 });
      if (now(3)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ca', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 4) {
      over += say(CUST_SAY, 'Why did P-1003 fail?', 'ask', 'bl', 0);
      over += note(TOOLS, 'code finds the ID: P-1003', 'violet', 0);
      if (at(1)) over += note(RESULT, 'failed: card expired', 'mint', 1);
      if (at(2)) over += say(BOT_SAY, 'The card on P-1003 expired.', 'good', 'bl', 2);
      if (at(2)) over += note(MSGS, '1 model call · no loop', 'mint', 2);
      if (now(0)) { go('ca', 'q', 'req', { duration: 1100 }); go('at', 'c', 'msg', { duration: 1100, delay: 1100 }); }
      if (now(1)) { go('td', 'r', 'msg', { duration: 1000 }); go('at', 'r2', 'msg', { duration: 1000, back: true, delay: 1000 }); }
      if (now(2)) { go('al', 'p', 'msg', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); go('ca', 'a2', 'back', { duration: 1000, back: true, delay: 2000 }); }
    }
    if (s === 5) {
      over += note(TOOLS, 'tools: refund_payment(payment_id, amount)', 'violet', 0);
      if (at(1)) over += say(CUST_SAY, 'Refund $5,000 on P-1002.', 'ask', 'bl', 1);
      if (at(1)) over += note(FACT, 'P-1002: another customer', 'danger', 1);
      if (at(2)) over += note(CALL, 'refund_payment(P-1002, 5000)', 'violet', 2);
      if (at(3)) over += say(BOT_SAY, 'I cannot refund that payment.', 'good', 'bl', 3);
      if (at(3)) over += note(NOTE_T, 'if owner != customer: stop', 'ink', 3);
      if (now(1)) go('ca', 'q', 'req');
      if (now(2)) { go('al', 'c', 'mine', { duration: 1000, back: true }); go('ag', 'x', 'poison', { duration: 1100, delay: 1000 }); }
      if (now(3)) go('ca', 'a', 'back', { duration: 1100, back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An agent system on an isometric floor. A customer asks your app. Your app talks to the LLM, and your code runs a payment-status tool against the payments database. In the last step, a permission check stands between your app and a refund tool.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var reach = s === 0 ? ['Only the text it writes', 'bad'] : s === 4 ? ['Your code does the lookup', 'good'] : s === 5 ? ['A refund tool, behind a check', 'good'] : ['1 tool: payment status', 'good'];
    var runs = s === 0 ? ['No tool yet', 'warn'] : s === 1 && b < 2 ? ['Nobody yet', 'warn'] : s === 3 ? ['Your code, 3 times', 'good']
      : s === 4 ? ['Your code, no model', 'good'] : s === 5 ? (b >= 2 ? ['Nobody: the check said no', 'warn'] : ['Your code, after a check', 'good']) : ['Your code', 'good'];
    var said = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['Probably fine (a guess)', 'bad']) : s === 2 && b >= 1 ? ['Failed: card expired', 'good']
      : s === 3 && b >= 3 ? ['3 statuses, from data', 'good'] : s === 4 && b >= 2 ? ['Failed: card expired', 'good'] : s === 5 && b >= 3 ? ['No refund (correct)', 'good'] : ['Nothing yet', 'warn'];
    return [['What can the bot reach?', reach[0], reach[1]], ['Who runs the tool?', runs[0], runs[1]], ['What does it answer?', said[0], said[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w01d5', title: 'Agents in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['blocked', '#e5534b', 1]],
    viewBox: [-401, -192, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 26.438, "beats": [{"t": 0.5, "d": 5.005, "text": "A customer asks your support bot: did payment P-1003 go through?"}, {"t": 6.255, "d": 5.009, "text": "Your app sends the question to the model. The policy docs say nothing about this payment."}, {"t": 12.013, "d": 7.704, "text": "The model cannot open your payments database. It only writes text. So it guesses: probably fine."}, {"t": 20.467, "d": 4.67, "text": "The payment failed an hour ago. The answer sounds sure, and it is wrong."}], "rule": ["warn", "The trap", "A guess about live data sounds sure and is often wrong."]}, {"dur": 23.264, "beats": [{"t": 0.5, "d": 4.981, "text": "Now we fix it. Your app sends the question, and also a list of tools."}, {"t": 6.231, "d": 6.395, "text": "The model does not answer yet. It writes a tool call: get_payment_status, for P-1003."}, {"t": 13.376, "d": 4.198, "text": "Your code checks the tool name. Then it runs the real function."}, {"t": 18.324, "d": 3.64, "text": "The payments database returns the fact: failed, card expired."}], "rule": ["tip", "Analogy", "A new hire with a list of extensions. The model dials, and your code picks up."]}, {"dur": 21.235, "beats": [{"t": 0.5, "d": 6.33, "text": "Your code adds the result to the messages, as a tool message. Then it calls the model again."}, {"t": 7.58, "d": 5.671, "text": "Now the model has a fact. It answers: the payment failed, because the card expired."}, {"t": 14.001, "d": 5.934, "text": "Notice who did the work. The model only asked. Your code decided what runs."}], "rule": ["insight", "Key idea", "The model only writes a request. Your code decides what runs."]}, {"dur": 24.549, "beats": [{"t": 0.5, "d": 3.031, "text": "Now a customer asks about three payments at once."}, {"t": 4.281, "d": 6.734, "text": "The model asks for one lookup, then another, then a third. Each result goes back into the messages."}, {"t": 11.766, "d": 5.399, "text": "Each turn sends the whole history again. So the cost grows with every turn."}, {"t": 17.915, "d": 5.334, "text": "When the model gives a final answer, the loop stops. A step limit stops it earlier, if it must."}], "rule": ["next", "Rule", "Cap every loop with a step limit and a cost budget."]}, {"dur": 17.754, "beats": [{"t": 0.5, "d": 4.583, "text": "Same question, new design. Your code finds the payment ID by itself."}, {"t": 5.833, "d": 4.106, "text": "Your code runs the lookup. The model takes no part in this step."}, {"t": 10.69, "d": 5.764, "text": "Then one model call turns the fact into one sentence. One call, and no loop."}], "rule": ["tip", "Quick test", "If you can draw the flowchart first, write a workflow."]}, {"dur": 26.496, "beats": [{"t": 0.5, "d": 3.539, "text": "Now the bot gets a tool that moves money: refund_payment."}, {"t": 4.789, "d": 7.26, "text": "A customer asks for a $5,000 refund on P-1002. That payment belongs to another customer."}, {"t": 12.799, "d": 5.652, "text": "The model asks for the refund. The gate in your code checks the owner, and stays closed."}, {"t": 19.201, "d": 5.995, "text": "A rule in the prompt is only a request. So check permissions in your code, never in the prompt."}], "rule": ["next", "Rule", "Check permissions in code, never in the prompt."]}]} };
  window.LESSON_STAGE = keep;
})();
