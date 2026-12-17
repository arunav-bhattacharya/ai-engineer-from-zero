/* w02d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d3 · Context window: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even). Everything sits one row pair up, so the name pills fit.
   One straight V line: Your app -(V, 13 cells)-> the window (a Budget tray, 16 cells) -(V, 16)-> the model.
   One cell of the tray stands for about 256 tokens, so 16 cells are a 4,096-token window (illustrative, not exact).
   The customer (step 2) and the case notes (steps 3 and 5) sit 7 cells up the U line from the app.
   Each step is a run of beats (content/w02d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { side: G.person(-308, 0), docs: G.docs(-308, 0), app: G.app(-210, 49), win: G.budget(-28, -42, 16), llm: G.model(196, -154) };
  // notes in two columns 250 px either side of the stage centre (x -7, the middle of the chain): the left column in the
  // free top-left corner, the right column in the free lower-right one
  var CL = [{ x: -257, y: -150 }, { x: -257, y: -118 }], CL2 = { x: -257, y: -108 }, CR = [{ x: 243, y: -46 }, { x: 243, y: -10 }];
  var CUST_SAY = { x: -250, y: -150 }, BOT_SAY = { x: -30, y: -158 };  // over the chain, clear of the red end wall
  var STEPS = [
    { t: 'Everything shares one window', short: 'History', sec: 0 },
    { t: 'The chat resends its history', short: 'Overflow', sec: 1 },
    { t: 'A local window cuts without a word', short: 'Context rot', sec: 2 },
    { t: 'A big window still reads poorly', short: 'Budget', sec: 3 },
    { t: 'Plan the budget before you send', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var sys = { n: 2, label: 'system', mat: 'blue' }, q = { n: 1, mat: 'yellow' }, reply = { n: 2, label: 'reply', mat: 'green' };
  var hist = function (n, label) { return { n: n, label: label, mat: 'purple' }; };
  var dis = { n: 0.8, mat: 'orange' }, note = { n: 2, label: 'note', mat: 'purple' }, gap = function (n) { return { n: n, empty: true }; };
  // the parts in the window, per step and beat
  var PARTS = [
    [[], [sys, hist(12, 'history'), q], [sys, hist(12, 'history'), q, reply], [sys, hist(12, 'history'), q, reply]],
    [[sys, q], [sys, hist(10, '9 turns'), q], [sys, hist(14, '12 turns'), q], [sys, hist(14, '12 turns'), q]],
    // the local cut keeps the end, about half a window; the start stays as a faded ghost
    [[sys, hist(21, '12 case notes'), q]].concat([0, 0, 0].map(function () {
      return [{ n: 8, label: 'cut', mat: 'purple', dim: true }, hist(7, 'end'), q]; })),
    // 113,000 of 1 million tokens is under 2 of 16 cells: drawn to scale
    [[hist(1.8, ''), q], [hist(0.6, ''), dis, hist(0.6, ''), q], [{ n: 0.5, mat: 'purple' }, { n: 0.5, mat: 'yellow' }], [hist(1.8, ''), q]],
    [[gap(14), reply], [sys, q, gap(11), reply], [sys, q, note, note, note, note, note, gap(1), reply], [sys, q, note, note, note, note, note, gap(1), reply]]
  ];
  var HOT = [[[], ['aw'], ['wm'], []], [['ca', 'aw'], ['aw'], ['aw'], []], [['ca', 'aw'], ['wm'], ['wm'], []],
    [['aw'], ['aw'], ['aw'], ['wm']], [[], ['aw'], ['ca', 'aw'], ['wm']]];
  var HI = [[['win'], ['app'], ['win'], ['win']], [['side'], ['app'], ['win'], []], [['docs'], ['win'], ['llm'], ['app']],
    [['win'], ['win'], ['win'], ['llm']], [['win'], ['win'], ['docs'], ['app']]];
  var WIN_NAME = ['Context window: 4,096 tokens', 'Context window: 4,096 tokens', 'Test server: 4,096 tokens', 'Context window: 1 million tokens', 'Context window: 4,096 tokens'];
  var LLM_NAME = ['LLM', 'LLM', 'Local model (Ollama)', 'Hosted model', 'Local model (Ollama)'];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var chat = s === 1, notes = s === 2 || s === 4;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { aw: D.Connect(O.app, O.win, { id: 'aw', variant: v('aw') }), wm: D.Connect(O.win, O.llm, { id: 'wm', variant: v('wm') }) };
    if (chat || notes) L.ca = D.Connect(chat ? O.side : O.docs, O.app, { id: 'ca', variant: v('ca') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      (chat ? D.Person({ x: O.side.x, y: O.side.y, role: 'customer', face: 'right', highlight: hi.side }) : '') +
      (notes ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 12, highlight: hi.docs }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Budget({ x: O.win.x, y: O.win.y, cap: 16, parts: PARTS[s][b], highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.app, 'Your app', 'app') + nm(O.llm, LLM_NAME[s], 'llm') + P({ x: -200, y: -60, text: WIN_NAME[s], tone: hi.win ? 'mint' : 'plain' });
    if (chat) over += nm(O.side, 'Customer', 'side');
    if (notes) over += nm(O.docs, '12 case notes', 'docs');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, from, k, max) { return S({ x: where.x, y: where.y, text: text, from: from, tail: 'bl', max: max || 260, enter: now(k) }); };
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      if (at(1)) over += pill(CL[0], 'system 600 · history 3,000 · question 80', 'violet', 1);
      if (at(2)) over += pill(CL[1], 'reply 500: in the same window', 'mint', 2);
      if (at(3)) over += pill(CR[0], '4,180 tokens: 84 over the window', 'danger', 3);
      if (at(3)) over += pill(CR[1], 'cached tokens still count', 'sand', 3);
      if (now(1)) go('aw', 'p', 'req');
      if (now(2)) go('wm', 'p', 'req');
    }
    if (s === 1) {
      over += say(CUST_SAY, ['Why was I charged twice?', 'And the fee from last week?', 'Can you check that again?', 'Can you check that again?'][b], 'person', b < 3 ? b : -1);
      over += pill(CL2, ['turn 1: 560 tokens', 'turn 10: 3,350 tokens', 'turn 13: 4,280 tokens', 'turn 13: 4,280 tokens'][b], b === 2 || b === 3 ? 'danger' : 'sand', b < 3 ? b : -1);
      if (at(3)) over += pill(CR[0], '20 turns: 70,100 input tokens', 'danger', 3);
      if (at(3)) over += pill(CR[1], 'one message per turn: 11,200', 'plain', 3);
      if (now(0)) { go('ca', 'm', 'msg', { duration: 1000 }); go('aw', 'p', 'req', { duration: 1100, delay: 1000 }); }
      if (now(1) || now(2)) go('aw', 'p', 'req', { duration: 1100 });
    }
    if (s === 2) {
      over += pill(CL[0], 'about 6,080 prompt tokens planned', 'sand', 0);
      if (at(1)) over += pill(CL[1], 'cut: the system prompt, the first notes', 'danger', 1);
      if (at(2)) over += pill(CR[0], 'no error in your code', 'danger', 2);
      if (at(2)) over += say(BOT_SAY, 'Summary: the customer disputes a charge and asks for a review.', 'bot', 2, 160);
      if (at(3)) over += pill(CR[1], 'prompt_tokens: far below the estimate', 'violet', 3);
      if (now(0)) { go('ca', 'd', 'write', { duration: 1000 }); go('aw', 'p', 'req', { duration: 1100, delay: 1000 }); }
      if (now(1)) go('wm', 'p', 'req');
      if (now(2)) go('wm', 'a', 'back', { back: true });
    }
    if (s === 3) {
      over += pill(CL[0], '113,000 of 1 million tokens: it fits', 'mint', 0);
      if (at(1)) over += pill(CL[1], 'distractors: 1 hurts, 4 hurt more', b === 1 ? 'danger' : 'plain', 1);
      if (at(2)) over += pill(CR[0], '300 focused tokens beat 113,000', 'mint', 2);
      if (at(3)) over += pill(CR[1], 'long prompt: more cost, a later first token', 'sand', 3);
      if (now(0)) go('aw', 'p', 'req');
      if (now(3)) go('wm', 'p', 'req', { duration: 1600 });
    }
    if (s === 4) {
      over += pill(CL[0], '1. reserve the reply: 500', 'mint', 0);
      if (at(1)) over += pill(CL[1], '2. system 600 + question 80', 'violet', 1);
      if (at(2)) over += pill(CR[0], '3. the best 5 of 12 notes, plus a margin', 'sand', 2);
      if (at(3)) over += pill(CR[1], 'prompt_tokens about 2,930: it all fit', 'mint', 3);
      if (now(2)) { go('ca', 'd', 'write', { duration: 1000 }); go('aw', 'p', 'req', { duration: 1100, delay: 1000 }); }
      if (now(3)) { go('wm', 'p', 'req', { duration: 1100 }); go('wm', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A context window on an isometric floor. Your app fills a tray, the context window, with the system prompt, the history, the question and room for the reply, and sends it to the model. Parts that do not fit spill off the end of the tray in red.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var full = s === 0 ? (b < 1 ? ['Empty: 4,096 tokens free', 'good'] : b < 2 ? ['3,680 of 4,096', 'good'] : ['4,180 of 4,096', 'bad'])
      : s === 1 ? (b < 1 ? ['560 tokens', 'good'] : b < 2 ? ['3,350 tokens', 'warn'] : ['Over 4,096 at turn 13', 'bad'])
      : s === 2 ? (b < 1 ? ['About 6,080 of 4,096', 'bad'] : ['Cut to fit, about half', 'warn'])
      : s === 3 ? (b === 0 ? ['113,000 of 1 million', 'good'] : b === 1 ? ['Full of look-alikes', 'warn'] : b === 2 ? ['300 focused tokens', 'good'] : ['A big prompt, a slow start', 'warn'])
      : (b < 1 ? ['500 kept for the reply', 'good'] : b < 2 ? ['1,180 planned', 'good'] : ['2,930, plus 500 for the reply', 'good']);
    var sees = s === 0 ? ['Only what is in the window', 'good'] : s === 1 ? ['The whole chat, again', 'warn']
      : s === 2 ? (b < 1 ? ['Not sent yet', 'warn'] : ['Only the end of the prompt', 'bad'])
      : s === 3 ? (b === 1 ? ['Facts and distractors', 'warn'] : b === 2 ? ['Only what matters', 'good'] : ['All 113,000 tokens', 'good'])
      : (b < 2 ? ['Not filled yet', 'warn'] : ['The best 5 notes', 'good']);
    var err = s === 0 ? (b < 2 ? ['None', 'good'] : ['84 tokens over', 'bad'])
      : s === 1 ? (b < 2 ? ['None yet', 'good'] : ['Over the window', 'bad'])
      : s === 2 ? (b < 1 ? ['Not sent yet', 'warn'] : ['No error at all', 'bad'])
      : s === 3 ? ['No error, worse answers', 'warn'] : ['None: it all fits', 'good'];
    return [['How full is the window?', full[0], full[1]], ['What does the model see?', sees[0], sees[1]], ['Any error?', err[0], err[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d3', title: 'Context window', level: 'Beginner',
    legend: [['system prompt', '#a9c5e8', 1], ['history and notes', '#cbbae6', 1], ['question', '#f6cd82', 1], ['reply', '#b3d79f', 1], ['overflow', '#e9a59b', 1]],
    viewBox: [-422, -204, 830, 345],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 25.564, "beats": [{"t": 0.5, "d": 6.341, "text": "The context window is the token budget for one call. This one holds 4,096 tokens."}, {"t": 7.591, "d": 4.115, "text": "Your app puts in the system prompt, the chat history and the question."}, {"t": 12.456, "d": 3.204, "text": "The reply needs room too, and it counts toward the same window."}, {"t": 16.411, "d": 7.854, "text": "So this call needs 4,180 tokens, 84 over. Caching makes tokens cheaper, never smaller."}], "rule": ["insight", "Key idea", "If it is not in the window, it does not exist for the model."]}, {"dur": 25.281, "beats": [{"t": 0.5, "d": 3.665, "text": "Turn 1 of a chat sends the system prompt and one question."}, {"t": 4.915, "d": 5.151, "text": "Turn 10 sends the system prompt, all nine earlier turns and the new question."}, {"t": 10.815, "d": 5.261, "text": "By turn 13, the history alone pushes the call past 4,096 tokens."}, {"t": 16.827, "d": 7.154, "text": "Over 20 turns, the chat sends 70,100 input tokens, against 11,200 without the history."}], "rule": ["warn", "Watch out", "Input grows every turn, and so do cost and wait time."]}, {"dur": 27.716, "beats": [{"t": 0.5, "d": 7.449, "text": "Your app sends 12 case notes to a local model on a test server. Its window is 4,096 tokens."}, {"t": 8.699, "d": 6.152, "text": "Ollama cuts the prompt to fit. It keeps the end, and drops the system prompt and the first notes."}, {"t": 15.602, "d": 5.143, "text": "Your code gets no error. The model answers from what is left, and the refund note is gone."}, {"t": 21.495, "d": 4.921, "text": "The cheap check: prompt_tokens comes back far below your estimate, so text was cut."}], "rule": ["warn", "The trap", "Check prompt_tokens on every call."]}, {"dur": 25.659, "beats": [{"t": 0.5, "d": 6.581, "text": "A hosted model takes 1 million tokens, so a 113,000-token case history fits easily."}, {"t": 7.831, "d": 5.982, "text": "But one look-alike passage, a distractor, hurts the answer. Four hurt more."}, {"t": 14.563, "d": 5.588, "text": "A focused prompt of about 300 tokens beat the full 113,000 for every model that Chroma tested."}, {"t": 20.9, "d": 3.459, "text": "A long prompt also costs more, and its first token arrives later."}], "rule": ["tip", "Analogy", "A clean small desk beats a big desk under a pile of papers."]}, {"dur": 25.281, "beats": [{"t": 0.5, "d": 4.98, "text": "Plan the budget. Reserve room for the reply first: 500 tokens."}, {"t": 6.23, "d": 3.809, "text": "Add the parts that you always need: the system prompt and the question."}, {"t": 10.789, "d": 5.661, "text": "Fill what is left with the best notes. Five of the twelve fit, with a margin to spare."}, {"t": 17.2, "d": 6.781, "text": "After the call, check prompt_tokens. About 2,930 means that it all fit."}], "rule": ["next", "Rule", "Reserve the reply first, then fill the rest with the best text."]}]} };
  window.LESSON_STAGE = keep;
})();
