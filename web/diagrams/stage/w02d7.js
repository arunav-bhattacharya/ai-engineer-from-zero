/* w02d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d7 · Review: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The whole section on one path. A customer -(U, 7)-> the tokenizer -(V)-> the window (a Budget tray, 10 cells) -(U, 12)->
   the model -(V, 5)-> the odds chart, which lies along U. The loop runs back from the chart along -U (12 cells) to the
   far end of the window: one straight line, parallel to the window -> model link. The embedder sits on a side path,
   8 cells along U from the tokenizer.
   The stops stay put; each step swaps the pill under each stop: the lesson, its function, its number, its trap.
   The odds bars are illustrative: the lesson gives only the winner, " Your".
   Each step is a run of beats (content/w02d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var W = { x: -140, y: -70 };
  var O = { cust: G.person(-378, -49), tok: G.chunker(-280, 0), win: G.budget(W.x, W.y, 10), llm: G.model(28, 14),
    odds: G.odds(98, -21, 3, 3, 'U'), emb: G.embedder(-168, 56) };
  var WIN_U = { x: W.x, y: W.y, a: 30, t: 8 };  // the short side of the tray, for the link along U
  var WIN_END = { x: W.x + 70, y: W.y - 35, a: 30, t: 8 };  // the far end of the tray (5 cells along V), for the loop along -U
  // where each stop's pill goes: under the object, or beside it where the path leaves no room
  // The path is centred on the stage (x -110, the middle from the customer to the chart), so the notes go above it:
  // two rows (-182, -150) in two columns 215 px either side of the centre, with the window's pill between them.
  var AT = { tok: { x: -302, y: G.under(O.tok) }, win: { x: -110, y: -150 }, llm: { x: 28, y: G.under(O.llm) },
    odds: { x: 98, y: -112 }, emb: { x: -168, y: G.under(O.emb) } };
  var CELL = [{ x: -325, y: -182 }, { x: 105, y: -182 }, { x: -325, y: -150 }, { x: 105, y: -150 }], MID = { x: -110, y: -182 };
  var SAY_AT = { x: -325, y: -100 };
  var STEPS = [
    { t: 'The section in one path', short: 'Rebuild', sec: 0 },
    { t: 'Rebuild it from memory', short: 'Mixed', sec: 1 },
    { t: 'Mixed questions', short: 'Numbers', sec: 2 },
    { t: 'Numbers worth remembering', short: 'Traps', sec: 3 },
    { t: 'Traps that fail quietly', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var NAME = { tok: 'Tokenizer', win: 'Context window', llm: 'Model: attention', odds: 'Next-token odds', emb: 'Embedder' };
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
      lp: D.Connect(O.odds, WIN_END, { id: 'lp', variant: 'dashed' }),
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
      D.Odds({ x: O.odds.x, y: O.odds.y, axis: 'U', gap: 3, max: 60, bars: bars, pick: s > 0 || b >= 3 ? 0 : null, highlight: hi.odds });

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
      over += pill(CELL[0], 'about 6 tokens', 'plain', 0);
      if (at(1)) over += pill(CELL[1], 'fits a 4,000-token window', 'plain', 1);
      if (at(2)) over += pill(CELL[2], '"due" looks back at "bill"', 'violet', 2);
      if (at(3)) over += pill(CELL[3], 'pick " Your", append, repeat', 'mint', 3);
    }
    if (s === 1) {
      over += pill(CELL[0], '7 functions, 2 to 8 lines each', 'plain', 0);
      if (at(3)) over += pill(CELL[1], 'check_rebuild.py: 7 of 7 ok', 'mint', 3);
    }
    if (s === 2) {
      over += pill(CELL[0], 'turn 30 costs more than turn 3', 'violet', 0);
      if (at(1)) over += pill(CELL[1], 'Hindi costs more than English', 'violet', 1);
      if (at(2)) over += pill(CELL[2], 'a 400 after an upgrade', 'violet', 2);
      if (at(3)) over += pill(CELL[3], 'a week later: mixed 63%, one type 20%', 'mint', 3);
    }
    if (s === 3) {
      over += pill(CELL[0], 'Claude: about 30% more tokens', 'sand', 0);
      if (at(1)) over += pill(CELL[1], 'hosted: about 1 million tokens', 'sand', 1);
      if (at(2)) over += pill(CELL[2], 'per million tokens (Oct 2026)', 'sand', 2);
      if (at(3)) over += pill(CELL[3], 'rules of thumb: check real usage', 'danger', 3);
    }
    if (s === 4) {
      over += pill(MID, 'one trap per stop', 'plain', 0);
      if (at(3)) over += pill(CELL[2], 'a model picked by reputation', 'danger', 3) + pill(CELL[3], 'no error: measure the tokens', 'mint', 3);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric path for one question, "When is my bill due?": a tokenizer, a context window tray, a model and a chart of next-token odds, with a dashed loop back to the window and an embedder on a side path. Each step labels the same stops with their lesson, function, number or trap.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var STOP = [['Tokenizer', 'Window', 'Model', 'Odds, then the loop'], ['Tokenizer', 'Odds', 'Window and embedder', 'Model'],
      ['Window', 'Tokenizer', 'Odds', 'You decide'], ['Tokenizer', 'Window', 'Model', 'Embedder'], ['Tokenizer', 'Odds and window', 'Embedder and model', 'The whole path']];
    var LES = [['Tokens', 'Context window', 'Attention', 'Next-token prediction'], ['Tokens, and Picking a model', 'Next-token prediction', 'Context window, and Embeddings', 'Attention'],
      ['Context window', 'Tokens', 'Next-token prediction', 'Name it first'], ['Tokens', 'Context window', 'Picking a model', 'Embeddings'],
      ['Tokens', 'Next tokens, and Context window', 'Embeddings, and Attention', 'Picking a model']];
    var DO = [['Draw the path', 'good'], ['Recall before you reread', 'good'], ['Pick the idea first', 'warn'], ['Estimate fast', 'good'], ['Spot quiet traps', 'bad']];
    return [['Which stop?', STOP[s][b], 'good'], ['Which lesson?', LES[s][b], s === 2 && b === 3 ? 'warn' : 'good'], ['What do you practice?', DO[s][0], DO[s][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d7', title: 'Review', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['next token', '#9fd28f']],
    viewBox: [-525, -200, 830, 345],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 28.749, "beats": [{"t": 0.5, "d": 6.663, "text": "A customer asks, \"When is my bill due?\" The tokenizer splits it into about 6 tokens."}, {"t": 7.913, "d": 5.19, "text": "The tokens go into the context window. They fit easily, with room for the reply."}, {"t": 13.853, "d": 6.132, "text": "Inside the model, attention links \"due\" back to \"bill\", layer after layer."}, {"t": 20.735, "d": 6.714, "text": "The last position scores every next token. Sampling picks \" Your\", and the loop goes around again."}], "rule": ["insight", "Key idea", "Each stop on the path is one lesson of this section."]}, {"dur": 26.964, "beats": [{"t": 0.5, "d": 5.816, "text": "Seven small functions hold the math of this path. The first two, count_tokens and cost, sit at the tokenizer."}, {"t": 7.066, "d": 5.719, "text": "softmax and top_p sit at the scores: odds first, then only the top tokens."}, {"t": 13.535, "d": 5.179, "text": "notes_that_fit checks the window. cosine compares two vectors on the side path."}, {"t": 19.463, "d": 6.2, "text": "attention is the soft lookup inside the model. Write all seven before you look back."}], "rule": ["next", "Rule", "Write down what you remember first. Then reread only the one lesson that you need."]}, {"dur": 31.573, "beats": [{"t": 0.5, "d": 7.771, "text": "Mixed questions jump between stops. Turn 30 of a chat costs more than turn 3. Which stop explains it?"}, {"t": 9.021, "d": 5.77, "text": "The same prompt costs more in Hindi than in English. That question belongs to the tokenizer."}, {"t": 15.541, "d": 6.279, "text": "A Claude call fails with a 400 after an upgrade. That question belongs to the sampling step."}, {"t": 22.57, "d": 7.703, "text": "In one test, mixed practice scored 63% a week later. One type at a time scored 20%."}], "rule": ["tip", "Tip", "First ask which stop a question belongs to."]}, {"dur": 35.195, "beats": [{"t": 0.5, "d": 6.95, "text": "English runs about 4 characters per token. The newer Claude tokenizer makes about 30% more tokens."}, {"t": 8.2, "d": 9.112, "text": "Under 24 GiB of GPU memory, Ollama gives a window of 4,096 tokens by default. Hosted windows reach about 1 million."}, {"t": 18.062, "d": 7.693, "text": "Haiku 5.5 and GPT-6 Luna list at $0.10 in and $0.50 out, per million tokens."}, {"t": 26.505, "d": 7.39, "text": "nomic-embed-text returns 768 numbers per text. These are rules of thumb as of October 2026."}], "rule": ["warn", "Watch out", "These are rules of thumb as of October 2026. Check real usage before you budget."]}, {"dur": 29.57, "beats": [{"t": 0.5, "d": 6.33, "text": "Each stop has a trap. At the tokenizer: a budget in words, or the wrong tokenizer."}, {"t": 7.58, "d": 6.442, "text": "At the scores: temperature sent to Claude. At the window: a long prompt that Ollama cuts with no error."}, {"t": 14.772, "d": 6.553, "text": "On the side path: a copied similarity cut-off. In the model: the belief that every fact gets attention."}, {"t": 22.074, "d": 6.195, "text": "And a model picked by reputation. Several traps give no error, so measure the tokens first."}], "rule": ["next", "Rule", "When an answer looks wrong, measure the tokens first. A quiet trap gives no error."]}]} };
  window.LESSON_STAGE = keep;
})();
