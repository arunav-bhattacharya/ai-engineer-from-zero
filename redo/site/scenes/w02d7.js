/* w02d7 · Review: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The whole section on one path. A customer -(U, 7)-> the tokenizer -(V)-> the window (a Budget tray, 10 cells) -(U, 8)->
   the model -(V, 9)-> the odds chart. The loop runs back from the chart to the far end of the window with one bend
   (along -U, then -V). The embedder sits on a side path, 8 cells along U from the tokenizer.
   The stops stay put; each step swaps the pill under each stop: the lesson, its function, its number, its trap.
   The odds bars are illustrative: the lesson gives only the winner, " Your".
   Each step is a run of beats (content/w02d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var W = { x: -140, y: -70 };
  var O = { cust: G.person(-378, -49), tok: G.chunker(-280, 0), win: G.budget(W.x, W.y, 10), llm: G.model(-28, -14),
    odds: G.odds(98, -77, 3, 3), emb: G.embedder(-168, 56) };
  var WIN_U = { x: W.x, y: W.y, a: 30, t: 8 };  // the short side of the tray, for the link along U
  // where each stop's pill goes: under the object, or beside it where the path leaves no room
  var AT = { tok: { x: -302, y: G.under(O.tok) }, win: { x: -176, y: -136 }, llm: { x: -28, y: G.under(O.llm) },
    odds: { x: 130, y: 0 }, emb: { x: -60, y: 72 } };
  var RIGHT = [{ x: 316, y: -150 }, { x: 316, y: -114 }, { x: 316, y: -78 }, { x: 316, y: -42 }];
  var SAY_AT = { x: -298, y: -108 };
  var STEPS = [
    { t: 'The section in one path', short: 'Rebuild', sec: 0 },
    { t: 'Rebuild it from memory', short: 'Mixed', sec: 1 },
    { t: 'Mixed questions', short: 'Numbers', sec: 2 },
    { t: 'Numbers worth remembering', short: 'Traps', sec: 3 },
    { t: 'Traps that fail quietly', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var NAME = { tok: 'Tokenizer (w02d1)', win: 'Context window (w02d3)', llm: 'Model: attention (w02d5)', odds: 'Next-token odds (w02d2)', emb: 'Embedder (w02d4)' };
  // per step: the text, tone and first beat of each stop's pill (stops not listed keep their name)
  var SWAP = [
    {},
    { tok: ['count_tokens, cost', 'sand', 0], odds: ['softmax, top_p', 'sand', 1], win: ['notes_that_fit', 'sand', 2], emb: ['cosine', 'sand', 2], llm: ['attention', 'sand', 3] },
    {},
    { tok: ['about 4 characters a token', 'sand', 0], win: ['Ollama default: 4,096 tokens', 'sand', 1], llm: ['Haiku 5.5: $0.10 in, $0.50 out', 'sand', 2], emb: ['768 numbers per text', 'sand', 3] },
    { tok: ['a budget in words', 'danger', 0], odds: ['temperature on Claude: a 400', 'danger', 1], win: ['cut with no error', 'danger', 1],
      emb: ['a copied cut-off', 'danger', 2], llm: ['long prompt: thin attention', 'danger', 2] }
  ];
  // highlighted stops per step and beat
  var HI = [[['tok'], ['win'], ['llm'], ['odds']], [['tok'], ['odds'], ['win', 'emb'], ['llm']], [['win'], ['tok'], ['odds'], []],
    [['tok'], ['win'], ['llm'], ['emb']], [['tok'], ['odds', 'win'], ['emb', 'llm'], []]];
  var q = { n: 1, mat: 'yellow' }, ans = { n: 1, mat: 'green' };
  var bars = [{ label: ' Your', p: 0.62, t: '' }, { label: ' It', p: 0.22, t: '' }, { label: ' The', p: 0.1, t: '' }];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

    // the path: forward links solid while a packet runs on them; the loop and the side path stay dashed
    var live = s === 0 ? [['ct'], ['tw'], ['wm'], ['mo', 'lp']][b] : [];
    var v = function (id) { return live.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ct: D.Connect(O.cust, O.tok, { id: 'ct', variant: v('ct') }),
      tw: D.Connect(O.tok, O.win, { id: 'tw', variant: s === 0 && b < 1 ? 'dashed' : 'solid' }),
      wm: D.Connect(WIN_U, O.llm, { id: 'wm', variant: s === 0 && b < 2 ? 'dashed' : 'solid' }),
      mo: D.Connect(O.llm, O.odds, { id: 'mo', variant: s === 0 && b < 3 ? 'dashed' : 'solid' }),
      lp: D.Connect(O.odds, O.win, { id: 'lp', variant: 'dashed', prefer: 'U' }),
      te: D.Connect(O.tok, O.emb, { id: 'te', variant: 'dashed' })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var parts = s === 0 ? [[], [q], [q], [q, ans]][b] : (s === 2 && b === 0 ? [{ n: 6, label: '30 turns', mat: 'purple' }, q, ans]
      : s === 4 && b >= 1 ? [{ n: 2, mat: 'purple' }, { n: 5, label: 'cut', mat: 'purple', dim: true }, q, ans] : [q, ans]);
    var ents =
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right' }) +
      D.Chunker({ x: O.tok.x, y: O.tok.y, highlight: hi.tok }) +
      D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: hi.emb }) +
      D.Budget({ x: W.x, y: W.y, cap: 10, parts: parts, highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Odds({ x: O.odds.x, y: O.odds.y, gap: 3, max: 60, bars: bars, pick: s > 0 || b >= 3 ? 0 : null, highlight: hi.odds });

    var over = S({ x: SAY_AT.x, y: SAY_AT.y, text: 'When is my bill due?', from: 'person', tail: 'bl', max: 200, enter: s === 0 && b === 0 });
    Object.keys(AT).forEach(function (k) {
      var sw = SWAP[s][k], on = sw && b >= sw[2];
      over += on ? pill(AT[k], sw[0], sw[1], sw[2]) : P({ x: AT[k].x, y: AT[k].y, text: NAME[k], tone: hi[k] ? 'mint' : 'plain' });
    });

    if (s === 0) {
      if (now(0)) go('ct', 'q0', 'req', { duration: 1000, delay: 300 });
      if (now(1)) go('tw', 'q1', 'req', { duration: 1200, delay: 200 });
      if (now(2)) go('wm', 'q2', 'req', { duration: 1200, delay: 200 });
      if (now(3)) { go('mo', 'q3', 'req', { duration: 1100, delay: 200 }); go('lp', 'a3', 'back', { duration: 1600, delay: 1500 }); }
      over += pill(RIGHT[0], 'about 6 tokens', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], 'fits a 4,000-token window', 'plain', 1);
      if (at(2)) over += pill(RIGHT[2], '"due" looks back at "bill"', 'violet', 2);
      if (at(3)) over += pill(RIGHT[3], 'pick " Your", append, repeat', 'mint', 3);
    }
    if (s === 1) {
      over += pill(RIGHT[0], '7 functions, 2 to 8 lines each', 'plain', 0);
      if (at(3)) over += pill(RIGHT[1], 'check_rebuild.py: 7 of 7 ok', 'mint', 3);
    }
    if (s === 2) {
      over += pill(RIGHT[0], 'turn 30 costs more than turn 3', 'violet', 0);
      if (at(1)) over += pill(RIGHT[1], 'Hindi costs more than English', 'violet', 1);
      if (at(2)) over += pill(RIGHT[2], 'a 400 after an upgrade', 'violet', 2);
      if (at(3)) over += pill({ x: 304, y: -42 }, 'a week later: mixed 63%, one type 20%', 'mint', 3);
    }
    if (s === 3) {
      over += pill(RIGHT[0], 'Claude: about 30% more tokens', 'sand', 0);
      if (at(1)) over += pill(RIGHT[1], 'hosted: about 1 million tokens', 'sand', 1);
      if (at(2)) over += pill(RIGHT[2], 'per million tokens (Oct 2026)', 'sand', 2);
      if (at(3)) over += pill(RIGHT[3], 'rules of thumb: check real usage', 'danger', 3);
    }
    if (s === 4) {
      over += pill(RIGHT[0], 'one trap per stop', 'plain', 0);
      if (at(3)) over += pill(RIGHT[1], 'a model picked by reputation', 'danger', 3) + pill(RIGHT[2], 'no error: measure the tokens', 'mint', 3);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric path for one question, "When is my bill due?": a tokenizer, a context window tray, a model and a chart of next-token odds, with a dashed loop back to the window and an embedder on a side path. Each step labels the same stops with their lesson, function, number or trap.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var STOP = [['Tokenizer', 'Window', 'Model', 'Odds, then the loop'], ['Tokenizer', 'Odds', 'Window and embedder', 'Model'],
      ['Window', 'Tokenizer', 'Odds', 'You decide'], ['Tokenizer', 'Window', 'Model', 'Embedder'], ['Tokenizer', 'Odds and window', 'Embedder and model', 'The whole path']];
    var LES = [['w02d1', 'w02d3', 'w02d5', 'w02d2'], ['w02d1 and w02d6', 'w02d2', 'w02d3 and w02d4', 'w02d5'], ['w02d3', 'w02d1', 'w02d2', 'Name it first'],
      ['w02d1', 'w02d3', 'w02d6', 'w02d4'], ['w02d1', 'w02d2 and w02d3', 'w02d4 and w02d5', 'w02d6']];
    var DO = [['Draw the path', 'good'], ['Recall before you reread', 'good'], ['Pick the idea first', 'warn'], ['Estimate fast', 'good'], ['Spot quiet traps', 'bad']];
    return [['Which stop?', STOP[s][b], 'good'], ['Which lesson?', LES[s][b], s === 2 && b === 3 ? 'warn' : 'good'], ['What do you practice?', DO[s][0], DO[s][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d7', title: 'Review', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['next token', '#9fd28f']],
    viewBox: [-400, -200, 830, 345],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
