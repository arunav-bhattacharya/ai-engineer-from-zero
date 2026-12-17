/* w06d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d6 · Build: improve your bot: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub: Customer -(-V, 8 cells)-> App, App -(U, 8)-> LLM.
   Retrieval is a diamond on the left: App -(-U, 7)-> Filter by user -(-V, 7)-> Hybrid search,
   and Hybrid search -(U, 7)-> Reranker -(V, 7)-> App, a path used only when RERANK=1.
   The log book sits under the app with no link: the app writes one line per turn. The table (step 5) and the
   stopwatch (step 6) stand on the centre line above the app. The viewBox centres the composition (x = 40); notes stand
   in two rows over it at x -220, 40 and 300, and a pair of bottom corners mirrors about the centre.
   Each step is a run of beats (content/w06d6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(84, 0), cust: G.person(196, -56), llm: G.model(196, 56),
    gate: G.gate(-14, -49), vdb: G.vdb(-112, 0), rr: G.funnel(-14, 49),
    log: G.ledger(84, 112), tbl: G.table(84, -98, 3, 3), watch: G.stopwatch(84, -84)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: 316, y: -150 }, BOT_SAY = { x: 316, y: -88 };
  var T = function (r, c) { return { x: 40 + 260 * c, y: -158 + 28 * r }; },   // two rows over the objects; c = -1, 0, 1
    BL = { x: -260, y: 152 }, BR = { x: 340, y: 152 };                         // the bottom corners, a mirror pair
  var NAMES = { app: 'Your app', cust: 'Customer', llm: 'LLM', gate: 'Filter by user', vdb: 'Hybrid search', rr: 'Reranker',
    log: 'rag/log.jsonl', tbl: 'compare.py', watch: 'seconds' };
  var STEPS = [
    { t: 'Rewrite the follow-up', short: 'Filter and gate 1', sec: 0 },
    { t: 'Filter, search, then gate 1', short: 'Rerank', sec: 0 },
    { t: 'Rerank, when you turn it on', short: 'Ids and gate 2', sec: 0 },
    { t: 'Answer with ids, then check them', short: 'Measure', sec: 0 },
    { t: 'Measure before and after', short: 'The log', sec: 2 },
    { t: 'One log line per turn', short: '', sec: 3 }
  ];
  var NB = [4, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[[], ['ca'], ['al'], ['ag']], [['ag'], ['gv'], []], [['vr'], ['ra'], []], [['al'], [], ['ca']],
    [['gv'], [], []], [[], [], []]];
  var HI = [[[], ['cust'], ['llm'], ['gate']], [['gate'], ['vdb'], ['app']], [['rr'], ['rr'], ['llm']], [['llm'], ['app'], ['cust']],
    [['tbl'], ['tbl'], ['tbl']], [['log'], ['log'], ['watch']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var rr = s === 2, hasTbl = s === 4, hasWatch = s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }),
      ag: D.Connect(O.app, O.gate, { id: 'ag', heads: 'both', variant: v('ag') }),
      gv: D.Connect(O.gate, O.vdb, { id: 'gv', heads: 'both', variant: v('gv') }),
      vr: D.Connect(O.vdb, O.rr, { id: 'vr', variant: rr ? v('vr') : 'off' }),
      ra: D.Connect(O.rr, O.app, { id: 'ra', variant: rr ? v('ra') : 'off' })
    };
    // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it, over the ring
    var links = Object.keys(L).map(function (k) { return k === 'ag' || k === 'gv' ? '' : L[k].svg; }).join('');
    var rows = s < 5 ? 5 : b === 0 ? 6 : 6;
    var ents =
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: hi.gate }) + L.ag.svg + L.gv.svg +
      D.Funnel({ x: O.rr.x, y: O.rr.y, in: rr ? 7 : 5, out: rr && b >= 1 ? 2 : 0, highlight: hi.rr, dim: !rr }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Ledger({ x: O.log.x, y: O.log.y, rows: rows, fresh: s === 5, highlight: hi.log, enter: s === 5 && b === 0 }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust }) +
      (hasTbl ? D.Table({ x: O.tbl.x, y: O.tbl.y, rows: 3, cols: 3, status: b >= 1 ? ['ok', 'ok', 'bad'] : null, highlight: hi.tbl, enter: b === 0 }) : '') +
      (hasWatch ? D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: .4, highlight: hi.watch, enter: b === 2 }) : '');
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'tbl' && !hasTbl) || (k === 'watch' && !(hasWatch && b >= 2))) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      // the VectorDB drawing reaches about 10 px lower than geo.under allows for: its name goes 10 px lower, clear of it
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 190, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += note(T(0, 0), 'six pieces, each tested alone · one turn runs them all', 'sand', 0);
      if (at(1)) over += say(CUST_SAY, 'and on weekends?', 'ask', 1);
      if (at(2)) over += note(T(0, -1), 'rewrite.py: a standalone question', 'violet', 2);
      if (at(3)) over += note(T(1, 0), 'search: "Do payments made on weekends post the same day?"', 'mint', 3);
      if (now(1)) go('ca', 'q', 'req');
      if (now(2)) { go('al', 'p', 'msg', { duration: 900 }); go('al', 'r', 'back', { duration: 900, back: true, delay: 900 }); }
      if (now(3)) go('ag', 'q', 'req');
    }
    if (s === 1) {
      over += note(T(0, -1), 'user: cust-1001 (customer)', 'sand', 0);
      if (at(1)) over += note(T(0, 1), 'BM25 + vectors, fused by RRF', 'violet', 1);
      if (at(2)) over += note(T(1, -1), 'gate 1: best_cos 0.71, above MIN_SCORE', 'mint', 2);
      if (at(2)) over += note(T(1, 1), 'nothing close: refuse, no model call', 'danger', 2);
      if (now(0)) go('ag', 'q', 'req');
      if (now(1)) { go('gv', 'q2', 'req', { duration: 900 }); go('gv', 'h', 'heavy', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 2) {
      over += note(T(0, 0), 'RERANK=1: a pool of 20', 'sand', 0);
      if (at(1)) over += note(BL, 'the best 4 of 20', 'mint', 1);
      if (at(2)) over += note(BR, 'no reranker: a pool of 4 only', 'violet', 2);
      if (now(0)) go('vr', 'h', 'heavy');
      if (now(1)) go('ra', 'h4', 'heavy');
    }
    if (s === 3) {
      over += note(T(0, 1), 'cited: cutoff-times.md#1', 'mint', 0);
      if (at(1)) over += note(T(1, -1), 'gate 2: every cited id came from search', 'mint', 1);
      if (at(1)) over += note(T(1, 1), 'no ids, or unknown ids: a refusal', 'danger', 1);
      if (at(2)) over += note(T(0, -1), 'answer() returns (text, hits), as before', 'sand', 2);
      if (now(0)) { go('al', 'p', 'msg', { duration: 900 }); go('al', 'r', 'back', { duration: 900, back: true, delay: 900 }); }
      if (now(2)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 4) {
      over += note(T(0, 0), 'v1 vector · v2 hybrid · v2 rerank, on the same questions', 'sand', 0);
      if (at(1)) over += note(T(1, -1), 'first right chunk: rank 1, rank 2, none', 'violet', 1);
      if (at(1)) over += note(BL, 'hit@4 = 2 of 3, about 0.67', 'mint', 1);
      if (at(2)) over += note(BR, 'MRR = (1 + 0.5 + 0) / 3 = 0.5', 'mint', 2);
      if (now(0)) { go('gv', 'q', 'req', { duration: 900 }); go('gv', 'h', 'heavy', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 5) {
      over += note(T(0, 1), 'one JSON line per turn', 'sand', 0);
      if (at(1)) over += note(T(1, -1), 'question and search: the rewrite', 'violet', 1);
      if (at(1)) over += note(T(1, 0), 'best_cos: the gate 1 threshold', 'violet', 1);
      if (at(1)) over += note(T(1, 1), 'cited and note: what the answer used', 'violet', 1);
      if (at(2)) over += note(T(0, -1), 'seconds: the cost of each feature', 'mint', 2);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The upgraded bot, on an isometric floor. A customer asks your app. The app rewrites the question with the LLM, filters chunks by user, runs hybrid search and, with RERANK=1, a reranker. The LLM answers with chunk ids, and the app checks them. A log book under the app gets one line per turn.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var runs = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['The rewrite', 'good']) : s === 1 ? (b < 2 ? ['Filter and search', 'good'] : ['Gate 1', 'good'])
      : s === 2 ? ['The reranker', 'good'] : s === 3 ? (b < 1 ? ['The LLM', 'good'] : ['Gate 2', 'good']) : s === 4 ? ['compare.py', 'good'] : ['The log', 'good'];
    var asks = s === 0 ? (b < 3 ? ['A follow-up', 'warn'] : ['A full question', 'good']) : s === 1 ? ['A full question', 'good']
      : s === 2 ? (b < 1 ? ['20 chunks', 'warn'] : ['The best 4', 'good']) : s === 3 ? ['Cited chunk ids', 'good']
      : s === 4 ? ['Same questions, two bots', 'good'] : ['One line per turn', 'good'];
    var known = s < 4 ? ['Not measured yet', 'warn'] : s === 4 ? (b < 1 ? ['Not yet', 'warn'] : ['Hit rate and MRR', 'good'])
      : ['Numbers and a log', 'good'];
    return [['Which piece runs?', runs[0], runs[1]], ['What does it work on?', asks[0], asks[1]], ['Do we know it helped?', known[0], known[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d6', title: 'Build: improve your bot', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['chunk list', '#e8834d', 1]],
    viewBox: [-400, -182, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.081, "beats": [{"t": 0.5, "d": 5.408, "text": "Six pieces each passed their own test. Now one turn runs them all, in order."}, {"t": 6.658, "d": 5.291, "text": "The customer asks about the cutoff. Then the customer types: and on weekends?"}, {"t": 12.699, "d": 4.901, "text": "The app asks the LLM to rewrite the follow-up into a standalone question."}, {"t": 18.35, "d": 4.431, "text": "Search now gets a full question: Do payments made on weekends post the same day?"}], "rule": ["tip", "Analogy", "Each station passed its own test. Now run the whole line."]}, {"dur": 21.073, "beats": [{"t": 0.5, "d": 6.18, "text": "The app passes the user to the filter. The filter keeps only the chunks that this user can read."}, {"t": 7.43, "d": 4.85, "text": "Hybrid search ranks the rest with BM25 and vectors, fused by RRF."}, {"t": 13.031, "d": 6.742, "text": "Gate 1 checks the best cosine. If no chunk is similar enough, the bot refuses before the model call."}], "rule": ["warn", "The trap", "A bad rewrite upstream changes everything that search sees."]}, {"dur": 19.641, "beats": [{"t": 0.5, "d": 3.986, "text": "With RERANK=1, search pulls 20 chunks instead of 4."}, {"t": 5.236, "d": 5.023, "text": "The reranker reads the 20 again with the question, and it keeps the best 4."}, {"t": 11.009, "d": 7.332, "text": "Without a reranker, all 20 reach the model and add noise. So the wide pool comes only with the reranker."}], "rule": ["insight", "Key idea", "A wide pool helps only when something narrows it down."]}, {"dur": 21.98, "beats": [{"t": 0.5, "d": 4.795, "text": "The model gets each chunk with its id, and it cites the ids in its answer."}, {"t": 6.045, "d": 7.727, "text": "Gate 2 checks every id. An answer with no ids, or with ids that search never sent, becomes a refusal."}, {"t": 14.522, "d": 6.157, "text": "answer() still returns text and hits, as before. So smoke.py still works."}], "rule": ["insight", "Key idea", "Smoke tests and your eval suite call the same answer()."]}, {"dur": 30.313, "beats": [{"t": 0.5, "d": 8.235, "text": "compare.py scores v1 vector, v2 hybrid and v2 rerank on the same questions."}, {"t": 9.485, "d": 8.282, "text": "Three questions find their first right chunk at rank 1, at rank 2 and nowhere. Hit rate at 4 is about 0.67."}, {"t": 18.517, "d": 10.497, "text": "MRR is (1 + 0.5 + 0) / 3 = 0.5. MRR also tells you how high search put the answer."}], "rule": ["next", "Rule", "Add one feature at a time, and measure after each. Keep only the steps that moved the numbers."]}, {"dur": 22.41, "beats": [{"t": 0.5, "d": 2.533, "text": "Every turn appends one line to rag/log.jsonl."}, {"t": 3.783, "d": 9.328, "text": "question and search show the rewrite. best_cos shows gate 1. cited and note show what the answer used."}, {"t": 13.862, "d": 7.249, "text": "seconds shows what each feature costs. Keep the file: your test set grows from it."}], "rule": ["tip", "Habit", "Keep the log. Your test set grows from it."]}]} };
  window.LESSON_STAGE = keep;
})();
