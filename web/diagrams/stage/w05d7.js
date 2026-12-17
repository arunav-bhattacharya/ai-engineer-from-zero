/* w05d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d7 · Build: first RAG bot, part 2: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Step 0: question P -(V)-> ask.py A, smoke.py S -(U)-> A; A -(V)-> index T (retrieve) and A -(U)-> answer R.
   Step 1: rules S -(U)-> model M, and blocks C -(V)-> M (question P -(V)-> C); M -(U)-> answer R.
   Step 2 is flat (grid: false): a Flowchart, because the refusal has two checks in order (code, then the model) and
   three endings. Step 3: one zigzag chain, 8 cells a hop: question -(V)-> index -(U)-> hit list -(V)-> model -(U)->
   answer; the sources run from the hit list to the answer with one bend.
   Step 4: question -(V)-> index -(U)-> ask.py, which asks one of two chat models (V: Ollama, U: Claude).
   Step 5: smoke.py -(U)-> retrieve with MIN_SCORE -(V)-> a results grid, one row per question.
   Each iso step is centred on the stage: step 0 on ask.py (its four spokes are two mirror pairs), step 1 near the
   model, steps 3 to 5 on the middle of their chains. The notes stand in two columns at the same distance either side
   of the centre, in two rows above the objects (step 0: one row above and one below). In step 3 the source line
   sits 30 px below the middle of the bent sources link.
   Each step is a run of beats (content/w05d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var STEPS = [
    { t: 'Two files finish the bot', short: 'Prompt', sec: 0 },
    { t: 'Rules in the system prompt, blocks in the user message', short: 'Refusal', sec: 1 },
    { t: 'Code refuses first, the model second', short: 'Sources', sec: 2 },
    { t: 'Sources come from your hit list', short: 'Models', sec: 3 },
    { t: 'Swap the chat model, keep the search', short: 'Smoke test', sec: 4 },
    { t: 'A PASS checks retrieval only', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];

  // Step 3 is two checks in order with three endings, so it is a flat Flowchart (grid: false). The question comes
  // down into the first check; each 'yes' goes right, to the next check, and each 'no' goes down, to a refusal.
  var flatNote = function (b, k, x, y, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
  function flatGo(pk, anims, link, id, kind, o) { pk.s += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); }
  function flowScene(b) {
    var o = { idp: 'fc',
      nodes: [{ id: 'q', kind: 'end', x: -290, y: -150, text: b < 2 ? 'Who won the 1998 World Cup?' : 'Does Acme BillPay accept Bitcoin?', mat: 'orange', maxW: 220 },
        { id: 'pass', kind: 'ask', x: -290, y: -60, text: 'A chunk above MIN_SCORE?' },
        { id: 'code', kind: 'end', x: -290, y: 60, text: 'Code refuses: no model call', mat: 'green', maxW: 200 },
        { id: 'read', kind: 'step', x: -70, y: -60, text: 'The model reads the blocks', mat: 'blue', maxW: 130 },
        { id: 'ans', kind: 'ask', x: 150, y: -60, text: 'Answer in the blocks?' },
        { id: 'same', kind: 'end', x: 150, y: 60, text: 'The model: the same refusal sentence', mat: 'green' },
        { id: 'reply', kind: 'end', x: 356, y: -60, text: 'A reply that cites [n]', mat: 'blue', maxW: 170 }],
      edges: [{ from: 'q', to: 'pass' }, { from: 'pass', to: 'code', label: 'no' }, { from: 'pass', to: 'read', label: 'yes' },
        { from: 'read', to: 'ans' }, { from: 'ans', to: 'same', label: 'no' }, { from: 'ans', to: 'reply', label: 'yes' }],
      upto: [0, 1, 2, 5][b], hot: [['pass'], ['code'], ['read'], ['ans', 'same']][b],
      dim: [['code', 'read', 'ans', 'same', 'reply'], ['read', 'ans', 'same', 'reply'], ['code', 'ans', 'same', 'reply'], ['code', 'reply']][b] };
    var pk = { s: '' }, anims = [], over = '';
    if (b < 2) over += flatNote(b, 0, -20, -150, 'all scores below 0.5', 'danger');
    if (b === 1) over += flatNote(b, 1, -290, 120, 'cheap and certain', 'mint');
    if (b >= 2) over += flatNote(b, 2, -20, -150, 'a near miss: some chunks pass', 'sand');
    if (b === 3) over += flatNote(b, 3, 150, 125, 'the same sentence as the code refusal', 'mint');
    if (b === 0) flatGo(pk, anims, 'fc0', 'q0', 'req');
    if (b === 1) { flatGo(pk, anims, 'fc0', 'q0', 'req', { duration: 700 }); flatGo(pk, anims, 'fc1', 'q1', 'req', { delay: 700 }); }
    if (b === 2) { flatGo(pk, anims, 'fc0', 'q0', 'req', { duration: 700 }); flatGo(pk, anims, 'fc2', 'c2', 'mine', { delay: 700 }); }
    if (b === 3) { flatGo(pk, anims, 'fc3', 'c3', 'mine', { duration: 800 }); flatGo(pk, anims, 'fc4', 'a4', 'back', { delay: 800 }); }
    return { grid: false, links: '', ents: D.Flowchart(o), packets: pk.s, over: over, anims: anims,
      label: 'A flowchart for a refusal. First check, in code: is a chunk above MIN_SCORE? For the World Cup question, no: code refuses, and the model gets no call. For the Bitcoin question, yes: the model reads the blocks. Second check, by the model: is the answer in the blocks? No: the model gives the same refusal sentence. Yes: a reply that cites [n].' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 2) return flowScene(b);
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
    var pk = '', anims = [], ents = '', over_ = '', L = {};
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var notes = function (list, d, y2) { list.forEach(function (n, k) { if (at(k)) over_ += note(k % 2 ? d : -d, k < 2 ? -150 : y2 || -116, n[0], n[1], k); }); };  // two columns at -d and +d, two rows

    if (s === 0) {
      var Q = G.person(-112, 42), S = G.form(-112, -70), A = G.app(0, -14), T = G.table(112, -70, 4, 3), R = G.receipt(112, 42);
      L.qa = D.Connect(Q, A, { id: 'qa', variant: 'solid' });
      L.sa = D.Connect(S, A, { id: 'sa', variant: at(3) ? 'solid' : 'dashed' });
      L.at = D.Connect(A, T, { id: 'at', variant: at(2) ? 'solid' : 'dashed' });
      L.ar = D.Connect(A, R, { id: 'ar', variant: at(1) ? 'solid' : 'dashed' });
      ents += D.Person({ x: Q.x, y: Q.y }) + D.Form({ x: S.x, y: S.y, title: 'smoke', rows: [{ mark: at(3) ? 'ok' : '' }, { mark: at(3) ? 'ok' : '' }, { mark: at(3) ? 'bad' : '' }, { mark: at(3) ? 'ok' : '' }], highlight: now(3), dim: !at(3) && !now(0) }) +
        D.App({ x: A.x, y: A.y, highlight: now(0) || now(1) }) + D.Table({ x: T.x, y: T.y, rows: 4, cols: 3, header: false, hl: now(2) ? [0, 1] : null, highlight: now(2) }) +
        D.Receipt({ x: R.x, y: R.y, lines: 3, total: '[1]', highlight: now(1) });
      over_ += name(Q, 'Question') + P({ x: S.x, y: S.y - 30, text: 'smoke.py', tone: now(3) ? 'mint' : 'plain' }) + name(A, 'ask.py', now(0) ? 'violet' : 'plain') +
        P({ x: T.x, y: T.y - 42, text: 'retrieve(): hits', tone: now(2) ? 'mint' : 'plain' }) + P({ x: R.x + 76, y: R.y + 20, text: '(text, hits)', tone: now(1) ? 'mint' : 'plain' });
      notes([['two files join rag/: ask.py and smoke.py', 'violet'], ['answer(question) returns (text, hits)', 'mint'],
        ['a hit: one chunk from retrieve(), with its score', 'sand'], ['smoke.py: 8 questions, the expected doc?', 'ink']], 262, 142);
      if (now(0)) go('qa', 'q', 'req');
      if (now(1)) go('ar', 'r', 'back');
      if (now(2)) { go('at', 'q', 'req', { duration: 800 }); go('at', 'r', 'back', { duration: 800, delay: 800, back: true }); }
      if (now(3)) go('sa', 'q', 'msg');
      return out(L, ents, over_);
    }

    if (s === 1) {
      var Sy = G.form(-84, -84), C = G.chunks(-84, 28, 2), Q1 = G.person(-196, 84), M = G.model(28, -28), R1 = G.receipt(140, 28);
      L.sm = D.Connect(Sy, M, { id: 'sm', variant: now(1) ? 'dashed' : 'solid' });
      L.qc = D.Connect(Q1, C, { id: 'qc', variant: at(1) ? 'solid' : 'dashed' });
      L.cm = D.Connect(C, M, { id: 'cm', variant: at(1) ? 'solid' : 'dashed' });
      L.mr = D.Connect(M, R1, { id: 'mr', variant: now(3) ? 'solid' : 'dashed' });
      ents += D.Form({ x: Sy.x, y: Sy.y, rows: [{ label: 'only blocks' }, { label: 'cite [n]' }, { label: 'refusal' }, { label: '< 80 words' }], highlight: now(0) || now(2) }) +
        D.Chunks({ x: C.x, y: C.y, cards: [{ c: '#b79ce6', head: true, n: 1 }, { c: '#a9c5e8', head: true, n: 2 }], highlight: now(1) }) + D.Person({ x: Q1.x, y: Q1.y }) +
        D.Model({ x: M.x, y: M.y, highlight: now(3) }) + D.Receipt({ x: R1.x, y: R1.y, lines: 3, total: '[1]', dim: !now(3) });
      over_ += P({ x: Sy.x - 70, y: Sy.y + 20, text: 'System prompt', tone: now(0) ? 'violet' : 'plain' }) + P({ x: C.x + 64, y: C.y + 44, text: 'User message: [1] [2]', tone: now(1) ? 'violet' : 'plain' }) +
        name(Q1, 'Can I pay with a credit card?') + name(M, 'Chat model', now(3) ? 'mint' : 'plain') + P({ x: R1.x + 70, y: R1.y + 20, text: 'Answer', tone: 'plain' });
      notes([['the rules: the same for every question', 'violet'], ['[1] (source > heading), then Question:', 'ink'],
        ['only blocks · cite [n] · one refusal · under 80 words', 'sand'], ['temperature=0: the most likely token, best effort', 'mint']], 256);
      if (now(0)) go('sm', 'p', 'msg');
      if (now(1)) { go('qc', 'q', 'req', { duration: 800 }); go('cm', 'p', 'mine', { duration: 800, delay: 800 }); }
      if (now(2)) go('sm', 'p', 'msg');
      if (now(3)) go('mr', 'r', 'back');
      return out(L, ents, over_);
    }

    if (s === 3) {
      var Q2 = G.person(-224, 42), T2 = G.table(-112, -14, 4, 3), H = G.docs(0, 42), M2 = G.model(112, -14), R2 = G.receipt(224, 42);
      var cite3 = b < 2;
      L.qt = D.Connect(Q2, T2, { id: 'qt', variant: 'solid' });
      L.tg = D.Connect(T2, H, { id: 'tg', variant: 'solid' });
      L.gm = D.Connect(H, M2, { id: 'gm', variant: 'solid' });
      L.mr = D.Connect(M2, R2, { id: 'mr', variant: 'solid' });
      if (at(2)) L.hr = D.Connect(H, R2, { id: 'hr', variant: 'dashed', prefer: 'U' });
      ents += D.Person({ x: Q2.x, y: Q2.y, highlight: false }) + D.Table({ x: T2.x, y: T2.y, rows: 4, cols: 3, header: false, status: null });
      ents += D.Docs({ x: H.x, y: H.y, count: 2, highlight: now(2) });
      ents += D.Model({ x: M2.x, y: M2.y, mat: cite3 ? 'orange' : 'blue', dim: false, highlight: now(1) }) +
        D.Receipt({ x: R2.x, y: R2.y, lines: at(3) ? 2 : 3, total: cite3 ? '[1] [3]' : '[1]', highlight: now(3) });
      over_ += P({ x: Q2.x, y: G.under(Q2), text: 'Can I pay with a credit card?', tone: 'plain' }) + P({ x: T2.x, y: T2.y - 42, text: 'Index', tone: 'plain' }) +
        P({ x: H.x - 40, y: G.under(H), text: 'Hit list: 2 blocks', tone: at(2) ? 'mint' : 'plain' })  // left of the sources link
        +
        name(M2, 'Chat model', cite3 ? 'danger' : 'plain') +
        P({ x: R2.x + 76, y: R2.y + 20, text: cite3 ? 'cites [3]?' : 'Answer [1]', tone: cite3 ? 'danger' : 'plain' });
      if (at(3)) { var hm = G.pathMid(L.hr.pts); over_ += P({ x: hm[0], y: hm[1] + 30, text: '[1] payment-methods.md > Not accepted (score 0.74)', tone: 'mint' }); }  // 30 px below the bend
      notes([['you sent 2 blocks · the reply cites [1] and [3]', 'danger'], ['the model writes [n] like any other words', 'sand'],
        ['print the sources from your own hit list', 'mint'], ['one line per hit: doc > heading (score)', 'ink']], 262);
      if (now(0)) go('mr', 'r', 'poison');
      if (now(2) || now(3)) go('hr', 'p', 'back');
      return out(L, ents, over_);
    }

    if (s === 4) {
      var Q4 = G.person(-182, 35), T4 = G.table(-70, -21, 4, 3), A4 = G.app(42, 35), Lo = G.model(154, -21), Cl = G.model(154, 91);
      var full = now(3);
      L.qt = D.Connect(Q4, T4, { id: 'qt', variant: 'solid' });
      L.ta = D.Connect(T4, A4, { id: 'ta', variant: 'solid' });
      L.al = D.Connect(A4, Lo, { id: 'al', variant: now(0) || now(1) ? 'dashed' : 'solid' });
      L.ac = D.Connect(A4, Cl, { id: 'ac', variant: now(0) || now(1) ? 'solid' : 'off' });
      ents += D.Person({ x: Q4.x, y: Q4.y }) + D.Table({ x: T4.x, y: T4.y, rows: 4, cols: 3, header: false, highlight: now(1) }) + D.App({ x: A4.x, y: A4.y }) +
        D.Model({ x: Lo.x, y: Lo.y, highlight: now(2) || full, mat: full ? 'orange' : 'blue' }) + D.Model({ x: Cl.x, y: Cl.y, mat: 'purple', highlight: now(0), dim: at(2) });
      over_ += P({ x: Q4.x + 30, y: G.under(Q4), text: 'How much is the late fee?', tone: 'plain' }) + P({ x: T4.x, y: T4.y - 42, text: 'nomic-embed-text (meta.json)', tone: now(1) ? 'mint' : 'plain' }) + name(A4, 'ask.py') +
        P({ x: Lo.x + 40, y: G.under(Lo), text: full ? 'Ollama: prompt cut' : 'Ollama · 4096', tone: full ? 'danger' : now(2) ? 'sand' : 'plain' }) + P({ x: Cl.x + 70, y: Cl.y + 10, text: 'Claude', tone: now(0) ? 'violet' : 'plain' });
      notes([['LLM_PROVIDER picks the chat model', 'violet'], ['meta.json keeps the embeddings: same sources', 'mint'],
        ['under 24 GB of GPU memory: about 4,000 tokens', 'sand'], ['20 chunks: about 4,000 tokens · cut, no warning', 'danger']], 262);
      if (now(0)) go('ac', 'p', 'req');
      if (now(1)) go('qt', 'q', 'req');
      if (now(2)) go('al', 'p', 'req');
      if (full) go('al', 'p', 'poison');
      return out(L, ents, over_);
    }

    // s === 5: the smoke test
    var Sm = G.app(-140, 42), G5 = G.gate(-28, 98), Res = G.table(84, 42, 8, 3);
    var stat = [['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'bad'], ['ok', 'bad', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok'], ['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'bad'], ['bad', 'bad', 'bad', 'bad', 'bad', 'bad', 'bad', 'ok']][b];
    L.sg = D.Connect(Sm, G5, { id: 'sg', variant: 'solid' });
    L.gr = D.Connect(G5, Res, { id: 'gr', variant: 'solid' });
    ents += D.App({ x: Sm.x, y: Sm.y, highlight: now(0) }) + D.Gate({ x: G5.x, y: G5.y, state: 'open', highlight: now(2) || now(3) }) +
      D.Table({ x: Res.x, y: Res.y, rows: 8, cols: 3, header: false, status: stat, hl: now(1) ? 1 : now(2) ? 7 : null, highlight: now(0) });
    over_ += name(Sm, 'smoke.py') + P({ x: G5.x, y: G5.y - 44, text: now(3) ? 'MIN_SCORE 0.9' : 'MIN_SCORE', tone: now(3) ? 'danger' : now(2) ? 'sand' : 'plain' }) +
      P({ x: Res.x + 140, y: Res.y + 46, text: now(3) ? '1/8 passed' : now(1) ? 'MISS: a real question' : now(2) ? 'MISS: off-topic' : '7/8 passed', tone: now(3) || now(1) || now(2) ? 'danger' : 'mint' });
    notes([['PASS: the expected doc is among the hits', 'mint'], ['MISS, real question: the right chunk scored too low', 'sand'],
      ['MISS, off-topic question: MIN_SCORE is too low', 'sand'], ['MIN_SCORE 0.9: it looks like a broken bot', 'danger']], 262);
    if (now(0)) { go('sg', 'q', 'req', { duration: 800 }); go('gr', 'r', 'back', { duration: 800, delay: 800 }); }
    if (now(3)) go('sg', 'q', 'poison');
    return out(L, ents, over_);

    function out(Ls, e, o) {
      return { links: Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join(''), ents: e, packets: pk, over: o, anims: anims,
        label: 'A first RAG bot answers on an isometric floor: a question is searched, the hits become numbered blocks under strict rules, the model answers with citations or one exact refusal sentence, code refuses when no chunk passes the minimum score, and the sources come from the hit list.' };
    }
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var call = s === 2 && b < 2 ? ['No', 'good'] : s === 5 ? ['No: retrieval only', 'good'] : s === 0 && b === 2 ? ['Not yet', 'good'] : ['Yes', 'good'];
    var src = s === 3 && b < 2 ? ['The model text', 'bad'] : ['Your hit list', 'good'];
    var risk = s === 2 ? (b === 0 ? ['A guess from memory', 'warn'] : ['Low', 'good'])
      : s === 3 ? (b < 2 ? ['A made-up citation', 'bad'] : ['Low', 'good'])
      : s === 4 ? (b === 3 ? ['A prompt cut in silence', 'bad'] : b === 2 ? ['A small context', 'warn'] : ['Low', 'good'])
      : s === 5 ? (b === 3 ? ['A threshold set too high', 'bad'] : b === 0 ? ['Low', 'good'] : ['A MISS to read', 'warn'])
      : ['Low', 'good'];
    return [['Does the model get a call?', call[0], call[1]], ['Where do the sources come from?', src[0], src[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w05d7', title: 'Build: first RAG bot, part 2', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['chunks', '#b79ce6'], ['answer back', '#a9c5e8'], ['made up or cut', '#f2a7a0']],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.832, "beats": [{"t": 0.5, "d": 4.102, "text": "Two files join rag/: ask.py and smoke.py."}, {"t": 5.352, "d": 4.555, "text": "answer(question) returns a pair: the reply text and the hits."}, {"t": 10.656, "d": 2.894, "text": "A hit is one chunk from retrieve(), with its score."}, {"t": 14.3, "d": 4.232, "text": "smoke.py runs 8 questions, and checks that the expected doc came back."}], "rule": ["tip", "Tip", "answer() returns (text, hits). Keep that shape for weeks 6 and 7."]}, {"dur": 23.45, "beats": [{"t": 0.5, "d": 4.289, "text": "The system prompt holds the rules. They stay the same for every question."}, {"t": 5.539, "d": 4.459, "text": "The user message holds numbered blocks, such as [1] (payment-methods.md > Not accepted), then the question."}, {"t": 10.748, "d": 5.904, "text": "Rules: only the blocks, cite [n], one exact refusal sentence, under 80 words."}, {"t": 17.402, "d": 4.748, "text": "temperature=0 asks for the most likely token. It is a best effort."}], "rule": ["insight", "Key idea", "One exact refusal sentence lets code count refusals."]}, {"dur": 25.696, "beats": [{"t": 0.5, "d": 5.548, "text": "Who won the 1998 World Cup? No chunk passes MIN_SCORE."}, {"t": 6.798, "d": 6.451, "text": "Code refuses at once. The model gets no call: cheap and certain."}, {"t": 14.0, "d": 5.46, "text": "Does Acme BillPay accept Bitcoin? Chunks pass, and the model reads them."}, {"t": 20.21, "d": 4.186, "text": "The answer is not in the chunks, so the model gives the same refusal sentence."}], "rule": ["next", "Rule", "Refuse in code when no chunk passes the threshold."]}, {"dur": 22.624, "beats": [{"t": 0.5, "d": 4.604, "text": "You sent 2 blocks. The reply cites [1] and [3]."}, {"t": 5.854, "d": 4.889, "text": "The model writes citation numbers like any other words, so [3] is made up."}, {"t": 11.493, "d": 4.051, "text": "Print the sources from your own hit list. It holds what the model saw."}, {"t": 16.294, "d": 5.03, "text": "[1] payment-methods.md > Not accepted (score 0.74)"}], "rule": ["next", "Rule", "Print the sources from your own hit list, never from the text of the model."]}, {"dur": 24.391, "beats": [{"t": 0.5, "d": 3.431, "text": "LLM_PROVIDER picks the chat model: Ollama or Claude."}, {"t": 4.681, "d": 4.315, "text": "meta.json keeps the embeddings, so the sources and scores stay the same."}, {"t": 9.746, "d": 6.056, "text": "Below 24 GB of GPU memory, the default context of Ollama is about 4,000 tokens."}, {"t": 16.552, "d": 6.539, "text": "20 chunks alone come to about 4,000 tokens. The llamacpp runner can cut the rest with no warning."}], "rule": ["warn", "Watch for", "Ollama cuts long prompts at about 4,000 tokens, with no warning."]}, {"dur": 23.188, "beats": [{"t": 0.5, "d": 5.095, "text": "8 questions. A PASS means that the expected doc was among the hits."}, {"t": 6.345, "d": 3.815, "text": "A MISS on a real question: the right chunk scored too low."}, {"t": 10.91, "d": 4.156, "text": "A MISS on the off-topic question: MIN_SCORE is too low."}, {"t": 15.817, "d": 6.071, "text": "MIN_SCORE 0.9: almost every real question misses. It looks like a broken bot."}], "rule": ["insight", "Key idea", "A MISS on the off-topic question means that MIN_SCORE is too low."]}]} };
  window.LESSON_STAGE = keep;
})();
