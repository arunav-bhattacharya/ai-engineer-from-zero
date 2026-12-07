/* w02d6 · Picking a model: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Five candidate models stand in a row along V, 5 cells apart. The support bot (your code) sits along -U from the
   middle chip, with a Gate (the hard limits) halfway. The test set (Docs) sits along U from the middle chip, on the
   same line, so examples ride into the row. Step 3 puts the Arena top three (1504, 1500, 1500) on an Odds chart there.
   Prices come from the worked example (10,000 replies, 2,000 tokens in and 300 out, October 2026 list prices).
   Each step is a run of beats (content/w02d6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var CH = [{ name: 'qwen3.5:4b', x: -168, y: 84, local: true }, { name: 'nomic-embed-text', x: -98, y: 49, local: true },
    { name: 'Haiku 5.5', x: -28, y: 14 }, { name: 'Sonnet 5.5', x: 42, y: -21 }, { name: 'Opus 5.5', x: 112, y: -56 }];
  var NOMIC = 1, HAIKU = 2, OPUS = 4, MID = 2;
  var PRICE = [null, null, '$3.50', '$70', '$140'];
  var APP = { x: -252, y: -98 }, GATE = { x: -140, y: -42 }, TEST = { x: 84, y: 70 }, ARENA = { x: 196, y: 70 }, SAND = { x: 182, y: -21 };
  var RIGHT = [{ x: 316, y: -150 }, { x: 316, y: -114 }, { x: 316, y: -78 }, { x: 316, y: -42 }];
  var STEPS = [
    { t: 'Five things to weigh', short: 'Hard limits', sec: 0 },
    { t: 'Hard limits first', short: 'Public scores', sec: 1 },
    { t: 'Public scores, with their limits', short: 'Your own test', sec: 2 },
    { t: 'Your own test decides', short: 'Price and pick', sec: 3 },
    { t: 'Price it, then pick', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var pk = '', anims = [], links = '', over = '', ents = '';
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };

    // what the row shows: the embedding model drops out at the gate; the pick lights up at the end
    var out = s > 1 || (s === 1 && b >= 2);
    var gateOn = s >= 1, gateOpen = s > 1 || (s === 1 && b >= 3);
    var l1 = D.Connect(G.app(APP.x, APP.y), G.gate(GATE.x, GATE.y), { id: 'in', variant: s === 0 ? 'dashed' : 'solid' });
    var l2 = D.Connect(G.gate(GATE.x, GATE.y), G.model(CH[MID].x, CH[MID].y), { id: 'pass', variant: gateOpen ? 'solid' : 'dashed' });
    links += l1.svg + l2.svg;
    ents += D.App({ x: APP.x, y: APP.y, highlight: s === 0 && b === 0 });
    ents += D.Gate({ x: GATE.x, y: GATE.y, state: gateOpen ? 'open' : 'closed', highlight: s === 1 && b < 3, enter: s === 1 && b === 0, dim: !gateOn });
    for (var k = CH.length - 1; k >= 0; k--) {
      var c = CH[k], pick = s === 4 && b === 3 && k === HAIKU;
      ents += D.Model({ x: c.x, y: c.y, label: c.local ? 'local' : '', mat: 'blue', dim: k === NOMIC && out, highlight: pick || (s === 3 && b === 1 && k !== NOMIC) });
    }
    over += P({ x: APP.x, y: G.under(G.app(APP.x, APP.y)), text: 'Support bot', tone: s === 0 && b === 0 ? 'mint' : 'plain' });
    CH.forEach(function (c, k) {
      var tone = k === NOMIC && out ? 'danger' : (s === 4 && b === 3 && k === HAIKU ? 'mint' : 'plain');
      over += P({ x: c.x + 64, y: c.y + 12, text: c.name, tone: tone });  // to the right: the chip below-left sits where an under pill goes
    });
    if (gateOn) over += P({ x: GATE.x + 58, y: GATE.y - 26, text: 'hard limits', tone: gateOpen ? 'mint' : 'danger' });

    if (s === 0) {
      over += pill(RIGHT[0], '5 candidates, 1 job', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], 'quality, cost, latency', 'sand', 1);
      if (at(2)) over += pill(RIGHT[2], 'context, privacy', 'violet', 2);
      if (at(3)) over += pill(RIGHT[3], '+ effort: a model and a level', 'mint', 3);
    }
    if (s === 1) {
      over += pill(RIGHT[0], 'pass or fail: check first', 'danger', 0);
      if (now(0)) go('in', 'q', 'req', { duration: 1100, delay: 300 });
      if (at(1)) over += pill(RIGHT[1], 'card data: approved setups only', 'sand', 1);
      if (at(2)) over += pill({ x: CH[NOMIC].x - 110, y: CH[NOMIC].y - 12 }, 'embedding only: out', 'danger', 2);
      if (at(3)) over += pill(RIGHT[2], 'shortlist: 4 candidates', 'mint', 3);
      if (now(3)) go('pass', 'p', 'req', { duration: 1200, delay: 300 });
    }
    if (s === 2) {
      var bars = [{ label: '#1', p: 1504 / 1600, t: '1504' }, { label: '#2', p: 1500 / 1600, t: '1500' }, { label: '#3', p: 1500 / 1600, t: '1500' }];
      if (at(3)) ents += D.Odds({ x: ARENA.x, y: ARENA.y, bars: bars, gap: 3, max: 60, pct: true, enter: now(3) });
      over += pill({ x: CH[OPUS].x - 10, y: CH[OPUS].y - 36 }, 'index: 58 at max effort', 'violet', 0);
      if (at(1)) over += pill(RIGHT[0], 'saturation: MMLU over 90%', 'sand', 1);
      if (at(2)) over += pill(RIGHT[1], 'contamination: up to 8 points', 'danger', 2);
      if (at(3)) over += pill(RIGHT[2], 'Arena: 4 points = a coin flip', 'plain', 3) + P({ x: ARENA.x + 30, y: ARENA.y + 46, text: 'Arena top 3 (± 7 to 9)', tone: 'plain' });
    }
    if (s === 3) {
      var l3 = D.Connect(G.docs(TEST.x, TEST.y), G.model(CH[MID].x, CH[MID].y), { id: 'test', variant: 'solid' });
      links += l3.svg;
      ents += D.Docs({ x: TEST.x, y: TEST.y, count: 30, enter: now(0), highlight: now(0) });
      over += P({ x: TEST.x + 10, y: G.under(G.docs(TEST.x, TEST.y)), text: 'test set: fake data', tone: 'sand' });
      over += pill(RIGHT[0], '20 to 30 realistic examples', 'sand', 0);
      if (at(1)) over += pill(RIGHT[1], 'same examples, same prompt', 'plain', 1);
      if (now(1)) { go('test', 't1', 'write', { duration: 1100, delay: 200 }); go('test', 't2', 'write', { duration: 1100, delay: 900 }); }
      if (at(2)) over += pill(RIGHT[2], 'right, wrong, unclear: count', 'violet', 2);
      if (at(3)) over += pill(RIGHT[3], 'read the wrong ones', 'mint', 3);
    }
    if (s === 4) {
      over += pill(RIGHT[0], '10,000 replies: 20M in, 3M out', 'plain', 0);
      if (at(1)) [HAIKU, 3, OPUS].forEach(function (k) {
        var c = CH[k]; over += pill({ x: c.x - 14, y: c.y - 36 }, PRICE[k] + ' a month', k === HAIKU ? 'mint' : (k === OPUS ? 'danger' : 'sand'), 1);
      });
      if (at(1)) over += pill(RIGHT[1], 'list prices, October 2026', 'sand', 1);
      if (at(2)) {
        ents += D.Hourglass({ x: SAND.x, y: SAND.y, enter: now(2) });
        over += P({ x: SAND.x + 30, y: G.under(G.hourglass(SAND.x, SAND.y)), text: 'max effort: about 589 s to start', tone: 'danger' });
        over += pill(RIGHT[2], 'thinking tokens bill as output', 'violet', 2);
      }
      if (at(3)) over += pill(RIGHT[3], 'pick: Haiku 5.5, if it passes', 'mint', 3);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric row of five candidate model chips for a support bot. The bot reaches the row through a gate for the hard limits; the embedding model drops out. A test set of fake examples feeds the shortlist, and price tags show $3.50, $70 and $140 a month.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var left = s === 0 || (s === 1 && b < 2) ? ['5 candidates', 'warn'] : (s === 1 && b === 2 ? ['4 candidates', 'warn'] : (s === 4 && b === 3 ? ['Haiku 5.5, if it passes', 'good'] : ['4 on the shortlist', 'good']));
    var decide = s === 0 ? ['Five trade-offs, plus effort', 'warn'] : s === 1 ? ['Hard limits: pass or fail', 'bad'] : s === 2 ? ['Public scores: a shortlist only', 'warn']
      : s === 3 ? ['Your own test', 'good'] : ['The cheapest setup that passes', 'good'];
    var cost = s < 4 ? ['Not priced yet', 'warn'] : (b === 0 ? ['23M tokens a month', 'warn'] : b === 1 ? ['$3.50 to $140 a month', 'bad'] : b === 2 ? ['Effort adds cost and wait', 'bad'] : ['$3.50 a month (Oct 2026)', 'good']);
    return [['Which models are left?', left[0], left[1]], ['What decides?', decide[0], decide[1]], ['What does the job cost?', cost[0], cost[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d6', title: 'Picking a model', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['test example', '#5d5466', 1], ['candidate model', '#a9c5e8', 1]],
    viewBox: [-400, -200, 830, 345],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
