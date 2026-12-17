/* w07d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d5 · LLM as judge: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One zigzag chain: Bot -(U, 11 cells)-> LLM judge -(V, 10)-> Verdict (a form) -(U, 10)-> Judge vs your labels (a table).
   The chunks reach the judge on the V line from below: Chunks -(V, 6)-> judge. You stand on the U line from the
   table (7 cells) and send your labels into it. In step 5 the judge becomes a pair of scales: the pairwise judge.
   Notes are pills on free cells; the column on the right lists rules, rates and biases.
   Each step is a run of beats (content/w07d5.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    bot: G.person(-336, -56), judge: G.model(-182, 21), scal: G.scales(-182, 21), docs: G.docs(-266, 63),
    form: G.form(-42, -49), tab: G.table(98, 21, 6, 3), you: G.person(196, 70)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var TOP = { x: 0, y: -158 }, TOP2 = { x: 0, y: -126 }, LOW = { x: 0, y: 156 }, COL = 330, BUB = { x: -290, y: -152 }, BUB2 = { x: -70, y: -152 };
  var STEPS = [
    { t: 'When code is not enough', short: 'Critique', sec: 0 },
    { t: 'Critique, then verdict', short: 'Calibrate', sec: 1 },
    { t: 'Calibrate against your labels', short: 'Correct', sec: 2 },
    { t: 'Correct the fail rate', short: 'Pairwise', sec: 3 },
    { t: 'Pairwise: which is better?', short: 'Biases', sec: 4 },
    { t: 'Biases to watch', short: '', sec: 5 }
  ];
  var NB = [3, 3, 4, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[[], ['bj', 'dj'], []], [['jf'], ['jf'], []], [['yt'], ['ft'], ['ft'], []], [['ft'], [], ['ft']], [['bj'], ['bj'], []], [['bj'], ['bj', 'jf'], []]];
  var HI = [[['bot'], ['judge'], []], [['form'], ['form'], []], [['you'], ['tab'], ['tab'], []], [['tab'], [], ['tab']], [['judge'], ['judge'], ['form']],
    [['judge'], ['judge'], ['form']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var pair = s === 4, J = pair ? O.scal : O.judge;
    var hasJudge = s > 0 || at(1), hasForm = s >= 1, hasTab = s >= 2, hasYou = s === 2 || s === 3;
    var L = {};
    if (hasJudge) {
      L.bj = D.Connect(O.bot, J, { id: 'bj', variant: v('bj') });
      L.dj = D.Connect(O.docs, J, { id: 'dj', variant: v('dj') });
    }
    if (hasForm) L.jf = D.Connect(J, O.form, { id: 'jf', variant: v('jf') });
    if (hasTab) L.ft = D.Connect(O.form, O.tab, { id: 'ft', variant: v('ft') });
    if (hasYou) L.yt = D.Connect(O.you, O.tab, { id: 'yt', variant: v('yt') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the verdict form: a critique, then one verdict (in step 5: one winner per order)
    var rows = pair ? [{ label: 'A, then B', mark: 'ok' }, { label: 'B, then A', mark: at(1) ? 'ok' : null }]
      : [{ label: 'critique' }, { label: 'verdict', mark: s === 1 ? (at(1) ? 'bad' : null) : s === 5 ? 'ok' : 'bad' }];
    var status = s === 2 ? ['ok', 'ok', 'bad', 'ok', 'ok', 'ok'] : s === 3 ? ['ok', 'bad', 'ok', 'bad', 'ok', 'bad'] : ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'];
    var tilt = pair ? (at(2) ? 0 : 1) : 0;
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: 4, highlight: hi.docs }) +
      (hasJudge ? (pair ? D.Scales({ x: J.x, y: J.y, tilt: tilt, left: 'orange', right: 'blue', highlight: hi.judge, enter: now(0) })
        : D.Model({ x: J.x, y: J.y, mat: 'purple', highlight: hi.judge, enter: s === 0 && now(1) })) : '') +
      (hasForm ? D.Form({ x: O.form.x, y: O.form.y, title: pair ? 'winner' : 'verdict', rows: rows, highlight: hi.form, enter: s === 1 && now(0) }) : '') +
      (hasTab ? D.Table({ x: O.tab.x, y: O.tab.y, rows: 6, cols: 3, status: status, highlight: hi.tab, enter: s === 2 && now(0) }) : '') +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      (hasYou ? D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'left', highlight: hi.you, enter: s === 2 && now(0) }) : '');
    // name pills
    var pill = function (o, text, key, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || (hi[key] ? 'mint' : 'plain') }); };
    var over = pill(O.bot, 'Bill-pay bot', 'bot') + pill(O.docs, 'chunks', 'docs');
    if (hasJudge) over += pill(J, pair ? 'pairwise judge' : 'LLM judge', 'judge', 'violet');
    if (hasForm) over += pill(O.form, pair ? 'winner per order' : 'verdict', 'form');
    if (hasTab) over += pill(O.tab, pair ? 'win rate per version' : 'judge vs your labels', 'tab');
    if (hasYou) over += pill(O.you, 'You: the labels', 'you');
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var col = function (items, k, from) {
      var out = '';
      items.forEach(function (t, i) { out += P({ x: COL, y: -150 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
      return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + out + '</g>';
    };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += S({ x: BUB.x, y: BUB.y, text: 'AutoPay runs the business day before.', from: 'bot', tail: 'bl', max: 190, enter: now(0) });
      over += note(TOP2, 'the chunk says "Friday" · a regex sees no match', 'danger', 0);
      if (at(1)) over += note(LOW, 'an LLM judge: a second model call, one rule', 'violet', 1);
      if (at(2)) over += col([['judge 1 · grounded in the chunks', 'violet'], ['judge 2 · answered the question', 'violet'], ['judge 3 · kept every condition', 'violet'],
        ['no judge for "overall quality"', 'danger']], 2);
      if (now(1)) { go('bj', 'a', 'req', { duration: 1200 }); go('dj', 'c', 'msg', { duration: 1200 }); }
    }
    if (s === 1) {
      over += S({ x: BUB.x, y: BUB.y, text: 'The late fee is $30 [1]. It doubles after 60 days.', from: 'bot', verdict: at(1) ? 'wrong' : null, tail: 'bl', max: 200 });
      over += note(TOP2, '1 · a short critique   2 · one verdict: pass or fail', 'sand', 0);
      if (at(1)) over += col([['critique: no chunk says', 'danger'], ['"doubles after 60 days"', 'danger']], 1);
      if (at(2)) over += note(LOW, 'pass or fail, never 1 to 5 · sub-checks: 4 of 5 facts', 'mint', 2);
      if (now(0)) go('jf', 'v', 'mine');
      if (now(1)) go('jf', 'v2', 'mine');
    }
    if (s === 2) {
      over += note(TOP, 'your labels first, then the verdicts', 'sand', 0);
      if (at(1)) over += col([['TPR: 19 of 20 real fails caught, 95%', 'mint']], 1);
      if (at(2)) over += col([['TNR: 15 of 20 passes kept, 75%', 'mint']], 2, 1);
      if (at(3)) over += note(LOW, 'tune on dev · measure once on test', 'violet', 3);
      if (now(0)) go('yt', 'l', 'back');
      if (now(1) || now(2)) go('ft', 'v', 'mine');
    }
    if (s === 3) {
      over += note(TOP, 'the judge fails 22 of 100', 'sand', 0);
      over += col([['18 real fails caught', 'mint'], ['4 good answers failed by mistake', 'danger']], 0);
      if (at(1)) over += note(TOP2, '(0.22 + 0.95 - 1) / (0.90 + 0.95 - 1) = 20%', 'violet', 1);
      if (at(2)) over += note(LOW, '1,000 answers: 18 real flags and 49 false alarms', 'danger', 2);
      if (now(0) || now(2)) go('ft', 'v', 'mine');
    }
    if (s === 4) {
      over += S({ x: BUB.x, y: BUB.y, text: 'A: There is a fee if you pay late.', from: 'bot', tail: 'bl', max: 190, enter: now(0) });
      over += S({ x: BUB2.x, y: BUB2.y, text: 'B: The late fee is $30 [1].', from: 'bot', tail: 'bl', max: 190, enter: now(0) });
      over += col([['order 1: A, then B · B wins', 'mint']], 0);
      if (at(1)) over += col([['order 2: B, then A · B wins', 'mint']], 1, 1);
      if (at(2)) {
        over += col([['each wins once: a tie', 'sand']], 2, 2);
        over += note(LOW, 'win rate = wins + half of the ties', 'violet', 2);
      }
      if (now(0)) go('bj', 'a', 'req');
      if (now(1)) go('bj', 'a2', 'req');
    }
    if (s === 5) {
      over += col([['position: the first answer wins', 'danger'], ['length: the padded answer wins', 'danger'], ['self-preference: its own style', 'danger'],
        ['leniency: a vague answer passes', 'danger']], 0);
      if (at(1)) over += S({ x: BUB.x, y: BUB.y, text: 'There is a fee if you pay late.', from: 'bot', tail: 'bl', max: 190, enter: now(1) });
      if (at(2)) over += note(LOW, 'fail examples include a vague answer · "Unknown" is allowed', 'mint', 2);
      if (now(0)) go('bj', 'a', 'req');
      if (now(1)) { go('bj', 'a2', 'req'); go('jf', 'v', 'mine', { delay: 1300 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An LLM judge on an isometric floor. A bill-pay bot answer and the chunks from search go to a judge model. The judge fills a verdict form with a critique and a pass or fail. A table compares the verdicts with the labels that you wrote. In step 5 the judge becomes a pair of scales that compares two answers.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var what = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : ['One rule: grounding', 'good']) : s === 1 ? ['Grounding, with a critique', 'good']
      : s === 4 ? ['Which answer is better', 'good'] : ['Grounding', 'good'];
    var trust = s <= 1 ? ['Not measured yet', 'warn'] : s === 2 ? (b < 1 ? ['Not measured yet', 'warn'] : b < 3 ? ['TPR 95%, TNR 75%', 'warn'] : ['Test file: once, at the end', 'good'])
      : s === 3 ? ['TPR 90%, TNR 95%', 'good'] : s === 4 ? (b < 1 ? ['Order can sway it', 'warn'] : ['Both orders asked', 'good']) : ['Watch four biases', 'warn'];
    var fails = s < 3 ? ['Count after calibration', 'warn'] : s === 3 ? (b < 1 ? ['22 of 100, says the judge', 'warn'] : b < 2 ? ['20 of 100, corrected', 'good'] : ['18 of 67 flags are real', 'bad'])
      : s === 4 ? ['A win rate instead', 'good'] : (b < 1 ? ['Biases tilt the count', 'warn'] : b < 2 ? ['A vague answer passes', 'bad'] : ['Vague answers now fail', 'good']);
    return [['What does the judge grade?', what[0], what[1]], ['Can you trust it?', trust[0], trust[1]], ['How many real fails?', fails[0], fails[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w07d5', title: 'LLM as judge', level: 'Intermediate',
    legend: [['answer', '#f3b47f'], ['chunk', '#efb041', 1], ['verdict', '#b79ce6'], ['your label', '#9fd28f']],
    viewBox: [-419, -188, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.925, "beats": [{"t": 0.5, "d": 8.68, "text": "The bot says that AutoPay runs the business day before. The chunk says Friday. A regex cannot tell if both mean the same day."}, {"t": 9.93, "d": 7.373, "text": "So a second model reads the answer and the chunks, and it grades one rule. This is an LLM judge."}, {"t": 18.053, "d": 4.572, "text": "Write one judge per failure type. Never write one judge for overall quality."}], "rule": ["insight", "Key idea", "One judge per failure type, never one judge for overall quality."]}, {"dur": 22.139, "beats": [{"t": 0.5, "d": 6.003, "text": "The judge writes a short critique first. Then it gives one verdict: pass or fail."}, {"t": 7.253, "d": 7.045, "text": "This answer adds a claim: the fee doubles after 60 days. No chunk says that, so the verdict is fail."}, {"t": 15.048, "d": 5.791, "text": "Pass or fail beats a scale from 1 to 5. People and judges both hedge in the middle of a scale."}], "rule": ["tip", "Tip", "To track gradual progress, split the rule into binary sub-checks."]}, {"dur": 25.362, "beats": [{"t": 0.5, "d": 4.231, "text": "You label the same answers yourself, before you see the verdicts."}, {"t": 4.981, "d": 6.923, "text": "TPR is the share of your fails that the judge also failed. Here it catches 19 of 20."}, {"t": 12.154, "d": 6.538, "text": "TNR is the share of your passes that it also passed. Here it passes 15 of 20."}, {"t": 18.942, "d": 5.769, "text": "Tune the prompt on the dev file. Then measure once on the untouched test file."}], "silent": true, "rule": ["warn", "Watch out", "Raw agreement hides a judge that passes everything."]}, {"dur": 21.37, "beats": [{"t": 0.5, "d": 6.289, "text": "The judge fails 22 of 100 answers. But 4 of those are good answers that it failed by mistake."}, {"t": 7.539, "d": 6.101, "text": "You know its TPR and TNR, so a formula takes the 22% back to the true 20%."}, {"t": 14.39, "d": 5.68, "text": "Rare fails add a trap. In 1,000 answers, only 18 of its 67 flags are real."}], "rule": ["warn", "Watch out", "The formula works only when TPR + TNR is above 1."]}, {"dur": 21.925, "beats": [{"t": 0.5, "d": 6.303, "text": "Some rules have no clear pass. So the judge sees two answers and picks the better one."}, {"t": 7.553, "d": 5.71, "text": "Judges favour the answer that comes first. So it asks again, with the order swapped."}, {"t": 14.013, "d": 6.611, "text": "If each answer wins once, the result is a tie. You report a win rate, and a tie counts as half a win."}], "rule": ["tip", "Tip", "Bradley-Terry turns many pairs into one strength per version."]}, {"dur": 18.188, "beats": [{"t": 0.5, "d": 3.077, "text": "Judges have habits: position, length, self-preference and leniency."}, {"t": 3.827, "d": 6.538, "text": "A padded answer can win or lose: our judge never chose it. A vague answer can pass."}, {"t": 10.615, "d": 6.923, "text": "Put a vague answer in your fail examples, and let the judge say Unknown when it cannot tell."}], "silent": true, "rule": ["next", "Next", "Lesson 59: Evaluating RAG grades the two halves of RAG: search and the answer."]}]} };
  window.LESSON_STAGE = keep;
})();
