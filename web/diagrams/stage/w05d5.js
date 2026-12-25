/* w05d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d5 · Similarity search: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w05d5.tour.json). One chain: Customer -(U)-> Help bot -(V)-> one large place that changes -(U)-> Chat model.
   The place holds the scores of the chunks as bars (steps 1, 3 to 6) or the arrows on the meaning map (step 2 and the first
   beat of step 6). The numbers of step 3 and of the last beat of step 5 are the examples of the page. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var ASK = '#f3b47f', GOOD = '#89c082', BAD = '#e58f86', REST = '#a9c5e8';
  var FORM = {
    wide: { viewBox: [-266, -148, 492, 284], map: 48, max: 50, num: 42,
      O: { you: G.person(-222, -26), bot: G.app(-128, 21), llm: G.model(166, 28) }, place: [12, -49],
      at: { ask: [-160, -112, 150, 'bl'], bot: [-6, 82, 190, 'tl'], bars: [80, -106], map: [12, -116] } },
    phone: { viewBox: [-180, -208, 360, 376], map: 42, max: 35, num: 26,
      O: { you: G.person(-118, -147), bot: G.app(66, -55), llm: G.model(112, 104) }, place: [-70, 13],
      at: { ask: [10, -178, 190, 'bl'], bot: [96, -118, 130, 'bl'], bars: [-70, 104], map: [-70, -47] } }
  };
  var STEPS = ['Search is a sort', 'Compare only the direction', 'Read the sign', 'How many to keep', 'How weak is too weak', 'Count what an index misses', 'When to use it']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['bp'], ['pm']], [['bp'], ['bp'], ['bp']], [['bp'], ['bp'], ['pm']], [['pm'], ['pm'], ['pm']], [['ca', 'bp'], ['ca'], ['bp']], [['bp'], ['bp'], ['bp']], [['bp'], ['bp'], ['ca']]];
  var HI = [[['you'], ['place'], ['llm']], [[], [], []], [['place'], ['place'], ['place']], [['llm'], ['llm'], ['llm']], [['place'], ['bot'], ['place']], [[], ['place'], ['place']], [[], ['place'], ['bot']]];
  // the bars: [heights, how many are kept, the green one]
  var SORTED = [.96, .7, .56, .4, .3, .2], WEAK = [.3, .27, .24, .2, .17, .14];
  var BARS = [[[[.08, .08, .08, .08, .08, .08]], [[.4, .96, .2, .7, .3, .56], 6, 1], [SORTED, 3, 0]], null,
    [[[.74, .71, .54], 3, 0], [[.26, .29, .46], 3, 0], [[.46, .29, .26], 1]],
    [[SORTED, 1, 0], [SORTED, 6, 0], [SORTED, 3, 0]],
    [[WEAK, 3], [WEAK, 0], [[.85, .81, .74, .51, .49, .44], 3]],
    [null, [[.96, .85, .76, .68, .6], 4], [[.96, .85, .76, .68, .6], 4]], [null, [[.3, .28, .26], 0], [[.3, .28, .26], 0]]];
  var NAME = [['Six pages', 'Six scores', 'Sorted scores'], [], ['Similarity', 'Distance', 'Distance'], ['Sorted scores', 'Sorted scores', 'Sorted scores'], ['Scores', 'Scores', 'Six test questions'], [0, 'The true best 5', 'The true best 5'], [0, 'Three wrong pages', 'Three wrong pages']];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, X = F.place[0], Y = F.place[1], hi = {}, k = F.map / 50;
    HI[s][b].forEach(function (q) { hi[q] = true; });
    var at = function (q) { return b >= q; }, now = function (q) { return b === q; }, v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var bars = BARS[s] && BARS[s][b], num = s === 2, n = bars ? bars[0].length : 0, gap = num ? 4 : 2, mix = s === 2 && b === 2;
    var o = bars ? G.odds(X, Y, n, gap, 'U') : G.meaningMap(X, Y, F.map);
    var L = { ca: D.Connect(O.you, O.bot, { id: 'ca', heads: 'both', variant: v('ca') }), bp: D.Connect(O.bot, o, { id: 'bp', heads: 'both', variant: v('bp') }), pm: D.Connect(o, O.llm, { id: 'pm', variant: v('pm') }) };
    var links = Object.keys(L).map(function (q) { return L[q].svg; }).join('');

    var pins = [], arrows = [], pin = function (u, w, color, big, dim) { pins.push({ u: u * k, v: w * k, color: color, hi: big, dim: dim }); };
    if (s === 1) {   // the question, the right chunk and a long chunk that points away; in the last beat it has the same length
      pin(22, 22, ASK, true); pin(30.5, 5, GOOD, b !== 1); if (b === 1) pin(-12, 44, BAD, true); if (b === 2) pin(-8, 30, BAD, false);
      arrows = pins.map(function (p, i) { return i; });
    }
    if (s === 6 && b === 0) { pin(22, 22, ASK, true); pin(31, 8, GOOD, true); pin(-30, 20, REST, false, true); pin(-20, -26, REST, false, true); pin(30, -30, REST, false, true); }
    if (s === 5 && b === 0) {
      pin(0, 0, ASK, true);
      [[16, 14, 1], [22, -10, 1], [-12, 18, 1], [36, 8, 1], [-34, 34], [-38, 4], [-30, -28], [4, -38], [36, -32], [38, 38], [2, 42]].forEach(function (p) { pin(p[0], p[1], REST, false, !p[2]); });
    }
    var place = bars ? D.Odds({ x: X, y: Y, axis: 'U', gap: gap, max: num ? F.num : F.max, mat: mix ? 'orange' : s === 4 && b === 0 ? 'orange' : 'blue', pct: num, bars: bars[0].map(function (p) { return { label: '', p: p, t: num ? p.toFixed(2) : '' }; }), kept: bars[1], pick: bars[2], highlight: hi.place && !phone })
      : D.MeaningMap({ x: X, y: Y, s: F.map, points: pins, arrows: arrows, angle: s === 1 && b !== 1 ? [0, 1] : null });
    var ents = place + D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: mix ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: 'right', highlight: hi.you });
    var nm = function (q, text, on) { return P({ x: q.x, y: G.under(q), text: text, tone: on ? 'mint' : 'plain' }); };
    var over = nm(O.you, 'Customer', hi.you) + nm(O.bot, 'Help bot', hi.bot) + nm(O.llm, 'Chat model', hi.llm) +
      (bars ? P({ x: X, y: Y + 70, text: NAME[s][b], tone: hi.place ? 'mint' : 'plain' }) : P({ x: X, y: Y + F.map + 22, text: 'Meaning map', tone: 'plain' }));
    var pk = '', anims = [], spot = bars ? T.bars : T.map;
    var note = function (text, tone, q) { return '<g class="' + (now(q) ? 'ido-enter' : '') + '">' + P({ x: spot[0], y: spot[1], text: text, tone: tone }) + '</g>'; };
    var say = function (w, text, tone, q) { return S({ x: w[0], y: w[1], text: text, tone: tone, tail: w[3], max: w[2], hold: phone, enter: now(q) }); };
    var go = function (link, id, kind, a) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, a || {})]); };
    if (s === 0) {
      over += say(T.ask, 'When does automatic payment happen?', 'ask', 0);
      if (at(1)) over += b === 1 ? note('one score for each', 'sand', 1) : note('only the best 3', 'mint', 2);
      go(['ca', 'bp', 'pm'][b], 'q', b === 2 ? 'msg' : 'req');
    }
    if (s === 1) { over += note(['small angle: a good match', 'a long arrow can win', 'same length: the angle wins'][b], ['mint', 'danger', 'mint'][b], b); go('bp', 'q', 'req'); }
    if (s === 2) { over += note(['high is good', 'low is good', 'the lunch page first'][b], ['mint', 'violet', 'danger'][b], b); go(b === 2 ? 'pm' : 'bp', 'q', b === 2 ? 'poison' : 'back', b === 2 ? {} : { back: true }); }
    if (s === 3) { over += note(['k = 1: one miss, no answer', 'k = 20: noise and cost', 'start with 3 to 5'][b], ['danger', 'danger', 'mint'][b], b); go('pm', 'q', b === 1 ? 'heavy' : 'msg'); }
    if (s === 4) {
      if (b < 2) over += say(T.ask, 'What is the weather in Paris?', 'ask', 0);
      over += note(['3 pages, all weak', 'under the threshold', 'the cut: 0.63'][b], ['danger', 'sand', 'mint'][b], b);
      if (b === 1) over += say(T.bot, 'I do not know.', 'good', 1);
      if (now(0)) { go('ca', 'q', 'req', { duration: 900 }); go('bp', 'q2', 'req', { duration: 900, delay: 900 }); }
      if (now(1)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 5) { over += note(['the index skips most', 'the index found 4', 'recall: 4 of 5, or 80%'][b], ['violet', 'sand', 'mint'][b], b); go('bp', 'q', 'req'); }
    if (s === 6) { over += note(['other words, same meaning', 'error 4012: text search', 'balance: ask the database'][b], ['mint', 'sand', 'violet'][b], b); go(b === 2 ? 'ca' : 'bp', 'q', b === 2 ? 'back' : 'req', b === 2 ? { back: true } : {}); }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. A customer asks a help bot, the bot scores the pages, and the best ones go to a chat model. ' +
        ['Six bars show the scores, sorted from high to low.', 'Arrows on a map show the question, the right chunk, and a long chunk that points away.', 'A similarity is good when it is high, and a distance is good when it is low.', 'The bot can keep one chunk, twenty chunks, or three to five.', 'Weak scores fall under the threshold, and the bot says that it does not know.', 'The index found four of the true best five.', 'A question with other words finds its page. An error number and a balance need another tool.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d5', title: 'Similarity search', level: 'Beginner',
    legend: [['question', ASK], ['best match', GOOD], ['other chunk', REST], ['long, but far', BAD]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.357, "beats": [{"t": 0.5, "d": 4.186, "text": "A customer asks the help bot of Daniel when automatic payment happens."}, {"t": 5.436, "d": 2.718, "text": "The bot gives each of its six pages a score."}, {"t": 8.904, "d": 3.153, "text": "Then it sorts the scores, and only the first three pages go to the model."}], "rule": ["insight", "Key idea", "The whole search is about 10 lines of code."]}, {"dur": 15.624, "beats": [{"t": 0.5, "d": 4.321, "text": "The question is an arrow, and the right page points almost the same way."}, {"t": 5.571, "d": 3.694, "text": "Another page points away, but its arrow is long, so it can win."}, {"t": 10.014, "d": 4.31, "text": "So the bot gives each arrow the same length, and the right page wins."}], "rule": ["warn", "Watch out", "Normalize once, and then use the dot product everywhere."]}, {"dur": 15.532, "beats": [{"t": 0.5, "d": 2.914, "text": "In the code of the bot, a high number means a good match."}, {"t": 4.164, "d": 3.902, "text": "But the database returns a distance, and there a low number is good."}, {"t": 8.817, "d": 5.415, "text": "Daniel finds one wrong word: the query sorts from high to low, so the lunch page is first."}], "rule": ["next", "Rule", "Read the sign before you sort."]}, {"dur": 13.878, "beats": [{"t": 0.5, "d": 4.03, "text": "If the bot keeps only one page, one miss loses the answer."}, {"t": 5.28, "d": 3.754, "text": "If it keeps 20, the prompt is long, and a wrong page can win."}, {"t": 9.784, "d": 2.794, "text": "So start with 3 to 5 pages, and measure."}], "rule": ["tip", "Tip", "Some answers need two pages."]}, {"dur": 15.597, "beats": [{"t": 0.5, "d": 4.436, "text": "Now a customer asks about the weather, and the bot still gets three pages."}, {"t": 5.686, "d": 3.977, "text": "A threshold drops the weak ones, so the bot can say: I do not know."}, {"t": 10.413, "d": 3.884, "text": "Daniel sets it between the questions that his pages answer, and the others."}], "rule": ["next", "Rule", "Each model needs its own threshold, from your own questions."]}, {"dur": 16.296, "beats": [{"t": 0.5, "d": 3.846, "text": "With many pages, an index skips most of them, and it is fast."}, {"t": 5.096, "d": 4.881, "text": "Exact search gives the true best 5, and the index found 4 of them."}, {"t": 10.727, "d": 4.27, "text": "So its recall is 80%, and a longer candidate list finds more."}], "rule": ["insight", "Key idea", "Exact search is the truth. Measure the index against it, then tune."]}, {"dur": 15.32, "beats": [{"t": 0.5, "d": 4.028, "text": "The customer uses other words than the page, and the search still finds it."}, {"t": 5.278, "d": 4.201, "text": "An error number needs the same characters, so a text search is better."}, {"t": 10.228, "d": 3.792, "text": "And a balance is one value, so the bot asks the database."}], "rule": ["tip", "Tip", "Take the simplest tool that finds the answer."]}]} };
  window.LESSON_STAGE = keep;
})();
