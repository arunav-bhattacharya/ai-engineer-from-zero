/* w06d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d1 · Hybrid search: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub: Customer -(-V, 8 cells)-> App, App -(U, 8)-> LLM.
   The search runs up the -U line: App -(-U, 7)-> RRF -(-U, 8)-> Vector search, and RRF -(-V, 8)-> BM25.
   RRF appears in step 5; before it, App -> Vector search is one straight link through its node, and
   App -> BM25 bends at that node.
   The objects sit 2 cells left of the first pass, so that the span from the searches to the customer is centred.
   The two bubbles are a mirror pair about the centre, and the notes stand in two columns at x -300 and +300 (an odd
   note goes to the right, the side with fewer objects, or on the centre line at the bottom).
   Each step is a run of beats (content/w06d1.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(56, 0), cust: G.person(168, -56), llm: G.model(168, 56),
    rrf: G.podium(-42, -49), vdb: G.vdb(-154, -105), lens: G.lens(-154, 7)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: 290, y: -160 }, BOT_SAY = { x: -290, y: -160, tail: 'br', max: 260 }, TR = { x: 290, y: -150 }, VEC = { x: -126, y: -160 }, KW = { x: -126, y: 90 },
    TOP = { x: 40, y: -125 }, LEFT_U = { x: -310, y: -80 }, LEFT_D = { x: -310, y: 30 }, FUSED = { x: 40, y: 132 };  // the old spots: only the flat step's dead branch uses them
  var NL0 = { x: -300, y: -150 }, NR0 = { x: 300, y: -150 }, NL1 = { x: -300, y: -110 }, NR1 = { x: 300, y: -110 },
    BL = { x: -300, y: 124 }, BR = { x: 300, y: 124 }, BC = { x: 0, y: 124 };  // mirror columns, and the centre line at the bottom
  var NAMES = { app: 'Your app', cust: 'Customer', llm: 'LLM', rrf: 'RRF fusion', vdb: 'Vector search', lens: 'BM25 keyword search' };
  var PG = { rrf: 'RRF in SQL', vdb: 'pgvector', lens: 'Full-text search' };
  var STEPS = [
    { t: 'Vector search blurs R03 with R01', short: 'The gist', sec: 0 },
    { t: 'One short code barely moves a vector', short: 'BM25', sec: 0 },
    { t: 'BM25 finds the exact word', short: 'Blind spots', sec: 1 },
    { t: 'Each search fails where the other works', short: 'RRF', sec: 2 },
    { t: 'RRF merges the lists by rank', short: 'Postgres', sec: 3 },
    { t: 'One SQL query runs the whole thing', short: '', sec: 4 }
  ];
  var NB = [4, 3, 4, 3, 4, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['av'], ['al', 'ca'], []], [['av'], [], []], [['al2'], ['al2'], [], []], [['ca'], ['al2'], ['av']],
    [['al2', 'av'], [], ['rv', 'rl'], ['ar', 'al', 'ca']], [[], ['ar', 'rv', 'rl'], []]];
  var HI = [[['cust'], ['vdb'], ['llm'], ['cust']], [['vdb'], ['vdb'], ['vdb']], [['lens'], ['lens'], ['lens'], ['lens']], [['cust'], ['lens'], ['vdb']],
    [['lens', 'vdb'], ['lens', 'vdb'], ['rrf'], ['rrf', 'llm']], [['app'], ['rrf'], ['lens']]];

  // Step 6 is one request and one reply: a sequence (flat, no floor). Postgres runs all three parts inside the one query.
  function pgSeq(b) {
    var Q = { x: -70, y: -172, w: 500, row: 40, idp: 'pq', upto: b < 1 ? -1 : 4, hot: b === 2 ? 1 : b === 1 ? 0 : null,
      hiActors: b === 1 ? ['app', 'pg'] : ['pg'],
      actors: [{ id: 'app', name: 'Your app', mat: 'blue' }, { id: 'pg', name: 'Postgres', mat: 'purple' }],
      msgs: [{ from: 'app', to: 'pg', text: 'one SQL query' },
        { from: 'pg', to: 'pg', text: 'Full-text search (tsvector)' },
        { from: 'pg', to: 'pg', text: 'pgvector' },
        { from: 'pg', to: 'pg', text: 'RRF in SQL' },
        { from: 'pg', to: 'app', text: 'top chunks: R03 1st', reply: true }] };
    var over = '<g class="' + (b === 0 ? 'ido-enter' : '') + '">' + P({ x: 296, y: -157, text: 'both searches, next to the data', tone: 'sand' }) + '</g>';
    if (b >= 2) over += '<g class="' + (b === 2 ? 'ido-enter' : '') + '">' + P({ x: -150, y: 142, text: 'ts_rank: no IDF, so not BM25', tone: 'danger' }) +
      P({ x: 150, y: 142, text: 'true BM25: pg_textsearch', tone: 'mint' }) + '</g>';
    var pk = '', anims = [];
    if (b === 1) { pk = K({ id: 'q', kind: 'req' }) + K({ id: 'r', kind: 'msg' }); anims.push(['pq0', 'q', { duration: 1000 }], ['pq4', 'r', { duration: 1000, delay: 1100 }]); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: over, anims: anims,
      label: 'A sequence diagram. Your app sends one SQL query to Postgres. Inside that query, Postgres runs full-text search, pgvector search and the RRF fusion, then sends the top chunks back. Postgres ts_rank has no IDF, so it is not BM25.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 5) return pgSeq(b);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasKw = s >= 2, fuse = s >= 4, pg = s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    if (fuse) {
      L.ar = D.Connect(O.app, O.rrf, { id: 'ar', heads: 'both', variant: v('ar') });
      L.rv = D.Connect(O.rrf, O.vdb, { id: 'rv', heads: 'both', variant: v('rv') });
      L.rl = D.Connect(O.rrf, O.lens, { id: 'rl', heads: 'both', variant: v('rl') });
    } else {
      L.av = D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: v('av') });
      L.al2 = D.Connect(O.app, O.lens, { id: 'al2', heads: 'both', variant: hasKw ? v('al2') : 'off' });
    }
    var links = Object.keys(L).filter(function (k) { return !(k === 'al2' && !hasKw); }).map(function (k) { return L[k].svg; }).join('');
    var wrong = s === 0 && b >= 2;
    var cluster = (s === 0 && b >= 1) || s === 1 || (s === 4 && b === 0);
    var ents =
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: cluster ? ['#f3b47f'] : (s === 3 && b === 2 ? ['#9fd28f'] : null) }) +
      (hasKw ? D.Lens({ x: O.lens.x, y: O.lens.y, highlight: hi.lens, enter: s === 2 && b === 0 }) : '') +
      (fuse ? D.Podium({ x: O.rrf.x, y: O.rrf.y, highlight: hi.rrf, enter: s === 4 && b === 0 }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'lens' && !hasKw) || (k === 'rrf' && !fuse)) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      return P({ x: o.x, y: G.under(o) + (o.r ? 8 : 0), text: pg && PG[k] ? PG[k] : NAMES[k], tone: tone });  // a drum's name clears its side
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: where.tail || 'bl', max: where.max || 190, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, 'What does R03 mean?', 'ask', 0);
      if (at(1)) over += note(NL1, 'vector: 1 R01 · 2 R02 · 3 R03', 'violet', 1);
      if (at(2)) over += say(BOT_SAY, 'R01: your account did not have enough money.', 'bad', 2);
      if (at(3)) over += note(NR1, 'R03 means: no account found', 'danger', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('av', 'q', 'req', { duration: 1200 }); go('av', 'r', 'msg', { duration: 1200, back: true, delay: 1200 }); }
      if (now(2)) { go('al', 'p', 'msg', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); go('ca', 'a2', 'back', { duration: 1000, back: true, delay: 2000 }); }
    }
    if (s === 1) {
      over += note(NL0, 'embedding = the gist of the chunk', 'sand', 0);
      if (at(1)) over += note(NR0, 'R03: one small piece of its chunk', 'violet', 1);
      if (at(2)) over += note(NR1, 'R01 · R02 · R03 · R04: one tight group', 'danger', 2);
    }
    if (s === 2) {
      over += say(CUST_SAY, 'What does R03 mean?', 'ask', -1);
      if (at(1)) over += note(NL1, 'keyword: 1 R03', 'mint', 1);
      if (at(2)) over += note(NR1, 'weight: r03 3.15 · payment 0.69', 'sand', 2);
      if (at(3)) over += note(BC, 'no model · no GPU · counts and arithmetic', 'ink', 3);
      if (now(0)) go('al2', 'q', 'req');
      if (now(1)) go('al2', 'r', 'msg', { back: true });
    }
    if (s === 3) {
      over += say(CUST_SAY, 'My payment bounced.', 'ask', 0);
      if (at(1)) over += note(NL1, 'keyword: no shared word', 'danger', 1);
      if (at(2)) over += note(NR1, 'vector: 1 failed-payments.md', 'mint', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al2', 'q', 'req', { duration: 1200 }); go('al2', 'x', 'empty', { duration: 1200, back: true, delay: 1200 }); }
      if (now(2)) { go('av', 'q2', 'req', { duration: 1200 }); go('av', 'r', 'msg', { duration: 1200, back: true, delay: 1200 }); }
    }
    if (s === 4) {
      over += say(CUST_SAY, 'What does R03 mean?', 'ask', -1);
      over += note(NL1, 'keyword: 1 R03', 'mint', 0);
      over += note(NR1, 'vector: 1 R01 · 2 R02 · 3 R03', 'violet', 0);
      if (at(1)) over += note(BL, 'raw: BM25 3.01 · cosine below 1', 'danger', 1);
      if (at(2)) over += note(BR, 'each list: 1 / (60 + rank)', 'ink', 2);
      if (at(3)) over += note(BC, 'fused: R03 0.0323 · R01 0.0164', 'mint', 3);
      if (at(3)) over += say(BOT_SAY, 'R03: the bank found no account. Check the numbers.', 'good', 3);
      if (now(2)) { go('rv', 'r', 'msg', { duration: 1100, back: true }); go('rl', 'r2', 'msg', { duration: 1100, back: true }); }
      if (now(3)) { go('ar', 'f', 'msg', { duration: 1000, back: true }); go('al', 'p', 'msg', { duration: 1000, delay: 1000 }); go('ca', 'a', 'back', { duration: 1000, back: true, delay: 2000 }); }
    }
    if (s === 5) {
      over += note(TOP, 'Postgres: one SQL query', 'sand', 0);
      if (at(1)) over += note(FUSED, 'tsvector + pgvector + RRF', 'violet', 1);
      if (at(2)) over += note(KW, 'ts_rank: no IDF, so not BM25', 'danger', 2);
      if (at(2)) over += note(LEFT_D, 'true BM25: pg_textsearch', 'mint', 2);
      if (now(1)) { go('ar', 'q', 'req', { duration: 1000 }); go('rv', 'q2', 'req', { duration: 1000, delay: 1000 }); go('rl', 'q3', 'req', { duration: 1000, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A hybrid search on an isometric floor. A customer asks your app. Your app sends the question to vector search and to BM25 keyword search. From step 5, RRF merges the two ranked lists, and the top chunks go to the LLM.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var runs = s < 2 ? ['Vector search only', 'warn'] : s < 4 ? ['Vector search and BM25', 'good'] : s === 4 ? ['Both, fused by rank', 'good'] : ['Both, inside Postgres', 'good'];
    var lands = s === 0 ? (b < 1 ? ['Not searched yet', 'warn'] : ['3rd, after R01 and R02', 'bad']) : s === 1 ? ['In a tight group of 4', 'bad']
      : s === 2 ? (b < 1 ? ['Keyword list: searching', 'warn'] : ['1st in the keyword list', 'good']) : s === 3 ? (b < 2 ? ['Keyword list: empty', 'bad'] : ['Found by meaning', 'good'])
      : s === 4 ? (b < 3 ? ['1st and 3rd: two lists', 'warn'] : ['1st after fusion', 'good']) : ['1st after fusion', 'good'];
    var said = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['Explains R01 (wrong code)', 'bad']) : s === 4 && b >= 3 ? ['R03: no account found', 'good'] : s === 5 ? ['R03: no account found', 'good'] : ['Nothing yet', 'warn'];
    return [['Which search runs?', runs[0], runs[1]], ['Where is the right chunk?', lands[0], lands[1]], ['What does the bot say?', said[0], said[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d1', title: 'Hybrid search', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['ranked list', '#efb041', 1], ['empty list', '#fbf6ef']],
    viewBox: [-440, -204, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.757, "beats": [{"t": 0.5, "d": 3.738, "text": "A customer asks your help bot: what does R03 mean?"}, {"t": 4.988, "d": 5.966, "text": "Your app sends the question to vector search. The chunk about R01 comes back first."}, {"t": 11.704, "d": 4.292, "text": "So the bot explains R01: the account did not have enough money."}, {"t": 16.747, "d": 5.71, "text": "But R03 means that the bank found no account. The bot explained the wrong code."}], "rule": ["warn", "The trap", "Chunks with almost the same meaning sit almost on top of each other."]}, {"dur": 21.305, "beats": [{"t": 0.5, "d": 5.476, "text": "An embedding squeezes a whole chunk into one list of numbers. It keeps the gist."}, {"t": 6.726, "d": 6.211, "text": "The code R03 is one small piece of its chunk. So it barely moves the vector."}, {"t": 13.687, "d": 6.318, "text": "All four return-code chunks mean the same thing: the bank sent the payment back. So they sit in one tight group."}], "rule": ["tip", "Analogy", "Two clerks: one reads labels letter by letter, one understands what you mean."]}, {"dur": 32.15, "beats": [{"t": 0.5, "d": 5.675, "text": "Now add a second search. BM25 looks for the exact words of the question."}, {"t": 6.925, "d": 6.756, "text": "Only one chunk contains r03. So the keyword list has one entry, and it is the right one."}, {"t": 14.431, "d": 9.288, "text": "Rare words weigh more. The weight of r03 is 3.15. The weight of payment is only 0.69."}, {"t": 24.469, "d": 6.381, "text": "BM25 needs no model and no GPU. It only counts words and does arithmetic."}], "rule": ["insight", "Key idea", "The fewer chunks a word is in, the more a match on it is worth."]}, {"dur": 17.798, "beats": [{"t": 0.5, "d": 2.843, "text": "Another customer writes: my payment bounced."}, {"t": 4.093, "d": 5.911, "text": "The docs say returned, never bounced. BM25 finds no shared word, so its list is empty."}, {"t": 10.754, "d": 5.745, "text": "Vector search still finds the chunk about failed payments. Each search fails where the other one works."}], "rule": ["next", "Rule", "Exact words and meaning fail in opposite places. Run both searches."]}, {"dur": 32.882, "beats": [{"t": 0.5, "d": 6.832, "text": "Back to R03. BM25 ranks its chunk first. Vector search ranks it third."}, {"t": 8.082, "d": 7.283, "text": "The raw scores do not mix. BM25 gives 3.01, and a cosine score stays below 1."}, {"t": 16.115, "d": 7.71, "text": "So reciprocal rank fusion uses positions only. Each list gives a chunk 1 / (60 + rank)."}, {"t": 24.575, "d": 7.007, "text": "R03 is in both lists, so it wins with 0.0323. Now the bot explains the right code."}], "rule": ["next", "Rule", "Merge by rank. Raw scores from two searches do not mix."]}, {"dur": 21.174, "beats": [{"t": 0.5, "d": 3.946, "text": "In production, both searches live in Postgres, next to the data."}, {"t": 5.196, "d": 4.672, "text": "One SQL query runs full-text search, vector search and the fusion."}, {"t": 10.618, "d": 9.256, "text": "One trap: ts_rank in Postgres uses no IDF, so it is not BM25. For true BM25, use an extension."}], "rule": ["warn", "The trap", "Postgres full-text search is not BM25. Rare words get no extra weight."]}]} };
  window.LESSON_STAGE = keep;
})();
