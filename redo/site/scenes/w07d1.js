/* w07d1 · Why gut feel fails: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The bot is the hub, on the stage centre line (x = -56): You -(-V, 10 cells)-> Bot. The test set feeds it along U: Set -(U, 10)-> Bot.
   The bot writes down the -V line to a scorecard or a log: Bot -(-V, 8)-> Form | Ledger; in the last step the log
   feeds a reader along -U: Ledger -(-U, 8)-> Lens. A second test set (or the dice) sits on the U line below: Side -(-U, 8)-> Bot.
   Each step is a run of beats (content/w07d1.tour.json): scene(step, beat) draws the moment a beat is spoken.
   Speech is a Say bubble, stacked as one chat column on the right (x -56 + 300); the notes of the chat steps stand in
   the mirror column (x -56 - 300). The other steps carry their notes in two rows over the stage, a pair at x -56 ± 260
   and an odd note centred over the bot. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var SET = { x: -196, y: -84 }, SIDE = { x: 56, y: 42 };
  var O = {
    you: G.person(84, -84), bot: G.person(-56, -14), form: G.form(-168, 42), log: G.ledger(-168, 42),
    judge: G.scales(168, -14), lens: G.lens(-280, -14), dice: G.dice(SIDE.x, SIDE.y)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var C = -56, CHAT = C + 300, CL = C - 300;
  var T = function (r, c) { return { x: C + 260 * c, y: -152 + 28 * r }; };   // c = -1, 0, 1
  var CTOP = { x: CL, y: -152 }, CLOW = function (r) { return { x: CL, y: 120 + 32 * r }; };   // the chat steps' note column
  var STEPS = [
    { t: 'Three good answers prove only three answers', short: 'Trials', sec: 0 },
    { t: 'One question, four trials, two numbers', short: 'Test set', sec: 1 },
    { t: 'An eval runs a fixed test set', short: 'Two kinds', sec: 2 },
    { t: 'A low score can be a plan', short: 'Write early', sec: 3 },
    { t: 'Checks first, judges later', short: 'Read', sec: 4 },
    { t: 'Read the outputs before you score them', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['yb'], ['yb'], [], []], [['yb'], ['yb'], [], []], [[], ['sb'], ['bf'], []], [['cb'], ['sb'], ['cb', 'sb']], [['sb'], ['bf'], []], [['sb'], ['bf'], ['ll']]];
  var HI = [[['you'], ['bot'], ['set'], ['set']], [['dice'], ['bot'], [], []], [['set'], ['bot'], ['form'], []], [['side'], ['set'], ['side', 'set']],
    [['set'], ['form'], ['judge']], [['set', 'dice'], ['log'], ['lens']]];
  var OK7 = ['ok', 'ok', 'bad', 'ok', 'ok', 'bad', 'ok', 'ok', 'bad', 'ok'];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    // the test set on the U line: its size changes with the step
    var rows = s === 3 ? 8 : s === 4 ? 5 : 10, setOn = s >= 2 || (s === 0 && at(2));
    var oSet = G.table(SET.x, SET.y, rows, 3), oSide = G.table(SIDE.x, SIDE.y, 4, 2);
    var hasForm = (s === 2 && at(2)) || s === 4, hasLog = s === 5 && at(1), hasSide = s === 3, hasDice = s === 1 || s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { yb: D.Connect(O.you, O.bot, { id: 'yb', heads: 'both', variant: v('yb') }) };
    if (setOn) L.sb = D.Connect(oSet, O.bot, { id: 'sb', variant: s === 0 ? 'off' : v('sb') });
    if (hasForm) L.bf = D.Connect(O.bot, O.form, { id: 'bf', variant: v('bf') });
    if (hasLog) L.bf = D.Connect(O.bot, O.log, { id: 'bf', variant: v('bf') });
    if (hasSide) L.cb = D.Connect(oSide, O.bot, { id: 'cb', variant: v('cb') });
    if (s === 5 && at(2)) L.ll = D.Connect(O.log, O.lens, { id: 'll', variant: v('ll') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var status = s === 2 && at(2) ? OK7 : s === 3 ? [0, 0, 0, 0, 0, 0, 0, 0].map(function () { return 'ok'; }) : null;
    var ents =
      (setOn ? D.Table({ x: SET.x, y: SET.y, rows: rows, cols: 3, status: status, hl: s === 4 && at(1) ? [] : null, highlight: hi.set, dim: s === 0, enter: s === 0 && now(2) }) : '') +
      (s === 4 && at(2) ? D.Scales({ x: O.judge.x, y: O.judge.y, tilt: 0, highlight: hi.judge, dim: true, enter: now(2) }) : '') +
      (s === 5 && at(2) ? D.Lens({ x: O.lens.x, y: O.lens.y, highlight: hi.lens, enter: now(2) }) : '') +
      (hasForm ? (s === 4
        ? D.Form({ x: O.form.x, y: O.form.y, title: 'Checks', rows: [{ label: 'cites', mark: at(1) ? 'ok' : null }, { label: 'refuses', mark: at(1) ? 'ok' : null }, { label: 'no card', mark: at(1) ? 'bad' : null }], highlight: hi.form })
        : D.Form({ x: O.form.x, y: O.form.y, rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }], highlight: hi.form, enter: now(2) })) : '') +
      (hasLog ? D.Ledger({ x: O.log.x, y: O.log.y, rows: 12, highlight: hi.log, enter: now(1) }) : '') +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      (hasSide ? D.Table({ x: SIDE.x, y: SIDE.y, rows: 4, cols: 2, status: ['ok', 'bad', 'ok', 'bad'], hl: now(2) ? 0 : null, highlight: hi.side }) : '') +
      (hasDice ? D.Dice({ x: SIDE.x, y: SIDE.y, value: s === 1 ? 4 : 3, highlight: hi.dice }) : '') +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'left', highlight: hi.you });
    // name pills
    var setName = s === 0 ? 'Real questions: hundreds' : s === 2 ? 'Test set' : s === 3 ? 'Regression set: 8 of 8' : s === 4 ? 'Tasks: 20 to 50' : '10 questions';
    var pill = function (o, text, key) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[key] ? 'mint' : 'plain' }); };
    var over = pill(O.you, 'You', 'you') + pill(O.bot, 'Bill-pay bot', 'bot');
    if (setOn) over += pill(oSet, setName, 'set');
    if (hasForm) over += pill(O.form, s === 4 ? 'Promise checks' : 'Code check', 'form');
    if (hasLog) over += pill(O.log, 'outputs.jsonl', 'log');
    if (hasSide) over += pill(oSide, 'Capability set: 2 of 4', 'side');
    if (hasDice) over += pill(O.dice, s === 1 ? '4 trials' : '3 runs each', 'dice');
    if (s === 4 && at(2)) over += P({ x: O.judge.x, y: G.under(O.judge), text: 'LLM judge: later', tone: 'sand' });
    if (s === 5 && at(2)) over += P({ x: O.lens.x, y: G.under(O.lens, 24), text: 'You read', tone: 'mint' });
    var pk = '', anims = [];
    var say = function (y, text, from, vd, k, max) { return S({ x: CHAT, y: y, text: text, from: from, verdict: vd, tail: 'bl', max: max || 230, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(-162, 'When does AutoPay run?', 'person', null, 0) + say(-128, 'How much is the late fee?', 'person', null, 0) + say(-94, 'Can I pay with my other credit card?', 'person', null, 0);
      if (at(1)) over += note(CTOP, '3 answers look fine: ship it', 'mint', 1);
      if (at(3)) over += note(CLOW(1), 'the earlier questions never ran again', 'danger', 3);
      if (now(0)) go('yb', 'q', 'req');
      if (now(1)) go('yb', 'a', 'back', { back: true });
    }
    if (s === 1) {
      over += say(-158, 'Can I cancel a payment that says Processing?', 'person', null, 0, 190);
      if (at(1)) {
        over += say(-110, 'No. It cannot be changed.', 'bot', 'right', 1) + say(-78, 'No, Processing cannot change.', 'bot', 'right', 1) +
          say(-46, 'Yes. Cancel it in Activity.', 'bot', 'wrong', 1) + say(-14, 'No. It cannot be changed.', 'bot', 'right', 1);
      }
      if (at(2)) over += note(CLOW(0), 'pass@3: 98% (at least one right)', 'mint', 2);
      if (at(3)) over += note(CLOW(1), 'pass^3: 42% (all three right)', 'danger', 3);
      if (now(0)) go('yb', 'q', 'req');
      if (now(1)) { go('yb', 'a', 'back', { back: true, duration: 900 }); go('yb', 'a2', 'back', { back: true, duration: 900, delay: 900 }); }
    }
    if (s === 2) {
      if (at(2)) over += note(T(0, -1), '7 of 10 cases pass (an example)', 'sand', 2);
      if (at(3)) over += note(T(0, 1), '70% can be normal: the eval tests something real', 'mint', 3);
      if (now(1)) { go('sb', 'c', 'mine', { duration: 1000 }); go('sb', 'c2', 'mine', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('bf', 's', 'msg');
    }
    if (s === 3) {
      if (at(0)) over += note(T(0, -1), 'starts low on purpose: a hill to climb', 'sand', 0);
      if (at(1)) over += note(T(0, 1), 'stays near 100%: a drop is the bad news', 'mint', 1);
      if (at(2)) over += note(T(1, 0), 'at 100%: it joins the regression suite', 'violet', 2);
      if (now(0)) go('cb', 'c', 'mine');
      if (now(1)) go('sb', 'r', 'mine');
      if (now(2)) { go('cb', 'm', 'mine', { duration: 1100 }); go('sb', 'm2', 'mine', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 4) {
      over += note(T(0, -1), 'a task: a real question + the expected outcome', 'violet', 0);
      if (at(1)) over += note(T(0, 1), 'it cites · it refuses · no card numbers', 'mint', 1);
      if (at(2)) over += note(T(1, 0), 'a judge only after error analysis', 'sand', 2);
      if (now(0)) go('sb', 'c', 'mine');
      if (now(1)) go('bf', 's', 'msg');
    }
    if (s === 5) {
      if (at(1)) over += note(T(0, -1), '30 outputs, one line each', 'sand', 1);
      if (at(2)) over += note(T(0, 1), 'read each answer next to its chunks', 'mint', 2);
      if (now(0)) { go('sb', 'c', 'mine', { duration: 1000 }); go('sb', 'c2', 'mine', { duration: 1000, delay: 1000 }); }
      if (now(1)) { go('bf', 'o', 'msg', { duration: 1000 }); go('bf', 'o2', 'msg', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('ll', 'r', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Evals on an isometric floor. You ask the bill-pay bot questions. From step 3, a test set feeds the bot, and the bot writes to a scorecard or a log. In step 4, a second test set holds the hard cases. In the last step, you read the saved outputs.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var tried = s === 0 ? (b < 2 ? ['3, picked by you', 'warn'] : ['3 of hundreds', 'bad']) : s === 1 ? ['1 question, 4 trials', 'warn']
      : s === 2 ? ['A fixed test set', 'good'] : s === 3 ? ['Hard cases and old cases', 'good'] : s === 4 ? ['Tasks, written early', 'good'] : ['10 messy questions, 3 runs', 'good'];
    var rate = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : ['It feels right', 'bad']) : s === 1 ? (b < 1 ? ['Nothing yet', 'warn'] : b < 2 ? ['3 of 4 trials', 'warn'] : b < 3 ? ['pass@3: 98%', 'warn'] : ['pass^3: 42%', 'bad'])
      : s === 2 ? (b < 2 ? ['Not scored yet', 'warn'] : ['7 of 10 cases', 'good']) : s === 3 ? ['Hard 2 of 4, old 8 of 8', 'good']
      : s === 4 ? (b < 1 ? ['Not scored yet', 'warn'] : ['2 of 3 rules hold', 'warn']) : ['Not scored: read first', 'warn'];
    var again = s <= 1 ? ['No: nothing saved', 'bad'] : s === 5 ? (b < 1 ? ['Not yet', 'warn'] : ['Yes: 30 saved outputs', 'good']) : ['Yes: same cases, same checks', 'good'];
    return [['Which questions were tried?', tried[0], tried[1]], ['How often is it right?', rate[0], rate[1]], ['Can you compare next week?', again[0], again[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w07d1', title: 'Why gut feel fails', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['test case', '#b79ce6'], ['score or output', '#efb041', 1]],
    viewBox: [-496, -194, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
