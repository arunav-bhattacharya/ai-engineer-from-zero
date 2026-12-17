/* w13d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d6 · Fix what evals found (capstone): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   You run the eval suite (a results table) 8 cells down the U line. The compare script (a balance) sits 8 cells up the
   V line behind it and prices what fails (coins) or logs a fix (a ledger), 8 cells down its U line. In front, the suite
   asks the model 8 cells down U; the router prompt feeds the model along V, and gate 2 checks its reply 8 cells down U.
   The stage centre line is x = -112: the chain of you, the suite, compare.py and the coins (or the ledger) is point-
   symmetric about (-112, -42), and with the front group you, the suite, compare.py, the model, the prompt and gate 2 are
   point-symmetric about (-112, 14). Notes stand in two columns at x = -112 ± 290: above the front group, below the chain.
   Each step is a run of beats (content/w13d6.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { you: G.person(-280, -70), cmp: G.scales(-56, -70), cost: G.coins(56, -14, [6, 6, 2]), log: G.ledger(56, -14),
    model: G.model(-56, 42), prompt: G.docs(-168, 98), gate: G.gate(56, 98) };
  var suite = function (rows) { return G.table(-168, -14, rows, 3); };
  var CX = -112, TOPS = [-150, -124], LOWS = [90, 116];   // the stage centre line; the note rows above the front group and below the chain
  var LT = function (i) { return { x: CX - 290, y: TOPS[i] }; }, RT = function (i) { return { x: CX + 290, y: TOPS[i] }; };
  var LB = function (i) { return { x: CX - 290, y: LOWS[i] }; }, RB = function (i) { return { x: CX + 290, y: LOWS[i] }; };
  var STEPS = [
    { t: 'Price the failures first', short: 'Name the kind', sec: 0 },
    { t: 'A missing rule or a broken rule', short: 'The cheapest fix', sec: 1 },
    { t: 'The cheapest fix that works', short: 'Read the flips', sec: 1 },
    { t: 'Change one thing, then read the flips', short: 'Keep every fix', sec: 2 },
    { t: 'Keep every fix in the suite', short: 'Log the fix', sec: 3 },
    { t: 'Log the fix with its numbers', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['suite'], ['suite'], ['cmp', 'cost'], ['cost']], [['prompt'], ['prompt', 'model'], ['gate'], ['gate']],
    [['gate'], ['gate'], ['gate'], ['gate', 'model']], [['cmp'], ['cmp'], ['cmp'], ['cmp']], [['suite'], ['suite'], ['suite'], ['prompt']],
    [['log'], ['log'], ['log'], ['log']]];
  var HOT = [[['ys'], ['ys'], ['tc', 'ck'], ['ck']], [['pm'], ['sm', 'pm'], ['mg'], ['mg']], [[], [], ['mg'], ['mg']],
    [['ys', 'tc'], [], ['tc'], []], [['ys'], ['ys'], ['ys', 'sm'], ['pm']], [['tc', 'cl'], ['cl'], ['cl'], []]];
  var NAME = ['late-fee', 'max-payment', 'bitcoin'];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var rows = s >= 4 ? 6 : 4, T = suite(rows);
    var status = s < 2 || (s === 2 && b < 3) ? ['ok', 'bad', 'bad', 'bad'] : (s < 4 ? (s === 2 ? ['ok', 'ok', 'bad', 'bad'] : ['ok', 'ok', 'bad', 'ok'])
      : ['ok', 'ok', 'bad', 'ok', 'ok', at(2) || s === 5 ? 'bad' : '']);
    var front = s === 1 || s === 2 || s === 4;   // the model, the prompt and the gate
    var L = { ys: D.Connect(O.you, T, { id: 'ys', heads: 'end', variant: v('ys') }),
      tc: D.Connect(T, O.cmp, { id: 'tc', heads: 'end', variant: v('tc') }) };
    if (s === 0) L.ck = D.Connect(O.cmp, O.cost, { id: 'ck', heads: 'end', variant: v('ck') });
    if (s === 5) L.cl = D.Connect(O.cmp, O.log, { id: 'cl', heads: 'end', variant: v('cl') });
    if (front) {
      L.sm = D.Connect(T, O.model, { id: 'sm', heads: 'end', variant: v('sm') });
      L.pm = D.Connect(O.prompt, O.model, { id: 'pm', heads: 'end', variant: v('pm') });
      if (s < 4) L.mg = D.Connect(O.model, O.gate, { id: 'mg', heads: 'end', variant: v('mg') });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = D.Scales({ x: O.cmp.x, y: O.cmp.y, tilt: s === 3 && at(2) ? 1 : 0, left: s === 3 ? 'blue' : null, right: s === 3 && at(1) ? 'green' : null, highlight: hi.cmp }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.you });
    if (s === 0 && at(2)) ents += D.Coins({ x: O.cost.x, y: O.cost.y, stacks: [6, 6, 2], highlight: hi.cost, enter: now(2) });
    if (s === 5) ents += D.Ledger({ x: O.log.x, y: O.log.y, rows: 4, highlight: hi.log, enter: now(0) });
    ents += D.Table({ x: T.x, y: T.y, rows: rows, cols: 3, status: status, hl: s === 0 && now(1) ? 1 : (s === 4 && at(1) && b < 3 ? (now(2) ? 5 : [4, 5]) : null),
      highlight: hi.suite });
    if (front && s < 4) ents += D.Gate({ x: O.gate.x, y: O.gate.y, state: s === 2 && now(3) ? 'open' : 'closed', highlight: hi.gate });
    if (front) ents += D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.Docs({ x: O.prompt.x, y: O.prompt.y, highlight: hi.prompt, dim: s === 4 && b < 3 });
    var over = P({ x: O.you.x - 50, y: O.you.y + 20, text: 'you', tone: 'plain' }) +
      P({ x: T.x - 4, y: G.under(T) + 6, text: s >= 4 ? 'the suite: 23 tasks' : 'the suite: 15 tasks', tone: tone('suite') }) +
      P({ x: O.cmp.x + 90, y: O.cmp.y - 8, text: 'compare.py', tone: tone('cmp') });
    if (s === 0 && at(2)) over += P({ x: O.cost.x, y: G.under(O.cost) + 6, text: 'fail rate × cost', tone: tone('cost') });
    if (s === 5) over += P({ x: O.log.x + 6, y: G.under(O.log) + 4, text: 'FAILURES.md', tone: tone('log') });
    if (front) over += P({ x: O.model.x + 70, y: O.model.y + 14, text: 'the helper', tone: tone('model') }) +
      P({ x: O.prompt.x - 82, y: O.prompt.y + 8, text: 'router prompt', tone: tone('prompt') });
    if (front && s < 4) over += P({ x: O.gate.x + 72, y: O.gate.y - 12, text: 'gate 2, in code', tone: tone('gate') });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(LB(0), 'three open failures', 'violet', 0);
      if (at(1)) over += note(LB(1), NAME[0] + ': fails 1 time in 3', 'danger', 1);
      if (at(2)) over += note(RB(0), 'rank: fail rate × example cost', 'mint', 2);
      if (at(3)) over += note(RB(1), 'price it before you fix it', 'sand', 3);
      if (now(0)) go('ys', 'r', 'req');
      if (now(2)) { go('tc', 'd', 'msg'); go('ck', 'c', 'msg', { delay: 1000 }); }
    }
    if (s === 1) {
      over += note(LT(0), 'spec gap: a rule never written', 'violet', 0);
      if (at(1)) over += note(LT(1), '"Can I ...?" had no rule', 'sand', 1);
      if (at(2)) over += note(RT(0), 'invented id: a written rule, broken', 'danger', 2);
      if (at(3)) over += note(RT(1), 'generalization failure: can need code', 'mint', 3);
      if (now(1)) { go('sm', 'q', 'req'); go('pm', 'p', 'msg'); }
      if (now(2)) go('mg', 'x', 'poison');
    }
    if (s === 2) {
      over += note(LT(0), 'assertions · code checks · judges', 'violet', 0);
      if (at(1)) over += note(LT(1), 'a judge: 100 labels, weekly upkeep', 'danger', 1);
      if (at(2)) over += note(RT(0), 'gate 2 already catches the bad id', 'mint', 2);
      if (at(3)) over += note(RT(1), 'one repair: one extra local call', 'sand', 3);
      if (now(2)) go('mg', 'x', 'poison');
      if (now(3)) { go('mg', 'b', 'back', { back: true }); go('mg', 'o', 'msg', { delay: 1100 }); }
    }
    if (s === 3) {
      over += note(LB(0), 'one change per run, vs a baseline', 'violet', 0);
      if (at(1)) over += note(LB(1), '80% → 87% can hide a break', 'sand', 1);
      if (at(2)) over += note(RB(0), 'FIXED · BROKE, task by task', 'mint', 2);
      if (at(3)) over += note(RB(1), 'read the flips before the score', 'mint', 3);
      if (now(0)) { go('ys', 'r', 'req'); go('tc', 'd', 'msg', { delay: 1000 }); }
      if (now(2)) go('tc', 'd', 'msg');
    }
    if (s === 4) {
      over += note(LT(0), 'a fixed failure stays as a task', 'violet', 0);
      if (at(1)) over += note(LT(1), '8 new tasks from real traces', 'mint', 1);
      if (at(2)) over += note(RT(0), 'cutoff-9pm fails at once', 'danger', 2);
      if (at(3)) over += note(RT(1), 'no eval messages in the prompt', 'sand', 3);
      if (now(0) || now(1)) go('ys', 'r', 'req');
      if (now(2)) go('sm', 'q', 'req');
    }
    if (s === 5) {
      over += note(LB(0), 'symptom · cause · fix · guard', 'violet', 0);
      if (at(1)) over += note(LB(1), 'guard: late-fee, 3 trials', 'mint', 1);
      if (at(2)) over += note(RB(0), '80% on 15 → 91% on 23', 'sand', 2);
      if (at(3)) over += note(RB(1), 'say both task counts', 'mint', 3);
      if (now(0)) { go('tc', 'd', 'msg'); go('cl', 'e', 'msg', { delay: 1000 }); }
      if (now(1) || now(2)) go('cl', 'e', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The capstone fix loop on an isometric floor. You run the eval suite, a results table. The compare script, a balance, prices what fails with coins and later logs each fix in a ledger. In front, the router prompt feeds the model, and gate 2 in code checks each reply and sends it back once to repair.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var first = s === 0 && b < 2 ? ['Not decided', 'warn'] : ['By cost', 'good'];
    var kind = s === 0 ? ['Not named', 'warn'] : (s === 1 && b < 3 ? ['Being named', 'warn'] : ['Gap and broken rule', 'good']);
    var held = s < 3 ? ['Not checked', 'warn'] : (s === 3 ? (b < 2 ? ['Not checked', 'warn'] : ['Flips read', 'good']) : (s === 4 ? ['In the suite', 'good'] : ['Logged', 'good']));
    return [['Which failure first?', first[0], first[1]], ['What kind is it?', kind[0], kind[1]], ['Did the fix hold?', held[0], held[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w13d6', title: 'Fix what evals found', level: 'Intermediate',
    legend: [['you', '#f3b47f'], ['suite', '#9fd28f'], ['request', '#efb041', 1], ['bad reply', '#e98b8b']],
    viewBox: [-552, -180, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.135, "beats": [{"t": 0.5, "d": 4.731, "text": "Three failures are still open: late-fee, max-payment and bitcoin."}, {"t": 5.981, "d": 5.079, "text": "late-fee refuses one time in three, because the answer cites an invented id."}, {"t": 11.811, "d": 4.475, "text": "compare.py ranks them by fail rate times an example cost per tag."}, {"t": 17.036, "d": 4.8, "text": "So a rare but costly failure can rank first. Price every failure before you fix it."}], "rule": ["warn", "Rule", "Price every failure before you fix it."]}, {"dur": 22.429, "beats": [{"t": 0.5, "d": 5.193, "text": "A spec gap is a rule you meant but never wrote down. You fix it in the prompt."}, {"t": 6.443, "d": 4.253, "text": "No rule told the router that a question about what the rules allow is policy."}, {"t": 11.447, "d": 4.635, "text": "The invented id breaks a written rule: use only ids you were given."}, {"t": 16.831, "d": 4.297, "text": "A broken rule is a generalization failure. It can need code."}], "rule": ["insight", "Key idea", "A missing rule goes in the prompt. A broken rule can need code."]}, {"dur": 21.582, "beats": [{"t": 0.5, "d": 5.204, "text": "The check ladder goes cheapest first: assertions, then code checks, then LLM judges."}, {"t": 6.454, "d": 3.444, "text": "A judge needs 100 labeled examples and weekly upkeep."}, {"t": 10.648, "d": 3.69, "text": "Code already catches the invented id, and it refuses safely."}, {"t": 15.088, "d": 5.194, "text": "So the fix is one repair attempt in code: one extra local call, only when the check fails."}], "rule": ["tip", "Tip", "Assertions first, then code checks, then judges."]}, {"dur": 18.848, "beats": [{"t": 0.5, "d": 2.826, "text": "Change one thing per run, against a baseline."}, {"t": 4.076, "d": 5.415, "text": "A rise from 80% to 87% can hide two fixes and one new break."}, {"t": 10.242, "d": 4.572, "text": "compare.py lists each flip: FIXED or BROKE, with its passes out of three."}, {"t": 15.564, "d": 1.985, "text": "So read the flips before the score."}], "rule": ["warn", "Rule", "Change one thing per run, and read the flips before the score."]}, {"dur": 21.061, "beats": [{"t": 0.5, "d": 3.246, "text": "Each fixed failure joins the suite as a regression task."}, {"t": 4.496, "d": 4.068, "text": "Eight new tasks come from real traces, so the score dips."}, {"t": 9.314, "d": 5.377, "text": "Their job is to find new failures. cutoff-9pm failed at once."}, {"t": 15.441, "d": 4.32, "text": "Never paste eval messages into the prompt. Keep a held-out set."}], "rule": ["warn", "Watch out", "Never use eval messages as prompt examples."]}, {"dur": 25.215, "beats": [{"t": 0.5, "d": 4.899, "text": "Each FAILURES.md entry has a symptom, a cause, a fix and a guard."}, {"t": 6.149, "d": 5.646, "text": "For the invented id, the guard is late-fee with three trials on every change."}, {"t": 12.545, "d": 6.806, "text": "Give every number its size: 80% on 15 tasks, then 91% on 23."}, {"t": 20.101, "d": 3.814, "text": "That sentence goes into your README and your interview answers."}], "rule": ["tip", "Tip", "Say the task count with every score."]}]} };
  window.LESSON_STAGE = keep;
})();
