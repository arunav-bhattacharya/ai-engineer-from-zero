/* w07d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d3 · Building a test set: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The test set (a table) is the hub, on the stage centre line (x = 0). Fail notes -(U, 10 cells)-> Test set and
   You -(V, 14)-> Test set mirror the holdout (V, 10) and the bot (U, 14) on the right.
   Facts reach you from the docs -(U, 10)-> You, and synthetic drafts from a model -(V, 6)-> You (step 4).
   Test set -(U, 14)-> Bot runs the cases; in step 6 a linter gate sits halfway on that line (7 cells), and the holdout
   table sits on the V line past the test set: Test set -(V, 10)-> Holdout. In step 1 a form at that spot shows one case.
   Notes stand in two rows over the stage: a pair at x ± 260, an odd one centred over the hub or on the side with
   fewer objects (step 6: below the hub, clear of the holdout). Each step is a run of beats (content/w07d3.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    log: G.ledger(-140, -98), set: G.table(0, -28, 6, 3), you: G.person(-196, 70), docs: G.docs(-336, 0),
    model: G.model(-280, 112), hold: G.table(140, -98, 3, 3), form: G.form(140, -98), bot: G.person(196, 70), gate: G.gate(98, 21)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var T = function (r, c) { return { x: 260 * c, y: -158 + 28 * r }; };   // c = -1, 0, 1
  var STEPS = [
    { t: 'One case, one line', short: 'Sources', sec: 0 },
    { t: 'Real failures first', short: 'Twins', sec: 1 },
    { t: 'A twin flips the answer', short: 'Synthetic', sec: 2 },
    { t: 'Synthetic drafts, reviewed', short: 'Error bars', sec: 3 },
    { t: 'Error bars on 20 cases', short: 'Holdout', sec: 4 },
    { t: 'A holdout and a linter', short: '', sec: 5 }
  ];
  var NB = [3, 3, 4, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[[], ['ls'], []], [['ls'], [], ['dy', 'ys']], [[], ['sb'], ['sb'], []], [[], ['my'], ['ys']], [['sb'], [], []], [['sh'], [], ['sg']]];
  var HI = [[['log'], ['set'], ['form']], [['log'], ['set'], ['docs', 'you']], [['set'], ['bot'], ['bot'], ['set']], [['model'], ['model'], ['you']],
    [['set'], ['set'], []], [['hold'], ['hold'], ['gate']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var hasSet = s > 0 || at(1), hasForm = s === 0 && at(2), hasDocs = s >= 1, hasModel = s === 3, hasBot = (s === 2 && at(1)) || s >= 4;
    var hasHold = s === 5, hasGate = s === 5 && at(2);
    var L = {};
    if (hasSet) L.ls = D.Connect(O.log, O.set, { id: 'ls', variant: v('ls') });
    if (hasDocs) L.dy = D.Connect(O.docs, O.you, { id: 'dy', variant: v('dy') });
    if (hasModel) L.my = D.Connect(O.model, O.you, { id: 'my', variant: v('my') });
    if (hasSet) L.ys = D.Connect(O.you, O.set, { id: 'ys', variant: v('ys') });
    if (hasGate) {
      L.sg = D.Connect(O.set, O.gate, { id: 'sg', variant: v('sg') });
      L.gb = D.Connect(O.gate, O.bot, { id: 'gb', variant: 'dashed' });
    } else if (hasBot) L.sb = D.Connect(O.set, O.bot, { id: 'sb', variant: v('sb') });
    if (hasHold) L.sh = D.Connect(O.set, O.hold, { id: 'sh', variant: v('sh') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the test set: row 0 is the 9 pm case; lit rows are golden (step 2) or the twin pair (step 3)
    var hl = s === 0 ? 0 : s === 1 && at(1) ? [0, 1] : s === 2 && at(1) ? [0, 1] : null;
    var status = s === 2 && at(3) ? ['ok', 'bad', 'ok', 'bad', 'ok', 'ok'] : s === 5 ? ['ok', 'ok', 'ok', 'ok', 'ok', 'bad'] : null;
    var ents =
      D.Ledger({ x: O.log.x, y: O.log.y, rows: 12, highlight: hi.log }) +
      (hasDocs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 5, highlight: hi.docs, enter: s === 1 && now(0) }) : '') +
      (hasModel ? D.Model({ x: O.model.x, y: O.model.y, mat: 'orange', highlight: hi.model, glow: hi.model, enter: now(0) }) : '') +
      (hasSet ? D.Table({ x: O.set.x, y: O.set.y, rows: 6, cols: 3, hl: hl, status: status, highlight: hi.set, enter: s === 0 && now(1) }) : '') +
      (hasForm ? D.Form({ x: O.form.x, y: O.form.y, title: 'cutoff-9pm', rows: [{ label: 'question' }, { label: 'facts', mark: 'ok' }, { label: 'sources', mark: 'ok' }], highlight: hi.form, enter: now(2) }) : '') +
      (hasHold ? D.Table({ x: O.hold.x, y: O.hold.y, rows: 3, cols: 3, highlight: hi.hold, enter: now(0) }) : '') +
      (hasGate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate, enter: now(2) }) : '') +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'right', highlight: hi.you }) +
      (hasBot ? D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'left', highlight: hi.bot, enter: s === 2 && now(1) }) : '');
    // name pills
    var pill = function (o, text, key) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[key] ? 'mint' : 'plain' }); };
    var over = pill(O.log, 'fail notes', 'log') + pill(O.you, 'You', 'you');
    if (hasSet) over += pill(O.set, s === 4 ? 'testset.jsonl: 20 cases' : 'testset.jsonl', 'set');
    if (hasDocs) over += pill(O.docs, 'Acme docs', 'docs');
    if (hasModel) over += pill(O.model, 'Model drafts', 'model');
    if (hasForm) over += pill(O.form, 'one case', 'form');
    if (hasHold) over += pill(O.hold, 'holdout.jsonl', 'hold');
    if (hasBot) over += pill(O.bot, 'Bill-pay bot', 'bot');
    if (hasGate) over += P({ x: O.gate.x, y: G.under(O.gate), text: 'linter', tone: 'mint' });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += note(T(0, -1), '9 pm question: missed the on-time rule', 'danger', 0);
      if (at(2)) over += note(T(0, 1), 'facts and sources, never a full answer', 'mint', 2);
      if (now(1)) go('ls', 'c', 'mine');
    }
    if (s === 1) {
      over += note(T(0, 0), '1 fail notes · 2 tickets · 3 common questions · 4 synthetic', 'sand', 0);
      if (at(1)) over += note(T(1, -1), 'a golden case fails: the release waits', 'danger', 1);
      if (at(2)) over += note(T(1, 1), 'you copy each fact from the docs', 'mint', 2);
      if (now(0)) go('ls', 'c', 'mine');
      if (now(2)) { go('dy', 'f', 'msg', { duration: 1100 }); go('ys', 'c2', 'mine', { duration: 1100, delay: 1100 }); }
    }
    if (s === 2) {
      over += note(T(0, -1), 'typos · two questions in one · pushy input', 'violet', 0);
      if (at(1)) over += S({ x: 275, y: -64, text: '9 pm: it posts the next business day.', from: 'bot', verdict: 'right', tail: 'bl', max: 190, enter: now(1) });
      if (at(2)) over += S({ x: 275, y: -4, text: '7 pm: it posts the next business day.', from: 'bot', verdict: 'wrong', tail: 'bl', max: 190, enter: now(2) });
      if (at(3)) over += note(T(0, 1), 'a twin changes one detail, and the answer flips', 'mint', 3);
      if (now(1)) go('sb', 'q', 'req');
      if (now(2)) go('sb', 'q2', 'req');
    }
    if (s === 3) {
      over += note(T(0, -1), 'dimensions: topic × style', 'sand', 0);
      if (at(1)) over += note(T(0, 1), '3 topics × 3 styles = 9 tuples', 'violet', 1);
      if (at(2)) over += note(T(1, 1), 'expected facts: from you, never the model', 'danger', 2);
      if (now(1)) { go('my', 'd', 'req', { duration: 1000 }); go('my', 'd2', 'req', { duration: 1000, delay: 500 }); go('my', 'd3', 'req', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('ys', 'c', 'mine');
    }
    if (s === 4) {
      over += note(T(0, -1), 'start with 20 to 50 cases', 'sand', 0);
      if (at(1)) over += note(T(0, 1), '16 of 20 = 80%, give or take 18 points', 'danger', 1);
      if (at(2)) over += note(T(1, 1), '4 × the cases, ½ the margin · 400 cases: ± 4 points', 'mint', 2);
      if (now(0)) { go('sb', 'q', 'req', { duration: 1000 }); go('sb', 'q2', 'req', { duration: 1000, delay: 500 }); }
    }
    if (s === 5) {
      over += note(T(0, -1), 'a fifth of the cases, rarely read', 'sand', 0);
      if (at(1)) over += note(T(0, 1), 'main set 95% · holdout 70%: the fixes overfit', 'danger', 1);
      if (at(2)) over += note({ x: 0, y: 156 }, 'each fact checked against its source', 'mint', 2);
      if (now(0)) go('sh', 'c', 'mine');
      if (now(2)) go('sg', 'c2', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A test set on an isometric floor. Fail notes and your own facts from the docs fill a table of test cases. The table feeds a bill-pay bot. A model drafts extra questions that you review, a holdout table sits apart, and a linter gate checks the set before the bot runs.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var count = s === 0 ? (b < 1 ? ['None yet', 'warn'] : ['1 case, from a fail', 'warn']) : s === 1 ? ['5 cases, from real fails', 'warn']
      : s === 2 ? ['9 cases, edge cases too', 'good'] : s === 3 ? ['12 cases, 2 synthetic', 'good'] : s === 4 ? ['20 cases', 'good'] : ['16 main, 4 holdout', 'good'];
    var check = s === 0 ? (b < 2 ? ['Not written yet', 'warn'] : ['Facts and sources', 'good']) : s === 2 ? (b < 2 ? ['Facts and sources', 'good'] : b < 3 ? ['Same answer twice', 'bad'] : ['The twin catches it', 'good'])
      : s === 5 && b >= 2 ? ['Facts match sources', 'good'] : ['Facts from the docs', 'good'];
    var trust = s < 4 ? ['Not measured yet', 'warn'] : s === 4 ? (b < 1 ? ['Not measured yet', 'warn'] : b < 2 ? ['16 of 20, ± 18 points', 'bad'] : ['400 cases: ± 4 points', 'good'])
      : b < 1 ? ['Holdout set aside', 'warn'] : b < 2 ? ['A gap: fixes overfit', 'bad'] : ['Linted, with a holdout', 'good'];
    return [['How many cases?', count[0], count[1]], ['What does a case check?', check[0], check[1]], ['Can you trust the score?', trust[0], trust[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w07d3', title: 'Building a test set', level: 'Intermediate',
    legend: [['test case', '#b79ce6'], ['fact from the docs', '#efb041', 1], ['question or draft', '#f3b47f']],
    viewBox: [-440, -177, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.112, "beats": [{"t": 0.5, "d": 7.576, "text": "In Lesson 55: Error analysis, error analysis found a fail: the 9 pm question got the cutoff, but missed the on-time rule."}, {"t": 8.826, "d": 5.234, "text": "That note becomes a test case: one line in testset.jsonl that runs on every change."}, {"t": 14.809, "d": 5.003, "text": "A case holds the question, its type, the facts that it must include, its sources and tags."}], "rule": ["insight", "Key idea", "Write the facts that a right answer needs. Many wordings then pass."]}, {"dur": 19.394, "beats": [{"t": 0.5, "d": 5.633, "text": "Good cases come from real use: your fail notes first, then bug reports and support tickets."}, {"t": 6.883, "d": 6.15, "text": "Common questions from the logs become golden cases. A failing golden question blocks a release."}, {"t": 13.782, "d": 4.312, "text": "You copy each expected fact from the docs yourself, with the source that it comes from."}], "rule": ["tip", "Tip", "If a case fails on every run, suspect the case before the bot."]}, {"dur": 34.848, "beats": [{"t": 0.5, "d": 6.735, "text": "Real users send typos, two questions at once and pushy input. Add those edge cases on purpose."}, {"t": 7.985, "d": 8.019, "text": "Ask the bot about a 9 pm payment on the due date. It says that the payment posts the next business day. Right."}, {"t": 16.754, "d": 8.869, "text": "Now its twin: the same payment at 7 pm. The bot gives the same answer. Wrong, because 7 pm is on time."}, {"t": 26.373, "d": 7.175, "text": "A twin case changes one detail, so that the right answer flips. A bot that answers the same to both cannot pass."}], "rule": ["insight", "Key idea", "Balance answerable and unanswerable cases."]}, {"dur": 24.002, "beats": [{"t": 0.5, "d": 7.187, "text": "When real questions run out, a model drafts more. First, pick dimensions, such as topic and style."}, {"t": 8.437, "d": 6.694, "text": "3 topics times 3 styles give 9 tuples. The model turns each tuple into a question."}, {"t": 15.881, "d": 6.821, "text": "You read every draft, and delete the ones that no customer sends. The expected facts come from you and the docs."}], "rule": ["warn", "Rule", "Write the expected facts yourself. Never let a model write them."]}, {"dur": 22.089, "beats": [{"t": 0.5, "d": 4.839, "text": "Start with 20 to 50 cases. Then grow the set from real failures."}, {"t": 6.089, "d": 7.943, "text": "But 16 of 20 is 80%, give or take 18 points. On 20 cases, 80% and 90% look the same."}, {"t": 14.782, "d": 6.007, "text": "Four times the cases only halve the margin. 400 cases give about 4 points either way."}], "rule": ["warn", "Watch out", "Report the margin of error with every score."]}, {"dur": 20.713, "beats": [{"t": 0.5, "d": 5.153, "text": "Move about a fifth of the cases into a holdout set. Run it before a release."}, {"t": 6.403, "d": 4.983, "text": "A big gap between the two pass rates means that your fixes fit only the cases that you studied."}, {"t": 12.136, "d": 7.278, "text": "A linter checks each fact against its source before the bot runs. In Lesson 57: Code checks, code checks score every answer."}], "rule": ["next", "Next", "Lesson 57: Code checks scores every answer with code checks."]}]} };
  window.LESSON_STAGE = keep;
})();
