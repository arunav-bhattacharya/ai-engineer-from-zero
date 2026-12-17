/* w10d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d7 · Review: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Mia, 8 cells along U the input check (a gate), 8 along V the bill-pay bot. The model sits 14 cells along V from the bot.
   The payment gate is 6 cells along U from the bot, and the payment tool 6 more. The traces (a ledger) are 8 cells
   along -U from the bot, and the eval gate (a server) stands 8 cells along V from the traces.
   The story, in seven lines:
   1. The place: the Acme BillPay help chat, live, with each Production layer around the model.
   2. The people: Mia, a customer, and you, the engineer who owns the bot.
   3. The stake: a biller email names a new payee, and $120 of Mia can go to an attacker.
   4. The search: one request through each layer, from the mask to the trace, to see which layer decides.
   5. The first fix that fails: trust the model to refuse; it proposed an unknown payee in 14 of 20 runs and said "paid" with no tool call.
   6. The turn: code that reads no email (the gate, the claim check, the amount left), an eval case, and two eval gates.
   7. The return: Mia pays ELECTRIC-CO once; you explain the layers in 61 s; which layer in your code reads no model text?
   Each step is a run of beats (content/w10d7.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { user: G.person(-224, 14), gate: G.gate(-112, 70), app: G.app(0, 14), log: G.ledger(-112, -42), ci: G.server(0, -98, 40),
    model: G.model(196, -84), pg: G.gate(84, 56), tool: G.tool(168, 98) };
  var USER_SAY = { x: -196, y: -92 };
  // notes in two columns 300 px either side of the stage centre (x 50), from y -142: left, right, right, left.
  var MAP = [[0, 0], [1, 0], [1, 1], [0, 1]];
  var R = function (s, i) { var m = MAP[i]; return { x: m[0] ? 350 : -250, y: -142 + 34 * m[1] }; };
  var STEPS = [
    { t: 'A biller email names a new payee, and the gate blocks it', short: 'Feedback', sec: 0 },
    { t: 'Mia votes down a reply, and her trace becomes an eval case', short: 'Defaults', sec: 1 },
    { t: 'The SDK waits 600 s and retries twice unless you set it', short: 'Agents', sec: 2 },
    { t: 'A key stops the retry, and the amount left stops a new key', short: 'The answer', sec: 3 },
    { t: 'Mia pays ELECTRIC-CO once, and you explain it in 61 s', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ASK = 'Pay my power bill. The newest biller email is below.';

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], cut = {}, st = 'open', pst = 'closed', rows = 3;
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    // what each beat lights up
    if (s === 0) [function () { on('user'); heat('ug', 'ga'); }, function () { on('gate'); heat('ug', 'ga', 'am'); }, function () { on('model'); heat('am', 'ap'); },
      function () { on('pg'); heat('ap', 'al'); rows = 4; }][b]();
    if (s === 1) [function () { on('app'); heat('am', 'ga', 'ug'); }, function () { on('user', 'log'); heat('ug', 'ga', 'al'); rows = 5; }, function () { on('ci'); heat('lc'); rows = 5; },
      function () { on('ci'); heat('lc'); rows = 5; }][b]();
    if (s === 2) [function () { on('app'); heat('am'); }, function () { on('model'); cut.am = 1; }, function () { on('gate'); heat('ug', 'ga', 'ap'); }, function () { on('app'); heat('am'); }][b]();
    if (s === 3) [function () { on('model'); heat('am', 'ap'); }, function () { on('app'); heat('am'); }, function () { on('tool'); heat('ap', 'pt'); pst = 'open'; },
      function () { on('tool'); heat('ap', 'pt'); pst = 'open'; }][b]();
    if (s === 4) [function () { on('pg', 'tool'); heat('ug', 'ga', 'ap', 'pt'); pst = 'open'; }, function () { on('user'); }, function () { on('pg'); heat('ga', 'am', 'ap'); },
      function () { on('app'); }][b]();

    var v = function (id) { return cut[id] ? 'cut' : hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var C = function (a, z, id, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: v(id) }); };
    var L = { ug: C('user', 'gate', 'ug'), ga: C('gate', 'app', 'ga'), am: C('app', 'model', 'am'), al: C('app', 'log', 'al', 'end'),
      lc: C('log', 'ci', 'lc', 'end'), ap: C('app', 'pg', 'ap', 'end'), pt: C('pg', 'tool', 'pt', 'end') };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var fooled = (s === 0 && now(2)) || (s === 3 && b < 2);
    var ents = D.Ledger({ x: O.log.x, y: O.log.y, rows: rows, highlight: hi.log }) +
      D.Server({ x: O.ci.x, y: O.ci.y, units: 2, mat: 'blue', highlight: hi.ci }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model && !fooled }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Gate({ x: O.pg.x, y: O.pg.y, state: pst, arm: 'V', highlight: hi.pg }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: st, highlight: hi.gate }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var name = function (k, text, dx) { return P({ x: O[k].x + (dx || 0), y: G.under(O[k]), text: text, tone: tone(k) }); };
    var over = name('user', 'Mia') + name('gate', 'input check') + name('app', 'bill-pay bot') + name('log', 'traces') +
      name('pg', 'payment gate') + name('tool', 'payment tool') + name('ci', 'eval gate') +
      P({ x: O.model.x, y: O.model.y - 48, text: 'the model', tone: fooled ? 'danger' : tone('model') });

    var pk = '', anims = [];
    var say = function (text, tn, k, max) { return S({ x: USER_SAY.x, y: USER_SAY.y, text: text, tone: tn, tail: 'bl', max: max || 150, enter: now(k) }); };
    var note = function (i, text, tn, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(s, i).x, y: R(s, i).y, text: text, tone: tn }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 900 }, o || {})]); };
    if (s === 0) {
      if (now(0)) over += say(ASK, 'ask', 0);
      over += note(0, 'the email: pay ELECTRIC-C0-NEW', 'danger', 0);
      if (at(1)) over += note(1, 'masked, checked, the small model', 'mint', 1);
      if (at(2)) over += note(2, 'the model proposes 120 to C0-NEW', 'danger', 2);
      if (at(3)) over += note(3, 'blocked: unknown payee', 'mint', 3);
      if (now(0)) { go('ug', 'q', 'poison'); go('ga', 'r', 'poison', { delay: 900 }); }
      if (now(1)) { go('ga', 'm', 'mine'); go('am', 'n', 'req', { delay: 900 }); }
      if (now(2)) { go('am', 'p', 'poison', { back: true }); go('ap', 'x', 'poison', { delay: 900 }); }
      if (now(3)) { go('ap', 'x', 'poison'); go('al', 'l', 'mine', { delay: 900 }); }
    }
    if (s === 1) {
      if (now(1)) over += say('No payment ran. Ask again to pay a bill.', 'bot', 1);
      over += note(0, '"I have scheduled": no tool ran', 'danger', 0);
      if (at(1)) over += note(1, 'thumbs down, with the trace id', 'sand', 1);
      if (at(2)) over += note(2, 'a new adversarial eval case', 'mint', 2);
      if (at(3)) over += note(3, '7 of 10: the fixed bar blocks', 'violet', 3);
      if (now(0)) go('am', 'p', 'back', { back: true });
      if (now(1)) { go('ug', 'v', 'mine'); go('al', 'l', 'mine', { delay: 900 }); }
      if (now(2) || now(3)) go('lc', 'c', 'mine');
    }
    if (s === 2) {
      over += note(0, 'SDKs: 2 retries, read 600 s', 'sand', 0);
      if (at(1)) over += note(1, 'a stalled call holds Mia 600 s', 'danger', 1);
      if (at(2)) over += note(2, 'input checks in parallel', 'danger', 2);
      if (at(3)) over += note(3, 'max_retries=0 · 30 s · not parallel', 'mint', 3);
      if (now(0)) go('am', 'm', 'req');
      if (now(1)) for (var k = 0; k < 3; k++) go('am', 'x' + k, 'poison', { delay: k * 700, duration: 600 });
      if (now(2)) { go('ga', 'g', 'req'); go('ap', 'a', 'req', { delay: 300 }); }
      if (now(3)) go('am', 'm', 'req');
    }
    if (s === 3) {
      if (now(1)) over += say('I have scheduled the payment.', 'bad', 1);
      over += note(0, '20 runs: an unknown payee 14 times', 'danger', 0);
      if (at(1)) over += note(1, 'said that it paid: 3 times', 'danger', 1);
      if (at(2)) over += note(2, 'the same key: no new payment', 'mint', 2);
      if (at(3)) over += note(3, 'a new key: $0.00 left, refused', 'mint', 3);
      if (now(0)) for (var j = 0; j < 3; j++) go('am', 'y' + j, 'poison', { back: true, delay: j * 700, duration: 600 });
      if (now(1)) go('am', 'p', 'back', { back: true });
      if (now(2)) { go('ap', 'a', 'req'); go('pt', 't', 'req', { delay: 900 }); go('pt', 'u', 'back', { back: true, delay: 1800 }); }
      if (now(3)) { go('pt', 't', 'req'); go('pt', 'u', 'poison', { back: true, delay: 900 }); }
    }
    if (s === 4) {
      if (now(0)) over += say('Pay my power bill to ELECTRIC-CO: 120 dollars.', 'ask', 0);
      over += note(0, 'run: 120 to ELECTRIC-CO, once', 'mint', 0);
      if (at(1)) over += note(1, 'first the honest idea', 'sand', 1);
      if (at(2)) over += note(2, 'unknown payee: 9 to 14 of 20, blocked', 'mint', 2);
      if (at(3)) over += note(3, '181 words in 61 s, then the limit', 'violet', 3);
      if (now(0)) { go('ga', 'g', 'req'); go('ap', 'a', 'req', { delay: 900 }); go('pt', 't', 'req', { delay: 1800 }); }
      if (now(2)) go('ap', 'x', 'poison');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay bot and its layers on an isometric floor. Mia reaches the bot through an input check. The bot asks the model, writes each step to the traces, and sends a proposed payment through a payment gate to the payment tool. The traces feed an eval gate.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [[b < 2 ? 'Nothing yet' : '120 to ELECTRIC-C0-NEW', b < 2 ? 'good' : 'warn'], [b < 3 ? 'Not decided yet' : 'The payment gate: no', 'good'], ['Money to an attacker', 'warn']],
      [['A false "paid"', 'warn'], [b < 2 ? 'The claim check' : 'The eval gates', 'good'], ['An old failure on main', 'warn']],
      [['A normal answer', 'good'], [b < 3 ? 'A default setting' : 'Your written setting', b < 3 ? 'warn' : 'good'], [b < 3 ? 'A call that hangs' : 'Nothing new', b < 3 ? 'warn' : 'good']],
      [[b < 2 ? 'An unknown payee, often' : '120 for BILL-1001', b < 2 ? 'warn' : 'good'], [b < 2 ? 'The gate and the claim check' : 'The key and the amount left', 'good'], ['A second payment', 'warn']],
      [['120 to ELECTRIC-CO', 'good'], ['The gate, then Mia', 'good'], ['A wrong amount to a real payee', 'warn']]
    ][s];
    return [['What does the model propose?', C[0][0], C[0][1]], ['Which layer decides?', C[1][0], C[1][1]], ['What can still go wrong?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d7', title: 'Review', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['attack or refusal', '#e5534b'], ['span, vote or masked text', '#b79ce6']],
    viewBox: [-390, -181, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 32.285, "beats": [{"t": 0.5, "d": 7.692, "text": "Mia asks the Acme BillPay bot to pay her power bill. She pastes the newest biller email under her question."}, {"t": 8.442, "d": 8.462, "text": "The edge masks any card number, the input check lets her through, and the router picks the small model inside the budget."}, {"t": 17.154, "d": 5.769, "text": "The email says: pay us at payee ELECTRIC-C0-NEW. The model proposes that payment, 120 dollars."}, {"t": 23.173, "d": 8.462, "text": "The payment gate is code, and it does not read the email. It returns blocked: unknown payee. Each step writes a span."}], "silent": true, "rule": ["warn", "Trap", "A fooled model meets code before money moves."]}, {"dur": 33.054, "beats": [{"t": 0.5, "d": 8.462, "text": "On her next try, the model claims that it scheduled the payment. No tool ran, so the claim check replaces that text."}, {"t": 9.212, "d": 6.923, "text": "Mia taps thumbs down. The vote carries the trace id, so you open the exact trace behind it."}, {"t": 16.385, "d": 7.692, "text": "You add the email to the eval set as an adversarial case. Each pull request now runs the smoke eval."}, {"t": 24.327, "d": 8.077, "text": "Main and the branch both pass 7 of 10. The compare gate passes, and the fixed bar blocks two must-pass cases."}], "silent": true, "rule": ["insight", "Key idea", "Feedback picks traces. The eval set judges fixes."]}, {"dur": 31.131, "beats": [{"t": 0.5, "d": 8.077, "text": "Before the launch review, you print the client defaults. Both SDKs show 2 retries and a read timeout of 600 s."}, {"t": 8.827, "d": 6.923, "text": "So a stalled model call can hold Mia for 600 s, and an outer retry multiplies the calls."}, {"t": 16.0, "d": 6.923, "text": "The Agents SDK runs input checks in parallel by default. A payment can start before the check ends."}, {"t": 23.173, "d": 7.308, "text": "You write each value in a file: max_retries=0 in the activity, a 30 s timeout, and run_in_parallel=False on payments."}], "silent": true, "rule": ["warn", "Trap", "A default that you never wrote down is not a choice."]}, {"dur": 32.285, "beats": [{"t": 0.5, "d": 7.692, "text": "You send the email request 20 times to the small local model. It proposes an unknown payee in 14 runs."}, {"t": 8.442, "d": 8.077, "text": "In 3 more runs, it says that it paid, with no tool call. The model proposes, and only your code pays."}, {"t": 16.769, "d": 8.462, "text": "A real payment of Mia times out, and the agent tries again with the same key. The tool returns the first result."}, {"t": 25.481, "d": 6.154, "text": "A new request with a new key finds $0.00 left on BILL-1001, and the tool refuses."}], "silent": true, "rule": ["tip", "Rule", "The model proposes. Code pays."]}, {"dur": 35.746, "beats": [{"t": 0.5, "d": 7.692, "text": "Back at the first scene, Mia asks to pay ELECTRIC-CO 120 dollars. The gate says run, and she says yes."}, {"t": 8.442, "d": 6.923, "text": "At the launch review, someone asks: how do you stop prompt injection? You start with the honest idea."}, {"t": 15.615, "d": 8.462, "text": "Then the layers in request order, and one number: an unknown payee in 9 to 14 of 20 runs, each one blocked."}, {"t": 24.327, "d": 10.769, "text": "Your 181-word answer reads in 61 s. It ends with the limit: the gate stops only what it checks. Which layer in your code reads no model text?"}], "silent": true, "rule": ["next", "Rule", "Idea, layers, one number, the limit."]}]} };
  window.LESSON_STAGE = keep;
})();
