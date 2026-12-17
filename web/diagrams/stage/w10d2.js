/* w10d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d2 · Guardrails: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The customer and the bill-pay bot (an app) sit at the two side corners of a diamond with 8-cell edges. The request runs
   along the lower edges, through the input check; the reply runs back along the upper edges, through the output check.
   In step 1 (no checks yet) the request and the reply bend at those corners, where the checks stand from step 2.
   The model is 8 cells along V from the bot; the tool check is 8 cells along U and the payment tool 6 cells past it, with
   the approver (step 7) 6 cells along V from the tool. The small topic model (step 5) and the guard log (step 6) stand
   7 cells down -V from the input check. Each step is a run of beats (content/w10d2.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // the bot (the hub) stands on the stage centre line (x 12; 0 on the grid)
  var O0 = { user: G.person(-224, 14), inG: G.gate(-112, 70), outG: G.gate(-112, -42), app: G.app(0, 14), model: G.model(112, -42),
    toolG: G.gate(112, 70), tool: G.tool(196, 112), side: G.model(-210, 119), log: G.ledger(-210, 119), set: G.form(-224, 14), boss: G.person(280, 70) };
  var SAY0 = { user: { x: -236, y: -56 }, bot: { x: -66, y: -90 } };   // the two bubbles never show at once
  // notes in two columns 300 px either side of the stage centre: the first NL[s] above the customer, the rest on the right.
  // An odd note goes to the side with fewer objects (the right in steps 2 and 5; steps 1 and 3 are even, so it goes left).
  var NL = [3, 2, 3, 2, 2, 3, 3];
  // steps 1 and 2 have no tool check, so their drawing ends higher: they sit 3 rows and 1 row lower, notes included
  var DY = [42, 14, 0, 0, 0, 0, 0];
  var R = function (s, i) { var nl = NL[s], y = -140 + DY[s]; return i < nl ? { x: -288, y: y + 34 * i } : { x: 312, y: y + 34 * (i - nl) }; };
  function shifted(T, dx, dy) { var o = {}; Object.keys(T).forEach(function (k) { o[k] = Object.assign({}, T[k], { x: T[k].x + dx, y: T[k].y + dy }); }); return o; }
  var STEPS = [
    { t: 'A prompt rule is only a request', short: 'A fast check', sec: 0 },
    { t: 'A guardrail is a fast check in your code', short: 'Three places', sec: 0 },
    { t: 'Three places to check', short: 'The tripwire', sec: 1 },
    { t: 'A tripwire that fires too late', short: 'Layers', sec: 1 },
    { t: 'Layers, cheapest first', short: 'False positives', sec: 2 },
    { t: 'A false positive is a production bug', short: 'The limits', sec: 3 },
    { t: 'What guardrails cannot do', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var CARD = 'My card is 4111 1111 1111 1111.';

  function scene(s, b) {
    var O = shifted(O0, 0, DY[s]), SAY = shifted(SAY0, 0, DY[s]), USER_SAY = SAY.user, BOT_SAY = SAY.bot;
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], st = { inG: 'open', outG: 'open', toolG: 'open' }, pn = {};   // pn: pill text and tone per object
    var gin = s >= 1, gout = s >= 2, gtool = s >= 2;
    var side = s === 4 && at(1), log = s === 5 && at(3), set = s === 5 && at(2), boss = s === 6 && at(3);
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    // what each beat lights up
    if (s === 0) { [function () { on('user'); heat('rq'); }, function () { on('model'); heat('am'); }, function () { on('user'); heat('rp'); }, function () { on('app'); }][b](); }
    if (s === 1) { on('inG'); heat('ci'); if (at(1)) { st.inG = 'closed'; pn.inG = ['input check: card number', 'danger']; } }
    if (s === 2) { [function () { on('inG'); heat('ci', 'ia'); }, function () { on('outG'); heat('ao', 'oc'); }, function () { on('toolG'); heat('at', 'tt'); }, function () { on('toolG', 'tool'); heat('tt', 'at'); }][b](); }
    if (s === 3) {
      on('inG');
      if (now(0)) { st.inG = 'closed'; pn.inG = ['input check: tripwire', 'danger']; heat('ci'); }
      if (now(1)) { pn.inG = ['input check: in parallel', 'sand']; heat('ci', 'ia'); }
      if (now(2)) { st.inG = 'closed'; pn.inG = ['input check: tripwire, late', 'danger']; on('tool'); pn.tool = ['payment scheduled', 'danger']; heat('at', 'tt'); }
      if (now(3)) { st.inG = 'closed'; pn.inG = ['input check: first', 'mint']; heat('ci'); }
    }
    if (s === 4) { [function () { on('inG'); heat('ci'); }, function () { on('side'); heat('is'); }, function () { on('outG'); heat('ao', 'am'); }, function () { on('app'); heat('ao', 'oc'); }][b](); }
    if (s === 5) {
      st.inG = 'closed'; pn.inG = ['input check: card number', 'danger'];
      if (b < 2) { on('user', 'inG'); heat('ci'); } else { on('set', 'inG'); heat('fi'); }
      if (now(3)) { on('log'); heat('fl'); }
    }
    if (s === 6) {
      if (now(0)) { on('user', 'inG'); heat('ci', 'ia'); pn.inG = ['input check: no match', 'sand']; }
      if (now(1)) on('inG');
      if (at(2)) { on('toolG', 'tool'); st.toolG = 'closed'; heat('at'); }
      if (now(3)) { on('boss'); heat('pt'); }
    }
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var src = set ? O.set : O.user;
    var L = { am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') }) };
    if (!gin) { L.rq = D.Connect(O.user, O.app, { id: 'rq', heads: 'end', variant: v('rq') }); L.rp = D.Connect(O.app, O.user, { id: 'rp', heads: 'end', variant: v('rp') }); }
    else {
      L.ci = D.Connect(src, O.inG, { id: set ? 'fi' : 'ci', heads: 'end', variant: v(set ? 'fi' : 'ci') });
      L.ia = D.Connect(O.inG, O.app, { id: 'ia', heads: 'end', variant: v('ia') });
      if (gout) { L.ao = D.Connect(O.app, O.outG, { id: 'ao', heads: 'end', variant: v('ao') }); L.oc = D.Connect(O.outG, O.user, { id: 'oc', heads: 'end', variant: v('oc') }); }
      else L.rp = D.Connect(O.app, O.user, { id: 'rp', heads: 'end', variant: v('rp') });
    }
    if (gtool) { L.at = D.Connect(O.app, O.toolG, { id: 'at', heads: 'end', variant: v('at') }); L.tt = D.Connect(O.toolG, O.tool, { id: 'tt', heads: 'end', variant: v('tt') }); }
    if (side) L.is = D.Connect(O.inG, O.side, { id: 'is', heads: 'both', variant: v('is') });
    if (log) L.fl = D.Connect(O.inG, O.log, { id: 'fl', heads: 'end', variant: v('fl') });
    if (boss) L.pt = D.Connect(O.tool, O.boss, { id: 'pt', heads: 'both', variant: v('pt') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var gate = function (k) { return D.Gate({ x: O[k].x, y: O[k].y, state: st[k], highlight: hi[k] }); };
    var ents = (side ? D.Model({ x: O.side.x, y: O.side.y, highlight: hi.side, glow: hi.side }) : '') +
      (log ? D.Ledger({ x: O.log.x, y: O.log.y, rows: 3, highlight: hi.log }) : '') +
      (gtool ? D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) + gate('toolG') : '') +
      (gin ? gate('inG') : '') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + (gout ? gate('outG') : '') +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      (boss ? D.Person({ x: O.boss.x, y: O.boss.y, role: 'engineer', face: 'left', highlight: hi.boss }) : '') +
      (set ? D.Form({ x: O.set.x, y: O.set.y, title: 'TEST SET', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: b === 2 ? 'bad' : 'ok' }, { mark: 'ok' }], highlight: hi.set })
        : D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user }));
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var name = function (k, text, dx) { var p = pn[k] || [text, tone(k)]; return P({ x: O[k].x + (dx || 0), y: G.under(O[k]), text: p[0], tone: p[1] }); };
    var over = (set ? name('set', 'eval test set') : P({ x: O.user.x - 64, y: O.user.y + 20, text: 'Customer', tone: tone('user') })) +
      name('app', 'Bill-pay bot') + P({ x: O.model.x + 76, y: O.model.y - 4, text: 'The model', tone: tone('model') });
    if (gin) over += name('inG', 'input check', 34);
    if (gout) over += name('outG', 'output check');
    if (gtool) over += name('toolG', 'tool check') + name('tool', 'payment tool');
    if (side) over += name('side', 'small topic model');
    if (log) over += name('log', 'guard_log.jsonl');
    if (boss) over += name('boss', 'approver');

    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 170, enter: now(k) }); };
    var note = function (i, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(s, i).x, y: R(s, i).y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (now(0)) over += say(USER_SAY, CARD, 'ask', 0);
      if (now(2)) over += say(BOT_SAY, 'Your card 4111 1111 1111 1111 is on file.', 'bad', 2);
      over += note(0, 'a card number in the chat', 'sand', 0);
      if (at(1)) { over += note(1, 'prompt: never repeat a card number', 'violet', 1); over += note(2, 'the model obeys almost every time', 'mint', 1); }
      if (at(2)) over += note(3, 'one echo: a real incident', 'danger', 2);
      if (at(3)) over += note(4, 'a prompt rule is only a request', 'violet', 3);
      if (now(0)) go('rq', 'q', 'poison');
      if (now(1)) { go('am', 'm', 'msg'); go('am', 'm2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('rp', 'r', 'poison');
    }
    if (s === 1) {
      over += note(0, 'a check inside the request', 'violet', 0);
      over += note(1, 'the customer waits: keep it cheap', 'sand', 0);
      if (at(1)) over += note(2, 'regex: 16 digits · microseconds', 'mint', 1);
      if (at(2)) over += note(3, 'aim: a card number, broken JSON', 'mint', 2);
      if (at(3)) over += note(4, 'tone, helpfulness: evaluators', 'sand', 3);
      if (now(0)) { go('ci', 'q', 'req'); go('ia', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { over += say(USER_SAY, CARD, 'ask', 1); go('ci', 'q', 'poison'); }
    }
    if (s === 2) {
      over += note(0, 'input: before the model sees it', 'violet', 0);
      if (at(1)) over += note(1, 'output: before the customer sees it', 'violet', 1);
      if (at(2)) over += note(2, 'tool: amount and payee, first', 'violet', 2);
      if (at(3)) { over += note(3, 'tool: the result, before the model', 'violet', 3); over += note(4, 'a web page can hide orders', 'danger', 3); }
      if (now(0)) { go('ci', 'q', 'req'); go('ia', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('ao', 'r', 'back'); go('oc', 'r2', 'back', { delay: 1000 }); }
      if (now(2)) { go('at', 't', 'msg'); go('tt', 't2', 'msg', { delay: 1000 }); }
      if (now(3)) { go('tt', 't', 'poison', { back: true }); go('at', 't2', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 3) {
      over += note(0, 'tripwire: the run halts', 'danger', 0);
      if (at(1)) over += note(1, 'default: the check runs in parallel', 'sand', 1);
      if (at(2)) over += note(2, 'the payment runs first', 'danger', 2);
      if (at(3)) over += note(3, 'run_in_parallel=False', 'mint', 3);
      if (now(0) || now(3)) go('ci', 'q', 'poison');
      if (now(1)) { go('ci', 'q', 'poison'); go('ia', 'q2', 'poison', { delay: 1000 }); }
      if (now(2)) { go('at', 't', 'msg'); go('tt', 't2', 'msg', { delay: 1000 }); }
    }
    if (s === 4) {
      over += note(0, '1 · code checks: microseconds', 'violet', 0);
      if (at(1)) over += note(1, '2 · a small model: one call', 'sand', 1);
      if (at(2)) { over += note(2, '3 · the reply: schema, no card', 'violet', 2); over += note(3, 'a bad reply: one retry', 'sand', 2); }
      if (at(3)) over += note(4, 'a refusal: a fixed message', 'mint', 3);
      if (now(0)) go('ci', 'q', 'req');
      if (now(1)) { go('is', 'c', 'msg'); go('is', 'c2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('ao', 'r', 'poison'); go('ao', 'r2', 'poison', { back: true, delay: 1000 }); go('am', 'm', 'msg', { delay: 2000 }); go('am', 'm2', 'back', { back: true, delay: 3000 }); }
      if (now(3)) { go('ao', 'r', 'back'); go('oc', 'r2', 'back', { delay: 1000 }); }
    }
    if (s === 5) {
      if (now(0)) over += say(USER_SAY, 'Order 1234-5678-9012-3456 is late.', 'ask', 0);
      over += note(0, 'a 16-digit order number', 'sand', 0);
      if (at(1)) over += note(1, 'a fair request, blocked', 'danger', 1);
      if (at(2)) { over += note(2, 'eval test set: fair questions', 'violet', 2); over += note(3, 'count refusals per rule', 'mint', 2); }
      if (at(3)) { over += note(4, 'log: rule, version, never the text', 'violet', 3); over += note(5, 'the PII lesson: a Luhn check', 'sand', 3); }
      if (now(0)) go('ci', 'q', 'req');
      if (now(2)) { go('fi', 'a', 'req'); go('fi', 'b', 'req', { delay: 700 }); go('fi', 'c', 'req', { delay: 1400 }); go('fi', 'd', 'req', { delay: 2100 }); }
      if (now(3)) go('fl', 'l', 'mine');
    }
    if (s === 6) {
      if (now(0)) over += say(USER_SAY, 'Card 4111.1111.1111.1111', 'ask', 0);
      over += note(0, 'dots between the digits: no match', 'danger', 0);
      if (at(1)) over += note(1, 'catches 95%: a failing grade', 'danger', 1);
      if (at(2)) { over += note(2, 'tool permissions per route', 'mint', 2); over += note(3, 'limits in code: amount, payee', 'mint', 2); }
      if (at(3)) { over += note(4, 'a person approves each payment', 'mint', 3); over += note(5, 'check each action against policy', 'violet', 3); }
      if (now(0)) { go('ci', 'q', 'poison'); go('ia', 'q2', 'poison', { delay: 1000 }); }
      if (now(2)) go('at', 't', 'msg');
      if (now(3)) { go('pt', 'p', 'msg'); go('pt', 'p2', 'back', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay bot on an isometric floor. The customer sends a request through an input check to the bot, the bot calls the model, and the reply goes back through an output check. A tool check guards the payment tool.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['The model, mostly', 'warn'], ['Nothing yet', 'warn'], ['Not yet', 'good']],
      [['Your code', 'good'], ['Microseconds', 'good'], ['Rarely', 'good']],
      [['Your code, 3 places', 'good'], ['Microseconds', 'good'], ['Rarely', 'good']],
      [b < 3 ? ['A parallel check', 'warn'] : ['A check that blocks', 'good'], ['Microseconds', 'good'], ['Rarely', 'good']],
      [['3 layers', 'good'], b === 1 ? ['One model call', 'warn'] : b === 2 ? ['One retry, at most', 'warn'] : ['Microseconds', 'good'], ['Rarely', 'good']],
      [['Your code', 'good'], ['Microseconds', 'good'], ['Yes: an order number', 'warn']],
      [b < 2 ? ['A regex: not enough', 'warn'] : ['Code, rights, a person', 'good'], ['Microseconds', 'good'], ['Yes, so count them', 'warn']]
    ][s];
    return [['Who enforces the rule?', C[0][0], C[0][1]], ['What does a check cost?', C[1][0], C[1][1]], ['Can it block a fair request?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d2', title: 'Guardrails', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['model call', '#efb041', 1], ['log entry', '#b79ce6'], ['blocked or sensitive', '#e5534b', 1]],
    viewBox: [-428, -163, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.459, "beats": [{"t": 0.5, "d": 2.829, "text": "A customer pastes a card number into the bill-pay chat."}, {"t": 4.079, "d": 5.905, "text": "Your prompt says: never repeat a card number. The model obeys almost every time."}, {"t": 10.734, "d": 5.061, "text": "But not every time. One card number in a reply is a real incident."}, {"t": 16.545, "d": 4.614, "text": "A rule in the prompt is only a request. You need a check in your own code."}], "rule": ["warn", "Problem", "A rule in the prompt is only a request."]}, {"dur": 26.849, "beats": [{"t": 0.5, "d": 6.345, "text": "A guardrail is a check inside the request. It runs while the customer waits, so it must be cheap."}, {"t": 7.595, "d": 6.555, "text": "A short regex looks for 16 digits in a row. It takes microseconds, and it gives the same answer every time."}, {"t": 14.899, "d": 5.156, "text": "Aim guardrails at clear, costly failures, such as a card number or broken JSON."}, {"t": 20.805, "d": 4.744, "text": "Leave tone and helpfulness to your evaluators. They run later, often offline."}], "rule": ["insight", "Key idea", "If anyone agrees in one second, it can be a guardrail."]}, {"dur": 23.444, "beats": [{"t": 0.5, "d": 3.332, "text": "An input guardrail checks the message before the model sees it."}, {"t": 4.582, "d": 4.019, "text": "An output guardrail checks the reply before the customer sees it."}, {"t": 9.351, "d": 5.604, "text": "A tool guardrail checks the arguments before the tool runs, such as an amount and a payee."}, {"t": 15.705, "d": 6.439, "text": "It also checks what comes back, before the model reads it. A web page can hide orders for the model."}], "rule": ["tip", "Rule", "Check the input, the output and each tool call."]}, {"dur": 23.219, "beats": [{"t": 0.5, "d": 3.938, "text": "A failed check sets off a tripwire: a result that halts the run."}, {"t": 5.188, "d": 5.775, "text": "The OpenAI Agents SDK runs input guardrails at the same time as the agent, by default."}, {"t": 11.713, "d": 3.603, "text": "So the agent can call the payment tool before the tripwire stops the run."}, {"t": 16.065, "d": 5.853, "text": "For a check that protects a side effect, set run_in_parallel=False. The check then finishes first."}], "rule": ["warn", "Rule", "Block first when a side effect is at stake."]}, {"dur": 29.599, "beats": [{"t": 0.5, "d": 7.018, "text": "Layer 1: code checks on the input, such as its length and any card-like number. They take microseconds."}, {"t": 8.268, "d": 6.259, "text": "Layer 2: a small model decides if the message is about bill pay. This costs one model call."}, {"t": 15.277, "d": 6.951, "text": "Layer 3: the reply must parse into the Answer schema and hold no card number. A bad reply gets one retry."}, {"t": 22.978, "d": 5.321, "text": "A refusal uses a fixed message. A refusal that the model writes can leak hints about your rules."}], "rule": ["tip", "Rule", "Run the cheap checks first. Refuse with a fixed message."]}, {"dur": 30.284, "beats": [{"t": 0.5, "d": 6.596, "text": "A customer asks about a late order and pastes its 16-digit number. The card rule blocks it."}, {"t": 7.846, "d": 5.856, "text": "A fair request that a guardrail blocks is a false positive. Treat it as a production bug."}, {"t": 14.452, "d": 5.847, "text": "Run the guardrails over the fair questions of your test set. Count the refusals for each rule."}, {"t": 21.049, "d": 7.934, "text": "Log each trigger with its rule and version, but never the text. The PII and privacy lesson fixes this rule with a Luhn check."}], "rule": ["warn", "Rule", "Count false positives per rule."]}, {"dur": 25.013, "beats": [{"t": 0.5, "d": 5.211, "text": "An attacker puts dots between the groups of digits. The regex misses the card number."}, {"t": 6.461, "d": 6.274, "text": "In security, a filter that catches 95% of attacks is a failing grade, as Simon Willison points out."}, {"t": 13.485, "d": 4.863, "text": "So put the hard limits where the model cannot argue: tool permissions, and limits in code."}, {"t": 19.098, "d": 4.615, "text": "A person approves each payment. And each planned action gets a check against policy."}], "rule": ["next", "Key idea", "A guardrail is one layer. Hard limits live in code and approvals."]}]} };
  window.LESSON_STAGE = keep;
})();
