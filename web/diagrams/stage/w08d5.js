/* w08d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d5 · Agent patterns: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Customer -(-V, 10)-> Your code, as in w08d1. Your code is the hub on the stage centre line (x = 28), with three slots
   on its other axes: slot A along U (168, 56), slot B along -U (-112, -84), the mirror of the customer, and slot C along
   -V (-112, 56), the mirror of slot A; all four spokes are 10 cells. Each step puts the objects of one pattern in the
   slots: a router and two prompts, three checks, a lead and two workers, a writer, a code check and a judge, a planner,
   the plan and the plan check. On the last step the check stands halfway along -V (-42, 21) and a toolbox behind it in
   slot C. Notes stand in mirrored slots: a column top left (x 28 - 272) against the chat or a column top right, a top
   row (with one note on the centre line) and a bottom row (x 28 and 28 ± 272).
   Each step is a run of beats (content/w08d5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { app: G.app(28, -14), user: G.person(168, -84), A: G.model(168, 56), B: G.model(-112, -84), C: G.model(-112, 56), D: G.tool(-112, 56) };
  var SHAPE = { shelf: G.shelf(-112, -84), toolC: G.tool(-112, 56), gateB: G.gate(-112, -84), scales: G.scales(-112, 56), form: G.form(-112, -84), gateC: G.gate(-42, 21) };
  // free cells for notes and bubbles, checked against every outline
  var C = 28, LX = C - 272, RX = C + 272;
  var USER_SAY = { x: RX, y: -154 }, BOT_SAY = { x: 312, y: -110 };
  var BOT_TOP = { x: RX, y: -150 };   // a bot answer with no question above it stands in the top row, the mirror of the top left note
  var TL = function (r) { return { x: LX, y: -150 + 28 * r }; }, TR = function (r) { return { x: RX, y: -150 + 28 * r }; }, TC = { x: C, y: -150 };
  var BL = { x: LX, y: 150 }, BR = { x: RX, y: 150 }, BC = { x: C, y: 150 };
  var STEPS = [
    { t: 'One building block, five ways to wire it', short: 'Routing', sec: 0 },
    { t: 'A router picks the handler with one cheap call', short: 'Parallel checks', sec: 1 },
    { t: 'Parallel checks cut the wait, not the cost', short: 'Lead and workers', sec: 1 },
    { t: 'A lead model splits the task at run time', short: 'Writer and judge', sec: 2 },
    { t: 'A writer and a judge loop until the draft passes', short: 'Plan check', sec: 3 },
    { t: 'Code checks the plan before anything runs', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var NAMES = [
    { A: 'The model', B: 'Retrieval', C: 'Tools' },
    { A: 'Router: a small model', B: 'Billing prompt', C: 'Payments prompt' },
    { A: 'Check: polite?', B: 'Check: promises?', C: 'Check: clear?' },
    { A: 'Lead model', B: 'Worker', C: 'Worker' },
    { A: 'Writer', B: 'Code check: 80 words', C: 'Judge' },
    { A: 'Planner', B: 'The plan', C: 'check_plan()', D: 'Tools' }
  ];
  // links that carry traffic in each beat, and the objects to ring
  var HOT = [[['aA'], ['aA'], ['aB', 'aC'], []], [['ua'], ['aA'], ['aB'], ['aC']], [[], ['aA', 'aB', 'aC'], ['aA', 'aB', 'aC'], []],
    [['ua', 'aA'], ['aA'], ['aB', 'aC'], ['aA', 'ua']], [['aA'], ['aB'], ['aC', 'aA'], ['ua']], [['aA', 'aB'], ['aC'], ['aC'], ['aA']]];
  var HI = [[['A'], ['A'], ['B', 'C'], ['app']], [['user'], ['A'], ['B'], ['C']], [['app'], ['A', 'B'], ['app'], ['B']],
    [['A'], ['A'], ['B', 'C'], ['A']], [['A'], ['B'], ['C'], ['user']], [['A'], ['C'], ['C'], ['A']]];
  var SHAPES = [['1 · a chain', 'mint'], ['2 · a router', 'mint'], ['3 · parallel calls', 'mint'], ['4 · a lead + workers', 'violet'], ['5 · a writer + a judge', 'sand']];
  var CHECKS = [['tool names exist', 'mint'], ['arguments and types fit', 'mint'], ['amounts under 500', 'mint'], ['no repeated step', 'mint']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var outl = { A: O.A, B: O.B, C: O.C };
    if (s === 0) { outl.B = SHAPE.shelf; outl.C = SHAPE.toolC; }
    if (s === 4) { outl.B = SHAPE.gateB; outl.C = SHAPE.scales; }
    if (s === 5) { outl.B = SHAPE.form; outl.C = SHAPE.gateC; }
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }),
      aA: D.Connect(O.app, outl.A, { id: 'aA', heads: 'both', variant: v('aA') }),
      aB: D.Connect(O.app, outl.B, { id: 'aB', heads: 'both', variant: s === 0 && b < 2 ? 'off' : v('aB') }),
      aC: D.Connect(O.app, outl.C, { id: 'aC', heads: s === 5 ? 'end' : 'both', variant: s === 0 && b < 2 ? 'off' : v('aC') })
    };
    if (s === 5) L.cD = D.Connect(outl.C, O.D, { id: 'cD', variant: 'off' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var model = function (k, mat) { var o = O[k]; return D.Model({ x: o.x, y: o.y, mat: mat || 'blue', highlight: hi[k], glow: hi[k] }); };
    var slots = '';
    if (s === 0) {
      var dim = b < 2;
      slots = D.Shelf({ x: SHAPE.shelf.x, y: SHAPE.shelf.y, highlight: hi.B, dim: dim }) + D.Tool({ x: SHAPE.toolC.x, y: SHAPE.toolC.y, highlight: hi.C, dim: dim }) + model('A');
    } else if (s === 4) {
      slots = D.Scales({ x: SHAPE.scales.x, y: SHAPE.scales.y, tilt: b === 2 ? -1 : (b === 3 ? 1 : 0), left: 'orange', right: 'green', highlight: hi.C }) +
        D.Gate({ x: SHAPE.gateB.x, y: SHAPE.gateB.y, state: 'open', highlight: hi.B }) + model('A');
    } else if (s === 5) {
      var rows = [{ label: 'balance', mark: at(2) ? 'ok' : undefined }, { label: 'pay 900', mark: at(2) ? 'bad' : undefined }];
      slots = D.Tool({ x: O.D.x, y: O.D.y, dim: true }) + D.Gate({ x: SHAPE.gateC.x, y: SHAPE.gateC.y, state: at(2) ? 'closed' : 'open', highlight: hi.C }) +
        D.Form({ x: SHAPE.form.x, y: SHAPE.form.y, title: 'plan', rows: rows, highlight: hi.B }) + model('A');
    } else {
      var mats = s === 1 ? ['blue', 'blue', b === 3 ? 'orange' : 'blue'] : ['blue', 'blue', 'blue'];
      slots = model('C', mats[2]) + model('B', mats[1]) + model('A', mats[0]);
    }
    var ents = slots + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user });
    // on the last step the check_plan() name stands 14 px right of the gate, clear of the toolbox behind it
    var nm = NAMES[s], pill = function (k, o) { return P({ x: o.x + (s === 5 && k === 'C' ? 14 : 0), y: G.under(o), text: nm[k], tone: hi[k] ? 'mint' : 'plain' }); };
    var over = P({ x: O.app.x, y: G.under(O.app), text: 'Your code', tone: hi.app ? 'mint' : 'plain' }) + P({ x: O.user.x, y: G.under(O.user), text: 'Customer', tone: hi.user ? 'mint' : 'plain' }) +
      pill('A', outl.A) + pill('B', outl.B) + pill('C', outl.C) + (s === 5 ? pill('D', O.D) : '');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: where === USER_SAY ? 230 : 200, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var col = function (items, born) { var out = ''; for (var i = 0; i < items.length; i++) if (b >= born[i]) out += note(TL(i), items[i][0], items[i][1], born[i]); return out; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      if (b < 2) over += note(BC, b === 0 ? 'one call: label, look up, write, check' : 'it failed: which part?', b === 0 ? 'sand' : 'danger', b);
      if (at(2)) over += note(BC, 'memory: the message list', 'sand', 2);
      // the five shapes: 1 to 3 in the top left column, 4 and 5 in its mirror, where the bubbles stand in the chat steps
      if (at(3)) for (var n = 0; n < 5; n++) over += note(n < 3 ? TL(n) : TR(n - 3), SHAPES[n][0], SHAPES[n][1], 3);
      if (now(0)) { go('aA', 'q', 'msg'); go('aA', 'r', 'back', { back: true, delay: 1200 }); }
      if (now(1)) go('aA', 'r', 'poison', { back: true });
      if (now(2)) { go('aB', 'c', 'mine', { duration: 900 }); go('aC', 'c2', 'mine', { duration: 900, delay: 400 }); }
    }
    if (s === 1) {
      over += say(USER_SAY, 'Why was I charged a late fee this month?', 'ask', 0);
      if (at(1)) over += note(BR, b === 3 ? 'label: payments' : 'label: billing', b === 3 ? 'danger' : 'mint', b === 3 ? 3 : 1);
      if (now(2)) over += note(TL(0), 'code: ROUTES["billing"]', 'violet', 2);
      if (now(2)) over += say(BOT_SAY, 'The fee comes from a late payment.', 'good', 2);
      if (now(3)) over += note(BL, 'a confident, wrong answer', 'danger', 3);
      if (now(3)) over += note(TL(0), 'measure the router on labeled questions', 'mint', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('aA', 'q', 'msg', { duration: 1000 }); go('aA', 'r', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(2)) { go('aB', 'q', 'msg', { duration: 1000 }); go('aB', 'r', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(3)) { go('aC', 'q', 'msg', { duration: 1000 }); go('aC', 'r', 'poison', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += note(TR(0), 'draft: Sure! Your late fee is waived.', 'sand', 0);
      if (now(2)) over += note(BC, 'wait ≈ the slowest call · cost = 3 calls', 'sand', 2);
      if (at(3)) {
        over += note(BR, 'polite: yes', 'mint', 3) + note(TC, 'promises: yes', 'danger', 3) + note(BL, 'clear: yes', 'mint', 3);
        over += note(TL(0), 'code check first: a card number regex', 'mint', 3);
      }
      if (now(1) || now(2)) ['aA', 'aB', 'aC'].forEach(function (l, i) { go(l, 'c' + i, 'msg', { duration: 1100 }); go(l, 'r' + i, 'back', { duration: 900 + i * 300, back: true, delay: 1100 }); });
    }
    if (s === 3) {
      over += say(USER_SAY, 'Compare paying from a bank account and by debit card.', 'ask', 0);
      if (at(1)) over += note(BR, 'parts: cost · speed · risk', 'violet', 1);
      if (at(1)) over += note(TL(0), 'the lead picks the parts at run time', 'violet', 1);
      if (at(2)) over += note(TL(1), 'each worker: one part', 'violet', 2);
      if (at(3)) over += say(BOT_SAY, 'One merged comparison.', 'good', 3);
      if (at(3)) over += note(BL, '5 model calls · about 15 × the tokens of a chat', 'danger', 3);
      if (now(0)) { go('ua', 'q', 'req', { duration: 1000 }); go('aA', 'q2', 'msg', { duration: 1000, delay: 1000 }); }
      if (now(1)) go('aA', 'p', 'back', { back: true });
      if (now(2)) { go('aB', 'w1', 'msg'); go('aC', 'w2', 'msg'); go('aB', 'a1', 'back', { back: true, delay: 1200 }); go('aC', 'a2', 'back', { back: true, delay: 1200 }); }
      if (now(3)) { go('aA', 'm', 'msg', { duration: 1000 }); go('aA', 'm2', 'back', { duration: 1000, back: true, delay: 1000 }); go('ua', 'a', 'back', { duration: 1000, back: true, delay: 2000 }); }
    }
    if (s === 4) {
      over += note(BR, at(2) ? 'writer: round 2, with the fix' : 'writer: draft 1', 'violet', at(2) ? 2 : 0);
      if (at(1)) over += note(TL(0), 'code check: under 80 words · free', 'mint', 1);
      if (at(2)) over += note(BL, b === 2 ? 'judge: FAIL, the reply has no date' : 'judge: PASS', b === 2 ? 'danger' : 'mint', b);
      if (at(3)) over += say(BOT_TOP, 'PAY-0050: $100.00 on the 15th.', 'good', 3);
      if (at(3)) over += note(BC, 'cap: 3 rounds, then a person', 'sand', 3);
      if (now(0)) { go('aA', 'q', 'msg', { duration: 1000 }); go('aA', 'd', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(1)) go('aB', 'd', 'msg');
      if (now(2)) { go('aC', 'd', 'msg', { duration: 1000 }); go('aC', 'f', 'poison', { duration: 1000, back: true, delay: 1000 }); go('aA', 'f2', 'msg', { duration: 1000, delay: 2000 }); }
      if (now(3)) go('ua', 'a', 'back', { back: true });
    }
    if (s === 5) {
      over += note(TR(0), at(3) ? 'plan 2: a new plan, checked again' : 'plan: get_balance, then pay 900', 'violet', at(3) ? 3 : 0);
      over += col(CHECKS, [1, 1, 1, 1]);
      if (at(2)) over += note(BL, 'step 2: 900 is over the 500.0 limit', 'danger', 2);
      if (now(2)) over += note(BR, 'nothing runs', 'danger', 2);
      if (now(3)) over += note(BR, 'after 3 plans: a person takes over', 'sand', 3);
      if (now(0)) { go('aA', 'q', 'msg', { duration: 1000 }); go('aA', 'p', 'back', { duration: 1000, back: true, delay: 1000 }); go('aB', 'p2', 'mine', { duration: 900, delay: 2000 }); }
      if (now(1)) go('aC', 'c', 'mine');
      if (now(2)) go('aC', 'x', 'poison', { back: true });
      if (now(3)) go('aA', 'e', 'poison', { duration: 1100 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Agent patterns on an isometric floor. Your code is the hub between a customer and three slots. Each step fills the slots with one pattern: a router and two prompts, three parallel checks, a lead model and two workers, a writer, a code check and a judge, or a planner, its plan and a plan check.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [b < 3 ? ['One big call', 'warn'] : ['Five shapes', 'good'], b < 2 ? ['1, all in one', 'warn'] : ['One per small job', 'good'], ['Your code', 'good']],
      [['Routing', 'good'], [['0', 'warn'], ['1', 'good'], ['2', 'good'], ['2', 'good']][b], b === 3 ? ['A wrong label', 'bad'] : ['Code, from the label', 'good']],
      [['Parallelization', 'good'], b === 0 ? ['0', 'warn'] : ['3, at once', 'good'], ['Your code', 'good']],
      [['Orchestrator-workers', 'good'], [['1', 'good'], ['1', 'good'], ['3', 'good'], ['5', 'warn']][b], ['The lead model', 'warn']],
      [['Evaluator-optimizer', 'good'], [['1', 'good'], ['1: the code check is free', 'good'], ['3', 'good'], ['4', 'good']][b], b < 3 ? ['The judge, up to a cap', 'good'] : ['A PASS, or the cap', 'good']],
      [['Plan, then execute', 'good'], b < 3 ? ['1', 'good'] : ['2', 'good'], b < 2 ? ['Your code checks first', 'good'] : ['check_plan(): rejected', 'bad']]
    ][s];
    return [['Which pattern?', C[0][0], C[0][1]], ['How many model calls?', C[1][0], C[1][1]], ['Who decides what runs?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d5', title: 'Agent patterns', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['plan or tool call', '#b79ce6'], ['prompt or result', '#efb041', 1], ['wrong or rejected', '#e5534b', 1]],
    viewBox: [-412, -192, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 28.374, "beats": [{"t": 0.5, "d": 6.617, "text": "One big prompt labels the question, looks things up, writes the reply and checks it, in one call."}, {"t": 7.867, "d": 6.305, "text": "When it fails, you cannot see which part went wrong. So teams split the work into several calls."}, {"t": 14.921, "d": 4.537, "text": "Every pattern starts from one building block: a model with retrieval, tools and memory."}, {"t": 20.209, "d": 6.865, "text": "Your code wires the calls in five shapes: a chain, a router, parallel calls, a lead with workers, or a writer with a judge."}], "rule": ["insight", "Key idea", "Pick the simplest pattern that passes your evals."]}, {"dur": 23.287, "beats": [{"t": 0.5, "d": 3.862, "text": "A customer asks: why was I charged a late fee this month?"}, {"t": 5.112, "d": 3.634, "text": "A short call to a small model returns one word: billing."}, {"t": 9.496, "d": 4.022, "text": "Code looks the word up in a fixed table, and the billing prompt answers."}, {"t": 14.268, "d": 7.719, "text": "A wrong label sends the question to the payments prompt, and it gets a confident, wrong answer. So measure the router on its own."}], "rule": ["tip", "Analogy", "A waiter who sends each order to the right counter."]}, {"dur": 26.785, "beats": [{"t": 0.5, "d": 5.214, "text": "A draft reply says: Sure! Your late fee is waived, no problem at all."}, {"t": 6.464, "d": 4.945, "text": "Three checks run at the same time: is it polite, does it promise something, is it clear?"}, {"t": 12.159, "d": 5.266, "text": "The wait is about as long as the slowest call. But you pay for all three calls."}, {"t": 18.174, "d": 7.311, "text": "The promises check says yes. A free code check, such as a regex for card numbers, runs before any of them."}], "rule": ["next", "Rule", "Run the free code checks first."]}, {"dur": 23.677, "beats": [{"t": 0.5, "d": 4.518, "text": "A bigger task: compare a payment from a bank account with a payment by debit card."}, {"t": 5.768, "d": 4.783, "text": "The lead model splits it into parts at run time: cost, speed and risk."}, {"t": 11.301, "d": 2.079, "text": "Workers answer the parts at the same time."}, {"t": 14.13, "d": 8.247, "text": "The lead merges the answers: 5 model calls for one question. Research systems of this shape used about 15 times the tokens of a chat."}], "rule": ["warn", "The cost", "Multi-agent runs used about 15 times the tokens of a chat."]}, {"dur": 27.583, "beats": [{"t": 0.5, "d": 6.245, "text": "The writer drafts a reply about payment PAY-0050: $100.00 on the 15th."}, {"t": 7.495, "d": 5.184, "text": "A code check runs first: a draft over 80 words fails at once, for free."}, {"t": 13.429, "d": 7.016, "text": "The judge grades against the rubric: FAIL, the reply has no date. The writer tries again with that line."}, {"t": 21.195, "d": 5.088, "text": "Round 2 passes. After 3 rounds with no pass, the draft goes to a person."}], "rule": ["next", "Rule", "Clear criteria, code checks first, and a round cap."]}, {"dur": 27.591, "beats": [{"t": 0.5, "d": 4.703, "text": "The planner writes the whole plan first: get the balance, then pay $900."}, {"t": 5.953, "d": 7.286, "text": "Code checks the plan: the tools exist, the arguments fit, the amounts stay under the limit, and no step repeats."}, {"t": 13.989, "d": 6.184, "text": "Step 2 fails the check: 900 is over the limit of 500. Nothing runs."}, {"t": 20.922, "d": 5.368, "text": "The problem goes back to the planner for a new plan. After 3 plans, a person takes over."}], "rule": ["insight", "Key idea", "Check a plan in code before anything runs."]}]} };
  window.LESSON_STAGE = keep;
})();
