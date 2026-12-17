/* w06d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d5 · Where RAG breaks: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Ingest runs on the left: Docs -(U, 8 cells)-> Chunker -(V, 8)-> Hybrid search.
   Your app is the hub: Hybrid search -(U, 15)-> App, Customer -(-V, 8)-> App, App -(U, 8)-> LLM.
   In step 6 a permission gate stands on the search line, 8 cells from the search and 7 from the app.
   Notes stand in three columns at x -270, 0 and 270: a top row over the objects and two rows under them.
   Each step is a run of beats (content/w06d5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    docs: G.docs(-350, -105), chunk: G.chunker(-238, -49), vdb: G.vdb(-126, -105), gate: G.gate(-14, -49),
    app: G.app(84, 0), cust: G.person(196, -56), llm: G.model(196, 56)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: 316, y: -140 }, BOT_SAY = { x: 316, y: -78 };
  var COL = [-270, 0, 270], TOPR = function (c) { return { x: COL[c], y: -160 }; },   // the top row, over the objects
    LOWR = function (c, r) { return { x: COL[c], y: 140 + 28 * r }; };                  // two rows under the objects
  var NAMES = { docs: 'Your docs', chunk: 'Chunker', vdb: 'Hybrid search', gate: 'Filter by user', app: 'Your app', cust: 'Customer', llm: 'LLM' };
  var STEPS = [
    { t: 'Find the failing stage first', short: 'Chunks', sec: 0 },
    { t: 'A chunk must make sense alone', short: 'Stale docs', sec: 1 },
    { t: 'Two versions of a fact compete', short: 'Two hops', sec: 2 },
    { t: 'Some questions need two chunks', short: 'Leak', sec: 3 },
    { t: 'A staff doc reaches a customer', short: 'Filter', sec: 4 },
    { t: 'Filter by user before ranking', short: '', sec: 4 }
  ];
  var NB = [4, 3, 3, 4, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['al', 'ca'], [], [], ['av']], [['dc'], ['dc'], ['dc']], [['dc', 'cv'], ['av'], ['al', 'ca']],
    [['ca'], ['av'], ['av'], ['av', 'al']], [['ca'], ['av'], ['al', 'ca']], [['ag'], ['gv'], ['gv']]];
  var HI = [[['cust'], [], ['chunk', 'vdb', 'llm'], ['vdb']], [['chunk'], ['chunk'], ['chunk']], [['docs'], ['vdb'], ['llm']],
    [['cust'], ['vdb'], ['app'], ['vdb']], [['cust'], ['vdb'], ['llm']], [['gate'], ['gate', 'vdb'], ['gate']]];

  // Step 4 is a before and after in time: one search misses, two sub-question searches hit. A sequence (flat, no floor).
  function twoHopSeq(b) {
    var Q = { x: 0, y: -170, w: 760, row: 34, idp: 'th', upto: [0, 2, 4, 6][b], hot: [0, 2, 4, 5][b],
      hiActors: [['cust'], ['vdb'], ['app'], ['vdb', 'llm']][b],
      actors: [{ id: 'cust', name: 'Customer', mat: 'orange' }, { id: 'app', name: 'Your app', mat: 'blue' },
        { id: 'vdb', name: 'Hybrid search', mat: 'purple' }, { id: 'llm', name: 'LLM', mat: 'blue' }],
      phases: [{ at: 1, label: 'one search' }, { at: 3, label: 'two sub-questions' }],
      msgs: [{ from: 'cust', to: 'app', text: 'R01: will AutoPay still run next month?' },
        { from: 'app', to: 'vdb', text: 'the whole question' },
        { from: 'vdb', to: 'app', text: 'BM25: R01 chunk 5th, outside the top 4', reply: true, tone: 'danger' },
        { from: 'app', to: 'vdb', text: 'What does R01 mean?' },
        { from: 'app', to: 'vdb', text: 'AutoPay after a returned payment?' },
        { from: 'vdb', to: 'app', text: 'each half: its own chunk at the top', reply: true },
        { from: 'app', to: 'llm', text: 'the question + both chunks' }] };
    var pk = '', anims = [], go = function (k, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push(['th' + k, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (b === 0) go(0, 'q', 'req');
    if (b === 1) { go(1, 'q', 'req'); go(2, 'r', 'heavy', { delay: 1100 }); }
    if (b === 2) { go(3, 'q1', 'req'); go(4, 'q2', 'req', { delay: 700 }); }
    if (b === 3) { go(5, 'r', 'heavy'); go(6, 'p', 'msg', { delay: 1100 }); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. The customer asks: my AutoPay came back with R01; will AutoPay still run next month? One search for the whole question ranks the R01 chunk fifth, outside the top 4. Then your app splits it into two sub-questions. Each half finds its own chunk at the top, and the LLM gets the question with both chunks.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 3) return twoHopSeq(b);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasGate = s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      dc: D.Connect(O.docs, O.chunk, { id: 'dc', variant: v('dc') }),
      cv: D.Connect(O.chunk, O.vdb, { id: 'cv', variant: v('cv') }),
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    if (hasGate) {
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', heads: 'both', variant: v('ag') });
      L.gv = D.Connect(O.gate, O.vdb, { id: 'gv', heads: 'both', variant: v('gv') });
    } else {
      L.av = D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: v('av') });
    }
    // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it, over the ring
    var links = Object.keys(L).map(function (k) { return k === 'ag' || k === 'gv' ? '' : L[k].svg; }).join('');
    var leak = s === 4 && b >= 1, wrong = (s === 0 && b === 0) || (s === 4 && b === 2) || (s === 2 && b === 2);
    var hit = s === 2 && b >= 1 ? ['#efb041', '#efb041'] : leak ? ['#e8a39a'] : (hi.vdb ? ['#9fd28f'] : null);
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 2 ? 35 : 34, highlight: hi.docs }) +
      D.Chunker({ x: O.chunk.x, y: O.chunk.y, highlight: hi.chunk }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hit }) +
      (hasGate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: hi.gate, enter: b === 0 }) + L.ag.svg + L.gv.svg : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      if (k === 'gate' && !hasGate) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      // the VectorDB drawing reaches about 10 px lower than geo.under allows for: its name goes 10 px lower, clear of it
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 190, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(BOT_SAY, 'Pay by 8 pm.', 'bad', 0);
      if (now(0)) over += note(LOWR(1, 1), 'first urge: edit the prompt', 'danger', 0);
      if (at(1)) over += note(TOPR(0), '1 ingest', 'sand', 1);
      if (at(1)) over += note(TOPR(1), '2 retrieval', 'sand', 1);
      if (at(1)) over += note(TOPR(2), '3 generation', 'sand', 1);
      if (at(2)) over += note(LOWR(0, 0), 'ingest: never indexed, or cut badly', 'violet', 2);   // each under its stage's column
      if (at(2)) over += note(LOWR(1, 0), 'retrieval: missed the top K', 'violet', 2);
      if (at(2)) over += note(LOWR(2, 0), 'generation: in the prompt, used badly', 'violet', 2);
      if (at(3)) over += note(LOWR(1, 1), 'diagnose.py: rank of the expected doc', 'mint', 3);
      if (now(0)) { go('al', 'p', 'msg', { duration: 900 }); go('ca', 'a', 'back', { duration: 900, back: true, delay: 900 }); }
      if (now(3)) go('av', 'q', 'req');
    }
    if (s === 1) {
      over += note(TOPR(0), 'split mid-thought: half of an AutoPay rule', 'danger', 0);
      if (at(1)) over += note(TOPR(2), 'lost subject: "Turn it off 3 days before"', 'danger', 1);
      if (at(2)) over += note(LOWR(0, 0), 'table row: "Debit card | 3 | Same day"', 'danger', 2);
      if (at(2)) over += note(LOWR(2, 0), 'fix: "Title > Heading" on every chunk', 'mint', 2);
      if (now(0) || now(1) || now(2)) go('dc', 'd' + b, 'write');
    }
    if (s === 2) {
      over += say(CUST_SAY, 'What is the cutoff for same-day posting?', 'ask', 0);
      over += note(LOWR(0, 0), 'new page: 6 pm · old page: 8 pm', 'sand', 0);
      if (at(1)) over += note(LOWR(2, 0), 'two chunks, almost the same score', 'danger', 1);
      if (at(2)) over += say(BOT_SAY, 'Pay by 8 pm.', 'bad', 2);
      if (at(2)) over += note(LOWR(1, 1), 'one source per fact: retire the old page', 'mint', 2);
      if (now(0)) { go('dc', 'd', 'write', { duration: 900 }); go('cv', 'c', 'write', { duration: 900, delay: 900 }); }
      if (now(1)) go('av', 'r', 'heavy', { back: true });
      if (now(2)) { go('al', 'p', 'msg', { duration: 900 }); go('ca', 'a', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 3) {
      over += say(CUST_SAY, 'My AutoPay came back with R01. Will AutoPay still run next month?', 'ask', 0);
      if (at(1)) over += note(VEC, 'BM25: the R01 chunk is fifth, outside the top 4', 'danger', 1);
      if (at(2)) over += note(LEFT_D, 'What does R01 mean?', 'violet', 2);
      if (at(2)) over += note(LEFT_D2, 'What happens to AutoPay after a returned payment?', 'violet', 2);
      if (at(3)) over += note(LOW, 'each half: its own chunk at the top', 'mint', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('av', 'r', 'heavy', { back: true });
      if (now(2)) { go('av', 'q1', 'req', { duration: 1000 }); go('av', 'q2', 'req', { duration: 1000, delay: 700 }); }
      if (now(3)) { go('av', 'r', 'heavy', { duration: 900, back: true }); go('al', 'p', 'msg', { duration: 900, delay: 900 }); }
    }
    if (s === 4) {
      over += say(CUST_SAY, 'Can you waive a second late fee for me this year?', 'ask', 0);
      if (at(1)) over += note(LOWR(0, 0), 'rank 1: staff-fee-waivers.md#0', 'danger', 1);
      if (at(2)) over += note(LOWR(1, 1), 'the chunk says: "Do not tell customers about this rule"', 'sand', 2);
      if (at(2)) over += note(LOWR(2, 0), 'the model can repeat the staff rule', 'danger', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('av', 'r', 'poison', { back: true });
      if (now(2)) { go('al', 'p', 'poison', { duration: 900 }); go('ca', 'a', 'poison', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 5) {
      over += say(CUST_SAY, 'Can you waive a second late fee for me this year?', 'ask', -1);
      over += note(LOWR(0, 0), 'user: cust-1001 (customer)', 'sand', 0);
      if (at(1)) over += note(LOWR(2, 0), 'staff chunks never enter either list', 'mint', 1);
      if (at(2)) over += note(LOWR(1, 1), 'no audience: visible to nobody', 'violet', 2);
      if (now(0)) go('ag', 'q', 'req');
      if (now(1)) { go('gv', 'q2', 'req', { duration: 900 }); go('gv', 'r', 'heavy', { duration: 900, back: true, delay: 900 }); }
      if (now(2)) go('ag', 'r2', 'heavy', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Where RAG breaks, on an isometric floor. Your docs go through a chunker into hybrid search. A customer asks your app, the app searches, and the LLM answers. Notes mark the stage that fails in each step. In the last step, a permission gate filters chunks by user before ranking.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var stage = s === 0 ? (b < 1 ? ['Unknown yet', 'warn'] : b < 3 ? ['One of three', 'warn'] : ['Check retrieval first', 'good'])
      : s === 1 ? ['Ingest: chunking', 'bad'] : s === 2 ? ['Ingest: a stale doc', 'bad'] : s === 3 ? ['Retrieval: top K', 'bad']
      : s === 4 ? ['Ingest and retrieval', 'bad'] : ['Retrieval, with a filter', 'good'];
    var gets = s === 0 ? ['A chunk, used badly?', 'warn'] : s === 1 ? ['Half a thought', 'bad']
      : s === 2 ? (b < 1 ? ['Nothing yet', 'warn'] : ['Old and new cutoff', 'bad'])
      : s === 3 ? (b < 2 ? ['One hop of two', 'bad'] : ['Both chunks', 'good'])
      : s === 4 ? (b < 1 ? ['Nothing yet', 'warn'] : ['The staff rule', 'bad']) : (b < 1 ? ['Nothing yet', 'warn'] : ['Public chunks only', 'good']);
    var said = s === 0 ? ['The wrong cutoff', 'bad'] : s === 1 ? ['Maybe nonsense', 'warn'] : s === 2 ? (b < 2 ? ['Nothing yet', 'warn'] : ['A random version', 'bad'])
      : s === 3 ? (b < 3 ? ['Half an answer', 'warn'] : ['Both facts', 'good']) : s === 4 ? (b < 2 ? ['Nothing yet', 'warn'] : ['A leak', 'bad'])
      : ['No staff rule', 'good'];
    return [['Which stage failed?', stage[0], stage[1]], ['What reaches the model?', gets[0], gets[1]], ['What does the customer get?', said[0], said[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d5', title: 'Where RAG breaks', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['chunk list', '#e8834d', 1], ['staff chunk', '#e5534b']],
    viewBox: [-440, -178, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 29.754, "beats": [{"t": 0.5, "d": 5.74, "text": "The bot tells a customer the wrong cutoff time. The first urge is to edit the system prompt."}, {"t": 6.99, "d": 5.192, "text": "A wrong answer starts at one of three stages: ingest, retrieval or generation."}, {"t": 12.932, "d": 8.139, "text": "Ingest: the right text never reached the index. Retrieval: it missed the top K. Generation: the model used it badly."}, {"t": 21.821, "d": 6.633, "text": "diagnose.py prints where the expected doc ranks. So you check retrieval before you touch the prompt."}], "rule": ["next", "Rule", "Find the failing stage before you change anything. Check retrieval before the prompt."]}, {"dur": 20.257, "beats": [{"t": 0.5, "d": 4.899, "text": "Chunking decides what search can find. A chunk can split a thought in half."}, {"t": 6.149, "d": 5.308, "text": "A chunk can lose its subject: \"Turn it off 3 days before\" never names AutoPay."}, {"t": 12.207, "d": 6.75, "text": "A table row without its header loses its meaning. Is the 3 in \"Debit card | 3 | Same day\" a fee?"}], "rule": ["tip", "Analogy", "A good chef checks each step, from shopping to cooking."]}, {"dur": 17.383, "beats": [{"t": 0.5, "d": 5.103, "text": "The cutoff moved from 8 pm to 6 pm, and the new page went in beside the old one."}, {"t": 6.353, "d": 3.503, "text": "Both chunks reach search, with almost the same score."}, {"t": 10.606, "d": 5.477, "text": "The chunk that ranks higher that day wins. Two versions of one fact give random answers."}], "rule": ["warn", "The trap", "Keep one source per fact. Retire the old page."]}, {"dur": 30.117, "beats": [{"t": 0.5, "d": 6.947, "text": "A customer asks: my AutoPay came back with R01. Will AutoPay still run next month?"}, {"t": 8.197, "d": 7.358, "text": "The answer needs two chunks. BM25 ranks the R01 chunk fifth, outside the top 4."}, {"t": 16.305, "d": 6.177, "text": "Split the question: what does R01 mean, and what happens to AutoPay after a returned payment?"}, {"t": 23.231, "d": 5.585, "text": "Each half finds its own chunk at the top. Then the model answers with both chunks."}], "rule": ["insight", "Key idea", "Raise K a little, or split the question into sub-questions."]}, {"dur": 16.542, "beats": [{"t": 0.5, "d": 3.915, "text": "A customer asks: can you waive a second late fee for me this year?"}, {"t": 5.165, "d": 3.892, "text": "The staff-only chunk ranks first, because it shares four rare words with the question."}, {"t": 9.807, "d": 5.436, "text": "The chunk says: do not tell customers about this rule. The model can repeat it anyway."}], "rule": ["warn", "The trap", "Text that the model never sees cannot leak."]}, {"dur": 18.981, "beats": [{"t": 0.5, "d": 6.071, "text": "Your app passes the user into the retriever. The filter keeps only the chunks that this user can read."}, {"t": 7.321, "d": 4.311, "text": "The filter runs before ranking, so the staff chunk never enters either list."}, {"t": 12.382, "d": 5.299, "text": "A chunk with no audience is visible to nobody. That is deny by default."}], "rule": ["next", "Rule", "Filter by user before ranking, and deny by default."]}]} };
  window.LESSON_STAGE = keep;
})();
