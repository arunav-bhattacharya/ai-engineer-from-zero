/* w02d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d6 · Picking a model: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w02d6.tour.json). Leo -(V)-> Support bot -(U)-> four candidate models in a diamond.
   One place on the V line of the bot holds what Leo uses in that step: his points, a gate for the hard limits, a benchmark, the podium of Arena, his test set or an hourglass. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // The four models stand in a diamond, so each name is under its own model.
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]. In the wide form a side note starts at x = side + SX.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 352],
      O: { leo: G.person(-214, 11), app: G.app(-116, -38), side: [-2, -95], haiku: G.model(-2, 19), sonnet: G.model(82, -37), opus: G.model(166, 19), nomic: G.model(82, 75) },
      at: { ask: [-160, -112, 130, 'bl'], side: [0, -107], side2: [0, -82], nomic: [-20, 104], left: [166, 96] } },
    phone: { viewBox: [-180, -206, 360, 400],
      O: { leo: G.person(-152, -24), app: G.app(-72, -64), side: [40, -120], haiku: G.model(36, -10), sonnet: G.model(-48, 46), opus: G.model(120, 46), nomic: G.model(36, 102) },
      at: { ask: [-104, -140, 110, 'bl'], side: [118, -86], side2: [118, -61], nomic: [36, 178], left: [130, 123] } }
  };
  var SX = [40, 46, 74, 62, 52, 34];
  var CH = [['nomic', 'nomic'], ['haiku', 'Haiku'], ['sonnet', 'Sonnet'], ['opus', 'Opus']];
  var STEPS = ['Two prices, one job', 'Hard limits come first', 'What benchmarks can tell you', 'What people vote for', 'Your own test decides', 'Price it, then pick']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 4, 3, 3, 3, 3];
  var SIDE = ['Five points', 'Hard limits', 'Benchmark', 'Arena', 'Test set', 'Max effort'];
  var HOT = [[['row'], ['sa'], ['sa']], [['sa'], ['sa'], [], ['row']], [[], [], []], [[], [], []], [['sa'], ['sa', 'row'], ['sa']], [['row'], [], ['row']]];
  var ALL = ['haiku', 'sonnet', 'opus'];
  var HI = [[['leo'], ['side'], ['side']], [['side'], ['side'], ['nomic'], ALL], [['side'], ['side'], ['side']], [['side'], ['side'], ['side']], [['side'], ALL, ['side']], [['haiku', 'opus'], ['side'], ['haiku']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var out = s > 1 || s === 1 && at(2), open = at(3), sx = O.side[0], sy = O.side[1];
    var showSide = s === 0 ? at(1) : s === 5 ? at(1) : true;
    var side = s === 0 ? G.form(sx, sy) : s === 1 ? G.gate(sx, sy) : s === 2 ? G.odds(sx, sy, 3, 2) : s === 3 ? G.podium(sx, sy) : s === 4 ? G.docs(sx, sy) : G.hourglass(sx, sy);
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { la: D.Connect(O.leo, O.app, { id: 'la', variant: v('la') }), row: D.Connect(O.app, O.haiku, { id: 'row', variant: v('row') }) };
    if (showSide && s !== 2 && s !== 3) L.sa = D.Connect(side, O.app, { id: 'sa', variant: v('sa') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var bars = ['A', 'B', 'C'].map(function (l) { return { label: l, p: .92, t: '' }; });
    var thing = !showSide ? '' : s === 0 ? D.Form({ x: sx, y: sy, rows: ['quality', 'cost', 'wait', 'window', 'privacy'].map(function (r) { return { label: r }; }), highlight: hi.side, enter: now(1) })
      : s === 1 ? D.Gate({ x: sx, y: sy, state: open ? 'open' : 'closed', highlight: hi.side, enter: now(0) })
      : s === 2 ? D.Odds({ x: sx, y: sy, bars: bars, gap: 2, max: 46, mat: at(1) ? 'orange' : 'blue', highlight: hi.side, enter: now(0) })
      : s === 3 ? D.Podium({ x: sx, y: sy, highlight: hi.side, enter: now(0) })
      : s === 4 ? D.Docs({ x: sx, y: sy, count: 30, highlight: hi.side, enter: now(0) }) : D.Hourglass({ x: sx, y: sy, highlight: hi.side, enter: now(1) });
    var chips = CH.slice().sort(function (p, q) { return O[p[0]].y - O[q[0]].y; });   // the far one first
    var ents = thing + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      chips.map(function (c) { var o = O[c[0]]; return D.Model({ x: o.x, y: o.y, mat: 'blue', dim: c[0] === 'nomic' && out, highlight: hi[c[0]] && !(c[0] === 'nomic' && out) }); }).join('') +
      D.Person({ x: O.leo.x, y: O.leo.y, role: 'engineer', cut: 'short', glasses: true, hair: '#8C9099', shirt: '#36425C', legs: '#2F3A52', skin: 'light', face: 'right', wears: 'shirt', highlight: hi.leo && !phone });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: k === 'nomic' && out ? 'danger' : hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.leo, 'Leo', 'leo') + nm(O.app, 'Support bot', 'app') + CH.map(function (c) { return nm(O[c[0]], c[1], c[0]); }).join('') + (showSide ? nm(side, SIDE[s], 'side') : '');
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var beside = function (row, text, tone, k) { var w = T[row]; return note(phone ? w : [sx + SX[s] + (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, w[1]], text, tone, k); };
    var tag = function (k, text, tone, n) { return note([O[k].x, G.under(O[k]) + 23], text, tone, n); };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    if (s === 0) {
      over += S({ x: T.ask[0], y: T.ask[1], text: 'Which one is good enough?', tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: now(0) });
      if (at(2)) over += beside('side', '+ effort', 'sand', 2);
      if (now(0)) go('row', 'q', 'req');
      if (now(1)) go('sa', 'p', 'msg');
    }
    if (s === 1) {
      over += beside('side', 'pass or fail', 'sand', 0);
      if (at(1)) over += beside('side2', 'cleared vendors', 'violet', 1);
      if (at(2)) over += note(T.nomic, 'cannot chat: out', 'danger', 2);
      if (at(3)) over += note(T.left, 'shortlist: 3', 'mint', 3);
      if (now(1)) go('sa', 'd', 'msg');
      if (now(3)) go('row', 'd', 'msg');
    }
    if (s === 2) {
      if (at(1)) over += beside('side', 'all over 90%', 'danger', 1);
      if (at(2)) over += beside('side2', 'memory, not skill', 'danger', 2);
    }
    if (s === 3) {
      if (at(1)) over += beside('side', '51 votes of 100', 'danger', 1);
      if (at(2)) over += beside('side2', 'long answers win', 'sand', 2);
    }
    if (s === 4) {
      over += beside('side', '20 to 30 examples', 'violet', 0);
      if (at(2)) over += beside('side2', 'read the errors', 'mint', 2);
      if (now(1)) { go('sa', 't', 'msg', { duration: 900 }); go('row', 't2', 'msg', { duration: 900, delay: 900 }); }
    }
    if (s === 5) {
      over += at(2) ? tag('haiku', 'keep: $3.50', 'mint', 2) : tag('haiku', '$3.50', 'sand', 0);
      over += tag('opus', '$140', 'danger', 0);
      if (at(1)) over += beside('side', '277 s to start', 'danger', 1);
      if (now(2)) go('row', 'd', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Leo needs a model for a support bot, and four candidate models stand in a group. ' +
        ['He lists five points, and effort.', 'A gate checks the hard limits, and the embedding model drops out.', 'A benchmark gives all the best models more than 90%.', 'On the podium of Arena, a lead of 7 points wins 51 votes of 100.', 'The test set of Leo goes through the bot to each model of the shortlist.', 'Haiku costs $3.50 a month, Opus costs $140, and max effort adds a long wait.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d6', title: 'Picking a model', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['test example or data', '#5d5466', 1], ['candidate model', '#a9c5e8', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.878, "beats": [{"t": 0.5, "d": 4.076, "text": "Leo needs a model for a support bot, and four candidates wait."}, {"t": 5.326, "d": 4.562, "text": "He writes down five points: quality, cost, wait, window and privacy."}, {"t": 10.638, "d": 3.94, "text": "Then he adds a dial: effort, or how long a model thinks."}], "rule": ["insight", "Key idea", "No model wins on each point. Decide what you can give up for this task."]}, {"dur": 18.393, "beats": [{"t": 0.5, "d": 3.818, "text": "First come the hard limits, and each one is pass or fail."}, {"t": 5.068, "d": 4.366, "text": "Private data can go only to a cleared vendor, so Leo checks each one."}, {"t": 10.184, "d": 3.729, "text": "The nomic model makes embeddings and cannot chat, so it is out."}, {"t": 14.663, "d": 2.43, "text": "Three models are left, and they are the shortlist."}], "rule": ["next", "Rule", "Apply hard limits before you compare quality. A model that fails one is out."]}, {"dur": 17.541, "beats": [{"t": 0.5, "d": 4.792, "text": "Next, Leo reads a benchmark, which is a fixed public test with a score."}, {"t": 6.042, "d": 4.719, "text": "The best models all get more than 90%, so the test cannot rank them."}, {"t": 11.511, "d": 4.73, "text": "Some questions also leak into the training data, so a score can show memory."}], "rule": ["warn", "Watch out", "A benchmark helps you build a shortlist. It does not test your task."]}, {"dur": 17.393, "beats": [{"t": 0.5, "d": 4.076, "text": "On Arena, people see two answers with no names, and they vote."}, {"t": 5.326, "d": 5.177, "text": "The first model leads by 7 points, and that wins only 51 votes of 100."}, {"t": 11.253, "d": 4.84, "text": "Long answers with a clean format usually win, so votes reward style."}], "rule": ["warn", "Watch out", "A vote shows which answer people like. The prompts are not your tickets."]}, {"dur": 15.353, "beats": [{"t": 0.5, "d": 4.651, "text": "So Leo writes 20 to 30 examples of his own, with fake data."}, {"t": 5.901, "d": 4.092, "text": "Each model of the shortlist gets the same examples and the same prompt."}, {"t": 10.742, "d": 3.311, "text": "He counts the right answers, and then he reads the wrong ones."}], "rule": ["tip", "Tip", "The wrong answers tell you more than the score. The fault can be in your prompt."]}, {"dur": 19.183, "beats": [{"t": 0.5, "d": 6.417, "text": "Now the price: Haiku costs $3.50 a month, and Opus costs $140."}, {"t": 7.667, "d": 5.648, "text": "Effort costs time too: at max effort, Opus starts after about 277 seconds."}, {"t": 14.066, "d": 3.817, "text": "If Haiku passes his test, Leo keeps it, and he dates the price."}], "rule": ["next", "Rule", "Keep the cheapest setup that passes your own test. Write the date next to its price."]}]} };
  window.LESSON_STAGE = keep;
})();
