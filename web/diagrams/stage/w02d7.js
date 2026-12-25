/* w02d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d7 · Review: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w02d7.tour.json). Helen -(U)-> tokenizer -(V)-> window (a Budget tray along V) -(U)-> model -(V)-> next token -(-U)-> window: the loop.
   The embedder stands on a side path. Each step puts the function, the number or the trap of a stop next to that stop.
   One free place holds what the step uses: the file rebuild.py, nine questions or a gauge. The bars are illustrative. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var ROW = function (x, y) { return { x: x, y: y, a: 59, t: 12, hu: 45, hv: 14 }; }, PT = function (x, y) { return { x: x, y: y, a: 30, t: 8 }; };
  // pin and pout: the points of the tray where the link to the model starts and where the loop ends. n: the place of a name, at: of a note
  var FORM = {
    wide: { viewBox: [-266, -216, 492, 352], cap: 10,
      O: { cust: G.person(-222, -52), tok: G.chunker(-140, -11), win: G.budget(0, -81, 10), pin: PT(-32, -65), pout: PT(56, -109), llm: G.model(62, -18), odds: ROW(150, -62), emb: G.embedder(-54, 32), side: [150, 46] },
      n: { win: [-72, -116], odds: [168, -6] }, at: { ask: [-186, -124, 90, 'bl'], win: [-72, -139], odds: [160, -146] } },
    phone: { viewBox: [-180, -206, 360, 400], cap: 8,
      O: { cust: G.person(0, -167), tok: G.chunker(80, -127), win: G.budget(-60, -57, 8), pin: PT(-92, -41), pout: PT(-4, -85), llm: G.model(8, 9), odds: ROW(96, -35), emb: G.embedder(-104, 84), side: [104, 96] },
      n: { cust: [-36, -136], tok: [82, -162], win: [-126, -92], odds: [120, 22] }, at: { ask: [-104, -174, 90, 'br'], tok: [96, -186], win: [-112, -115], odds: [120, 45] } }
  };
  var STEPS = ['From prompt to reply', 'Rebuild the math from memory', 'Mixed questions, on purpose', 'Numbers worth remembering', 'Traps that fail quietly']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 4, 3];
  var NAME = { cust: 'Helen', tok: 'Tokenizer', win: 'Context window', llm: 'Model', odds: 'Next token', emb: 'Embedder' };
  // the note of each stop in a step: [text, tone, the beat when it comes in]
  var NOTE = [
    { tok: ['about 6 tokens', 'violet', 0], win: ['room for the reply', 'sand', 1], llm: ['due → bill', 'violet', 2], odds: ['pick one, repeat', 'mint', 3] },
    { tok: ['count_tokens, cost', 'sand', 0], odds: ['softmax, top_p', 'sand', 1], win: ['notes_that_fit', 'sand', 1], emb: ['cosine', 'sand', 1], llm: ['attention', 'sand', 2] },
    { win: ['turn 30', 'violet', 0], tok: ['Hindi: more tokens', 'violet', 1] },
    { tok: ['about 4 characters', 'sand', 0], win: ['4,000 or 1 million', 'sand', 1], llm: ['$0.10 a million', 'sand', 2], emb: ['768 numbers', 'sand', 3] },
    { tok: ['a budget in words', 'danger', 0], emb: ['a copied cut-off', 'danger', 0], win: ['cut, with no error', 'danger', 1] }
  ];
  var HI = [[['tok'], ['win'], ['llm'], ['odds']], [['tok'], ['odds', 'win', 'emb'], ['llm', 'side']], [['win'], ['tok'], ['side']], [['tok'], ['win'], ['llm'], ['emb']], [['tok', 'emb'], ['win'], ['side']]];
  var HOT = [[['ct'], ['tw'], ['wm'], ['mo', 'lp']], [['ct'], ['mo'], ['wm']], [['tw'], ['ct'], []], [['ct'], ['tw'], ['wm'], ['te']], [['ct'], ['tw'], []]];
  var q = { n: 1, mat: 'yellow' }, ans = { n: 1, mat: 'green' };
  var bars = [{ label: 'Your', p: .62, t: '' }, { label: 'It', p: .22, t: '' }, { label: 'The', p: .1, t: '' }];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { ct: D.Connect(O.cust, O.tok, { id: 'ct', variant: v('ct') }), tw: D.Connect(O.tok, O.win, { id: 'tw', variant: v('tw') }), wm: D.Connect(O.pin, O.llm, { id: 'wm', variant: v('wm') }),
      mo: D.Connect(O.llm, O.odds, { id: 'mo', variant: v('mo') }), lp: D.Connect(O.odds, O.pout, { id: 'lp', variant: v('lp') }) };
    if (!phone) L.te = D.Connect(O.tok, O.emb, { id: 'te', variant: v('te') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var room = F.cap - 4, parts = s === 0 ? [[], [q], [q], [q, ans]][b] : s === 2 ? [{ n: room, mat: 'purple' }, q, ans] : s === 4 && at(1) ? [{ n: room, mat: 'orange' }, q, ans] : [q, ans];
    var side = s === 1 ? G.form(O.side[0], O.side[1]) : s === 2 ? G.docs(O.side[0], O.side[1]) : s === 4 && at(2) ? G.gauge(O.side[0], O.side[1]) : null;
    var sideName = ['', 'rebuild.py', 'Nine questions', '', 'Token count'][s];
    var rows = ['tokens', 'odds', 'window', 'attention'].map(function (r, i) { return { label: r, mark: at([0, 1, 1, 2][i]) ? 'ok' : null }; });
    var ents = D.Budget({ x: O.win.x, y: O.win.y, cap: F.cap, parts: parts, highlight: hi.win }) + D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bob', glasses: true, wears: 'cardigan', hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light', face: 'right' }) +
      D.Chunker({ x: O.tok.x, y: O.tok.y, highlight: hi.tok }) + D.Odds({ x: O.odds.x, y: O.odds.y, axis: 'U', gap: 2, max: phone ? 40 : 60, bars: bars, pick: s === 0 && at(3) ? 0 : null, highlight: hi.odds }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) + D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: hi.emb }) +
      (!side ? '' : s === 1 ? D.Form({ x: side.x, y: side.y, rows: rows, highlight: hi.side, enter: now(0) }) : s === 2 ? D.Docs({ x: side.x, y: side.y, count: 9, highlight: hi.side, enter: now(0) }) : D.Gauge({ x: side.x, y: side.y, value: .85, highlight: hi.side, enter: now(2) }));
    var spot = function (k) { return F.n[k] || [O[k].x, G.under(O[k])]; };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var over = Object.keys(NAME).map(function (k) { var w = spot(k); return P({ x: w[0], y: w[1], text: NAME[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('') +
      (side ? P({ x: side.x, y: G.under(side), text: sideName, tone: hi.side ? 'mint' : 'plain' }) : '') +
      Object.keys(NOTE[s]).map(function (k) { var n = NOTE[s][k], w = spot(k); return at(n[2]) ? note(T[k] || [w[0], w[1] + 23], n[0], n[1], n[2]) : ''; }).join('') +
      S({ x: T.ask[0], y: T.ask[1], text: 'When is my bill due?', tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: s === 0 && b === 0 });
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { if (!L[link]) return; pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    HOT[s][b].forEach(function (id, i) { go(id, 'p' + i, id === 'ct' ? 'req' : id === 'lp' ? 'back' : 'msg', { delay: i * 1100 }); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. The question of Helen goes through a tokenizer, a context window and a model to the odds of the next token, and a loop goes back to the window. An embedder stands on a side path. ' +
        ['Each stop is one lesson.', 'Seven functions stand next to their stops, and a file collects them.', 'A long chat fills the window, and Hindi makes more tokens.', 'Each stop has a number to remember.', 'Each stop has a trap. The window cuts the prompt with no error.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d7', title: 'Review', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['next token', '#9fd28f']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.96, "beats": [{"t": 0.5, "d": 4.65, "text": "Helen asks when her bill is due, and a tokenizer cuts the question into tokens."}, {"t": 5.9, "d": 3.767, "text": "The tokens go into the context window, with room left for the reply."}, {"t": 10.417, "d": 3.885, "text": "In the model, attention links each token to the earlier ones that matter."}, {"t": 15.052, "d": 3.608, "text": "The model scores each next token, picks one, and goes around again."}], "rule": ["insight", "Key idea", "Each stop on the path is one lesson of this section."]}, {"dur": 17.512, "beats": [{"t": 0.5, "d": 4.353, "text": "Now write the math from memory: first count the tokens, and price them."}, {"t": 5.603, "d": 5.373, "text": "Then turn scores into odds, fit notes in the window, and compare two vectors."}, {"t": 11.725, "d": 4.487, "text": "The last of the seven functions is attention, and a script checks them all."}], "rule": ["next", "Rule", "Write down what you remember first. Then reread only the one lesson that you need."]}, {"dur": 16.421, "beats": [{"t": 0.5, "d": 4.502, "text": "Real questions come mixed: why does turn 30 of a chat cost more than turn 3?"}, {"t": 5.752, "d": 5.567, "text": "Why does the same prompt cost more in Hindi? That one belongs to the tokenizer."}, {"t": 12.069, "d": 3.052, "text": "So name the stop first, and you have half the answer."}], "rule": ["tip", "Tip", "First ask which stop a question belongs to."]}, {"dur": 22.541, "beats": [{"t": 0.5, "d": 3.936, "text": "Keep a few numbers: English takes about 4 characters for each token."}, {"t": 5.186, "d": 5.862, "text": "Ollama gives about 4,000 tokens on most laptops, and hosted windows reach about 1 million."}, {"t": 11.798, "d": 4.458, "text": "A small hosted model costs about $0.10 for a million input tokens."}, {"t": 17.006, "d": 4.235, "text": "And the local embedding model returns 768 numbers for each text."}], "rule": ["warn", "Watch out", "These are rules of thumb as of October 2026. Check real usage before you budget."]}, {"dur": 14.855, "beats": [{"t": 0.5, "d": 4.189, "text": "Each stop has a trap, such as a budget in words, or a copied cut-off."}, {"t": 5.439, "d": 4.18, "text": "A small window can cut the prompt of Helen, and nobody sees an error."}, {"t": 10.369, "d": 3.186, "text": "So when an answer looks wrong, measure the tokens first."}], "rule": ["next", "Rule", "When an answer looks wrong, measure the tokens first. A quiet trap gives no error."]}]} };
  window.LESSON_STAGE = keep;
})();
