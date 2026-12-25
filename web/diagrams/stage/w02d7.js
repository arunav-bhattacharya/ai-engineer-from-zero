/* w02d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d7 · Review: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w02d7.tour.json). Customer -(U)-> tokenizer -(V)-> window (a Budget tray along V) -(U)-> model -(V)-> next token -(-U)-> window: the loop.
   The embedder stands on a side path. Each step puts the ticket, the number, the function or the habit of a stop next to that stop.
   One free place holds what the step uses: the board of Helen, the scripts, the log. The bars are illustrative. */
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
  var STEPS = ['Three tickets and no error', 'From prompt to reply', 'Which stop has the fault?', 'Three tickets, three scripts', 'Numbers worth remembering', 'When to use the path', 'Rebuild the math from memory', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 4, 3, 3, 4, 3, 3, 3];
  var NAME = { cust: 'Customer', tok: 'Tokenizer', win: 'Context window', llm: 'Model', odds: 'Next token', emb: 'Embedder' };
  // the note of each stop in a step: [text, tone, the beat when it comes in]
  var NOTE = [
    { odds: ['strange, no error', 'danger', 1] },
    { tok: ['about 6 tokens', 'violet', 0], win: ['rules + chat', 'sand', 1], llm: ['due → bill', 'violet', 2], odds: ['pick one, repeat', 'mint', 3] },
    { tok: ['1 · high cost', 'danger', 0], win: ['2 · lost rule', 'danger', 1], odds: ['3 · two answers', 'danger', 2] },
    { tok: ['29 or 9 tokens', 'mint', 0], win: ['oldest goes out', 'mint', 1], odds: ['temperature 0', 'mint', 2] },
    { tok: ['4 characters', 'sand', 0], win: ['4,000 or 1 million', 'sand', 1], llm: ['$0.10 a million', 'sand', 2], emb: ['768 numbers', 'sand', 3] },
    { win: ['add the page', 'mint', 1], odds: ['strange result', 'danger', 2] },
    { tok: ['count_tokens, cost', 'sand', 0], odds: ['softmax, top_p', 'sand', 1], win: ['notes_that_fit', 'sand', 1], emb: ['cosine', 'sand', 1], llm: ['attention', 'sand', 2] },
    { win: ['30 turns', 'violet', 1] }
  ];
  var HI = [[['cust'], ['odds'], ['side']], [['tok'], ['win'], ['llm'], ['odds']], [['tok', 'side'], ['win'], ['odds']], [['tok'], ['win'], ['odds']], [['tok'], ['win'], ['llm'], ['emb']], [['side'], ['win'], ['tok', 'odds']], [['tok'], ['odds', 'win', 'emb'], ['llm', 'side']], [['side'], ['win'], ['side']]];
  var HOT = [[['ct', 'tw'], ['wm', 'mo'], []], [['ct'], ['tw'], ['wm'], ['mo', 'lp']], [['ct'], ['tw'], ['mo']], [['ct'], ['tw'], ['mo']], [['ct'], ['tw'], ['wm'], ['te']], [[], ['tw'], ['ct', 'tw', 'wm', 'mo']], [['ct'], ['mo'], ['wm']], [['ct'], ['tw'], []]];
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
    var room = F.cap - 4, parts = s === 1 ? [[], [q], [q], [q, ans]][b] : s === 2 && at(1) || s === 7 && at(1) ? [{ n: room, mat: 'orange' }, q, ans] : s === 3 && at(1) ? [{ n: room - 2, mat: 'purple' }, q, ans] : [q, ans];
    var kind = ['docs', '', 'docs', 'form', '', 'receipt', 'form', s === 7 && at(2) ? 'gauge' : 'receipt'][s], side = kind ? G[kind](O.side[0], O.side[1]) : null;
    var sideName = ['Three tickets', '', 'Three tickets', 'Scripts', '', 'Log', 'rebuild.py', at(2) ? 'Token count' : 'Log'][s];
    var rows = s === 3 ? ['count', 'fit', 'runs'].map(function (r, i) { return { label: r, mark: at(i) ? 'ok' : null }; }) : ['tokens', 'odds', 'window', 'attention'].map(function (r, i) { return { label: r, mark: at([0, 1, 1, 2][i]) ? 'ok' : null }; });
    var ents = D.Budget({ x: O.win.x, y: O.win.y, cap: F.cap, parts: parts, highlight: hi.win }) + D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      D.Chunker({ x: O.tok.x, y: O.tok.y, highlight: hi.tok }) + D.Odds({ x: O.odds.x, y: O.odds.y, axis: 'U', gap: 2, max: phone ? 40 : 60, bars: bars, pick: s === 1 && at(3) || s === 3 && at(2) ? 0 : null, highlight: hi.odds }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) + D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: hi.emb }) +
      (!side ? '' : kind === 'form' ? D.Form({ x: side.x, y: side.y, rows: rows, highlight: hi.side, enter: now(0) }) : kind === 'docs' ? D.Docs({ x: side.x, y: side.y, count: 3, highlight: hi.side, enter: s === 0 && now(0) }) : kind === 'receipt' ? D.Receipt({ x: side.x, y: side.y, highlight: hi.side, enter: now(0) }) : D.Gauge({ x: side.x, y: side.y, value: .85, highlight: hi.side, enter: now(2) }));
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
      label: 'The map of the lesson. ' + STEPS[s].t + '. A question of a customer goes through a tokenizer, a context window and a model to the odds of the next token, and a loop goes back to the window. An embedder stands on a side path. ' +
        ['Three tickets of Helen say that the results are strange, with no error.', 'Each stop is one lesson.', 'The cost belongs to the tokenizer, the lost rule to the window, the two answers to the pick.', 'Three scripts repair the three stops.', 'Each stop has a number to remember.', 'Helen reads the log first, and uses the path only for a strange result.', 'Seven functions stand next to their stops, and a file collects them.', 'The token count goes into the log, and a long chat tests the window.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d7', title: 'Review', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['next token', '#9fd28f']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.954, "beats": [{"t": 0.5, "d": 5.081, "text": "A customer writes to the bot of Helen, and each message goes through the same machines."}, {"t": 6.331, "d": 4.702, "text": "Something on this way gives strange results, and every call reports success."}, {"t": 11.783, "d": 2.871, "text": "So Helen checks the way, one machine after the other."}], "rule": ["insight", "Key idea", "Status 200 says that a call worked. It does not say that the answer is right."]}, {"dur": 18.056, "beats": [{"t": 0.5, "d": 3.046, "text": "The tokenizer turns the message into numbers."}, {"t": 4.296, "d": 4.085, "text": "The numbers go into the window, next to the rules and the old messages."}, {"t": 9.131, "d": 2.943, "text": "The model links each token to the earlier ones."}, {"t": 12.823, "d": 3.933, "text": "One token comes out, goes back into the window, and the next round starts."}], "rule": ["tip", "Tip", "Draw these machines from memory. Then compare."]}, {"dur": 10.39, "beats": [{"t": 0.5, "d": 2.15, "text": "The high cost belongs to the tokenizer."}, {"t": 3.4, "d": 2.107, "text": "The lost rule belongs to the window."}, {"t": 6.257, "d": 2.833, "text": "The two answers belong to the pick of the next token."}], "rule": ["next", "Rule", "Give each ticket its place before you open the code."]}, {"dur": 15.281, "beats": [{"t": 0.5, "d": 5.767, "text": "A script counts one message in Hindi: 29 tokens, or 9 with a newer tokenizer."}, {"t": 7.017, "d": 3.932, "text": "A small function drops the oldest messages before the window is full."}, {"t": 11.699, "d": 2.281, "text": "Temperature 0 makes the pick steady."}], "rule": ["next", "Rule", "One ticket, one script, one change."]}, {"dur": 21.515, "beats": [{"t": 0.5, "d": 3.602, "text": "At the tokenizer, remember 4 characters for each English token."}, {"t": 4.852, "d": 5.202, "text": "At the window, remember 4,000 for a small server and 1 million for a large service."}, {"t": 10.805, "d": 4.131, "text": "At the model, remember $0.10 for a million input tokens."}, {"t": 15.685, "d": 4.529, "text": "And the embedding model makes a list of 768 numbers from each text."}], "rule": ["warn", "Watch out", "These numbers are from October 2026. Prices and models change."]}, {"dur": 15.185, "beats": [{"t": 0.5, "d": 3.781, "text": "An error in the log needs no search: Helen reads its text."}, {"t": 5.031, "d": 4.088, "text": "A missing fact needs a better prompt, so she adds the right page."}, {"t": 9.869, "d": 4.016, "text": "Only a strange result with no error sends her along the machines."}], "rule": ["tip", "Tip", "Take the fastest check first."]}, {"dur": 14.719, "beats": [{"t": 0.5, "d": 3.743, "text": "Two functions sit at the tokenizer: the count and the price."}, {"t": 4.993, "d": 4.309, "text": "The sampling functions, the window function and the vector function sit at their machines."}, {"t": 10.052, "d": 3.367, "text": "The last one is attention, and a script checks all seven."}], "rule": ["next", "Rule", "Write down what you remember first. Then reread only the one lesson that you need."]}, {"dur": 11.83, "beats": [{"t": 0.5, "d": 3.034, "text": "The token count of each call goes into the log."}, {"t": 4.284, "d": 2.965, "text": "A test with a long chat fills the window on purpose."}, {"t": 7.998, "d": 2.532, "text": "Now the count shows the fault before a customer does."}], "rule": ["next", "Rule", "When an answer looks wrong, look at the token count first."]}]} };
  window.LESSON_STAGE = keep;
})();
