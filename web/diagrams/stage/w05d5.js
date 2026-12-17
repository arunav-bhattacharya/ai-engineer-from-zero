/* w05d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d5 · Similarity search: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The retriever is one zigzag chain: Question P -(V)-> scores T -(U)-> top k F -(V)-> threshold G -(U)-> prompt D, 8 cells a hop.
   Step 1 swaps the chain for a meaning map M (Question -(V)-> M). Step 5 makes a diamond: store T -(U)-> HNSW F -(V)-> R,
   and T -(V)-> exact search X -(U)-> R, where R (at G) holds the two top 5 lists.
   The stage centre is on F's line (CX), the middle of the chain; step 5's diamond moves 4 cells right (DX) so that
   the chain from the question to R is centred too. The notes stand in two columns at CX - 258 and CX + 258,
   in two rows above the chain.
   Each step is a run of beats (content/w05d5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var CX = -126, DX = [0, 0, 0, 0, 0, 56];
  var at0 = { P: [-350, 35], T: [-238, -21], F: [-126, 35], G: [-14, -21], D: [98, 35], X: [-126, -77], Q: [-280, 70], M: [-112, -14] };
  var STEPS = [
    { t: 'Search is a sort', short: 'Scores', sec: 0 },
    { t: 'On unit vectors, three scores agree', short: 'Sign', sec: 1 },
    { t: 'Databases return distances', short: 'Top-k', sec: 2 },
    { t: 'Top-k decides how many', short: 'Threshold', sec: 3 },
    { t: 'A threshold belongs to one model', short: 'Recall', sec: 4 },
    { t: 'Measure recall against exact search', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];
  var ORANGE = '#f3b47f', BLUE = '#a9c5e8', RED = '#f2a7a0';

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at1 = {};
    Object.keys(at0).forEach(function (k) { at1[k] = [at0[k][0] + DX[s], at0[k][1]]; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o) + (o.r ? 8 : 0), text: text, tone: tone || 'plain' }); };
    var pk = '', anims = [], links = '', ents = '', over_ = '', L = {};
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };

    if (s === 1) {
      // three scores on one meaning map
      var you = G.person(at1.Q[0], at1.Q[1]), map = G.meaningMap(at1.M[0], at1.M[1], 64);
      L.q = D.Connect(you, map, { id: 'q', variant: 'solid' });
      var pts = [{ u: 44, v: 10, color: ORANGE, label: 'question', tx: 40 }, { u: 12, v: 46, color: BLUE, label: 'A', tx: -16, hi: !now(3) }];
      if (now(3)) pts.push({ u: 70, v: -14, color: RED, label: 'B: long', tx: 30, hi: true });
      ents += D.Person({ x: you.x, y: you.y }) + D.MeaningMap({ x: map.x, y: map.y, s: 64, points: pts, arrows: pts.map(function (p, i) { return i; }), angle: now(0) ? [0, 1] : null });
      over_ += name(you, 'Question') + P({ x: map.x + 96, y: map.y + 84, text: 'Meaning map', tone: 'plain' });
      over_ += note(CX - 258, -150, 'cosine: only the angle · 1 = same direction', 'violet', 0);
      if (at(1)) over_ += note(CX + 258, -150, 'unit vectors: dot product = cosine', 'mint', 1);
      if (at(2)) over_ += note(CX - 258, -116, 'Euclidean: gap squared = 2 minus 2 cosine', 'sand', 2);
      if (at(3)) over_ += note(CX + 258, -116, 'raw: B scores 3, A scores 0.9', 'danger', 3);
      if (now(0)) go('q', 'p', 'req');
      return out(L, ents, over_);
    }

    var you = G.person(at1.P[0], at1.P[1]);
    var O = { t: G.table(at1.T[0], at1.T[1], 3, 3), f: G.funnel(at1.F[0], at1.F[1]), g: G.gate(at1.G[0], at1.G[1]), d: G.docs(at1.D[0], at1.D[1]) };
    if (s === 5) {
      O = { t: G.vdb(at1.T[0], at1.T[1]), f: G.funnel(at1.F[0], at1.F[1]), x: G.hourglass(at1.X[0], at1.X[1]), r: G.docs(at1.G[0], at1.G[1]) };
      L.pt = D.Connect(you, O.t, { id: 'pt', variant: 'solid' });
      L.tf = D.Connect(O.t, O.f, { id: 'tf', variant: now(0) ? 'dashed' : 'solid' });
      L.fr = D.Connect(O.f, O.r, { id: 'fr', variant: now(0) ? 'dashed' : 'solid' });
      L.tx = D.Connect(O.t, O.x, { id: 'tx', variant: now(1) ? 'dashed' : 'solid' });
      L.xr = D.Connect(O.x, O.r, { id: 'xr', variant: now(1) ? 'dashed' : 'solid' });
      ents += D.Person({ x: you.x, y: you.y }) + D.VectorDB({ x: O.t.x, y: O.t.y }) +
        D.Funnel({ x: O.f.x, y: O.f.y, in: 7, out: 2, highlight: now(1) || now(3), dim: now(0) }) + D.Hourglass({ x: O.x.x, y: O.x.y, highlight: now(0), dim: now(1) }) +
        D.Docs({ x: O.r.x, y: O.r.y, count: 5, highlight: now(2) });
      over_ += name(you, 'Question') + name(O.t, 'Chunk vectors') + name(O.f, 'HNSW index', now(1) ? 'mint' : 'plain') +
        P({ x: O.x.x - 96, y: O.x.y + 20, text: 'Exact search', tone: now(0) ? 'mint' : 'plain' }) + name(O.r, at(2) ? '4 of 5 match' : 'Top 5', at(2) ? 'sand' : 'plain');
      over_ += note(CX - 258, -150, 'exact search scores every vector: the truth', 'violet', 0);
      if (at(1)) over_ += note(CX + 258, -150, 'HNSW skips most vectors: fast, can miss', 'sand', 1);
      if (at(2)) over_ += note(CX - 258, -116, 'recall@5 = 4 / 5 = 80%', 'mint', 2);
      if (at(3)) over_ += note(CX + 258, -116, 'bigger hnsw.ef_search: better recall, slower', 'ink', 3);
      if (now(0)) { go('tx', 'a', 'req', { duration: 1300 }); go('xr', 'b', 'back', { duration: 1300, delay: 1300 }); }
      if (now(1) || now(3)) { go('tf', 'a', 'req', { duration: 800 }); go('fr', 'b', 'back', { duration: 800, delay: 800 }); }
      if (now(2)) { go('fr', 'a', 'back', { duration: 900 }); go('xr', 'b', 'back', { duration: 900 }); }
      return out(L, ents, over_);
    }

    // steps 0, 2, 3, 4: the five-step chain
    var hot = {
      0: [['pt'], ['pt'], ['pt', 'tf'], ['pt', 'tf', 'fg', 'gd']], 2: [['pt'], ['pt'], ['pt', 'tf', 'fg', 'gd'], ['pt', 'tf', 'fg', 'gd']],
      3: [['tf', 'fg', 'gd'], ['tf', 'fg', 'gd'], ['tf'], ['tf', 'fg', 'gd']], 4: [['pt', 'tf', 'fg', 'gd'], ['pt', 'tf', 'fg'], ['pt'], ['pt', 'tf', 'fg', 'gd']]
    }[s][b];
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var shut = s === 4 && now(1);
    L.pt = D.Connect(you, O.t, { id: 'pt', variant: v('pt') });
    L.tf = D.Connect(O.t, O.f, { id: 'tf', variant: v('tf') });
    L.fg = D.Connect(O.f, O.g, { id: 'fg', variant: v('fg') });
    L.gd = D.Connect(O.g, O.d, { id: 'gd', variant: shut ? 'off' : v('gd') });
    var kOut = s === 3 ? [1, 7, 3, 4][b] : 3;
    var docs = s === 0 ? (at(3) ? 2 : null) : s === 2 ? (at(2) ? (now(3) ? 1 : 2) : null) : s === 3 ? [1, 7, 3, 4][b] : (now(1) ? 0 : now(0) ? 3 : 2);
    var stat = s === 2 && at(2) ? (now(3) ? ['bad', 'bad', 'ok'] : ['ok', 'ok', 'bad']) : (s === 0 && at(1) ? ['ok', 'ok', 'ok'] : null);
    ents += D.Person({ x: you.x, y: you.y, highlight: now(0) && s !== 3, dim: s === 4 && now(2) }) +
      D.Table({ x: O.t.x, y: O.t.y, rows: 3, cols: 3, status: stat, hl: s === 2 && now(0) ? 0 : null, highlight: s === 0 && now(1) || s === 2 && b < 2 }) +
      D.Funnel({ x: O.f.x, y: O.f.y, in: 7, out: Math.min(kOut, 7), highlight: s === 3 || s === 0 && now(2) }) +
      D.Gate({ x: O.g.x, y: O.g.y, state: shut ? 'closed' : 'open', highlight: s === 0 && now(3) || s === 4 && b !== 2 || s === 2 && at(2) }) + L.fg.svg +  // the link into the gate goes over its floor ring (see the library note on Gate)
      D.Docs({ x: O.d.x, y: O.d.y, count: docs || null, dim: shut, highlight: s === 3 && now(3) || s === 2 && now(2) || s === 4 && now(3) });
    delete L.fg;
    var qname = s === 4 && now(0) ? 'Weather in Paris?' : s === 4 && now(1) ? 'Weather in Paris?' : 'Question';
    over_ += name(you, qname, s === 4 && b < 2 ? 'sand' : 'plain') + P({ x: O.t.x, y: O.t.y - 42, text: s === 2 ? 'similarity or distance?' : 'One score per chunk', tone: 'plain' }) +
      name(O.f, 'Top ' + (s === 3 ? ['1', '20', '3 to 5', '3 to 5'][b] : 'k'), s === 3 && now(0) ? 'danger' : s === 3 && now(1) ? 'sand' : 'plain') +
      P({ x: O.g.x, y: O.g.y - 44, text: s === 4 && at(3) ? 'Threshold 0.55' : 'Threshold', tone: shut ? 'mint' : 'plain' }) +
      name(O.d, shut ? 'I do not know' : 'Prompt', shut ? 'mint' : s === 2 && now(3) || s === 4 && now(0) ? 'danger' : 'plain');
    if (s === 0) {
      over_ += note(CX - 258, -150, 'same model and prefix as the index', 'violet', 0);
      if (at(1)) over_ += note(CX + 258, -150, 'matrix @ q: one score per row', 'mint', 1);
      if (at(2)) over_ += note(CX - 258, -116, 'sort best first, keep the top k', 'sand', 2);
      if (at(3)) over_ += note(CX + 258, -116, 'drop each score below the minimum', 'ink', 3);
      if (now(0)) go('pt', 'q', 'req');
      if (now(1)) go('pt', 'q', 'req', { duration: 900 });
      if (now(2)) go('tf', 'r', 'mine');
      if (now(3)) { go('fg', 'r', 'mine', { duration: 900 }); go('gd', 'r2', 'back', { duration: 900, delay: 900 }); }
    }
    if (s === 2) {
      over_ += note(CX - 258, -150, 'similarity: 0.96 · 0.80 · 0.36 · high first', 'violet', 0);
      if (at(1)) over_ += note(CX + 258, -150, '<=> distance: 0.04 · 0.20 · 0.64 · low first', 'sand', 1);
      if (at(2)) over_ += note(CX - 258, -116, 'similarity above 0.5: A and B stay', 'mint', 2);
      if (at(3)) over_ += note(CX + 258, -116, 'distance above 0.5: only C, the worst', 'danger', 3);
      if (now(0) || now(1)) go('pt', 'q', 'req');
      if (now(2)) { go('fg', 'r', 'mine', { duration: 900 }); go('gd', 'r2', 'back', { duration: 900, delay: 900 }); }
      if (now(3)) { go('fg', 'r', 'poison', { duration: 900 }); go('gd', 'r2', 'poison', { duration: 900, delay: 900 }); }
    }
    if (s === 3) {
      over_ += note(CX - 258, -150, 'k = 1: one miss, and the answer is gone', 'danger', 0);
      if (at(1)) over_ += note(CX + 258, -150, 'k = 20: longer prompts, more cost, more noise', 'sand', 1);
      if (at(2)) over_ += note(CX - 258, -116, 'LangChain4j 3 · Spring AI 4 · Quarkus 5', 'ink', 2);
      if (at(3)) over_ += note(CX + 258, -116, 'start at 3 to 5, then measure', 'mint', 3);
      if (now(0) || now(1)) go('fg', 'r', 'mine');
      if (now(3)) { go('fg', 'r', 'mine', { duration: 900 }); go('gd', 'r2', 'back', { duration: 900, delay: 900 }); }
    }
    if (s === 4) {
      over_ += note(CX - 258, -150, 'no threshold: off-topic questions still get k chunks', 'danger', 0);
      if (at(1)) over_ += note(CX + 258, -150, 'a threshold drops weak chunks', 'mint', 1);
      if (at(2)) over_ += note(CX - 258, -116, 'same words: ada-002 about 0.85 · v3 about 0.45', 'sand', 2);
      if (at(3)) over_ += note(CX + 258, -116, 'yours 0.62 to 0.81 · others 0.31 to 0.48', 'ink', 3);
      if (now(0)) { go('fg', 'r', 'poison', { duration: 900 }); go('gd', 'r2', 'poison', { duration: 900, delay: 900 }); }
      if (now(1)) go('fg', 'r', 'mine');
      if (now(3)) { go('fg', 'r', 'mine', { duration: 900 }); go('gd', 'r2', 'back', { duration: 900, delay: 900 }); }
    }
    return out(L, ents, over_);

    function out(Ls, e, o) {
      return { links: Object.keys(Ls).map(function (k) { return Ls[k].svg; }).join(''), ents: e, packets: pk, over: o, anims: anims,
        label: 'Similarity search on an isometric floor: a question is scored against every chunk, the scores are sorted, the top k pass, and a threshold drops weak chunks before the prompt. A meaning map shows cosine as an angle, and a diamond compares an index with exact search.' };
    }
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var mean = s === 1 ? ['The angle between arrows', 'good'] : s === 2 ? (b === 0 ? ['A similarity', 'good'] : ['A distance', 'warn']) : s === 5 ? ['Share of the true top k', 'good'] : ['Closeness to the question', 'good'];
    var way = s === 2 ? (b === 0 ? ['Highest first', 'good'] : ['Lowest first', 'good']) : s === 5 ? ['Exact against HNSW', 'good'] : ['Best score first', 'good'];
    var risk = s === 0 ? ['Low', 'good'] : s === 1 ? (b === 3 ? ['Raw vectors: length wins', 'bad'] : ['Low on unit vectors', 'good'])
      : s === 2 ? (b === 3 ? ['A flipped filter, no error', 'bad'] : ['A flipped sort', 'warn']) : s === 3 ? (b === 0 ? ['One miss loses the answer', 'bad'] : b === 1 ? ['Noise and cost', 'warn'] : ['Low', 'good'])
      : s === 4 ? (b === 0 ? ['Answers from unrelated chunks', 'bad'] : b === 2 ? ['A copied threshold', 'warn'] : ['Low', 'good']) : ['A missed true match', 'warn'];
    return [['What does the number mean?', mean[0], mean[1]], ['Which way to sort?', way[0], way[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w05d5', title: 'Similarity search', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['scores', '#b79ce6'], ['chunks back', '#a9c5e8'], ['wrong chunk', '#f2a7a0']],
    viewBox: [-566, -192, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.168, "beats": [{"t": 0.5, "d": 5.173, "text": "A question comes in. Embed it with the same model and prefix that built the index."}, {"t": 6.423, "d": 5.133, "text": "Score it against every chunk vector. One multiply gives one score per row."}, {"t": 12.307, "d": 3.175, "text": "Sort by score, best first, and keep the top k."}, {"t": 16.232, "d": 4.636, "text": "Drop each chunk below a minimum score. Only strong matches reach the prompt."}], "rule": ["insight", "Key idea", "Retrieval is a sort: embed, normalize, score, keep the top k, drop weak scores."]}, {"dur": 25.481, "beats": [{"t": 0.5, "d": 6.135, "text": "Cosine similarity looks only at the angle. 1 is the same direction, 0 is unrelated."}, {"t": 7.385, "d": 4.278, "text": "On unit vectors, the dot product gives exactly the cosine, with less work."}, {"t": 12.413, "d": 6.041, "text": "Euclidean distance is the gap between the arrow tips. On unit vectors, it gives the same ranking."}, {"t": 19.203, "d": 4.978, "text": "On raw vectors, a long vector B scores 3, and beats A at 0.9."}], "rule": ["warn", "Watch for", "Normalize once, then use the dot product everywhere."]}, {"dur": 33.765, "beats": [{"t": 0.5, "d": 9.293, "text": "Similarity: 0.96, 0.80, 0.36. Higher is better, so sort highest first."}, {"t": 10.543, "d": 9.856, "text": "pgvector <=> reports distance: 0.04, 0.20, 0.64. Lower is better."}, {"t": 21.149, "d": 4.806, "text": "Keep above 0.5 on the similarity column: A and B stay."}, {"t": 26.705, "d": 5.759, "text": "The same rule on the distance column keeps only C, the worst chunk. No error."}], "rule": ["next", "Rule", "Read the sign before you sort."]}, {"dur": 24.516, "beats": [{"t": 0.5, "d": 4.153, "text": "k = 1: one retrieval miss, and the answer is gone."}, {"t": 5.403, "d": 4.769, "text": "k = 20: longer prompts, more cost, and a wrong chunk that sounds right."}, {"t": 10.922, "d": 7.541, "text": "Defaults differ: LangChain4j keeps 3, Spring AI 4, Quarkus Easy RAG 5."}, {"t": 19.213, "d": 4.003, "text": "Start at 3 to 5 for short chunks, and measure on your own questions."}], "rule": ["tip", "Tip", "Fetch many, then trim with a reranker. You meet it in the lesson called Reranking."]}, {"dur": 29.627, "beats": [{"t": 0.5, "d": 4.505, "text": "Without a threshold, a weather question still gets k chunks, and the model answers from them."}, {"t": 5.755, "d": 4.49, "text": "A threshold drops weak chunks. The bot can say: I do not know."}, {"t": 10.995, "d": 7.562, "text": "Scores belong to the model: about 0.85 on ada-002, about 0.45 on v3 for the same words."}, {"t": 19.308, "d": 9.019, "text": "Your questions score 0.62 to 0.81, the others 0.31 to 0.48. Cut near 0.55."}], "rule": ["next", "Rule", "Pick each threshold from your own labeled questions."]}, {"dur": 24.117, "beats": [{"t": 0.5, "d": 3.982, "text": "Exact search scores every vector. It is the truth."}, {"t": 5.232, "d": 6.134, "text": "An HNSW index skips most vectors. It is fast, and it can miss."}, {"t": 12.115, "d": 6.205, "text": "Compare the two top 5 lists: 4 of 5 match, so recall@5 is 80%."}, {"t": 19.07, "d": 3.746, "text": "A bigger hnsw.ef_search gives better recall, and slower queries."}], "rule": ["insight", "Key idea", "Measure recall against exact search, then tune."]}]} };
  window.LESSON_STAGE = keep;
})();
