/* w05d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d6 · Build: first RAG bot, part 1: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Step 0: make_docs A -(U)-> docs D -(V)-> checker K, 8 cells a hop.
   Step 1: ingest is one zigzag chain: docs -(V)-> chunker -(U)-> embedder; the embedder fans out to the
   vectors file (V) and meta.json (U); chunks.json lies apart, in the same order as the vectors file.
   Step 2 is flat (grid: false): a Flowchart, because the model check has three endings (the right model, a size
   error, silent noise) and the silent one is the lesson. Step 3: question -(V)-> vectors -(U)-> top 4 -(V)-> MIN_SCORE -(U)-> hits.
   Step 4: docs -(U)-> vectors -(V)-> retrieve() -(U)-> pgvector (only a later option).
   Each iso step is centred on the stage: step 0 on the docs, step 1 on the Embedder (chunks.json is the mirror of
   the docs folder about it), steps 3 and 4 on the middle of the chain (the stopwatch on the centre line below it).
   The notes stand in two columns at the same distance either side of the centre, in two rows above the objects.
   Each step is a run of beats (content/w05d6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var STEPS = [
    { t: 'Seven docs, one clean folder', short: 'Ingest', sec: 0 },
    { t: 'Ingest builds the index once', short: 'meta.json', sec: 1 },
    { t: 'meta.json pins the model', short: 'Retrieve', sec: 2 },
    { t: 'Retrieve keeps the top 4 above MIN_SCORE', short: 'Size', sec: 3 },
    { t: 'A numpy file is enough here', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];

  // Step 3 is a decision with three endings, so it is a flat Flowchart (grid: false). The main path runs down one
  // column; each 'yes' or 'no' that ends the story leaves sideways.
  var flatNote = function (b, k, x, y, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
  function flatGo(pk, anims, link, id, kind, o) { pk.s += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); }
  var FLOW = { idp: 'fc',
    nodes: [{ id: 'meta', kind: 'end', x: -180, y: -145, text: 'Ingest writes meta.json', mat: 'purple' },
      { id: 'src', kind: 'ask', x: -180, y: -55, text: 'Query model from meta.json?' },
      { id: 'good', kind: 'end', x: 110, y: -55, text: 'The same model: true scores', mat: 'green' },
      { id: 'size', kind: 'ask', x: -180, y: 50, text: 'Same vector size?' },
      { id: 'err', kind: 'end', x: 110, y: 50, text: 'ValueError: rebuild the index', mat: 'orange' },
      { id: 'noise', kind: 'end', x: -180, y: 140, text: 'No crash: the scores are noise', mat: 'red' }],
    edges: [{ from: 'meta', to: 'src' }, { from: 'src', to: 'good', label: 'yes' }, { from: 'src', to: 'size', label: 'no' },
      { from: 'size', to: 'err', label: 'no' }, { from: 'size', to: 'noise', label: 'yes' }] };
  function flowScene(b) {
    var o = Object.assign({}, FLOW, { upto: [0, 1, 3, 4][b], hot: [['meta'], ['src', 'good'], ['size', 'err'], ['noise']][b],
      dim: [['src', 'good', 'size', 'err', 'noise'], ['size', 'err', 'noise'], ['good', 'noise'], ['good', 'err']][b] });   // dim what the narration has not reached, or has left
    var pk = { s: '' }, anims = [], over = '';
    over += flatNote(b, 0, 270, -150, 'provider · model · size · both prefixes · chunks', 'violet');
    if (b >= 1) over += flatNote(b, 1, 270, -110, 'retrieve reads the model and the query prefix', 'mint');
    if (b >= 2) over += flatNote(b, 2, 280, 100, 'another model: 1,536 against 768', 'danger');
    if (b >= 3) over += flatNote(b, 3, 280, 140, 'never read the model from the environment', 'danger');
    if (b === 0) flatGo(pk, anims, 'fc0', 'm0', 'msg');
    if (b === 1) { flatGo(pk, anims, 'fc0', 'm0', 'msg', { duration: 700 }); flatGo(pk, anims, 'fc1', 'm1', 'req', { delay: 700 }); }
    if (b === 2) { flatGo(pk, anims, 'fc2', 'm2', 'req', { duration: 900 }); flatGo(pk, anims, 'fc3', 'm3', 'poison', { delay: 900 }); }
    if (b === 3) { flatGo(pk, anims, 'fc2', 'm2', 'req', { duration: 900 }); flatGo(pk, anims, 'fc4', 'm4', 'poison', { delay: 900 }); }
    return { grid: false, links: '', ents: D.Flowchart(o), packets: pk.s, over: over, anims: anims,
      label: 'A flowchart for the query model. Ingest writes meta.json. Does retrieve take the query model from meta.json? Yes: the same model, so the scores are true. No: is the vector size the same? No: retrieve stops with a ValueError, and you rebuild the index. Yes: nothing crashes, and the scores are noise.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 2) return flowScene(b);
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var name = function (o, text, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o) + (o.r ? 8 : 0), text: text, tone: tone || 'plain' }); };  // a drum's name clears its side
    var pk = '', anims = [], ents = '', over_ = '', L = {};
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var notes = function (list, d) { list.forEach(function (n, k) { if (at(k)) over_ += note(k % 2 ? d : -d, k < 2 ? -150 : -116, n[0], n[1], k); }); };  // two columns at -d and +d, two rows

    if (s === 0) {
      var A = G.app(-126, 21), Dd = G.docs(-14, 77), Kc = G.form(98, 21);
      L.ad = D.Connect(A, Dd, { id: 'ad', variant: 'solid' });
      L.dk = D.Connect(Dd, Kc, { id: 'dk', variant: at(3) ? 'solid' : 'dashed' });
      ents += D.App({ x: A.x, y: A.y, highlight: now(0) || now(2) }) + D.Docs({ x: Dd.x, y: Dd.y, count: 7, highlight: now(1) }) +
        D.Form({ x: Kc.x, y: Kc.y, title: 'Checks', rows: [{ label: '7 docs', mark: at(3) ? 'ok' : '' }, { label: 'dupes', mark: at(3) ? 'ok' : '' }, { label: 'footers', mark: at(3) ? 'ok' : '' }], highlight: now(3), dim: !at(3) });
      over_ += name(A, now(2) ? 'uv run python -m rag.make_docs' : 'make_docs.py', now(2) ? 'violet' : 'plain', now(2) ? -34 : 0) + name(Dd, at(1) ? 'rag/docs/' : 'Help docs') + name(Kc, 'corpus_stats.py', at(3) ? 'mint' : 'plain');
      notes([['7 short help docs for Acme BillPay, a fake product', 'violet'], ['rag/ sits at the repo root, next to llm.py', 'ink'],
        ['python -m puts the repo root on the import path', 'sand'], ['7 docs of 63 to 89 words: a clean set', 'mint']], 260);
      if (now(0)) go('ad', 'p', 'mine');
      if (now(3)) go('dk', 'p', 'req');
      return out(L, ents, over_);
    }

    if (s === 1) {
      var Dc = G.docs(-238, 7), C = G.chunker(-126, -49), E = G.embedder(-14, 7), T = G.table(98, -49, 4, 3), M = G.form(98, 63), Ch = G.chunks(210, 7, 3);
      L.dc = D.Connect(Dc, C, { id: 'dc', variant: 'solid' });
      L.ce = D.Connect(C, E, { id: 'ce', variant: at(2) ? 'solid' : 'dashed' });
      L.et = D.Connect(E, T, { id: 'et', variant: at(3) ? 'solid' : 'dashed' });
      L.em = D.Connect(E, M, { id: 'em', variant: at(3) ? 'solid' : 'dashed' });
      ents += D.Docs({ x: Dc.x, y: Dc.y, count: 7 }) + D.Chunker({ x: C.x, y: C.y, highlight: now(0) || now(1) }) + D.Embedder({ x: E.x, y: E.y, highlight: now(2) }) +
        D.Table({ x: T.x, y: T.y, rows: 4, cols: 3, header: false, hl: now(3) ? 1 : null, dim: !at(3), highlight: false }) +
        D.Form({ x: M.x, y: M.y, rows: [{ label: 'model' }, { label: 'dims' }, { label: 'prefixes' }, { label: 'chunks' }], dim: !at(3) }) +
        D.Chunks({ x: Ch.x, y: Ch.y, cards: [{ head: at(1), c: '#b79ce6' }, { head: at(1), c: '#a9c5e8', lit: now(3) }, { head: at(1), c: '#9fd28f' }], dim: !at(3) && !now(0) && !now(1) });
      over_ += name(Dc, 'rag/docs/') + name(C, 'Chunk') + name(E, 'Embed', now(2) ? 'violet' : 'plain') +
        P({ x: T.x, y: T.y - 34, text: 'vectors.npy', tone: at(3) ? 'mint' : 'plain' }) + name(M, 'meta.json', at(3) ? 'mint' : 'plain') + P({ x: Ch.x + 20, y: Ch.y + 58, text: 'chunks.json', tone: at(3) ? 'mint' : 'plain' });
      notes([['cut at every ## heading · split over 800 characters', 'violet'], ['header "Doc title > Heading" + search_document:', 'ink'],
        ['batches of 32 · every vector to length 1', 'sand'], ['row 5 of vectors.npy = item 5 of chunks.json', 'mint']], 260);
      if (now(0)) go('dc', 'p', 'mine');
      if (now(2)) go('ce', 'p', 'mine');
      if (now(3)) { go('et', 'p', 'back', { duration: 900 }); go('em', 'q', 'msg', { duration: 900, delay: 300 }); }
      return out(L, ents, over_);
    }

    if (s === 3) {
      var Q = G.person(-210, 35), T3 = G.table(-98, -21, 4, 3), F = G.funnel(14, 35), Gt = G.gate(126, -21), Hd = G.docs(238, 35);
      var hot = [['qt'], ['qt'], ['qt', 'tf', 'fg'], ['qt', 'tf', 'fg', 'gh']][b];
      var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
      L.qt = D.Connect(Q, T3, { id: 'qt', variant: v('qt') });
      L.tf = D.Connect(T3, F, { id: 'tf', variant: v('tf') });
      L.fg = D.Connect(F, Gt, { id: 'fg', variant: v('fg') });
      L.gh = D.Connect(Gt, Hd, { id: 'gh', variant: v('gh') });
      ents += D.Person({ x: Q.x, y: Q.y, highlight: now(0) }) + D.Table({ x: T3.x, y: T3.y, rows: 4, cols: 3, header: false, hl: at(1) ? 0 : null, highlight: now(1) }) +
        D.Funnel({ x: F.x, y: F.y, in: 7, out: 4, highlight: now(2) }) + D.Gate({ x: Gt.x, y: Gt.y, state: 'open', highlight: now(2) }) + L.fg.svg +  // drawn over the gate's floor ring
        D.Docs({ x: Hd.x, y: Hd.y, count: at(3) ? 3 : null, highlight: now(3) });
      delete L.fg;
      over_ += name(Q, 'Can you waive my late fee?', now(0) ? 'sand' : 'plain') + P({ x: T3.x, y: T3.y - 34, text: '27 scores', tone: now(1) ? 'mint' : 'plain' }) +
        name(F, 'Top 4') + P({ x: Gt.x, y: Gt.y - 44, text: 'MIN_SCORE 0.5', tone: now(2) ? 'sand' : 'plain' }) + name(Hd, 'Hits', now(3) ? 'mint' : 'plain');
      notes([['search_query: prefix · model from meta.json · normalize', 'violet'], ['VECTORS @ q: one dot product per row', 'mint'],
        ['top 4, then drop each score below MIN_SCORE', 'sand'], ['one dict per hit: id, source, heading, text, score', 'ink']], 250);
      if (now(0)) go('qt', 'q', 'req');
      if (now(1)) go('qt', 'q', 'req', { duration: 900 });
      if (now(2)) { go('tf', 'r', 'mine', { duration: 900 }); go('fg', 'r2', 'mine', { duration: 900, delay: 900 }); }
      if (now(3)) go('gh', 'r', 'back');
      return out(L, ents, over_);
    }

    // s === 4: size, snapshot, and the one file that hides the storage
    var Dk = G.docs(-182, -35), T4 = G.table(-56, 28, 4, 3), R4 = G.app(70, -35), V = G.vdb(196, 28), Sw = G.stopwatch(0, 112);
    L.dt = D.Connect(Dk, T4, { id: 'dt', variant: now(2) ? 'dashed' : 'solid' });
    L.tr = D.Connect(T4, R4, { id: 'tr', variant: 'solid' });
    L.rv = D.Connect(R4, V, { id: 'rv', variant: now(3) ? 'dashed' : 'off' });
    ents += D.Docs({ x: Dk.x, y: Dk.y, count: 7, highlight: now(2) }) + D.Table({ x: T4.x, y: T4.y, rows: 4, cols: 3, header: false, highlight: now(0), hl: now(2) ? 2 : null }) +
      D.App({ x: R4.x, y: R4.y, highlight: now(3) }) + D.VectorDB({ x: V.x, y: V.y, dim: !now(3) }) +
      D.Stopwatch({ x: Sw.x, y: Sw.y, value: now(1) ? 0.04 : 0, highlight: now(1) });
    over_ += name(Dk, now(2) ? 'late-fees.md: edited' : 'rag/docs/', now(2) ? 'sand' : 'plain', now(2) ? -34 : 0) + P({ x: T4.x, y: T4.y - 42, text: now(0) ? '27 × 768 × 4 bytes' : 'vectors.npy', tone: now(0) ? 'mint' : 'plain' }) +
      name(R4, 'retrieve()', now(3) ? 'mint' : 'plain') + name(V, now(3) ? 'pgvector or Oracle, later' : 'No server', now(1) ? 'mint' : 'plain') + P({ x: Sw.x + 70, y: Sw.y + 4, text: 'a few µs', tone: now(1) ? 'mint' : 'plain' });
    notes([['27 × 768 numbers × 4 bytes: about 83 KB', 'mint'], ['exact search in microseconds, no server to run', 'mint'],
      ['the index is a snapshot: run ingest after every doc edit', 'sand'], ['retrieve() hides the storage: a move changes one file', 'ink']], 248);
    if (now(0) || now(1)) go('tr', 'p', 'req', { duration: 700 });
    if (now(2)) go('dt', 'p', 'poison');
    if (now(3)) go('rv', 'p', 'req');
    return out(L, ents, over_);

    function out(Ls, e, o) {
      return { links: Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join(''), ents: e, packets: pk, over: o, anims: anims,
        label: 'A first RAG bot on an isometric floor: a script writes seven help docs, ingest chunks, embeds and saves them as three index files, meta.json pins the model, and retrieve scores a question against every row and keeps the top four above a minimum score.' };
    }
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var file = ['make_docs.py', 'ingest.py', 'meta.json', 'retrieve.py', 'vectors.npy'][s];
    var when = s === 0 || s === 1 ? ['Once, offline', 'good'] : s === 4 && b === 2 ? ['After every doc edit', 'warn'] : ['On every question', 'good'];
    var risk = s === 0 ? (b === 3 ? ['Low: a clean set', 'good'] : ['A messy folder', 'warn'])
      : s === 1 ? (b === 3 ? ['Rows out of order', 'warn'] : ['Low', 'good'])
      : s === 2 ? (b === 2 ? ['A size error', 'warn'] : b === 3 ? ['Silent noise', 'bad'] : ['A model mix-up', 'warn'])
      : s === 3 ? (b === 2 ? ['A guessed MIN_SCORE', 'warn'] : ['Low', 'good'])
      : (b === 2 ? ['A stale index', 'bad'] : ['Low', 'good']);
    return [['Which file?', file, 'good'], ['When does it run?', when[0], when[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w05d6', title: 'Build: first RAG bot, part 1', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['chunks', '#b79ce6'], ['hits back', '#a9c5e8'], ['wrong model', '#f2a7a0']],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 34.932, "beats": [{"t": 0.5, "d": 5.802, "text": "make_docs.py writes 7 short help docs for Acme BillPay, a fake product."}, {"t": 7.052, "d": 9.498, "text": "The docs go into rag/docs/. The rag folder sits at the repo root, next to llm.py."}, {"t": 17.3, "d": 5.181, "text": "Run every file from the repo root as a module, so the import of llm.py works."}, {"t": 23.231, "d": 10.401, "text": "We run the doc checker from Loading and chunking docs. It finds 7 docs of 63 to 89 words, and no duplicates. A clean set."}], "rule": ["tip", "Tip", "Check the folder with the doc checker from Loading and chunking docs before you index it."]}, {"dur": 26.195, "beats": [{"t": 0.5, "d": 6.343, "text": "Cut each doc at its section headings: one chunk per section. Split a section over 800 characters."}, {"t": 7.593, "d": 4.753, "text": "Start each chunk with a header line, then add the search_document: prefix."}, {"t": 13.096, "d": 4.531, "text": "Embed in batches of 32, then make every vector length 1."}, {"t": 18.377, "d": 6.518, "text": "After that, save three files. Row 5 of vectors.npy belongs to item 5 of chunks.json."}], "rule": ["insight", "Key idea", "Row 5 of vectors.npy belongs to item 5 of chunks.json."]}, {"dur": 30.638, "beats": [{"t": 0.5, "d": 7.795, "text": "Ingest writes meta.json: the provider, the model, the size, both prefixes, the chunk count."}, {"t": 9.045, "d": 3.82, "text": "Retrieve reads the model and the query prefix from meta.json."}, {"t": 13.615, "d": 8.57, "text": "Another model gives 1,536 numbers against 768. Retrieve stops with a clear error."}, {"t": 22.935, "d": 6.403, "text": "With equal sizes, nothing crashes, and the scores are noise. So never read the model from the environment."}], "rule": ["next", "Rule", "Read the model and the prefixes from the index, never from the environment."]}, {"dur": 27.892, "beats": [{"t": 0.5, "d": 5.8, "text": "Embed the question with the model and the query prefix of the index, then normalize it."}, {"t": 7.05, "d": 5.785, "text": "VECTORS @ q: one dot product per row, 27 scores."}, {"t": 13.586, "d": 6.118, "text": "Keep the top 4, then drop each hit below MIN_SCORE, which starts at 0.5."}, {"t": 20.454, "d": 6.138, "text": "Each hit is a plain dict: id, source, heading, text and score."}], "rule": ["warn", "Watch for", "MIN_SCORE 0.5 is only a guess. Tune it from your own questions."]}, {"dur": 27.195, "beats": [{"t": 0.5, "d": 6.595, "text": "27 chunks × 768 numbers × 4 bytes is about 83 KB."}, {"t": 7.845, "d": 5.026, "text": "One search over every row takes a few microseconds. There is no server to run."}, {"t": 13.621, "d": 5.446, "text": "The index is a snapshot. Edit a doc, and the bot still sees the old text."}, {"t": 19.817, "d": 6.079, "text": "retrieve() hides the storage. A move to pgvector or Oracle changes one file."}], "rule": ["next", "Rule", "Run ingest again after every doc edit."]}]} };
  window.LESSON_STAGE = keep;
})();
