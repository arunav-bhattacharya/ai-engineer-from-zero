/* w05d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d4 · Vector databases (pgvector, Oracle): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One question searches the stored chunks. The question sits at P; the store, index or matrix at A = P + 10 V;
   the second hop at B = A + 10 U = P + 10 U + 10 V; results at C = B + 10 V.
   Step 2 and step 5 add the slow road: P -(U, 10)-> X -(V, 10)-> B, a full scan that skips the index.
   Step 4 and step 5 add a source at S = A - 10 U: new chunks (step 4) or the vector pool (step 5).
   The stage centre is on A's line (CX); step 3 (the longer chain to C) moves 4 cells left (DX) so that its middle
   is there too. The notes stand in two columns at CX - 270 and CX + 270: one row above and one below the
   objects, or two rows below them where the source S fills the top left.
   Each step is a run of beats (content/w05d4.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var CX = -182, DX = [0, 0, 0, -56, 0, 0];
  var at0 = { P: [-322, 21], A: [-182, -49], B: [-42, 21], C: [98, -49], X: [-182, 91], S: [-322, -119] };
  var STEPS = [
    { t: 'A numpy array is often enough', short: 'pgvector', sec: 0 },
    { t: 'pgvector puts vectors in a normal table', short: 'Index', sec: 1 },
    { t: 'The planner uses the index only on its terms', short: 'Filter', sec: 2 },
    { t: 'A filtered top 10 returns 4 rows', short: 'Oracle', sec: 3 },
    { t: 'Oracle keeps vectors next to your data', short: 'Traps', sec: 4 },
    { t: 'Oracle traps fail quietly', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var at1 = {};
    Object.keys(at0).forEach(function (k) { at1[k] = [at0[k][0] + DX[s], at0[k][1]]; });
    var you = G.person(at1.P[0], at1.P[1]);
    var O = {};
    // what stands where in this step
    if (s === 0) { O.a = G.table(at1.A[0], at1.A[1], 5, 3); if (at(3)) O.b = G.vdb(at1.B[0], at1.B[1]); }
    if (s === 1) { O.a = G.vdb(at1.A[0], at1.A[1]); O.b = G.docs(at1.B[0], at1.B[1]); }
    if (s === 2) { O.a = G.funnel(at1.A[0], at1.A[1]); O.b = G.vdb(at1.B[0], at1.B[1]); O.x = G.hourglass(at1.X[0], at1.X[1]); }
    if (s === 3) { O.a = G.funnel(at1.A[0], at1.A[1]); O.b = G.gate(at1.B[0], at1.B[1]); O.c = G.docs(at1.C[0], at1.C[1]); }
    if (s === 4) { O.a = G.vdb(at1.A[0], at1.A[1]); O.b = G.docs(at1.B[0], at1.B[1]); O.s = G.docs(at1.S[0], at1.S[1]); }
    if (s === 5) { O.a = G.funnel(at1.A[0], at1.A[1]); O.b = G.vdb(at1.B[0], at1.B[1]); O.s = G.bucket(at1.S[0], at1.S[1]); O.x = G.hourglass(at1.X[0], at1.X[1]); }

    // links: solid while they carry traffic in this beat
    var HOT = {
      0: [[], ['pa'], ['pa'], ['ab']], 1: [[], ['pa'], ['pa', 'ab'], []], 2: [['pa', 'ab'], ['pa', 'ab'], ['px', 'xb'], ['pa', 'ab', 'px', 'xb']],
      3: [['pa'], ['pa'], ['ab', 'bc'], ['pa', 'ab', 'bc']], 4: [[], ['sa'], ['pa', 'ab'], ['pa', 'ab']], 5: [['sa'], ['sa'], ['px', 'xb'], ['pa', 'ab']]
    };
    var hot = HOT[s][b], v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {};
    L.pa = D.Connect(you, O.a, { id: 'pa', variant: s === 5 && b < 1 ? 'off' : v('pa') });
    if (O.b) L.ab = D.Connect(O.a, O.b, { id: 'ab', variant: s === 5 && b < 1 ? 'off' : v('ab') });
    if (O.c) L.bc = D.Connect(O.b, O.c, { id: 'bc', variant: v('bc') });
    if (O.x) { L.px = D.Connect(you, O.x, { id: 'px', variant: v('px') }); L.xb = D.Connect(O.x, O.b, { id: 'xb', variant: v('xb') }); }
    if (O.s) L.sa = D.Connect(O.s, O.a, { id: 'sa', variant: v('sa') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var ents = D.Person({ x: you.x, y: you.y, highlight: now(0) && s !== 5 });
    var name = function (o, text, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o) + (o.r ? 8 : 0), text: text, tone: tone || 'plain' }); };  // a drum's name clears its side
    var over_ = name(you, 'Question');
    if (s === 0) {
      ents += D.Table({ x: O.a.x, y: O.a.y, rows: 5, cols: 3, hl: now(1) ? 0 : null, status: at(2) ? ['ok', 'ok', 'ok', 'ok', 'ok'] : null, highlight: now(2) });
      over_ += name(O.a, 'numpy matrix');
      if (O.b) { ents += D.VectorDB({ x: O.b.x, y: O.b.y, highlight: true }); over_ += name(O.b, 'A database', 'mint'); }
    }
    if (s === 1) {
      ents += D.VectorDB({ x: O.a.x, y: O.a.y, highlight: now(0) }) + D.Docs({ x: O.b.x, y: O.b.y, highlight: now(2) });
      over_ += name(O.a, 'Postgres + pgvector') + name(O.b, 'autopay.md', now(2) ? 'mint' : 'plain');
    }
    if (s === 2) {
      ents += D.Funnel({ x: O.a.x, y: O.a.y, in: 7, out: 2, highlight: now(1), dim: now(2) }) + D.Hourglass({ x: O.x.x, y: O.x.y, highlight: now(2), dim: now(1) }) +
        D.VectorDB({ x: O.b.x, y: O.b.y });
      over_ += name(O.a, 'HNSW index', now(1) ? 'mint' : 'plain') + name(O.x, 'Seq Scan + Sort', now(2) ? 'danger' : 'plain') + name(O.b, 'help_chunks');
    }
    if (s === 3) {
      ents += D.Funnel({ x: O.a.x, y: O.a.y, in: 7, out: 4, highlight: now(1) }) + D.Gate({ x: O.b.x, y: O.b.y, state: 'open', highlight: now(2) }) +
        D.Docs({ x: O.c.x, y: O.c.y, count: at(2) ? (at(3) ? 10 : 4) : null, highlight: at(2) });
      over_ += name(O.a, 'HNSW: 40 candidates') + name(O.b, "WHERE product = 'autopay'") + name(O.c, at(3) ? '10 rows' : at(2) ? '4 rows' : 'Rows back', at(3) ? 'mint' : at(2) ? 'danger' : 'plain');
    }
    if (s === 4) {
      ents += D.Docs({ x: O.s.x, y: O.s.y, highlight: now(1) }) + D.VectorDB({ x: O.a.x, y: O.a.y, highlight: now(0) }) + D.Docs({ x: O.b.x, y: O.b.y, highlight: at(2) });
      over_ += name(O.s, 'New chunks') + name(O.a, 'Oracle 26ai') + name(O.b, 'autopay.md', at(2) ? 'mint' : 'plain');
    }
    if (s === 5) {
      ents += D.Bucket({ x: O.s.x, y: O.s.y, fill: at(1) ? .75 : 0, highlight: b < 2 }) +
        D.Funnel({ x: O.a.x, y: O.a.y, in: 7, out: 2, mat: b < 1 ? 'orange' : null, dim: now(2), highlight: now(3) }) +
        D.Hourglass({ x: O.x.x, y: O.x.y, highlight: now(2), dim: !now(2) }) + D.VectorDB({ x: O.b.x, y: O.b.y });
      over_ += name(O.s, 'Vector pool: ' + (at(1) ? 'sized' : '0'), at(1) ? 'mint' : 'danger', -34) + name(O.a, 'HNSW index', b < 1 ? 'danger' : 'plain') +
        name(O.x, 'Exact search', now(2) ? 'sand' : 'plain') + name(O.b, 'Oracle 26ai');
    }

    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over_ += note(CX - 270, -142, 'stack every chunk vector as one row', 'violet', 0);
      if (at(1)) over_ += note(CX + 270, -142, 'one multiply: [0.82, 0.31, 0.47] · chunk 1 wins', 'mint', 1);
      if (at(2)) over_ += note(CX - 270, 154, 'exact: 32,254 vectors in about 1 ms', 'sand', 2);
      if (at(3)) over_ += note(CX + 270, 154, 'a database: filters, updates, backups, an index', 'ink', 3);
      if (now(1) || now(2)) go('pa', 'q', 'req');
      if (now(3)) go('ab', 'v', 'mine');
    }
    if (s === 1) {
      over_ += note(CX - 270, -142, 'a vector(n) column: each chunk is a row', 'violet', 0);
      if (at(1)) over_ += note(CX + 270, -142, '<=> cosine · <-> L2 · <#> negative dot · <+> L1', 'sand', 1);
      if (at(2)) over_ += note(CX - 270, 154, 'distance 0.031 · similarity 0.969', 'mint', 2);
      if (at(3)) over_ += note(CX + 270, 154, 'pgvector 0.8.7 or newer', 'danger', 3);
      if (now(1)) go('pa', 'q', 'req');
      if (now(2)) { go('pa', 'q', 'req', { duration: 900 }); go('ab', 'r', 'back', { duration: 900, delay: 900 }); }
    }
    if (s === 2) {
      over_ += note(CX - 270, -142, 'an index visits only the rows likely to be close', 'violet', 0);
      if (at(1)) over_ += note(CX + 270, -142, 'ORDER BY <=> … LIMIT 5: Index Scan', 'mint', 1);
      if (at(2)) over_ += note(CX - 270, 154, 'ORDER BY <-> on a cosine index: Seq Scan', 'danger', 2);
      if (at(3)) over_ += note(CX + 270, 154, 'recall: the index found 4 of the exact 5', 'sand', 3);
      if (now(0) || now(1)) { go('pa', 'q', 'req', { duration: 900 }); go('ab', 'r', 'mine', { duration: 900, delay: 900 }); }
      if (now(2)) { go('px', 'q', 'poison', { duration: 1300 }); go('xb', 'r', 'poison', { duration: 1300, delay: 1300 }); }
      if (now(3)) { go('pa', 'q', 'req', { duration: 900 }); go('px', 'q2', 'req', { duration: 1300 }); }
    }
    if (s === 3) {
      over_ += note(CX - 270, -142, 'top 10, only for AutoPay', 'violet', 0);
      if (at(1)) over_ += note(CX + 270, -142, 'hnsw.ef_search = 40 candidates first', 'sand', 1);
      if (at(2)) over_ += note(CX - 270, 154, '10% match: about 4 rows survive', 'danger', 2);
      if (at(3)) over_ += note(CX + 270, 154, 'hnsw.iterative_scan: keep going to 10', 'mint', 3);
      if (now(0) || now(1)) go('pa', 'q', 'req');
      if (now(2)) { go('ab', 'c', 'msg', { duration: 900 }); go('bc', 'r', 'back', { duration: 900, delay: 900 }); }
      if (now(3)) { go('pa', 'q', 'req', { duration: 800 }); go('ab', 'c', 'msg', { duration: 800, delay: 800 }); go('bc', 'r', 'back', { duration: 800, delay: 1600 }); }
    }
    if (s === 4) {
      over_ += note(CX - 270, 120, 'VECTOR(768, FLOAT32): 4 bytes per number', 'violet', 0);
      if (at(1)) over_ += note(CX + 270, 120, '4 numbers into VECTOR(768): ORA-51803', 'danger', 1);
      if (at(2)) over_ += note(CX - 270, 154, 'ORDER BY VECTOR_DISTANCE(…, COSINE)', 'mint', 2);
      if (at(3)) over_ += note(CX + 270, 154, "WHERE product = 'autopay' in the same statement", 'sand', 3);
      if (now(1)) go('sa', 'w', 'poison');
      if (now(2) || now(3)) { go('pa', 'q', 'req', { duration: 900 }); go('ab', 'r', 'back', { duration: 900, delay: 900 }); }
    }
    if (s === 5) {
      over_ += note(CX - 270, 120, 'VECTOR_MEMORY_SIZE = 0: ORA-51962', 'danger', 0);
      if (at(1)) over_ += note(CX + 270, 120, 'a DBA sizes the pool: the index builds', 'mint', 1);
      if (at(2)) over_ += note(CX - 270, 154, 'EUCLIDEAN query, COSINE index: exact search', 'sand', 2);
      if (at(3)) over_ += note(CX + 270, 154, 'plan: VECTOR INDEX HNSW SCAN', 'ink', 3);
      if (now(1)) go('sa', 'm', 'mine');
      if (now(2)) { go('px', 'q', 'req', { duration: 1300 }); go('xb', 'r', 'req', { duration: 1300, delay: 1300 }); }
      if (now(3)) { go('pa', 'q', 'req', { duration: 900 }); go('ab', 'r', 'mine', { duration: 900, delay: 900 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over_, anims: anims,
      label: 'A vector search on an isometric floor: a question goes to a store of chunk vectors and gets the closest chunks back. The store is a numpy matrix, then Postgres with pgvector, then Oracle. An index takes a fast road, and a full scan takes a slow road.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var where = s === 0 ? ['A numpy array in memory', 'good'] : s <= 3 ? ['Postgres with pgvector', 'good'] : ['Oracle 26ai', 'good'];
    var how = s === 0 ? ['Exact: every row', 'good'] : s === 1 ? ['Exact: no index yet', 'good']
      : s === 2 ? (b === 2 ? ['Full scan: index skipped', 'bad'] : ['HNSW index, approximate', 'good'])
      : s === 3 ? (b === 3 ? ['Iterative scan', 'good'] : ['HNSW, then the filter', 'warn'])
      : s === 4 ? ['Exact: no index yet', 'good'] : (b === 0 ? ['Index build failed', 'bad'] : b === 2 ? ['Exact: metric mismatch', 'warn'] : ['HNSW in the vector pool', 'good']);
    var risk = s === 0 ? (b === 3 ? ['No filters, no backups', 'warn'] : ['Low at this size', 'good']) : s === 1 ? (b === 3 ? ['An old pgvector version', 'bad'] : ['Low', 'good'])
      : s === 2 ? (b === 2 ? ['Slow as the table grows', 'bad'] : ['A missed true match', 'warn']) : s === 3 ? (b === 3 ? ['Low', 'good'] : ['Fewer rows, no error', 'bad'])
      : s === 4 ? (b === 1 ? ['Wrong vector length', 'bad'] : ['Low', 'good']) : ['Quiet fallbacks', 'warn'];
    return [['Where do the vectors live?', where[0], where[1]], ['How does it search?', how[0], how[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w05d4', title: 'Vector databases (pgvector, Oracle)', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['vector', '#b79ce6'], ['rows back', '#a9c5e8'], ['wrong road', '#f2a7a0']],
    viewBox: [-622, -176, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 26.88, "beats": [{"t": 0.5, "d": 5.246, "text": "Start small. Stack the vector of every chunk as one row of a numpy matrix."}, {"t": 6.496, "d": 5.031, "text": "One multiply scores every row against the question. The best score wins."}, {"t": 12.277, "d": 7.213, "text": "Every chunk gets a score, so the search is exact. 32,254 vectors take about 1 millisecond on a laptop."}, {"t": 20.24, "d": 5.34, "text": "Add a database when you need filters, shared updates, backups, or an index at millions of rows."}], "rule": ["insight", "Key idea", "A small doc set fits in a numpy array. Exact search never misses."]}, {"dur": 33.096, "beats": [{"t": 0.5, "d": 5.849, "text": "pgvector adds a vector(n) column to Postgres. Each chunk becomes a normal row."}, {"t": 7.099, "d": 6.444, "text": "The operators return distances, and smaller means closer. <=> is the cosine distance."}, {"t": 14.293, "d": 10.234, "text": "The question is closest to autopay.md: distance 0.031, similarity 0.969. Distance plus similarity is 1."}, {"t": 25.276, "d": 6.52, "text": "Run pgvector 0.8.7 or newer. It fixes a memory bug in IVFFlat index builds."}], "rule": ["warn", "Watch for", "Run pgvector 0.8.7 or newer anywhere that you build IVFFlat indexes."]}, {"dur": 31.624, "beats": [{"t": 0.5, "d": 6.608, "text": "An HNSW index visits only the rows that are likely to be close. It is fast, and approximate."}, {"t": 7.858, "d": 7.315, "text": "ORDER BY <=> with a LIMIT matches the cosine index. The plan shows an Index Scan."}, {"t": 15.923, "d": 8.538, "text": "ORDER BY <-> on the same index skips it. The plan shows a Seq Scan and a Sort, and no error."}, {"t": 25.211, "d": 5.113, "text": "Check recall: run the same query exactly, and compare the two top 5 lists."}], "rule": ["next", "Rule", "Order by the matching distance operator, ascending, with a LIMIT."]}, {"dur": 23.509, "beats": [{"t": 0.5, "d": 4.536, "text": "The bot asks for the 10 closest chunks, only for the AutoPay product."}, {"t": 5.786, "d": 5.596, "text": "The index scan returns 40 candidates first. That is hnsw.ef_search."}, {"t": 12.132, "d": 5.367, "text": "Then the WHERE filter runs. 10% of rows match, so about 4 rows come back."}, {"t": 18.249, "d": 3.959, "text": "An iterative scan keeps going until 10 rows pass the filter."}], "rule": ["next", "Rule", "Check the row count of every filtered vector search."]}, {"dur": 23.788, "beats": [{"t": 0.5, "d": 6.483, "text": "Oracle 26ai keeps vectors in a VECTOR(768, FLOAT32) column, next to your relational data."}, {"t": 7.733, "d": 4.616, "text": "A vector of the wrong length fails at insert time, with ORA-51803."}, {"t": 13.099, "d": 5.569, "text": "VECTOR_DISTANCE ranks the rows. Smaller is closer, and COSINE is the default."}, {"t": 19.418, "d": 3.07, "text": "One statement filters by product, and ranks by distance."}], "rule": ["tip", "Tip", "A fixed dimension count catches a mix-up of embedding models at insert time."]}, {"dur": 26.681, "beats": [{"t": 0.5, "d": 7.084, "text": "An Oracle HNSW index lives in the vector pool. The pool starts at 0, so the build fails."}, {"t": 8.334, "d": 4.674, "text": "A DBA sizes the pool first. Then the index builds."}, {"t": 13.757, "d": 6.627, "text": "A query with another metric skips the index, and searches exactly. No error, just slower."}, {"t": 21.135, "d": 4.246, "text": "Look for VECTOR INDEX HNSW SCAN in the plan, and set the target accuracy yourself."}], "rule": ["warn", "The trap", "The vector pool starts at 0, and a metric mismatch turns the index off with no error."]}]} };
  window.LESSON_STAGE = keep;
})();
