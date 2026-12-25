/* w09d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d4 · Human approval steps: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w09d4.tour.json) and with Tom of the lesson video. The agent is the hub: Tom -(-V)-> Agent -(U)-> Model;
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
  var STEPS = ['A prompt is no lock', 'Save the exact request', 'Check, then pay once', 'Three libraries, three traps', 'The server can ask too', 'Keep the proof']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ta', 'sa'], ['al', 'ap'], ['ag']], [['sa', 'ag'], ['ta', 'sa'], ['sa']], [['ta', 'ag', 'sa'], ['ag', 'gp'], ['sa']],
    [['sa', 'ag'], ['sa', 'ta'], ['ag', 'gp', 'sa']], [['ag', 'gp', 'sa'], ['ta', 'ag', 'gp'], ['ag']], [['ta'], ['sa', 'ag'], ['sa']]];
  var HI = [[['side'], ['llm'], ['gate']], [['side'], ['tom'], ['side']], [['gate'], ['tool'], ['side']], [['side'], ['side'], ['gate']], [['tool'], ['tom'], ['gate']], [['tom'], ['side'], ['side']]];
  var SIDE = ['Bill note', 'Saved request', 'Saved request', ['Saved state', 'Email', 'Allow list'], 'Question', 'Audit log'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var x = O.side[0], y = O.side[1], noGate = s === 0 && b < 2, form = s === 1 || s === 2 || s === 3 && at(2) || s === 4, log = s === 5;
    O.side = form ? G.form(x, y) : log ? G.ledger(x, y) : G.docs(x, y);
    if (noGate) O.gate = null;
    var open = s === 2 && now(1) || s === 3 && at(2);
    var N = { app: s === 3 ? ['OpenAI SDK', 'LangGraph', 'Claude SDK'][b] : s === 4 ? 'Chat app' : 'Agent', tom: 'Tom', llm: 'Model', gate: s === 4 ? 'Your own check' : 'Check in code', tool: s === 4 ? 'MCP server' : 'Payment tool', side: s === 3 ? SIDE[3][b] : SIDE[s] };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', prefer: id === 'ap' && phone ? 'V' : undefined, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ta', 'tom', 'app') + link('al', 'app', 'llm') + (noGate ? link('ap', 'app', 'tool', 'end') : link('ag', 'app', 'gate', s === 4 ? 'both' : 'end') + link('gp', 'gate', 'tool', s === 4 ? 'both' : 'end')) + link('sa', 'side', 'app', s === 0 ? 'end' : 'both');
    var row = function (l, m) { return { label: l, mark: m || null }; }, o = O.side;
    var rows = s === 1 ? [row('bill', 'ok'), row('$84', 'ok'), row('day', 'ok')] : s === 2 ? ['open', 'time', 'who', 'print'].map(function (l) { return row(l, b === 2 ? l === 'time' ? 'bad' : null : 'ok'); }) : s === 3 ? [row('read', 'ok'), row('pay', 'ok')] : [row('bill'), row('$84'), row('day')];
    var side = form ? D.Form({ x: o.x, y: o.y, title: s === 2 ? null : s === 3 ? 'allow' : 'pay?', rows: rows, highlight: hi.side, enter: s === 1 && now(0) })
      : log ? D.Ledger({ x: o.x, y: o.y, rows: at(1) ? 8 : 4, highlight: hi.side }) : D.Docs({ x: o.x, y: o.y, count: s === 3 && b === 1 ? 2 : null, highlight: hi.side });
    var ents = D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) + (noGate ? '' : D.Gate({ x: O.gate.x, y: O.gate.y, arm: phone ? 'U' : '-V', state: open ? 'open' : 'closed', highlight: hi.gate, enter: s === 0 })) +
      D.Person({ x: O.tom.x, y: O.tom.y, role: 'customer', hair: '#6B4A35', shirt: '#5E9698', legs: '#3F4B66', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.tom }) +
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
      over += note('side', '"Tom said yes"', 'danger', 0) + say(F.ask, 'What is this note?', 'ask', 0);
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
    if (log) {
      over += say(F.ask, 'Who approved this?', 'ask', 0);
      if (at(1)) over += note('side', at(2) ? 'one request id' : 'asked, yes, paid', at(2) ? 'mint' : 'violet', b);
      if (at(2)) over += say(F.bot, 'You did: see the log.', 'good', 2);
      if (now(0)) run([['ta', 'req']]);
      if (now(1)) run([['-sa', 'msg']]);
      if (now(2)) run([['sa', 'msg'], ['-ta', 'back']]);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A note on the bill says that Tom said yes. The model asks to pay. Then a check in code stands before the payment tool.', 'Code stops the call and saves the exact request. Tom sees the real bill and amount. One cent more needs a new yes.', 'Tom says yes. The check asks four questions, and the tool pays one time. With no answer in time, it pays nothing.', 'The saved state of the OpenAI library can be changed. LangGraph sends an email two times. An allowed tool skips the question in the Claude library.', 'The MCP server replies: input required. The chat app shows the question to Tom, and it sends the call again. Your own check stays.', 'Tom asks who approved a payment. The audit log links the request, the yes and the payment with one request id.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d4', title: 'Human approval steps', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['request', '#b79ce6'], ['data', '#efb041', 1], ['unsafe', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.9, "beats": [{"t": 0.5, "d": 3.215, "text": "A note on the bill says that Tom already said yes."}, {"t": 4.465, "d": 3.223, "text": "The model reads it as more text, and it asks to pay."}, {"t": 8.438, "d": 4.162, "text": "So a check in code stands before the payment, where no text can move it."}], "rule": ["warn", "The trap", "A rule in a prompt is a request. The model can ignore it."]}, {"dur": 13.769, "beats": [{"t": 0.5, "d": 3.131, "text": "Now code stops the payment and saves the exact request."}, {"t": 4.381, "d": 3.881, "text": "Tom sees the real bill and amount: 84 dollars and 20 cents."}, {"t": 9.012, "d": 3.457, "text": "One cent more gives a new fingerprint, so it needs a new yes."}], "rule": ["insight", "Key idea", "A yes covers one exact request, one time, from one person, before a deadline."]}, {"dur": 15.681, "beats": [{"t": 0.5, "d": 5.348, "text": "Tom taps yes, and code checks the request, the person, the time and the fingerprint."}, {"t": 6.598, "d": 3.191, "text": "All four are right, so the payment runs one time."}, {"t": 10.539, "d": 3.841, "text": "With no answer in 15 minutes, the request ends, and nobody pays."}], "rule": ["next", "Rule", "Silence means no. If one check is wrong, the answer is no."]}, {"dur": 15.274, "beats": [{"t": 0.5, "d": 3.789, "text": "The OpenAI library does not notice a change in its saved state."}, {"t": 5.039, "d": 4.594, "text": "LangGraph runs the full step again, so an early email goes out two times."}, {"t": 10.383, "d": 3.591, "text": "In the Claude library, a tool with permission skips the question."}], "rule": ["warn", "The trap", "A gate that something can skip or repeat is not a gate."]}, {"dur": 13.962, "beats": [{"t": 0.5, "d": 3.219, "text": "The payment tool can also ask Tom through his chat app."}, {"t": 4.469, "d": 3.762, "text": "The app shows the question, and it sends the call again with his answer."}, {"t": 8.981, "d": 3.681, "text": "This layer still trusts the app, so your own check stays."}], "rule": ["tip", "Tip", "Build the question from the real arguments, and never from the words of the model."]}, {"dur": 14.411, "beats": [{"t": 0.5, "d": 3.117, "text": "Months later, Tom asks who approved this payment."}, {"t": 4.367, "d": 4.278, "text": "The log has each step: the request, the yes and the payment."}, {"t": 9.395, "d": 3.716, "text": "One number links these lines, so the app can prove what Tom allowed."}], "rule": ["next", "Rule", "Log each refusal too. Then one request tells its full story."]}]} };
  window.LESSON_STAGE = keep;
})();
