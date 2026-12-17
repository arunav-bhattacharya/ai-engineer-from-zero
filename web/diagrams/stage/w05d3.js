/* w05d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d3 · Embedding models: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Chunks come in along U and questions along V; both meet one Embedder (the model):
   Docs -(U, 8 cells)-> Embedder <-(V, 8)- Person; the map is 14 cells along U, the gate 8 and the vector DB 14.
   The right side changes per step, always along U from the Embedder: a meaning map (steps 0, 1, 4),
   coins (step 2), a size gate and a vector DB (step 3), a test table (step 5). A config form reaches the
   Embedder along V in step 5, 9 cells, the mirror of the test table. The positions below are before each step's shift:
   every object of a step moves by DX[s] (whole cells) so that the step's chain is centred on the stage; the notes
   stand in two columns at the same distance either side of the centre. The hourglass is on the centre line below the
   Embedder, and the MTEB podium is the mirror of the docs.
   Each step is a run of beats (content/w05d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var BLUE = '#a9c5e8', ORANGE = '#f3b47f', GREEN = '#b3d79f', VIOLET = '#cbbae6', RED = '#f2a7a0', YEL = '#f6cd82';
  var O0 = {
    docs: G.docs(-210, -77), you: G.person(-210, 35), emb: G.embedder(-98, -21),
    map: G.meaningMap(98, 77, 60), coins: G.coins(14, 35, [1]), gate: G.gate(14, 35), vdb: G.vdb(98, 77),
    table: G.table(28, 42, 5, 3), form: G.form(28, -84), vault: G.vault(-294, -21), podium: G.podium(210, -77),
    glass: G.hourglass(-98, 91)
  };
  var DX = [0, 0, 84, 56, -28, 0];  // per step: the chain's middle onto the stage centre
  var STEPS = [
    { t: 'Text in, one vector out', short: 'Prefixes', sec: 0 },
    { t: 'Prefixes tell the model the job', short: 'Price', sec: 1 },
    { t: 'Price rarely decides', short: 'Size', sec: 2 },
    { t: 'Dimensions decide storage and limits', short: 'Normalize', sec: 3 },
    { t: 'A cut vector is shorter than 1', short: 'Pick', sec: 4 },
    { t: 'Pick a model, then pin it', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var O = {};
    Object.keys(O0).forEach(function (k) { O[k] = Object.assign({}, O0[k], { x: O0[k].x + DX[s] }); });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var modelB = s === 0 && now(3);
    var useMap = s === 0 || s === 1 || s === 4, useCoins = s === 2, useGate = s === 3 && at(2), useVdb = s === 3;
    var useTable = s === 5 && at(2), useForm = s === 5 && at(3);
    var useDocs = s !== 4, useYou = s <= 1 || s === 5;
    // links: solid while they carry traffic in this beat
    var HOT = {
      0: [['qe', 'em'], ['qe', 'em'], ['qe', 'em'], ['qe', 'em']], 1: [['de', 'em'], ['qe', 'em'], ['qe', 'em'], []],
      2: [['de'], ['de'], ['de', 'ec'], []], 3: [['ev'], ['ev'], ['eg'], ['eg', 'gv']],
      4: [['em'], [], ['em'], ['em']], 5: [[], [], ['et'], ['fe']]
    };
    var hot = HOT[s][b], v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {};
    if (useDocs) L.de = D.Connect(O.docs, O.emb, { id: 'de', variant: modelB ? 'off' : v('de') });
    if (useYou) L.qe = D.Connect(O.you, O.emb, { id: 'qe', variant: v('qe') });
    if (useMap) L.em = D.Connect(O.emb, O.map, { id: 'em', variant: v('em') });
    if (useCoins) L.ec = D.Connect(O.emb, O.coins, { id: 'ec', variant: v('ec') });
    if (useVdb && !useGate) L.ev = D.Connect(O.emb, O.vdb, { id: 'ev', variant: v('ev') });
    if (useGate) { L.eg = D.Connect(O.emb, O.gate, { id: 'eg', variant: v('eg') }); L.gv = D.Connect(O.gate, O.vdb, { id: 'gv', variant: at(3) ? v('gv') : 'off' }); }
    if (useTable) L.et = D.Connect(O.emb, O.table, { id: 'et', variant: v('et') });
    if (useForm) L.fe = D.Connect(O.form, O.emb, { id: 'fe', variant: v('fe') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    // the meaning map: pins at local (u, v); screen right = u + v, down = (u - v) / 2
    var pts = [], arrows = [], angle = null;
    if (s === 0) {
      pts.push({ u: -38, v: 12, color: ORANGE, label: 'skip the late fee?', tx: -44, hi: now(1) });
      if (at(1)) pts.push({ u: -25, v: 30, color: ORANGE, label: 'waive the late fee?', tx: 46, hi: now(1) });
      if (at(2)) pts.push({ u: 50, v: -38, color: BLUE, label: 'AutoPay?', tx: -28, hi: now(2) });
      if (modelB) pts.push({ u: 58, v: -18, color: RED, label: 'model B', tx: 30, hi: true });
      arrows = b === 1 ? [0, 1] : b === 2 ? [0, 2] : modelB ? [0, 3] : [0];
      if (b === 1) angle = [0, 1];
    }
    if (s === 1) {
      pts.push({ u: -42, v: -8, color: GREEN, label: 'late fee chunk', tx: -12, ty: -12, hi: now(0) });   // up and left: clear of the arrow from the embedder and of the question pin
      if (at(1)) pts.push(b < 2 ? { u: -25, v: 18, color: ORANGE, label: 'question', tx: 52, hi: now(1) }
        : { u: 50, v: -32, color: RED, label: 'question, no prefix', tx: 10, hi: true });
      arrows = at(1) ? [0, 1] : [0];
    }
    if (s === 4) {
      // not to scale: length 1 is 45 map units here, and length 5 is cut to fit the map
      pts.push({ u: 42, v: 56, color: '#cfc5b8', label: '5', dim: at(2) });
      pts.push({ u: 27, v: 36, color: VIOLET, label: '1', hi: now(0) || now(1), dim: at(2) });
      if (at(2)) pts.push({ u: 8, v: 26, color: RED, label: '0.6', hi: now(2) });
      if (at(3)) pts.push({ u: 13.2, v: 42.9, color: GREEN, label: '1', hi: true });
      arrows = at(3) ? [1, 2, 3] : at(2) ? [1, 2] : [0, 1];
    }

    var ents =
      (s === 5 && now(0) ? D.Vault({ x: O.vault.x, y: O.vault.y, highlight: true }) : '') +
      (useDocs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 2 ? 5 : null, highlight: (s === 1 && now(0)) || (s === 2 && now(1)) || (s === 5 && now(0)), dim: modelB }) : '') +
      (useForm ? D.Form({ x: O.form.x, y: O.form.y, title: 'config', rows: [{ label: 'model', mark: 'ok' }, { label: 'prefix', mark: 'ok' }], highlight: true }) : '') +
      (s === 5 && at(1) ? D.Podium({ x: O.podium.x, y: O.podium.y, highlight: now(1) }) : '') +
      D.Embedder({ x: O.emb.x, y: O.emb.y, mat: modelB ? 'orange' : null, highlight: (s === 0 && now(0)) || modelB || (s === 3 && now(0)) || (s === 5 && now(3)) }) +
      (useYou ? D.Person({ x: O.you.x, y: O.you.y, highlight: (s === 0 && now(0)) || (s === 1 && b >= 1 && b <= 2) }) : '') +
      (useMap ? D.MeaningMap({ x: O.map.x, y: O.map.y, s: 60, points: pts, arrows: arrows, angle: angle }) : '') +
      (useCoins ? D.Coins({ x: O.coins.x, y: O.coins.y, stacks: [1], highlight: now(2) }) : '') +
      (s === 2 && at(3) ? D.Hourglass({ x: O.glass.x, y: O.glass.y, highlight: true }) : '') +
      (useGate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: at(3) ? 'open' : 'closed' }) : '') +
      (useVdb ? D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: now(1) }) : '') +
      (useTable ? D.Table({ x: O.table.x, y: O.table.y, rows: 5, cols: 3, status: ['ok', 'ok', 'bad', 'ok', 'ok'], highlight: now(2) }) : '');

    // name pills
    var embName = modelB ? 'Model B' : s === 2 ? 'Hosted model' : s === 3 ? (at(2) ? 'text-embedding-3-large' : 'nomic-embed-text') : 'nomic-embed-text';
    var over_ = P({ x: O.emb.x, y: G.under(O.emb), text: embName, tone: modelB ? 'danger' : 'plain' });
    if (useDocs) over_ += P({ x: O.docs.x, y: G.under(O.docs), text: s === 2 ? '10,000 pages' : 'Chunks', tone: 'plain' });
    if (useYou) over_ += P({ x: O.you.x, y: G.under(O.you), text: 'Question', tone: 'plain' });
    if (useMap) over_ += P({ x: O.map.x + 84, y: O.map.y + 78, text: s === 4 ? 'Lengths, not to scale' : 'Meaning map', tone: 'plain' });
    if (useCoins) over_ += P({ x: O.coins.x, y: O.coins.y + 50, text: 'about $0.16', tone: at(2) ? 'mint' : 'plain' });
    if (s === 2 && at(3)) over_ += P({ x: O.glass.x, y: G.under(O.glass), text: 'Re-embed it all', tone: 'sand' });
    if (useVdb) over_ += P({ x: O.vdb.x, y: G.under(O.vdb), text: 'pgvector', tone: 'plain' });
    if (useGate) over_ += P({ x: O.gate.x + 44, y: O.gate.y - 34, text: 'HNSW index', tone: at(3) ? 'mint' : 'danger' });
    if (useTable) over_ += P({ x: O.table.x, y: G.under(O.table), text: 'Your 20 to 50 questions', tone: 'plain' });
    if (useForm) over_ += P({ x: O.form.x + 62, y: O.form.y + 6, text: 'one config', tone: 'mint' });
    if (s === 5 && at(1)) over_ += P({ x: O.podium.x, y: G.under(O.podium), text: 'MTEB', tone: 'plain' });
    if (s === 5 && now(0)) over_ += P({ x: O.vault.x, y: G.under(O.vault), text: 'Private data', tone: 'plain' });

    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var say = function (x, y, text, tone, tail, k) { return S({ x: x, y: y, text: text, tone: tone, tail: tail, max: 300, enter: now(k) }); };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over_ += note(-290, -150, 'any text in: 768 numbers out', 'violet', 0);
      if (at(1)) over_ += note(290, -150, 'close meaning: a small angle', 'mint', 1);
      if (at(2)) over_ += note(-290, -116, 'other topic: far away', 'sand', 2);
      if (modelB) over_ += note(290, -116, 'another model: another space · noise', 'danger', 3);
      if (now(0) || now(1) || now(2)) { go('qe', 'q', 'req', { duration: 900 }); go('em', 'v', 'mine', { duration: 900, delay: 900 }); }
      if (modelB) { go('qe', 'q', 'req', { duration: 900 }); go('em', 'v', 'poison', { duration: 900, delay: 900 }); }
    }
    if (s === 1) {
      over_ += P({ x: -118, y: -80, text: 'search_document: ', tone: 'violet' });
      if (at(1)) over_ += P({ x: -280, y: 40, text: b < 2 ? 'search_query: ' : 'no prefix', tone: b < 2 ? 'violet' : 'danger' });
      if (at(2)) over_ += note(-290, -150, 'the question drifts away from its chunk', 'danger', 2);
      if (at(3)) over_ += note(290, -150, 'no error · no warning · worse scores', 'ink', 3);
      if (now(0)) { go('de', 'c', 'msg', { duration: 900 }); go('em', 'v', 'mine', { duration: 900, delay: 900 }); }
      if (now(1) || now(2)) { go('qe', 'q', 'req', { duration: 900 }); go('em', 'v', now(2) ? 'poison' : 'mine', { duration: 900, delay: 900 }); }
    }
    if (s === 2) {
      over_ += note(-280, -150, 'over HTTPS · pay per token', 'violet', 0);
      if (at(1)) over_ += note(280, -150, '10,000 pages × 800 tokens ≈ 8 million tokens', 'sand', 1);
      if (at(2)) over_ += note(-280, -116, '8 million × $0.02 per million ≈ $0.16', 'mint', 2);
      if (at(3)) over_ += note(280, -116, 'a new model: embed every chunk again', 'danger', 3);
      if (now(0) || now(1)) go('de', 'c', 'msg', { duration: 1000 });
      if (now(2)) { go('de', 'c', 'msg', { duration: 900 }); go('ec', 'p', 'back', { duration: 900, delay: 900 }); }
    }
    if (s === 3) {
      over_ += note(-280, -150, '4 bytes × 768 + 8 = 3,080 bytes per row', 'violet', 0);
      if (at(1)) over_ += note(280, -150, '1 million chunks ≈ 3.1 GB · at 1,536: 6.2 GB', 'sand', 1);
      if (at(2)) over_ += note(-280, -116, 'vector: index up to 2,000 · large gives 3,072', 'danger', 2);
      if (at(3)) over_ += note(280, -116, 'halfvec: 2 bytes, index up to 4,000', 'mint', 3);
      if (now(0) || now(1)) go('ev', 'v', 'mine', { duration: 1100 });
      if (now(2)) go('eg', 'v', 'poison', { duration: 1100 });
      if (now(3)) { go('eg', 'v', 'mine', { duration: 900 }); go('gv', 'v2', 'mine', { duration: 900, delay: 900 }); }
    }
    if (s === 4) {
      over_ += note(-290, -150, 'divide [3, 4] by its length 5: [0.6, 0.8]', 'violet', 0);
      if (at(1)) over_ += note(290, -150, 'length 1: dot product = cosine', 'mint', 1);
      if (at(2)) over_ += note(-290, -116, 'cut short: length below 1', 'danger', 2);
      if (at(3)) over_ += note(290, -116, 'normalize again: length 1', 'mint', 3);
      if (now(0) || now(2) || now(3)) go('em', 'v', now(2) ? 'poison' : 'mine', { duration: 1100 });
    }
    if (s === 5) {
      over_ += note(-270, -150, 'data rules first: local, or an approved provider', 'violet', 0);
      if (at(1)) over_ += note(270, -150, 'a hint, no final answer', 'sand', 1);
      if (at(2)) over_ += note(-270, -116, 'right chunk in the top 5?', 'mint', 2);
      if (at(3)) over_ += note(270, -116, 'ingest and query: one model, one prefix', 'ink', 3);
      if (now(2)) go('et', 't', 'msg', { duration: 1100 });
      if (now(3)) go('fe', 'f', 'msg', { duration: 1100 });
    }
    return { links: links, ents: ents, packets: pk, over: over_, anims: anims,
      label: 'An embedding model on an isometric floor: chunks come in from one side and questions from the other. Both go through the same embedder, which turns each text into a vector. A meaning map shows where each vector lands: close meaning, close pins.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var who = s === 0 ? (b === 3 ? ['Model A for chunks, B for the question', 'bad'] : ['One model, both sides', 'good'])
      : s === 1 ? (b >= 2 ? ['Same model, a prefix missing', 'bad'] : ['Same model, both prefixes', 'good'])
      : s === 2 ? ['A hosted model', 'good'] : s === 3 ? (b >= 2 ? ['A large hosted model', 'warn'] : ['nomic-embed-text', 'good'])
      : s === 4 ? ['Any model', 'good'] : (b >= 3 ? ['Pinned in one config', 'good'] : ['Not chosen yet', 'warn']);
    var cost = s === 2 ? ['About $0.16 for 8M tokens', 'good'] : s === 3 ? (b >= 2 ? ['3,072 numbers per vector', 'warn'] : ['3,080 bytes per row', 'good'])
      : s === 4 ? ['Normalizing is almost free', 'good'] : s === 5 ? ['A full re-index to change', 'warn'] : ['768 numbers per text', 'good'];
    var risk = s === 0 ? (b === 3 ? ['Scores turn into noise', 'bad'] : ['Mixed models', 'warn']) : s === 1 ? (b >= 2 ? ['Quietly worse matches', 'bad'] : ['A missing prefix', 'warn'])
      : s === 2 ? (b >= 3 ? ['The time to re-embed', 'warn'] : ['Low', 'good']) : s === 3 ? (b === 2 ? ['No HNSW index', 'bad'] : b === 3 ? ['Low', 'good'] : ['Storage grows', 'warn'])
      : s === 4 ? (b === 2 ? ['Scores drift after a cut', 'bad'] : ['Low', 'good']) : ['Two places, two names', 'warn'];
    return [['Which model made the vectors?', who[0], who[1]], ['What does it cost?', cost[0], cost[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w05d3', title: 'Embedding models', level: 'Beginner',
    legend: [['chunk', '#b3d79f'], ['question', '#f3b47f'], ['vector', '#b79ce6'], ['wrong match', '#f2a7a0']],
    viewBox: [-440, -188, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 29.596, "beats": [{"t": 0.5, "d": 9.742, "text": "An embedding model turns text into one vector, a list of numbers. Here, nomic-embed-text gives 768 numbers for any text."}, {"t": 10.992, "d": 4.222, "text": "Two wordings of the late fee question land close together on the meaning map."}, {"t": 15.964, "d": 5.118, "text": "The AutoPay question lands far away. Close meaning, close direction."}, {"t": 21.832, "d": 6.464, "text": "Now a teammate embeds the question with another model. It lands in a different space, and the score is noise."}], "rule": ["insight", "Key idea", "Two vectors are comparable only if the same model made them."]}, {"dur": 24.283, "beats": [{"t": 0.5, "d": 5.452, "text": "nomic-embed-text wants a label in front of each text. Chunks get search_document."}, {"t": 6.702, "d": 5.801, "text": "Questions get search_query. The model learned to place a question near the passage that answers it."}, {"t": 13.254, "d": 4.164, "text": "Leave the label off the question, and its vector drifts away from the right chunk."}, {"t": 18.168, "d": 4.815, "text": "Nothing crashes, and nothing warns you. The scores just get worse."}], "rule": ["warn", "Watch for", "Use the same model and the same prefixes for chunks and for questions."]}, {"dur": 25.345, "beats": [{"t": 0.5, "d": 5.89, "text": "A hosted model needs no local hardware. You send text over HTTPS, and you pay per token."}, {"t": 7.14, "d": 3.758, "text": "A help center of 10,000 pages is about 8 million tokens."}, {"t": 11.648, "d": 5.47, "text": "With text-embedding-3-small, at $0.02 per million tokens, the whole set costs about $0.16."}, {"t": 17.867, "d": 6.177, "text": "So price rarely decides. A new model means that you embed every chunk again, and that takes time."}], "rule": ["tip", "Tip", "A new model means a full re-index. Plan for that time."]}, {"dur": 35.279, "beats": [{"t": 0.5, "d": 6.519, "text": "Each number takes 4 bytes. A row in pgvector costs 4 bytes per dimension, plus 8."}, {"t": 7.769, "d": 7.775, "text": "So 768 numbers take 3,080 bytes. One million chunks take about 3.1 GB."}, {"t": 16.294, "d": 8.809, "text": "pgvector can index a plain vector column only up to 2,000 dimensions. text-embedding-3-large returns 3,072."}, {"t": 25.852, "d": 8.127, "text": "Ask for fewer dimensions, or index a halfvec copy. halfvec takes 2 bytes per number, and indexes up to 4,000."}], "rule": ["warn", "The trap", "3,072 numbers do not fit an HNSW index on a plain vector column."]}, {"dur": 26.143, "beats": [{"t": 0.5, "d": 8.107, "text": "To normalize, divide a vector by its length. [3, 4] has length 5, so it becomes [0.6, 0.8]."}, {"t": 9.357, "d": 5.606, "text": "On vectors of length 1, the dot product equals cosine similarity, and it is cheaper."}, {"t": 15.714, "d": 5.145, "text": "Now cut the vector short to save space. The cut piece is shorter than 1."}, {"t": 21.608, "d": 3.235, "text": "So normalize it again, and the scores are comparable again."}], "rule": ["next", "Rule", "After you cut a vector short, normalize it again."]}, {"dur": 27.476, "beats": [{"t": 0.5, "d": 6.232, "text": "Start with where your data can go. Private data stays local, or goes only to an approved provider."}, {"t": 7.482, "d": 6.021, "text": "Use the MTEB leaderboard to pick two or three candidates. It gives a hint, and no final answer."}, {"t": 14.252, "d": 5.321, "text": "Test them on 20 to 50 of your own questions. Count how often the right chunk is in the top 5."}, {"t": 20.323, "d": 5.852, "text": "Then pin the choice. Ingest and query read the model name and the prefixes from one place."}], "rule": ["next", "Rule", "Ingest and query read the model name from one place."]}]} };
  window.LESSON_STAGE = keep;
})();
