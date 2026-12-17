/* w06d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d10 · Fresh answers: edits, access and caches: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub of an X, every link 8 cells: Customer -(U)-> App -(U)-> Vector index on one line, and
   Agent -(V)-> App -(V)-> Answer cache on the other. The two people mirror the two stores about the hub row.
   The event log stands alone on the centre line below the hub, 8 cells from the index along V (log -> index).
   Notes stand in two columns at x -300 and 300 on the same rows; a note for the whole picture stands centred
   above your app (CTOP). Chat bubbles sit in the left column, next to the person who speaks.
   Each step is a run of beats (content/w06d10.tour.json): scene(step, beat) draws the moment a beat is spoken.
   The numbers on the notes come from the lab runs (rag/ingest_events.py, rag/cache_probe.py). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(0, -28), cust: G.person(-112, -84), agent: G.person(-112, 28),
    cache: { x: 112, y: -84, a: 34, t: 30 }, vdb: G.vdb(112, 28), log: G.ledger(0, 84)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CTOP = { x: 0, y: -150 }, CUST_SAY = { x: -300, y: -150 }, AGENT_SAY = { x: -300, y: 44 };
  var CL = function (i) { return { x: -300, y: -150 + i * 32 }; }, CR = function (i) { return { x: 300, y: -150 + i * 32 }; };   // the two columns
  var NAMES = { cust: 'Customer', agent: 'Agent', app: 'Your app', cache: 'Answer cache', vdb: 'Vector index', log: 'Event log' };
  var STEPS = [
    { t: 'An answer outlives its source', short: 'Events', sec: 0 },
    { t: 'Events update the index', short: 'Filter first', sec: 1 },
    { t: 'Each search filters by user first', short: 'Three checks', sec: 2 },
    { t: 'Three checks guard each cached answer', short: 'Two thresholds', sec: 3 },
    { t: 'Two thresholds, two kinds of error', short: 'The audit', sec: 4 },
    { t: 'An audit checks every reply', short: '', sec: 5 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca', 'av', 'ac'], ['lv'], ['ca', 'ac']], [['lv'], ['lv'], ['lv']], [['ga', 'av'], ['lv', 'ga', 'av'], ['ca', 'av']],
    [['ca', 'ac'], ['ca', 'ac', 'av'], ['ca', 'ac', 'av']], [['ca', 'ac', 'av'], ['ca', 'ac'], ['ca', 'ac']], [['ca', 'ga', 'ac', 'av'], [], []]];
  var HI = [[['cust', 'cache'], ['log', 'vdb'], ['cache']], [['log'], ['vdb'], ['vdb']], [['agent', 'vdb'], ['log', 'vdb'], ['cust', 'vdb']],
    [['cache'], ['cache'], ['cache', 'vdb']], [['cache'], ['cache'], ['cache']], [['app'], ['cache'], ['app']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      ga: D.Connect(O.agent, O.app, { id: 'ga', heads: 'both', variant: v('ga') }),
      ac: D.Connect(O.app, O.cache, { id: 'ac', heads: 'both', variant: v('ac') }),
      av: D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: v('av') }),
      lv: D.Connect(O.log, O.vdb, { id: 'lv', heads: 'end', variant: v('lv') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 0 && b === 0 ? 4 : 8, highlight: hi.log }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Cylinder({ x: O.cache.x, y: O.cache.y, rx: 34, h: 30, mat: 'yellow', icon: 'zap' }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      D.Person({ x: O.agent.x, y: O.agent.y, role: 'agent', face: 'right', highlight: hi.agent });
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      // the VectorDB drawing reaches about 10 px lower than geo.under allows for: its name goes 10 px lower, clear of it
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tail, k) { return S({ x: where.x, y: where.y, text: text, from: 'person', tail: tail, max: 190, enter: now(k) }); };
    var bot = function (where, text, verdict, k) { return S({ x: where.x, y: where.y, text: text, from: 'bot', verdict: verdict, tail: 'none', max: 190, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    // a question to a store and its answer back: out on link a, then b, then back on b and a
    var trip = function (a, b2, kind) { go(a, 'q', 'req', { duration: 800 }); go(b2, 'q2', 'req', { duration: 800, delay: 800 });
      go(b2, 'r2', kind || 'back', { duration: 800, back: true, delay: 1600 }); go(a, 'r', kind || 'back', { duration: 800, back: true, delay: 2400 }); };
    if (s === 0) {
      over += say(CUST_SAY, 'What is the late fee?', 'br', 0);
      over += note(CR(0), 'cached: $25, cites late-fees.md#0@v1', 'violet', 0);
      if (at(1)) over += note(CL(2), 'edit event: late-fees.md#0 is now v2, $30', 'mint', 1);
      if (at(2)) over += note(CTOP, 'cache hit: the old $25, citing text that is gone', 'danger', 2);
      if (now(0)) { trip('ca', 'av'); go('ac', 'w', 'write', { duration: 800, delay: 3200 }); }
      if (now(1)) go('lv', 'e', 'write');
      if (now(2)) { go('ca', 'q', 'req', { duration: 800 }); go('ac', 'q2', 'req', { duration: 800, delay: 800 });
        go('ac', 'r2', 'poison', { duration: 800, back: true, delay: 1600 }); go('ca', 'r', 'poison', { duration: 800, back: true, delay: 2400 }); }
    }
    if (s === 1) {
      over += note(CL(0), 'events: put · delete · grant · revoke', 'sand', 0);
      if (at(1)) over += note(CR(0), 'edit: 1 embedded, 1 reused', 'mint', 1);
      if (at(2)) over += note(CL(1), 'copy: 0 embedded, 3 reused', 'violet', 2);
      if (at(2)) over += note(CR(1), 'delete: vectors gone · revoke: 0 embedded', 'mint', 2);
      go('lv', 'e', 'write');
    }
    if (s === 2) {
      over += say(AGENT_SAY, 'Can staff waive a second late fee?', 'tr', 0);
      over += note(CR(0), 'access list names agent-7: rule shown', 'violet', 0);
      if (at(1)) over += note(CR(1), 'after the revoke: dropped before ranking', 'mint', 1);
      if (at(2)) over += note(CL(0), 'customer: never sees the staff page', 'mint', 2);
      if (at(2)) over += note(CR(2), 'two copies of one text: one slot', 'violet', 2);
      if (now(0)) trip('ga', 'av');
      if (now(1)) { go('lv', 'e', 'write', { duration: 900 }); go('ga', 'q', 'req', { duration: 800, delay: 900 }); go('av', 'q2', 'req', { duration: 800, delay: 1700 });
        go('av', 'r2', 'back', { duration: 800, back: true, delay: 2500 }); go('ga', 'r', 'back', { duration: 800, back: true, delay: 3300 }); }
      if (now(2)) trip('ca', 'av');
    }
    if (s === 3) {
      over += note(CL(0), '1. close enough: score at the threshold', 'sand', 0);
      if (at(1)) over += note(CR(0), '2. same reader: the same user and roles', 'sand', 1);
      if (at(2)) over += note(CL(1), '3. every cited chunk live, current, readable', 'sand', 2);
      if (at(2)) over += note(CR(1), 'late-fees.md#0@v1 is stale: entry removed', 'danger', 2);
      if (now(0)) trip('ca', 'ac');
      if (now(1) || now(2)) { go('ca', 'q', 'req', { duration: 700 }); go('ac', 'q2', 'req', { duration: 700, delay: 700 });
        go('ac', 'x', now(2) ? 'poison' : 'empty', { duration: 700, back: true, delay: 1400 }); go('av', 'q3', 'req', { duration: 700, delay: 2100 });
        go('av', 'r2', 'back', { duration: 700, back: true, delay: 2800 }); go('ca', 'r', 'back', { duration: 700, back: true, delay: 3500 }); }
    }
    if (s === 4) {
      over += note(CL(0), 'at 0.9: 1 hit, 3 needless misses', 'sand', 0);
      if (at(1)) over += note(CR(0), 'at 0.75: 4 hits, 1 of them wrong', 'danger', 1);
      if (at(1)) over += bot(CTOP, 'Turn it off at least 3 days before the due date.', 'wrong', 1);
      if (at(2)) over += note(CL(1), 'late fee amount: 0.77, a right hit', 'mint', 2);
      if (at(2)) over += note(CR(1), 'turn AutoPay on: 0.77, a wrong hit', 'danger', 2);
      if (now(0)) { trip('ca', 'ac', 'empty'); go('av', 'f', 'back', { duration: 800, delay: 3200 }); }
      if (now(1)) trip('ca', 'ac');
    }
    if (s === 5) {
      over += note(CL(0), 'audit: results · prompt · answer · cites', 'sand', 0);
      if (at(1)) over += note(CR(0), 'starter: 8 leaks at 0.9, 12 at 0.75', 'danger', 1);
      if (at(1)) over += note(CL(1), 'reference: 0 leaks at both thresholds', 'mint', 1);
      if (at(2)) over += note(CTOP, 'any leak: the probe exits with 1, and CI fails', 'mint', 2);
      if (now(0)) { go('ca', 'q', 'req', { duration: 900 }); go('ga', 'q2', 'req', { duration: 900 }); go('ac', 'q3', 'req', { duration: 900, delay: 900 });
        go('av', 'q4', 'req', { duration: 900, delay: 900 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your app at the centre of an isometric floor. A customer and a support agent ask questions on the left. On the right, an answer cache and a vector index. An event log below feeds edits, copies, deletes and access changes into the index. A cached answer goes out only when it is close enough, for the same reader, and every cited chunk is live, current and readable.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var index = s === 0 ? (b < 1 ? ['The $25 page', 'good'] : ['The $30 page', 'good']) : ['Every change, in order', 'good'];
    var from = s === 0 ? (b < 2 ? ['A fresh search', 'good'] : ['The cache, unchecked', 'bad'])
      : s === 1 ? ['No question yet', 'warn']
      : s === 2 ? ['A filtered search', 'good']
      : s === 3 ? (b < 1 ? ['The cache, if close', 'good'] : ['A filtered search', 'good'])
      : s === 4 ? (b < 1 ? ['Search, 3 needless misses', 'warn'] : ['The cache, 1 wrong hit', 'bad'])
      : ['Cache or search, audited', 'good'];
    var ok = s === 0 ? (b < 2 ? ['Yes', 'good'] : ['No: the old fee', 'bad'])
      : s === 1 ? ['The index is fresh', 'good']
      : s === 2 ? ['Yes: filtered first', 'good']
      : s === 3 ? (b < 2 ? ['Checks run', 'warn'] : ['Yes: the stale entry is gone', 'good'])
      : s === 4 ? ['Fresh, sometimes off-topic', 'warn'] : ['0 leaks', 'good'];
    return [['What does the index hold?', index[0], index[1]], ['Where does the answer come from?', from[0], from[1]], ['Is it fresh and allowed?', ok[0], ok[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d10', title: 'Fresh answers: edits, access and caches', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['event', '#5d5466', 1], ['stale answer', '#e5534b', 1]],
    viewBox: [-440, -186, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.348, "beats": [{"t": 0.5, "d": 6.529, "text": "A customer asks about the late fee. The bot answers $25, and the cache keeps the answer."}, {"t": 7.779, "d": 6.528, "text": "An editor changes the fee to $30. The event reaches the index, and the page gets new text."}, {"t": 15.058, "d": 7.99, "text": "The customer asks again. The cache finds the same question, and it serves the old answer. The index never sees the question."}], "rule": ["warn", "The trap", "A cache hit skips search, so a fresh index does not fix a stale answer."]}, {"dur": 23.167, "beats": [{"t": 0.5, "d": 4.954, "text": "The event log holds four kinds of change: put, delete, grant and revoke."}, {"t": 6.204, "d": 6.812, "text": "The edit embeds one chunk. The unchanged chunk keeps its vector, found by its content hash."}, {"t": 13.766, "d": 8.101, "text": "The copy of the AutoPay page embeds nothing. The delete removes chunks and vectors, and the revoke changes only the access list."}], "rule": ["insight", "Key idea", "Store vectors by content hash. The same text never pays for a second embedding."]}, {"dur": 22.964, "beats": [{"t": 0.5, "d": 6.813, "text": "The agent asks about a second waiver. The staff page lists the agent, so the rule reaches the results."}, {"t": 8.063, "d": 7.175, "text": "After the revoke, the same search drops the staff page before ranking. The agent gets the public late fee page."}, {"t": 15.988, "d": 5.676, "text": "The customer never sees the staff page. Two copies of one text take only one slot."}], "rule": ["next", "Rule", "Filter by user before ranking, and read the access list at every search."]}, {"dur": 21.954, "beats": [{"t": 0.5, "d": 3.979, "text": "Check 1: the new question must be close enough to a stored one."}, {"t": 5.229, "d": 6.452, "text": "Check 2: the entry must belong to the same reader. The customer cannot reuse an answer that the agent got."}, {"t": 12.432, "d": 8.222, "text": "Check 3: every cited chunk must be live, at the same version, and readable. The old fee fails, so the question goes to search."}], "rule": ["next", "Rule", "Check every cited chunk before you serve a cached answer."]}, {"dur": 26.706, "beats": [{"t": 0.5, "d": 7.416, "text": "At 0.9, only exact repeats hit. The session gets 1 hit and 3 needless misses."}, {"t": 8.666, "d": 7.314, "text": "At 0.75, 4 questions hit. One is wrong: turn AutoPay on gets the steps to turn it off."}, {"t": 16.73, "d": 8.676, "text": "Both pairs score 0.77. One answer is right and one is wrong, so a threshold alone cannot separate them."}], "rule": ["warn", "The trap", "The same similarity, 0.77, gives a right hit and a wrong hit. A threshold alone cannot separate them."]}, {"dur": 20.753, "beats": [{"t": 0.5, "d": 5.623, "text": "The audit reads every reply: the results, the prompt, the cached answer and the citations."}, {"t": 6.873, "d": 6.354, "text": "The starter leaks 8 times at 0.9. The reference leaks 0 times at both thresholds."}, {"t": 13.977, "d": 5.476, "text": "The probe exits with 1 on any leak, so CI fails before a stale answer ships."}], "rule": ["insight", "Key idea", "Wrong hits and misses are a trade-off. Leaks must be zero."]}]} };
  window.LESSON_STAGE = keep;
})();
