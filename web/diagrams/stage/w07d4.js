/* w07d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d4 · Code checks: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One zigzag chain: Bot -(U, 14 cells)-> checks.py -(V, 10)-> Scorecard -(U, 10)-> Rates per check (a table).
   The chunks that search sent reach the checks on the V line from below: Chunks -(V, 8)-> checks.py.
   In step 6 a guardrail gate sits halfway (7 cells) on the Bot -> checks line, and a customer stands on the V line
   from the gate: Gate -(V, 9)-> Customer. The chain is centred on the stage (x = -56). The kinds of rule are a column of
   pills on the right (x -56 + 260), the notes of that step stand in its mirror column (x -56 - 260). The bot's bubble
   stands top left: a note mirrors it top right, and the others stand as a pair in the bottom row (x -56 ± 260).
   Step 1's one note mirrors the chunks' name.
   Each step is a run of beats (content/w07d4.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    bot: G.person(-308, -70), gate: G.gate(-210, -21), app: G.app(-112, 28), docs: G.docs(-224, 84),
    form: G.form(28, -42), tab: G.table(168, 28, 6, 4), cust: G.person(-84, -84)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var C = -56, COL = C + 260, BUB = { x: -262, y: -152 };
  var T = function (r, c) { return { x: C + 260 * c, y: -158 + 28 * r }; };   // c = -1, 0, 1
  var LOWP = function (c) { return { x: C + 260 * c, y: 156 }; }, TRB = { x: 2 * C - BUB.x, y: -158 };   // TRB: the bubble's mirror
  var DOCM = { x: 2 * C + 224, y: 156 };   // step 1's one note: the mirror of the chunks' name, too wide for the top row
  var STEPS = [
    { t: 'Code first', short: 'What code checks', sec: 0 },
    { t: 'What code can check', short: 'One rule', sec: 1 },
    { t: 'One check, one rule', short: 'Numbers', sec: 2 },
    { t: 'Guard the numbers', short: 'Reference', sec: 3 },
    { t: 'Reference scores mislead', short: 'Guardrail', sec: 4 },
    { t: 'A check becomes a gate', short: '', sec: 5 }
  ];
  var NB = [3, 3, 4, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[[], ['ba', 'da'], []], [[], ['ba'], []], [['af'], [], ['ft'], []], [['ba'], ['ba'], []], [[], ['ba'], []], [['bg'], ['ga'], []]];
  var HI = [[['docs'], ['app'], []], [['app'], ['app'], []], [['form'], ['form'], ['tab'], ['app']], [['app'], ['app'], ['app']], [['form'], ['form'], []],
    [['gate'], ['app'], ['gate']]];
  var KINDS = [['format: valid JSON', 'sand'], ['must cite: real chunks', 'sand'], ['right source', 'sand'], ['must include: $30', 'sand'],
    ['must not include: card numbers', 'danger'], ['behavior: refuses, stays short', 'sand']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var hasForm = s > 0 || at(1), hasTab = s >= 3 || (s === 2 && at(2)), hasDocs = s <= 1, hasGate = s === 5;
    var L = {};
    if (hasGate) {
      L.bg = D.Connect(O.bot, O.gate, { id: 'bg', variant: v('bg') });
      L.ga = D.Connect(O.gate, O.app, { id: 'ga', variant: v('ga') });
      L.gc = D.Connect(O.gate, O.cust, { id: 'gc', variant: 'dashed' });
    } else L.ba = D.Connect(O.bot, O.app, { id: 'ba', variant: v('ba') });
    if (hasDocs) L.da = D.Connect(O.docs, O.app, { id: 'da', variant: v('da') });
    if (hasForm) L.af = D.Connect(O.app, O.form, { id: 'af', variant: v('af') });
    if (hasTab) L.ft = D.Connect(O.form, O.tab, { id: 'ft', variant: v('ft') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the scorecard: one row per check, with a tick or a cross
    var rows = s === 0 ? [{ label: 'cites', mark: 'bad' }, { label: 'facts' }, { label: 'card' }]
      : s === 5 ? [{ label: 'cites', mark: 'ok' }, { label: 'facts', mark: 'ok' }, { label: 'card', mark: 'bad' }]
      : [{ label: 'cites', mark: 'ok' }, { label: 'facts', mark: s === 1 ? null : 'bad' }, { label: 'card', mark: 'ok' }];
    var status = s === 5 ? ['ok', 'ok', 'ok', 'bad', 'ok', 'ok'] : ['ok', 'bad', 'ok', 'ok', 'ok', 'ok'];
    var ents =
      (hasDocs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 4, highlight: hi.docs }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (hasForm ? D.Form({ x: O.form.x, y: O.form.y, title: 'scorecard', rows: rows, highlight: hi.form, enter: s === 0 && now(1) }) : '') +
      (hasTab ? D.Table({ x: O.tab.x, y: O.tab.y, rows: 6, cols: 4, status: status, hl: s === 2 && at(2) ? 1 : null, highlight: hi.tab, enter: s === 2 && now(2) }) : '') +
      (hasGate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate, enter: now(0) }) : '') +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right' }) +
      (hasGate ? D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', enter: now(0) }) : '');
    // name pills
    var pill = function (o, text, key, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || (hi[key] ? 'mint' : 'plain') }); };
    var over = pill(O.bot, 'Bill-pay bot', 'bot') + pill(O.app, 'checks.py', 'app');
    if (hasDocs) over += pill(O.docs, 'chunks sent: 4', 'docs');
    if (hasForm) over += pill(O.form, 'one case', 'form');
    if (hasTab) over += pill(O.tab, 'rate per check', 'tab');
    if (hasGate) over += pill(O.gate, 'guardrail', 'gate', 'danger') + pill(O.cust, 'Customer', 'cust');
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var col = function (items, k) {
      var out = '';
      items.forEach(function (t, i) { out += P({ x: COL, y: -150 + i * 30, text: t[0], tone: t[1] }); });
      return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + out + '</g>';
    };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += S({ x: BUB.x, y: BUB.y, text: 'The late fee is $30 [5].', from: 'bot', tail: 'bl', max: 190, enter: now(0) });
      if (at(1)) over += note(DOCM, 'a code check: free, and the same verdict every run', 'mint', 1);
      if (at(2)) over += col([['1 · code checks', 'mint'], ['2 · an LLM judge', 'violet'], ['root · a human', 'sand']], 2);
      if (now(1)) { go('ba', 'a', 'req', { duration: 1200 }); go('da', 'c', 'msg', { duration: 1200 }); go('af', 'r', 'mine', { duration: 1000, delay: 1200 }); }
    }
    if (s === 1) {
      over += note(T(0, -1), 'your failure groups from error analysis', 'sand', 0);
      if (at(1)) over += col(KINDS, 1);
      if (at(2)) over += note(T(1, -1), 'agents: check the end state, such as a payment row', 'violet', 2);
      if (now(1)) go('ba', 'a', 'req');
    }
    if (s === 2) {
      over += note(T(0, -1), "includes_facts: missing ['$30']", 'danger', 0);
      if (at(1)) over += note(T(0, 1), 'pass-all: one failed check fails the case', 'sand', 1);
      if (at(3)) over += note(LOWP(0), 'test_checks.py: a good output · a bad one · a tricky one', 'mint', 3);
      if (now(0)) go('af', 'r', 'mine');
      if (now(2)) go('ft', 'r', 'mine');
    }
    if (s === 3) {
      over += S({ x: BUB.x, y: BUB.y, text: 'The late fee is $30 [1].', from: 'bot', verdict: 'right', tail: 'bl', max: 190 });
      over += note(TRB, "'$3' in answer: True, a false match", 'danger', 0);
      if (at(1)) over += note(LOWP(-1), '(?<!\\d)\\$3(?!\\d): no match, as it must be', 'mint', 1);
      if (at(2)) over += note(LOWP(1), 'known variants: 2 days|two days', 'violet', 2);
      if (now(0)) go('ba', 'a', 'req');
    }
    if (s === 4) {
      over += note(LOWP(-1), 'reference: "The late fee is $30."', 'sand', 0);
      if (at(1)) {
        over += S({ x: BUB.x, y: BUB.y, text: 'The late fee is $300.', from: 'bot', verdict: 'wrong', tail: 'bl', max: 190, enter: now(1) });
        over += col([['wrong $300: ROUGE-1 0.80', 'danger'], ['right, new words: ROUGE-1 0.12', 'mint']], 1);
      }
      if (at(2)) over += note(LOWP(1), 'facts: a code check · meaning: a judge', 'mint', 2);
      if (now(1)) go('ba', 'a', 'req');
    }
    if (s === 5) {
      over += S({ x: BUB.x, y: BUB.y, text: 'Your card 4111 1111 1111 1111 is fine.', from: 'bot', verdict: 'wrong', tail: 'bl', max: 200, enter: now(0) });
      over += note(TRB, 'guardrail: inline, before the customer sees it', 'violet', 0);
      if (at(1)) over += note(LOWP(-1), 'evaluator: after the reply, in a batch', 'sand', 1);
      if (at(2)) over += note(LOWP(1), 'a leaked card number fails the build, at any rate', 'danger', 2);
      if (now(0)) go('bg', 'p', 'poison');
      if (now(1)) go('ga', 'p2', 'poison');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Code checks on an isometric floor. A bill-pay bot answer goes into checks.py, with the chunks that search sent. The checks fill a scorecard for one case, and a table keeps a pass rate per check. In the last step a guardrail gate stands between the bot and a customer.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var test = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : ['Cites block 5 of 4', 'bad']) : s === 1 ? (b < 1 ? ['One rule so far', 'warn'] : ['Six kinds of rule', 'good'])
      : s === 2 ? ['One rule per check', 'good'] : s === 3 ? (b < 1 ? ['$3 inside $30', 'bad'] : ['Guarded numbers', 'good'])
      : s === 4 ? (b < 1 ? ['Closeness to a reference', 'warn'] : b < 2 ? ['$300 scores 0.80', 'bad'] : ['Facts by code', 'good']) : ['No card number', 'good'];
    var trust = s <= 1 ? ['Code states its rule', 'good'] : s === 2 ? (b < 3 ? ['Only with tests', 'warn'] : ['Tested: good, bad, tricky', 'good'])
      : s === 3 ? (b < 1 ? ['No: a false match', 'bad'] : ['Yes, with a guard', 'good']) : s === 4 ? (b < 2 ? ['Overlap misleads', 'bad'] : ['A signal, not a verdict', 'warn'])
      : ['Yes, versioned rules', 'good'];
    var when = s < 5 ? ['After the answer', 'good'] : b < 1 ? ['Before the customer sees it', 'warn'] : b < 2 ? ['Inline and in a batch', 'good'] : ['A hard gate in the build', 'good'];
    return [['What does the check test?', test[0], test[1]], ['Can you trust it?', trust[0], trust[1]], ['When does it run?', when[0], when[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w07d4', title: 'Code checks', level: 'Intermediate',
    legend: [['answer', '#f3b47f'], ['chunk', '#efb041', 1], ['check result', '#b79ce6'], ['leak', '#e8584a', 1]],
    viewBox: [-496, -188, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.496, "beats": [{"t": 0.5, "d": 6.051, "text": "The bot answers and cites block [5]. But search sent only four chunks."}, {"t": 7.301, "d": 7.241, "text": "A few lines of plain code catch it: a code check. It costs nothing, and it gives the same verdict every time."}, {"t": 15.292, "d": 4.904, "text": "Code goes first and a judge second, with a human at the root of both."}], "rule": ["insight", "Key idea", "Code first, judge second, with a human at the root of both."]}, {"dur": 18.924, "beats": [{"t": 0.5, "d": 5.209, "text": "Look at your failure groups from Lesson 55: Error analysis. Many of them are plain rules."}, {"t": 6.459, "d": 6.655, "text": "Code can check the format, the citations, the right source, facts that must appear, data that must not appear, and refusals."}, {"t": 13.864, "d": 3.76, "text": "For agents, check the end state, such as a payment row that exists."}], "rule": ["tip", "Tip", "For agents, check the end state, not the order of tool calls."]}, {"dur": 24.937, "beats": [{"t": 0.5, "d": 5.835, "text": "Each check is one small function with one rule. It returns pass or fail, and a reason."}, {"t": 7.085, "d": 6.233, "text": "A case passes only if every check passes. An average of the checks hides a drop in one rule."}, {"t": 14.068, "d": 3.833, "text": "So report a rate per check too, and you see which rule moved."}, {"t": 18.651, "d": 4.986, "text": "A check is code, so it gets its own unit tests: a good output, a bad one and a tricky one."}], "rule": ["warn", "Watch out", "A buggy check reports wrong verdicts with full confidence."]}, {"dur": 21.68, "beats": [{"t": 0.5, "d": 6.27, "text": "Text matching has traps. The fact $3 sits inside $30."}, {"t": 7.52, "d": 4.845, "text": "A lookaround guard says: no digit just before, and no digit just after."}, {"t": 13.115, "d": 7.265, "text": "When a check fails a good answer, fix the check. Allow known variants, such as 2 days or two days."}], "rule": ["insight", "Key idea", "A check that fails a good answer is a wrong check."]}, {"dur": 21.551, "beats": [{"t": 0.5, "d": 5.159, "text": "Some cases have a reference answer, and a score says how close the answer of the bot is."}, {"t": 6.409, "d": 7.078, "text": "A right answer in new words gets 0.12 on ROUGE-1. The wrong $300 gets 0.80."}, {"t": 14.237, "d": 6.013, "text": "So treat these scores as signals. Guard facts with code checks, and leave meaning to a judge."}], "rule": ["warn", "Watch out", "Word overlap and embeddings miss flipped facts."]}, {"dur": 22.894, "beats": [{"t": 0.5, "d": 7.703, "text": "The same check can run inline, before the customer sees the reply. Then the check works as a guardrail."}, {"t": 8.953, "d": 3.797, "text": "After the reply, in a batch, the same check is an evaluator."}, {"t": 13.5, "d": 8.094, "text": "A leaked card number fails the build at any rate. In Lesson 58: LLM as judge, an LLM judge takes the rules that need judgment."}], "rule": ["next", "Next", "Lesson 58: LLM as judge adds an LLM judge for rules that need judgment."]}]} };
  window.LESSON_STAGE = keep;
})();
