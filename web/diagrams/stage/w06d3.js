/* w06d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d3 · Query rewriting: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub: Customer -(-V, 8 cells)-> App, App -(U, 8)-> LLM.
   The search runs up the -U line: App -(-U, 7)-> Rewriter -(-U, 8)-> Hybrid search.
   The rewriter appears in step 2; before it, App -> Hybrid search is one straight link through its node.
   In step 6 a search plan (a form) hangs off the rewriter on the -V line (8 cells); its link is drawn from beat 1, with the form.
   The objects sit 2 cells left of the first pass, so that the span from the search to the customer is centred.
   The two bubbles are a mirror pair about the centre, and the notes stand in pairs at the same distance either side
   (the bottom row at y 138 clears the LLM's name; an odd note goes on the centre line or on the side with fewer objects).
   Each step is a run of beats (content/w06d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(56, 0), cust: G.person(168, -56), llm: G.model(168, 56),
    rw: G.model(-42, -49), vdb: G.vdb(-154, -105), plan: G.form(-154, 7)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: 290, y: -160 }, BOT_SAY = { x: -290, y: -160, tail: 'br' }, VEC = { x: -126, y: -160 }, SIDE = { x: -300, y: 110 },
    TOP = { x: 70, y: -128 }, LEFT_U = { x: -310, y: -80 }, LEFT_D = { x: -270, y: 34 }, LOW = { x: 40, y: 132 },
    TR = { x: 250, y: -150 }, VEC_L = { x: -215, y: -160 }, LEFT_D2 = { x: -250, y: 34 };  // the old spots, unused now
  var at2 = function (x, y) { return { x: x, y: y }; }, TC = at2(0, -150), BC = at2(0, 138);  // the centre line, top and bottom
  var NAMES = { app: 'Your app', cust: 'Customer', llm: 'LLM', rw: 'Rewriter (LLM)', vdb: 'Hybrid search', plan: 'Search plan' };
  var STEPS = [
    { t: 'A follow-up gives search nothing to match', short: 'Standalone', sec: 0 },
    { t: 'A standalone rewrite carries the context', short: 'Multi-query', sec: 1 },
    { t: 'Several phrasings, fused by rank', short: 'HyDE', sec: 2 },
    { t: 'A fake answer finds the real chunk', short: 'Evidence', sec: 3 },
    { t: 'Expansion helps weak retrievers, not strong ones', short: 'Filters', sec: 4 },
    { t: 'Filters hide inside the question', short: '', sec: 5 }
  ];
  var NB = [4, 3, 4, 3, 3, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['av', 'al', 'ca'], ['ca', 'av'], ['al', 'ca']], [['ar'], ['ar'], ['rv', 'al', 'ca']], [['ca'], ['ar'], ['rv'], ['al', 'ca']],
    [['ca'], ['ar'], ['rv']], [[], [], []], [['ca'], ['rp'], ['rv'], []]];
  var HI = [[['cust'], ['llm'], ['cust'], ['llm']], [['rw'], ['rw'], ['vdb', 'llm']], [['cust'], ['rw'], ['vdb'], ['llm']],
    [['cust'], ['rw'], ['vdb']], [['rw'], ['rw'], ['rw']], [['cust'], ['plan'], ['vdb'], ['plan']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasRw = s >= 1, hasPlan = s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    if (hasRw) {
      L.ar = D.Connect(O.app, O.rw, { id: 'ar', heads: 'both', variant: v('ar') });
      L.rv = D.Connect(O.rw, O.vdb, { id: 'rv', heads: 'both', variant: v('rv') });
    } else {
      L.av = D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: v('av') });
    }
    if (hasPlan && b >= 1) L.rp = D.Connect(O.rw, O.plan, { id: 'rp', variant: v('rp') });  // with the form, so no arrow points at nothing
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var wrong = s === 0 && b === 3;
    var ents =
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: (s === 0 && b === 3) ? ['#e8a39a'] : (hi.vdb ? ['#9fd28f'] : null) }) +
      (hasRw ? D.Model({ x: O.rw.x, y: O.rw.y, mat: 'violet', highlight: hi.rw, glow: hi.rw, enter: s === 1 && b === 0 }) : '') +
      (hasPlan && b >= 1 ? D.Form({ x: O.plan.x, y: O.plan.y, title: 'Plan', rows: [{ mark: b >= 2 ? 'ok' : null }, { mark: b >= 2 ? 'ok' : null }, { mark: b >= 2 ? 'ok' : null }], highlight: hi.plan, enter: b === 1 }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'rw' && !hasRw) || (k === 'plan' && !(hasPlan && b >= 1))) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      return P({ x: o.x, y: G.under(o), text: s === 5 && k === 'vdb' && b >= 2 ? 'Bills, filtered first' : NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: where.tail || 'bl', max: 190, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, b < 2 ? 'What time do I pay by for same-day posting?' : 'And on weekends?', 'ask', b < 2 ? 0 : 2);
      if (at(1) && b < 3) over += say(BOT_SAY, 'Pay before the cutoff time.', 'good', 1);
      if (at(2)) over += note(at2(-280, 138), 'search gets: "and on weekends?"', 'danger', 2);
      if (at(3)) over += note(at2(280, 138), 'random weekend text: a confident wrong answer', 'danger', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('av', 'q', 'req', { duration: 900 }); go('av', 'r', 'msg', { duration: 900, back: true, delay: 900 }); go('al', 'p', 'msg', { duration: 900, delay: 1800 }); }
      if (now(2)) { go('ca', 'q2', 'req', { duration: 1000 }); go('av', 'q3', 'req', { duration: 1000, delay: 1000 }); }
      if (now(3)) { go('al', 'p', 'msg', { duration: 1000 }); go('ca', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += say(CUST_SAY, 'And on weekends?', 'ask', -1);
      over += note(at2(-276, 138), 'history: the last 6 messages + the new question', 'sand', 0);
      if (at(1)) over += note(at2(276, 138), 'Do payments made on weekends post the same day?', 'mint', 1);
      if (at(2)) over += note(TC, 'log the raw and the rewritten question', 'violet', 2);
      if (at(2)) over += say(BOT_SAY, 'Here is how weekend payments post.', 'good', 2);
      if (now(0)) go('ar', 'h', 'msg');
      if (now(1)) go('ar', 'w', 'back', { back: true });
      if (now(2)) { go('rv', 'q', 'req', { duration: 900 }); go('al', 'p', 'msg', { duration: 900, delay: 900 }); go('ca', 'a', 'back', { duration: 900, back: true, delay: 1800 }); }
    }
    if (s === 2) {
      over += say(CUST_SAY, 'My payment bounced. Will you try it again?', 'ask', 0);
      if (at(1)) over += note(at2(-310, -79), 'bank returned my payment', 'violet', 1);
      if (at(1)) over += note(at2(-310, -47), 'returned payment fee', 'violet', 1);
      if (at(1)) over += note(at2(-310, -15), 'retry a returned payment', 'violet', 1);
      if (at(2)) over += note(at2(310, -79), '4 phrasings × 2 searches = 8 lists', 'sand', 2);
      if (at(3)) over += note(at2(310, -47), 'RRF: chunks in many lists win', 'mint', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('ar', 'q2', 'req');
      if (now(2)) { go('rv', 'p1', 'req', { duration: 1100 }); go('rv', 'l1', 'heavy', { duration: 1100, back: true, delay: 1100 }); }
      if (now(3)) { go('ar', 'f', 'msg', { duration: 900, back: true }); go('al', 'p', 'msg', { duration: 900, delay: 900 }); go('ca', 'a', 'back', { duration: 900, back: true, delay: 1800 }); }
    }
    if (s === 3) {
      over += say(CUST_SAY, 'Fees?', 'ask', 0);
      if (at(1)) over += note(TC, 'fake: "A returned payment fee of $15 applies..."', 'sand', 1);
      if (at(2)) over += note(at2(-266, 138), 'vectors: the fake answer · BM25: the real question', 'violet', 2);
      if (at(2)) over += note(at2(266, 138), 'never show the fake answer, never cite it', 'danger', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('ar', 'q2', 'req');
      if (now(2)) { go('rv', 'p1', 'write', { duration: 1100 }); go('rv', 'l1', 'msg', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 4) {
      over += note(at2(268, -150), 'HyDE paper (2022): big gains, with a weak model', 'sand', 0);
      if (at(1)) over += note(at2(-268, -150), '24 retrievers: the stronger, the smaller the gain', 'violet', 1);
      if (at(2)) over += note(BC, 'standalone: always · multi-query and HyDE: measure first', 'mint', 2);
    }
    if (s === 5) {
      over += say(CUST_SAY, 'Bills from last March over $200', 'ask', 0);
      if (at(1)) over += note(at2(-280, 138), 'query: bills · March 2026 · min 200', 'sand', 1);
      if (at(2)) over += note(at2(-290, -150), 'filter first: bill-01, bill-03', 'mint', 2);
      if (at(3)) over += note(at2(280, 138), 'untrusted input: check every field in code', 'danger', 3);
      if (now(0)) { go('ca', 'q', 'req', { duration: 1000 }); go('ar', 'q2', 'req', { duration: 1000, delay: 1000 }); }
      if (now(1)) go('rp', 'pl', 'write');
      if (now(2)) { go('rv', 'f', 'req', { duration: 1100 }); go('rv', 'r', 'msg', { duration: 1100, back: true, delay: 1100 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Query rewriting on an isometric floor. A customer asks your app. From step 2, a rewriter turns the question into a better search query before hybrid search runs. In step 6, the rewriter also writes a search plan with filters.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var gets = s === 0 ? (b < 2 ? ['A full question', 'good'] : ['Three words, no subject', 'bad'])
      : s === 1 ? (b < 2 ? ['Waiting for the rewrite', 'warn'] : ['A standalone question', 'good'])
      : s === 2 ? (b < 2 ? ['Bounced: a word no doc uses', 'warn'] : ['4 phrasings', 'good'])
      : s === 3 ? (b < 2 ? ['One word: fees?', 'warn'] : ['A fake answer, for vectors', 'good'])
      : s === 4 ? ['It depends: measure', 'warn'] : (b < 2 ? ['Words, a date, an amount', 'warn'] : ['Words and checked filters', 'good']);
    var rw = s === 0 ? ['None', 'warn'] : s === 1 ? ['Standalone', 'good'] : s === 2 ? ['Multi-query', 'good'] : s === 3 ? ['HyDE', 'good']
      : s === 4 ? ['Standalone, by default', 'good'] : ['Self-query', 'good'];
    var said = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : b < 3 ? ['Right, for cutoff times', 'good'] : ['Confident, and wrong', 'bad'])
      : s === 1 ? (b < 2 ? ['Nothing yet', 'warn'] : ['Right, for weekends', 'good'])
      : s === 2 ? (b < 3 ? ['Nothing yet', 'warn'] : ['Right: a returned payment', 'good'])
      : s === 3 ? (b < 2 ? ['Nothing yet', 'warn'] : ['From real fee chunks', 'good'])
      : s === 4 ? ['No change', 'warn'] : (b < 2 ? ['Nothing yet', 'warn'] : ['Only March 2026 bills', 'good']);
    return [['What does search get?', gets[0], gets[1]], ['Which rewrite runs?', rw[0], rw[1]], ['What does the bot say?', said[0], said[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d3', title: 'Query rewriting', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['chunk list', '#e8834d', 1]],
    viewBox: [-440, -204, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.368, "beats": [{"t": 0.5, "d": 4.196, "text": "A customer asks what time to pay by, for same-day posting."}, {"t": 5.446, "d": 4.373, "text": "Search finds the chunk about cutoff times, and the bot answers well."}, {"t": 10.569, "d": 6.017, "text": "Then the customer types: and on weekends? Your app sends those three words to search."}, {"t": 17.336, "d": 4.732, "text": "Search finds random text about weekends. The bot gives a confident wrong answer."}], "rule": ["warn", "The trap", "Search can only match the text that it receives."]}, {"dur": 21.236, "beats": [{"t": 0.5, "d": 6.447, "text": "Add a rewrite step before search. The app sends the last 6 messages and the new question."}, {"t": 7.697, "d": 5.142, "text": "The rewriter writes one full question: do payments made on weekends post the same day?"}, {"t": 13.589, "d": 6.347, "text": "Search gets the full question, and the bot answers about weekends. The log keeps both versions."}], "rule": ["next", "Rule", "Rewrite every follow-up into a standalone question before you search. Log both versions."]}, {"dur": 26.04, "beats": [{"t": 0.5, "d": 5.962, "text": "Another customer writes: my payment bounced. No doc uses the word bounced."}, {"t": 7.212, "d": 5.754, "text": "Multi-query asks the rewriter for a few phrasings in the words of the docs, like bank returned my payment."}, {"t": 13.716, "d": 5.528, "text": "Each phrasing runs both searches. So 4 phrasings give 8 ranked lists."}, {"t": 19.994, "d": 4.746, "text": "RRF fuses all the lists. Chunks that show up in many lists win."}], "rule": ["tip", "Analogy", "A reference librarian turns your mumble into the words of the catalog."]}, {"dur": 20.93, "beats": [{"t": 0.5, "d": 2.91, "text": "A third customer types one word: fees?"}, {"t": 4.16, "d": 7.588, "text": "HyDE asks the rewriter for a made-up answer. It reads like a paragraph from your fee doc, with numbers that can be wrong."}, {"t": 12.498, "d": 7.132, "text": "Vector search uses the fake answer, and BM25 keeps the real question. The user never sees the fake answer."}], "rule": ["warn", "The trap", "Never show the fake answer, and never use it as a source."]}, {"dur": 23.266, "beats": [{"t": 0.5, "d": 7.35, "text": "Do these rewrites pay for their extra call? The HyDE paper showed big gains, with a weak embedding model."}, {"t": 8.6, "d": 6.334, "text": "A study of 24 retrievers found that the gains shrink as the retriever gets stronger, and often turn negative."}, {"t": 15.685, "d": 6.281, "text": "So keep the standalone rewrite always. Measure multi-query and HyDE before you keep them."}], "rule": ["insight", "Key idea", "The standalone rewrite fixes a real gap. The others are experiments."]}, {"dur": 24.312, "beats": [{"t": 0.5, "d": 3.665, "text": "A customer asks for bills from last March over $200."}, {"t": 4.915, "d": 7.432, "text": "The rewriter turns it into a plan: the word bills, a date range in March 2026, and a minimum amount of 200."}, {"t": 13.097, "d": 5.303, "text": "Code checks the plan and filters first. Only the March bills from this year come back."}, {"t": 19.151, "d": 3.861, "text": "Treat every filter as untrusted input, and check every field in code."}], "rule": ["warn", "The trap", "Treat every filter from the model as untrusted input."]}]} };
  window.LESSON_STAGE = keep;
})();
