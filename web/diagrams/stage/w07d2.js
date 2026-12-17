/* w07d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d2 · Error analysis: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One zigzag chain: Log -(U, 14 cells)-> Lens -(V, 10)-> Labels table -(U, 10)-> Trays (the groups).
   You stand on the V line below the lens: Lens -(-V, 10)-> You, so each trace reaches you through the lens.
   In step 4 a funnel sits halfway (7 cells) on the Log -> Lens line (it picks the traces to read); in step 3 a card sits on the
   U line past the trays: Trays -(U, 10)-> Card (the one leaked card number).
   The chain from the log to the card is centred on the stage (x = 0). The tally of groups is a column of pills on the
   right (x 300); the notes of those steps stand in its mirror column (x -300). The other steps put a pair of notes at
   x ± 260 in the top row, an odd one on the side with fewer objects. Each step is a run of beats (content/w07d2.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    log: G.ledger(-308, -84), lens: G.lens(-112, 14), you: G.person(-252, 84), tab: G.table(28, -56, 6, 3),
    trays: G.trays(168, 14), card: G.card(308, 84), funnel: G.funnel(-210, -35)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var T = function (r, c) { return { x: 260 * c, y: -158 + 28 * r }; };   // c = -1, 0, 1
  var TALLY = 300, TL = function (i) { return { x: -TALLY, y: -150 + 30 * i }; };   // the tally's mirror column
  var LONE = { x: 308, y: -150 };   // step 2's one note: the mirror of the log, level with the bot's bubble
  var STEPS = [
    { t: 'Read before you measure', short: 'One note', sec: 0 },
    { t: 'One note per trace', short: 'Groups', sec: 1 },
    { t: 'Group the notes, then count', short: 'Harm', sec: 2 },
    { t: 'Weigh harm as well as count', short: 'How many', sec: 3 },
    { t: 'Enough traces, picked well', short: 'Who', sec: 4 },
    { t: 'You own the labels', short: '', sec: 5 }
  ];
  var NB = [4, 4, 3, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[[], [], ['ll'], ['ll']], [['ll', 'ly'], ['lt'], ['lt'], []], [['tg'], [], []], [[], ['gc'], ['gc']], [['ll'], ['ll'], []], [['ly'], ['lt'], []]];
  var HI = [[['log'], ['log'], ['lens'], []], [['lens'], ['tab'], ['you'], ['tab']], [['tab'], ['trays'], ['trays']], [['trays'], ['card'], ['card']],
    [['funnel'], ['funnel'], []], [['you'], ['you'], ['you']]];
  var TALLIES = [['5 · wrong chunk retrieved', '38%'], ['4 · missed a second chunk', '69%'], ['2 · answered out of scope', '85%'], ['1 · no citation', '92%'], ['1 · leaked card number', '100%']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var hasTab = s >= 1 && !(s === 1 && b < 1), hasTrays = s >= 2, hasCard = s === 3 && at(1), hasFunnel = s === 4;
    var L = {};
    if (hasFunnel) {
      L.lf = D.Connect(O.log, O.funnel, { id: 'lf', variant: v('ll') });
      L.ll = D.Connect(O.funnel, O.lens, { id: 'll', variant: v('ll') });
    } else L.ll = D.Connect(O.log, O.lens, { id: 'll', variant: s === 0 && b < 2 ? 'off' : v('ll') });
    L.ly = D.Connect(O.lens, O.you, { id: 'ly', variant: s === 0 && b < 2 ? 'off' : v('ly') });
    if (hasTab) L.lt = D.Connect(O.lens, O.tab, { id: 'lt', variant: v('lt') });
    if (hasTrays) L.tg = D.Connect(O.tab, O.trays, { id: 'tg', variant: v('tg') });
    if (hasCard) L.gc = D.Connect(O.trays, O.card, { id: 'gc', variant: v('gc') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the labels table: one row per trace, the last column green (pass) or red (fail)
    var status = s === 1 ? ['bad'] : ['bad', 'ok', 'bad', 'ok', 'ok', 'bad'];
    var bins = [{ n: 4, hit: s === 3 || (s === 2 && at(2)) }, { n: 4, hit: s === 3 && now(0) }, { n: 2 }, { n: 1 }, { n: 1, hit: s === 3 && at(1) }, { n: 0 }];
    var ents =
      D.Ledger({ x: O.log.x, y: O.log.y, rows: 12, highlight: hi.log }) +
      (hasFunnel ? D.Funnel({ x: O.funnel.x, y: O.funnel.y, in: 7, out: at(1) ? 3 : 2, highlight: hi.funnel, enter: now(0) }) : '') +
      (hasTab ? D.Table({ x: O.tab.x, y: O.tab.y, rows: 6, cols: 3, status: status, hl: s === 1 ? 0 : null, highlight: hi.tab, enter: s === 1 && now(1) }) : '') +
      D.Lens({ x: O.lens.x, y: O.lens.y, highlight: hi.lens }) +
      (hasTrays ? D.Trays({ x: O.trays.x, y: O.trays.y, bins: bins, highlight: hi.trays, enter: s === 2 && now(0) }) : '') +
      (hasCard ? D.Card({ x: O.card.x, y: O.card.y, mat: 'orange', highlight: hi.card, enter: now(1) }) : '') +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'right', highlight: hi.you });
    // name pills
    var pill = function (o, text, key, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: hi[key] ? 'mint' : 'plain' }); };
    var over = pill(O.log, s === 2 || s === 3 ? 'outputs: 40 traces' : s === 4 ? 'outputs: 30' : 'outputs.jsonl: 30', 'log') + pill(O.you, 'You', 'you') + pill(O.lens, 'You read', 'lens', 24);
    if (hasTab) over += pill(O.tab, 'labels.csv', 'tab');
    if (hasTrays) over += pill(O.trays, 'Failure groups', 'trays');
    if (hasCard) over += P({ x: O.card.x, y: G.under(O.card), text: 'Leaked card number', tone: hi.card ? 'danger' : 'plain' });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var tally = function (k, lit) {
      var out = '';
      TALLIES.forEach(function (t, i) {
        var tone = lit === 'leak' && i === 4 ? 'danger' : lit && i < 2 ? 'mint' : 'sand';
        out += P({ x: TALLY, y: -150 + i * 30, text: t[0], tone: tone });
      });
      return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + out + '</g>';
    };
    if (s === 0) {
      if (at(1)) over += note(T(0, -1), 'helpfulness: 1 to 5?', 'sand', 1);
      if (at(3)) over += note(T(0, 1), 'one team: date questions failed 66%', 'danger', 3);
      if (now(2)) { go('ll', 't', 'msg', { duration: 1000 }); go('ly', 't2', 'msg', { duration: 1000, delay: 1000 }); }
    }
    if (s === 1) {
      over += S({ x: -222, y: -152, text: 'AutoPay runs on your due date.', from: 'bot', verdict: 'wrong', tail: 'bl', max: 200, enter: now(0) });
      if (at(2)) over += S({ x: -112, y: 142, text: 'said due date; the doc says 2 days before', from: 'person', tail: 'tl', max: 210, enter: now(2) });
      if (at(3)) over += note(LONE, 'only the first failure', 'mint', 3);
      if (now(0)) { go('ll', 't', 'msg', { duration: 1000 }); go('ly', 't2', 'msg', { duration: 1000, delay: 1000 }); }
      if (now(1)) go('lt', 'f', 'mine');
      if (now(2)) go('lt', 'n', 'mine');
    }
    if (s === 2) {
      over += note(TL(0), '13 fail notes', 'sand', 0);
      if (at(1)) over += note(TL(1), 'a good name hints at the fix', 'mint', 1);
      if (at(2)) over += tally(2, false);
      if (now(0)) { go('tg', 'n', 'mine', { duration: 1000 }); go('tg', 'n2', 'mine', { duration: 1000, delay: 1000 }); }
    }
    if (s === 3) {
      over += tally(-1, at(1) ? 'leak' : true);
      over += note(TL(0), 'top 2 groups: 9 of 13 fails (69%)', 'mint', 0);
      if (at(2)) over += note(TL(1), 'rare but harmful: a must-pass check', 'danger', 2);
      if (now(1)) go('gc', 'p', 'poison');
    }
    if (s === 4) {
      over += P({ x: O.funnel.x, y: G.under(O.funnel), text: 'Pick traces', tone: hi.funnel ? 'mint' : 'plain' });
      over += note(T(0, -1), 'at least 30 at random', 'sand', 0);
      if (at(1)) over += note(T(0, 1), '+ the longest · + the slowest', 'violet', 1);
      if (at(2)) over += note(T(1, 1), 'no new failure types: saturation', 'mint', 2);
      if (now(0)) { go('lf', 'r', 'msg', { duration: 900 }); go('ll', 'r2', 'msg', { duration: 900, delay: 900 }); }
      if (now(1)) { go('lf', 'x', 'msg', { duration: 900 }); go('ll', 'x2', 'msg', { duration: 900, delay: 900 }); }
    }
    if (s === 5) {
      over += note(T(0, -1), 'the final call on each label: you', 'mint', 0);
      if (at(1)) over += note(T(0, 1), 'p pass · f fail · c chunks · q quit · 12 of 30', 'violet', 1);
      if (at(2)) over += note(T(1, 1), 'never to a model: the first look · the taxonomy', 'danger', 2);
      if (now(0)) go('ly', 't', 'msg');
      if (now(1)) go('lt', 'l', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Error analysis on an isometric floor. Saved bot outputs pass through a lens to you. Your labels go to a table, the fail notes go into a rack of groups, and a column on the right counts each group. A card stands for one leaked card number.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var read = s === 0 ? (b < 2 ? ['None yet', 'warn'] : ['5 of 30 answers', 'warn']) : s === 1 ? ['10 of 30 answers', 'warn']
      : s <= 3 ? ['40 traces', 'good'] : s === 4 ? (b < 1 ? ['30 at random', 'good'] : ['Random and outliers', 'good']) : ['Every saved answer', 'good'];
    var most = s <= 1 ? ['Unknown yet', 'warn'] : s === 2 ? (b < 2 ? ['13 fail notes, not sorted', 'warn'] : ['Wrong chunk: 5 of 13', 'warn'])
      : s === 3 ? ['Retrieval: 9 of 13', 'warn'] : ['Retrieval: 9 of 13', 'good'];
    var fix = s <= 1 ? ['Not known yet', 'warn'] : s === 2 ? (b < 2 ? ['Not known yet', 'warn'] : ['The biggest group', 'good'])
      : s === 3 ? (b < 2 ? ['Search first', 'good'] : ['Search, plus a card check', 'good']) : ['Search, plus a card check', 'good'];
    return [['How much did you read?', read[0], read[1]], ['What fails most?', most[0], most[1]], ['What do you fix first?', fix[0], fix[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w07d2', title: 'Error analysis', level: 'Intermediate',
    legend: [['trace', '#efb041', 1], ['label or note', '#b79ce6'], ['leak', '#e8584a', 1]],
    viewBox: [-440, -188, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 28.204, "beats": [{"t": 0.5, "d": 5.786, "text": "In Lesson 54: Why gut feel fails, the bot saved 30 answers to a log, each one next to its chunks."}, {"t": 7.036, "d": 5.355, "text": "A teammate asks for a score. The easy move is a helpfulness score from 1 to 5."}, {"t": 13.141, "d": 5.479, "text": "But a metric that you pick first measures what is easy to name. So you read first."}, {"t": 19.369, "d": 7.534, "text": "One team read its traces and found that date questions failed 66% of the time. No helpfulness score points at dates."}], "rule": ["warn", "The trap", "A metric picked first measures what is easy to name."]}, {"dur": 21.972, "beats": [{"t": 0.5, "d": 4.729, "text": "Take one trace. The bot said that AutoPay runs on the due date."}, {"t": 5.979, "d": 3.437, "text": "Mark it pass or fail. This one is a fail."}, {"t": 10.167, "d": 3.051, "text": "Then write the first thing that went wrong, in your own words."}, {"t": 13.968, "d": 6.704, "text": "Note only the first failure. A wrong answer built on a wrong chunk gets one note, about the chunk."}], "rule": ["tip", "Rule", "Note only the first failure. The rest often follow from it."]}, {"dur": 17.951, "beats": [{"t": 0.5, "d": 6.391, "text": "After 40 traces, you have 13 fail notes. Read them together, and sort them into groups."}, {"t": 7.641, "d": 4.77, "text": "Give each group a name that hints at the fix, such as wrong chunk retrieved."}, {"t": 13.161, "d": 3.49, "text": "Then count each group, and sort from biggest to smallest."}], "rule": ["insight", "Key idea", "A good group name hints at the fix."]}, {"dur": 19.923, "beats": [{"t": 0.5, "d": 7.038, "text": "The top two groups hold 9 of 13 fails. Both are retrieval problems, so the first fix belongs in search."}, {"t": 8.288, "d": 4.593, "text": "One answer repeated a card number back. That group has only one trace."}, {"t": 13.631, "d": 4.992, "text": "But a leak is serious. It gets a must-pass check in Lesson 57: Code checks, whatever its count."}], "rule": ["warn", "Rule", "Weigh harm as well as count. A rare leak still gets a check."]}, {"dur": 18.279, "beats": [{"t": 0.5, "d": 4.694, "text": "Pick the traces to read through a filter. Start with at least 30 at random."}, {"t": 5.944, "d": 3.833, "text": "Then add outliers, such as the longest and the slowest answers."}, {"t": 10.527, "d": 6.452, "text": "Stop when new traces show no new failure types. That point is called theoretical saturation."}], "rule": ["insight", "Key idea", "Always keep some random traces in each batch."]}, {"dur": 22.459, "beats": [{"t": 0.5, "d": 5.831, "text": "The person who knows what a right answer looks like owns the labels. For this bot, that is you."}, {"t": 7.081, "d": 6.333, "text": "A small viewer helps. It hides the chunks until you ask, takes one-key labels and shows a counter."}, {"t": 14.164, "d": 6.995, "text": "Never give the first look or the taxonomy to a model. In Lesson 56: Building a test set, these failures become test cases."}], "rule": ["next", "Next", "Lesson 56: Building a test set turns these failures into test cases."]}]} };
  window.LESSON_STAGE = keep;
})();
