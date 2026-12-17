/* w06d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d7 · Review: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The upgraded bot of w06d6: Customer -(-V, 8 cells)-> App, App -(U, 8)-> LLM.
   Retrieval is a diamond on the left: App -(-U, 7)-> Filter by user -(-V, 7)-> Hybrid search,
   and Hybrid search -(U, 7)-> Reranker -(V, 7)-> App. The docs feed hybrid search along U (8 cells).
   The log book sits under the app with no link. The compare table mirrors the docs about the stage centre (x = 56):
   docs top left, table top right; in step 6 a framework kit and then a database take its place. Notes stand in two
   rows over the objects at x -204, 56 and 316 (56 ± 260), and a third centred row over the hub.
   Each step is a run of beats (content/w06d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    app: G.app(84, 0), cust: G.person(196, -56), llm: G.model(196, 56),
    gate: G.gate(-14, -49), vdb: G.vdb(-112, 0), rr: G.funnel(-14, 49), docs: G.docs(-224, -56),
    log: G.ledger(84, 112), tbl: G.table(336, -56, 3, 3), kit: G.container(336, -56), db: { x: 336, y: -56, a: 34, t: 30 }
  };
  // free cells for notes (checked against every object's outline)
  var T = function (r, c) { return { x: 56 + 260 * c, y: -152 + 28 * r }; };   // c = -1, 0, 1; row 2 only centred
  var NAMES = { app: 'Your app', cust: 'Customer', llm: 'LLM', gate: 'Filter by user', vdb: 'Hybrid search', rr: 'Reranker',
    docs: 'Docs', log: 'rag/log.jsonl', tbl: 'compare.py', kit: 'A framework', db: 'Read-only views' };
  var STEPS = [
    { t: 'Seven steps, in one breath', short: 'Search symptoms', sec: 0 },
    { t: 'Search symptoms point to search fixes', short: 'Before search', sec: 1 },
    { t: 'Some failures happen before search', short: 'Disputes', sec: 1 },
    { t: 'Name both sides, then measure', short: 'Old ideas', sec: 2 },
    { t: 'Old ideas carry the new fixes', short: 'Two directions', sec: 3 },
    { t: 'Two more directions', short: '', sec: 4 }
  ];
  var NB = [4, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[[], ['ca', 'al'], ['vr', 'ra'], ['al']], [['gv', 'vr'], ['al', 'ag'], ['al']], [['dv'], ['dv'], ['ag']],
    [[], [], []], [['al'], ['gv'], []], [[], [], []]];
  var HI = [[['tbl'], ['llm', 'gate'], ['rr'], ['app', 'log']], [['vdb', 'rr'], ['llm', 'gate'], ['app']], [['docs'], ['docs'], ['gate']],
    [[], [], ['tbl']], [['llm'], ['vdb'], ['log', 'tbl']], [['kit'], ['db'], ['db']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }),
      ag: D.Connect(O.app, O.gate, { id: 'ag', heads: 'both', variant: v('ag') }),
      gv: D.Connect(O.gate, O.vdb, { id: 'gv', heads: 'both', variant: v('gv') }),
      vr: D.Connect(O.vdb, O.rr, { id: 'vr', variant: v('vr') }),
      ra: D.Connect(O.rr, O.app, { id: 'ra', variant: v('ra') }),
      dv: D.Connect(O.docs, O.vdb, { id: 'dv', variant: v('dv') })
    };
    // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it, over the ring
    var links = Object.keys(L).map(function (k) { return k === 'ag' || k === 'gv' ? '' : L[k].svg; }).join('');
    var spot = s === 5 ? (b === 0 ? 'kit' : 'db') : 'tbl';
    var tstat = s === 3 && b >= 2 ? ['ok', 'ok', 'bad'] : s === 4 && b >= 2 ? ['ok', 'ok', 'ok'] : null;
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: 6, highlight: hi.docs }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: hi.gate }) + L.ag.svg + L.gv.svg +
      D.Funnel({ x: O.rr.x, y: O.rr.y, in: 7, out: 2, highlight: hi.rr }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Ledger({ x: O.log.x, y: O.log.y, rows: 6, highlight: hi.log }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust }) +
      (spot === 'tbl' ? D.Table({ x: O.tbl.x, y: O.tbl.y, rows: 3, cols: 3, status: tstat, highlight: hi.tbl }) : '') +
      (spot === 'kit' ? D.Container({ x: O.kit.x, y: O.kit.y, mat: 'orange', highlight: hi.kit, enter: true }) : '') +
      (spot === 'db' ? D.Cylinder({ x: O.db.x, y: O.db.y, rx: 34, h: 30, icon: 'database', highlight: hi.db }) : '');
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'tbl' || k === 'kit' || k === 'db') && k !== spot) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      // the VectorDB drawing reaches about 10 px lower than geo.under allows for: its name goes 10 px lower, clear of it
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += note(T(0, -1), 'measure first: 20 to 30 labeled questions', 'sand', 0);
      if (at(1)) over += note(T(0, 1), 'rewrite, filter, then BM25 + vectors fused by RRF', 'violet', 1);
      if (at(2)) over += note(T(1, -1), 'rerank the pool · refuse when nothing is close', 'violet', 2);
      if (at(3)) over += note(T(1, 1), 'answer with ids · check them · log', 'mint', 3);
      if (now(1)) { go('ca', 'q', 'req', { duration: 900 }); go('al', 'p', 'msg', { duration: 900, delay: 900 }); }
      if (now(2)) { go('vr', 'h', 'heavy', { duration: 900 }); go('ra', 'h2', 'heavy', { duration: 900, delay: 900 }); }
      if (now(3)) { go('al', 'p', 'msg', { duration: 900 }); go('al', 'r', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 1) {
      over += note(T(0, -1), 'missed codes: BM25 + RRF', 'mint', 0);
      over += note(T(1, -1), 'right chunk at rank 8: rerank', 'mint', 0);
      if (at(1)) over += note(T(0, 1), 'failed follow-ups: a standalone rewrite', 'mint', 1);
      if (at(1)) over += note(T(1, 1), 'off-topic questions: a similarity gate', 'mint', 1);
      if (at(2)) over += note(T(2, 0), 'invented sources: a citation check', 'mint', 2);
      if (now(0)) { go('gv', 'q', 'req', { duration: 900 }); go('vr', 'h', 'heavy', { duration: 900, delay: 900 }); }
      if (now(1)) go('al', 'p', 'msg');
      if (now(2)) go('al', 'r', 'back', { back: true });
    }
    if (s === 2) {
      over += note(T(0, -1), 'answer split in two: fix the chunking', 'danger', 0);
      if (at(1)) over += note(T(1, -1), 'no doc: write it · old facts: rebuild the index', 'danger', 1);
      if (at(2)) over += note(T(0, 1), 'two facts: split into sub-questions', 'danger', 2);
      if (at(2)) over += note(T(1, 1), 'leaked docs: filter inside retrieval', 'danger', 2);
      if (now(0) || now(1)) go('dv', 'w', 'write');
      if (now(2)) go('ag', 'q', 'req');
    }
    if (s === 3) {
      over += note(T(0, 0), 'expansion · reranking · vendor claims · agents', 'sand', 0);
      if (at(1)) over += note(T(1, -1), 'name both results · say what differs', 'violet', 1);
      if (at(2)) over += note(T(1, 1), 'measure: with and without the reranker', 'mint', 2);
    }
    if (s === 4) {
      over += note(T(0, -1), 'Prompts and context: sources first, ids, one exact refusal', 'sand', 0);
      if (at(1)) over += note(T(0, 1), 'RAG basics: chunk ids, MIN_SCORE, the WHERE trap', 'sand', 1);
      if (at(2)) over += note(T(1, 0), 'Evals: cases and log become a test set', 'mint', 2);
      if (now(0)) go('al', 'p', 'msg');
      if (now(1)) go('gv', 'h', 'heavy', { back: true });
    }
    if (s === 5) {
      over += note(T(0, -1), 'Frameworks: half the lines, hidden defaults', 'sand', 0);
      if (at(1)) over += note(T(0, 1), 'Beyond text: counts need guarded SQL', 'violet', 1);
      if (at(2)) over += note(T(1, 0), 'score SQL by execution accuracy · keep tables whole', 'mint', 2);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The whole bot of this section, on an isometric floor. A customer asks your app. The app rewrites the question with the LLM, filters by user, runs hybrid search over the docs, and reranks. The LLM answers with chunk ids, and a log book records each turn. A compare table measures every change.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var stage = s === 0 ? ['All seven steps', 'good'] : s === 1 ? ['Retrieval and answer', 'good'] : s === 2 ? ['Ingest, before search', 'warn']
      : s === 3 ? ['Any step', 'good'] : s === 4 ? ['Earlier sections', 'good'] : ['Frameworks and SQL', 'good'];
    var proof = s === 3 ? (b < 2 ? ['Two studies disagree', 'warn'] : ['Your own numbers', 'good']) : s === 2 ? ['Refusal logs', 'good']
      : ['compare.py', 'good'];
    var next = s < 4 ? ['Fix one stage', 'good'] : s === 4 ? (b < 2 ? ['Reuse old ideas', 'good'] : ['The Evals section', 'good']) : ['The Evals section', 'good'];
    return [['Which stage?', stage[0], stage[1]], ['What is the evidence?', proof[0], proof[1]], ['What comes next?', next[0], next[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d7', title: 'Review', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['chunk list', '#e8834d', 1], ['chunk', '#5d5466', 1]],
    viewBox: [-384, -177, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 29.321, "beats": [{"t": 0.5, "d": 4.103, "text": "Measure first, on 20 to 30 labeled questions from real logs."}, {"t": 5.353, "d": 10.386, "text": "Rewrite the follow-up into a standalone question. Then filter by user, and retrieve wide with BM25 plus vectors, fused with RRF."}, {"t": 16.488, "d": 6.492, "text": "Rerank the pool and keep the top few, if your numbers say it helps. Refuse when nothing is relevant enough."}, {"t": 23.73, "d": 4.291, "text": "Answer from chunks with ids, check the ids in code, and log every step."}], "rule": ["insight", "Key idea", "Measure first. Every later step needs a number to beat."]}, {"dur": 19.97, "beats": [{"t": 0.5, "d": 7.525, "text": "Missed exact codes point to BM25 and RRF. The right chunk at rank 8 points to a reranker."}, {"t": 8.775, "d": 6.042, "text": "Failed follow-ups point to a standalone rewrite. Off-topic answers point to a similarity gate."}, {"t": 15.567, "d": 3.104, "text": "Invented sources point to a citation check in code."}], "rule": ["tip", "Analogy", "A mechanic maps a noise to a part. You map a symptom to a stage."]}, {"dur": 21.103, "beats": [{"t": 0.5, "d": 4.703, "text": "An answer split across two chunks needs better chunking, with heading prefixes."}, {"t": 5.953, "d": 7.17, "text": "A question with no doc needs a new doc, and the refusal logs show which. Old facts need a rebuilt index."}, {"t": 13.874, "d": 5.929, "text": "Two-fact questions need sub-questions. Leaked docs need a permission filter inside retrieval."}], "rule": ["warn", "The trap", "No search can find a doc that nobody wrote."]}, {"dur": 18.17, "beats": [{"t": 0.5, "d": 6.011, "text": "Good sources disagree in four places: query expansion, reranking, vendor rerankers, and agents versus RAG."}, {"t": 7.261, "d": 3.4, "text": "So name both results, and say what differs between them."}, {"t": 11.412, "d": 5.459, "text": "Then measure on your own data. Run compare.py with and without the reranker."}], "rule": ["next", "Rule", "Name both results, say what differs, and say how you measure it."]}, {"dur": 23.73, "beats": [{"t": 0.5, "d": 7.428, "text": "From Prompts and context: sources first, ids on every source, and one exact refusal sentence."}, {"t": 8.678, "d": 7.292, "text": "From RAG basics: chunk ids, MIN_SCORE from your own scores, and the pgvector WHERE trap."}, {"t": 16.721, "d": 5.71, "text": "Next, Lesson 56: Building a test set turns your compare cases and your log into a real test set."}], "rule": ["insight", "Key idea", "Gate 2 checks that the ids exist. Evals check that the chunks support the claims."]}, {"dur": 20.997, "beats": [{"t": 0.5, "d": 6.836, "text": "In Lesson 50: Frameworks: LangChain and LlamaIndex, a framework rebuilds the bot in half the lines, and its defaults hide choices."}, {"t": 8.086, "d": 6.176, "text": "In Lesson 51: RAG beyond text: tables, SQL and images, totals and counts go to guarded SQL, because search returns only a sample."}, {"t": 15.013, "d": 4.684, "text": "Score that SQL with execution accuracy, and keep tables whole inside documents."}], "rule": ["warn", "The trap", "Similarity search returns a sample, never every row."]}]} };
  window.LESSON_STAGE = keep;
})();
