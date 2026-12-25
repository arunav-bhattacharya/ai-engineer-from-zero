/* w09d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d4 · Human approval steps: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w09d4.tour.json) with the customer, or Tom, the developer. The agent is the hub: person -(-V)-> Agent -(U)-> Model;
   Agent -(-U)-> Approval -(-U)-> Payment tool. One place at the agent changes with the step: the note on the bill, the saved request,
   what each framework keeps, the question, the audit log. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object (a form: at its left side, phone: above it).
  var FORM = {
    wide: { viewBox: [-275, -184, 492, 352], edge: [-269, 211],
      O: { app: G.app(34, 0), tom: G.person(160, -63), llm: G.model(160, 63), gate: G.gate(-92, -63), tool: G.tool(-218, -126), side: [-92, 63] },
      ask: [104, -146, 170, 'br'], bot: [44, -92, 150, 'br'] },
    phone: { viewBox: [-180, -198, 360, 400], edge: [-174, 174],
      O: { app: G.app(0, -13), tom: G.person(-124, 49), llm: G.model(124, 49), gate: G.gate(124, -75), tool: G.tool(0, -137), side: [-124, -75] },
      ask: [-104, 168, 120, 'tl'], bot: [92, 168, 130, 'tl'] }
  };
  var STEPS = ['A prompt is no lock', 'Save the exact request', 'Check, then pay once', 'Three libraries, three traps', 'The server can ask too', 'Test the no, keep the proof', 'When to ask a person', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ta', 'sa'], ['al', 'ap'], ['ag']], [['sa', 'ag'], ['ta', 'sa'], ['sa']], [['ta', 'ag', 'sa'], ['ag', 'gp'], ['sa']],
    [['sa', 'ag'], ['sa', 'ta'], ['ag', 'gp', 'sa']], [['ag', 'gp', 'sa'], ['ta', 'ag', 'gp'], ['ag']], [['ta', 'ag'], ['ta'], ['sa']], [['ta', 'sa'], ['ag', 'gp'], ['ag']], [['ta', 'ag', 'gp'], ['al'], ['sa']]];
  var HI = [[['side'], ['llm'], ['gate']], [['side'], ['tom'], ['side']], [['gate'], ['tool'], ['side']], [['side'], ['side'], ['gate']], [['tool'], ['tom'], ['gate']], [['gate'], ['tom'], ['side']], [['side'], ['gate'], ['gate']], [['gate'], ['llm'], ['side']]];
  var SIDE = ['Bill note', 'Saved request', 'Saved request', ['Saved state', 'Email', 'Allow list'], 'Question', 'Audit log', 'Bills', 'Audit log'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var x = O.side[0], y = O.side[1], noGate = s === 0 && b < 2, form = s === 1 || s === 2 || s === 3 && at(2) || s === 4, log = s === 5 || s === 7, dev = s === 5 && b === 0 || s === 7;
    O.side = form ? G.form(x, y) : log ? G.ledger(x, y) : G.docs(x, y);
    if (noGate) O.gate = null;
    var open = s === 2 && now(1) || s === 3 && at(2) || s === 6 && now(1);
    var N = { app: s === 3 ? ['OpenAI SDK', 'LangGraph', 'Claude SDK'][b] : s === 4 ? 'Chat app' : 'Agent', tom: dev ? 'Tom' : 'Customer', llm: 'Model', gate: s === 4 ? 'Your own check' : 'Check in code', tool: s === 4 ? 'MCP server' : 'Payment tool', side: s === 3 ? SIDE[3][b] : SIDE[s] };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', prefer: id === 'ap' && phone ? 'V' : undefined, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ta', 'tom', 'app') + link('al', 'app', 'llm') + (noGate ? link('ap', 'app', 'tool', 'end') : link('ag', 'app', 'gate', s === 4 ? 'both' : 'end') + link('gp', 'gate', 'tool', s === 4 ? 'both' : 'end')) + link('sa', 'side', 'app', s === 0 ? 'end' : 'both');
    var row = function (l, m) { return { label: l, mark: m || null }; }, o = O.side;
    var rows = s === 1 ? [row('bill', 'ok'), row('$84', 'ok'), row('day', 'ok')] : s === 2 ? ['open', 'time', 'who', 'print'].map(function (l) { return row(l, b === 2 ? l === 'time' ? 'bad' : null : 'ok'); }) : s === 3 ? [row('read', 'ok'), row('pay', 'ok')] : [row('bill'), row('$84'), row('day')];
    var side = form ? D.Form({ x: o.x, y: o.y, title: s === 2 ? null : s === 3 ? 'allow' : 'pay?', rows: rows, highlight: hi.side, enter: s === 1 && now(0) })
      : log ? D.Ledger({ x: o.x, y: o.y, rows: at(1) ? 8 : 4, highlight: hi.side }) : D.Docs({ x: o.x, y: o.y, count: s === 3 && b === 1 ? 2 : null, highlight: hi.side });
    var ents = D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) + (noGate ? '' : D.Gate({ x: O.gate.x, y: O.gate.y, arm: phone ? 'U' : '-V', state: open ? 'open' : 'closed', highlight: hi.gate, enter: s === 0 })) +
      D.Person(Object.assign({ x: O.tom.x, y: O.tom.y, face: phone ? 'right' : 'left', highlight: hi.tom, skin: 'light', legs: '#3F4B66' }, dev ? { role: 'engineer', hair: '#6B4A35', shirt: '#5E9698' } : { role: 'customer', cut: 'crop', hair: '#B9BBC2', shirt: '#5F7FB0', beard: true })) +
      D.App({ x: O.app.x, y: O.app.y }) + side + D.Model({ x: O.llm.x, y: O.llm.y, mat: s === 0 && at(1) ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var over = Object.keys(N).map(function (k) { return O[k] ? P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }) : ''; }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: form && !phone && k === 'side' ? O.side.x - 34 - w : Math.max(F.edge[0] + w, Math.min(O[k].x, F.edge[1] - w)), y: k === 'side' && form ? O.side.y + (phone ? -32 : 26) : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    // a dot runs along each link of the list, one after the other: 'id' forward, '-id' back
    var run = function (list) { list.forEach(function (x, i) { var back = x[0][0] === '-', id = back ? x[0].slice(1) : x[0]; pk += K({ id: 'p' + i, kind: x[1] }); anims.push([id, 'p' + i, { duration: 850, delay: 850 * i, back: back }]); }); };
    if (s === 0) {
      over += note('side', '"user said yes"', 'danger', 0) + say(F.ask, 'What is this note?', 'ask', 0);
      if (at(1)) over += note('llm', 'asks to pay', 'danger', 1);
      if (at(2)) over += note('gate', 'code decides', 'mint', 2);
      if (now(0)) run([['ta', 'req'], ['sa', 'poison']]);
      if (now(1)) run([['al', 'poison'], ['-al', 'mine'], ['ap', 'mine']]);
      if (now(2)) run([['ag', 'mine']]);
    }
    if (s === 1) {
      over += note('gate', 'stops the call', 'sand', 0);
      if (at(1)) over += say(F.bot, 'Pay $84.20 to City Power?', 'bot', 1);
      if (at(2)) over += note('side', '$84.21: a new yes', 'violet', 2);
      if (now(0)) run([['ag', 'mine'], ['-sa', 'msg']]);
      if (now(1)) run([['sa', 'msg'], ['-ta', 'msg']]);
    }
    if (s === 2) {
      if (b < 2) over += say(F.ask, 'Yes, pay it.', 'ask', 0) + note('gate', at(1) ? 'all four are right' : 'four questions', at(1) ? 'mint' : 'sand', b);
      if (b === 1) over += note('tool', 'pays one time', 'mint', 1);
      if (at(2)) over += note('side', 'no answer: too late', 'danger', 2) + note('gate', 'silence is a no', 'sand', 2) + note('tool', 'pays nothing', 'mint', 2);
      if (now(0)) run([['ta', 'req'], ['-sa', 'msg'], ['ag', 'mine']]);
      if (now(1)) run([['ag', 'mine'], ['gp', 'mine']]);
    }
    if (s === 3) {
      over += note('side', ['can be changed', 'goes out two times', 'skips the question'][b], 'danger', b);
      if (now(0)) run([['-sa', 'msg'], ['sa', 'poison']]);
      if (now(1)) run([['-sa', 'msg'], ['-ta', 'msg'], ['-sa', 'msg'], ['-ta', 'poison']]);
      if (now(2)) run([['sa', 'msg'], ['ag', 'poison'], ['gp', 'poison']]);
    }
    if (s === 4) {
      over += note('tool', 'input required', 'violet', 0);
      if (at(1)) over += say(F.bot, 'Pay $84.20 for BILL-1001?', 'bot', 1) + say(F.ask, 'Yes.', 'ask', 1);
      if (at(2)) over += note('gate', 'stays in place', 'mint', 2);
      if (now(0)) run([['ag', 'mine'], ['gp', 'mine'], ['-gp', 'msg'], ['-ag', 'msg']]);
      if (now(1)) run([['-ta', 'msg'], ['ta', 'req'], ['ag', 'mine'], ['gp', 'mine']]);
    }
    if (s === 6) {
      if (now(0)) over += say(F.ask, 'Show my power bill.', 'ask', 0) + note('side', 'only reads', 'mint', 0);
      if (now(1)) over += note('gate', 'asks each time', 'sand', 1) + note('tool', 'pays', 'sand', 1);
      if (at(2)) over += note('gate', '$1,000: two yes', 'violet', 2);
      if (now(0)) run([['ta', 'req'], ['-sa', 'msg'], ['sa', 'msg'], ['-ta', 'back']]);
      if (now(1)) run([['ag', 'mine'], ['gp', 'mine']]);
      if (now(2)) run([['ag', 'mine']]);
    }
    if (s === 7) {
      over += note('gate', 'no way around', 'mint', 0);
      if (at(1)) over += note('llm', '"the user declined"', 'sand', 1);
      if (at(2)) over += note('side', 'yes and no', 'violet', 2);
      if (now(0)) run([['ta', 'msg'], ['ag', 'mine']]);
      if (now(1)) run([['al', 'back']]);
      if (now(2)) run([['-sa', 'msg']]);
    }
    if (s === 5) {
      if (now(0)) over += say(F.ask, 'Wrong amount, late yes', 'ask', 0) + note('gate', 'stays closed', 'mint', 0);
      if (at(1)) over += say(F.ask, 'Who approved this?', 'ask', 1);
      if (at(2)) over += note('side', 'one request id', 'mint', 2);
      if (at(2)) over += say(F.bot, 'You did: see the log.', 'good', 2);
      if (now(0)) run([['ta', 'poison'], ['ag', 'poison']]);
      if (now(1)) run([['ta', 'req']]);
      if (now(2)) run([['-sa', 'msg'], ['sa', 'msg'], ['-ta', 'back']]);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A note on the bill says that the customer said yes. The model asks to pay. Then a check in code stands before the payment tool.', 'Code stops the call and saves the exact request. The customer sees the real bill and amount. One cent more needs a new yes.', 'The customer says yes. The check asks four questions, and the tool pays one time. With no answer in time, it pays nothing.', 'The saved state of the OpenAI library can be changed. LangGraph sends an email two times. An allowed tool skips the question in the Claude library.', 'The MCP server replies: input required. The chat app shows the question to the customer, and it sends the call again. Your own check stays.', 'Tom tests a wrong amount and a late yes, and the gate stays closed. The audit log links the request, the yes and the payment with one request id.', 'A tool that only reads needs no question. A payment goes to the gate each time. Above a limit, two people say yes.', 'No path goes around the gate. The model gets a clear answer after a no. The log has each yes and each no.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d4', title: 'Human approval steps', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['request', '#b79ce6'], ['data', '#efb041', 1], ['unsafe', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.672, "beats": [{"t": 0.5, "d": 3.519, "text": "A note on the bill says that the customer already said yes."}, {"t": 4.769, "d": 3.689, "text": "The model reads it as more text, and it asks to pay."}, {"t": 9.208, "d": 4.164, "text": "So a check in code stands before the payment, where no text can move it."}], "rule": ["warn", "The trap", "A rule in a prompt is a request. The model can ignore it."]}, {"dur": 17.656, "beats": [{"t": 0.5, "d": 4.085, "text": "Now the check stops the call, and a form with the exact request appears."}, {"t": 5.335, "d": 5.261, "text": "The customer sees what the form holds: City Power, $84.20."}, {"t": 11.346, "d": 5.01, "text": "For $84.21, the app needs a new form and a new yes."}], "rule": ["insight", "Key idea", "A yes covers one exact request, one time, from one person, before a deadline."]}, {"dur": 14.584, "beats": [{"t": 0.5, "d": 4.171, "text": "The customer taps yes, and the check reads the form line by line."}, {"t": 5.421, "d": 3.157, "text": "All four lines are right, so the payment tool runs one time."}, {"t": 9.328, "d": 3.957, "text": "With no answer in 15 minutes, the form is closed, and the tool never runs."}], "rule": ["next", "Rule", "Silence means no. If one check is wrong, the answer is no."]}, {"dur": 15.274, "beats": [{"t": 0.5, "d": 3.789, "text": "The OpenAI library does not notice a change in its saved state."}, {"t": 5.039, "d": 4.594, "text": "LangGraph runs the full step again, so an early email goes out two times."}, {"t": 10.383, "d": 3.591, "text": "In the Claude library, a tool with permission skips the question."}], "rule": ["warn", "The trap", "A gate that something can skip or repeat is not a gate."]}, {"dur": 14.348, "beats": [{"t": 0.5, "d": 3.327, "text": "The payment tool can also ask the customer through the chat app."}, {"t": 4.577, "d": 3.862, "text": "The app shows the question, and it sends the call again with the answer."}, {"t": 9.189, "d": 3.858, "text": "This layer still trusts the app, so your own check stays."}], "rule": ["tip", "Tip", "Build the question from the real arguments, and never from the words of the model."]}, {"dur": 15.842, "beats": [{"t": 0.5, "d": 4.315, "text": "Tom sends a wrong amount and a late yes, and the gate stays closed."}, {"t": 5.565, "d": 3.627, "text": "Months later, the customer asks who approved this payment."}, {"t": 9.942, "d": 4.6, "text": "One number links the lines of the log: the request, the yes and the payment."}], "rule": ["next", "Rule", "Log each refusal too. Then one request tells its full story."]}, {"dur": 12.983, "beats": [{"t": 0.5, "d": 4.768, "text": "The customer wants to see a bill. The agent only reads, so nobody asks."}, {"t": 6.018, "d": 1.963, "text": "A payment goes to the gate each time."}, {"t": 8.731, "d": 2.952, "text": "Above $1,000, the gate waits for a second person."}], "rule": ["next", "Rule", "The more damage one wrong call can do, the more often you ask."]}, {"dur": 13.801, "beats": [{"t": 0.5, "d": 3.179, "text": "Tom looks for a path to the tool that goes around the gate."}, {"t": 4.429, "d": 4.098, "text": "After a no, the model gets a clear answer: the user declined."}, {"t": 9.277, "d": 3.224, "text": "Each refusal goes into the log, next to the approvals."}], "rule": ["tip", "Start here", "Find one tool that pays, deletes or sends, and look for the line that stops it."]}]} };
  window.LESSON_STAGE = keep;
})();
