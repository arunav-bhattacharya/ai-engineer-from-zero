/* w01d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d4 · RAG in one picture: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Indexing runs down one U line: Docs -> Chunker -> Embedder -> Vector DB.
   Your app is the hub: Customer -(-V, 10 cells)-> App, App -(-V, 8)-> Vector DB, App -(U, 10)-> LLM.
   Each step is a run of beats (content/w01d4.tour.json): scene(step, beat) draws the moment a beat is spoken.
   Speech is a Say bubble: the customer's at CUST_SAY (tail to the customer), the bot's at BOT_SAY (tail to the app). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    docs: G.docs(-336, -112), chunk: G.chunker(-224, -56), embed: G.embedder(-112, 0),
    vdb: G.vdb(0, 56), app: G.app(112, 0), llm: G.model(252, 70), cust: G.person(252, -70)
  };
  // free cells for notes and bubbles (checked against every object's outline). The stage centre is x -30, the middle
  // of the chain; two notes face each other 150 px either side of it (170 on the bottom row, clear of the Vector DB name), and a lone note sits
  // on the centre line or mirrors the customer's bubble (RULE).
  var TOP_C = { x: -30, y: -150 }, TOP_L = { x: -180, y: -150 }, TOP_R = { x: 120, y: -150 }, MID_L = { x: -180, y: -92 },
    LOW_L = { x: -200, y: 152 }, LOW_R = { x: 140, y: 152 }, RULE = { x: -328, y: -150 },
    CUST_SAY = { x: 270, y: -130 }, BOT_SAY = { x: 98, y: -110 }, SRC = { x: 120, y: -92 };
  var NAMES = { docs: 'Policy docs', chunk: 'Chunker', embed: 'Embedding model', vdb: 'Vector DB', app: 'Your app', llm: 'LLM', cust: 'Customer' };
  var STEPS = [
    { t: 'The bare bot guesses the fee', short: 'Indexing', sec: 0 },
    { t: 'Indexing runs before anyone asks', short: 'Embeddings', sec: 1 },
    { t: 'Each chunk becomes 768 numbers', short: 'Search', sec: 1 },
    { t: 'The question is searched by meaning', short: 'Answer', sec: 2 },
    { t: 'The model answers from the page', short: 'Break it', sec: 2 },
    { t: 'A missing chunk means a missing answer', short: '', sec: 3 }
  ];
  var NB = [4, 3, 3, 3, 3, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['al'], ['al', 'ca'], []], [[], ['dc'], ['ce']], [[], [], ['ev']], [['ca'], [], ['av']], [['al'], ['al', 'ca'], []], [['ca'], ['av'], ['al', 'ca'], []]];
  var HI = [[['cust'], ['app'], ['llm'], ['docs', 'cust']], [['docs'], ['docs', 'chunk'], ['chunk']], [['embed'], ['embed'], ['vdb']],
    [['cust', 'app'], ['app', 'embed'], ['vdb', 'app']], [['app', 'llm'], ['llm'], ['app']], [['cust'], ['vdb'], ['llm'], ['app']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var built = { dc: s > 1 || (s === 1 && b > 1), ce: s > 1, ev: s > 2, av: s >= 3 };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : (built[id] === false ? 'off' : 'dashed'); };
    var L = {
      dc: D.Connect(O.docs, O.chunk, { id: 'dc', variant: v('dc') }),
      ce: D.Connect(O.chunk, O.embed, { id: 'ce', variant: v('ce') }),
      ev: D.Connect(O.embed, O.vdb, { id: 'ev', variant: v('ev') }),
      av: D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: v('av') }),
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var dimIdx = s === 0, guess = s === 0 && b >= 2;
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: 5, highlight: hi.docs, dim: dimIdx && b < 3 }) +
      D.Chunker({ x: O.chunk.x, y: O.chunk.y, highlight: hi.chunk, dim: dimIdx }) +
      D.Embedder({ x: O.embed.x, y: O.embed.y, highlight: hi.embed, dim: dimIdx }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, dim: dimIdx || s === 1, hit: (s === 3 && b === 2) || s === 4 ? ['#9fd28f', '#f3b47f'] : (s === 5 && b >= 1 ? ['#a9c5e8', '#cbbae6'] : null) }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    if (s === 0) {
      over += say(CUST_SAY, 'What is the late fee?', 'ask', 'bl', 0);
      if (at(2)) over += say(BOT_SAY, 'Usually $35.', 'bad', 'bl', 2);
      if (at(3)) over += note(RULE, 'Your rule: late fee $25', 'mint', 3);
      if (now(0)) { pk = K({ id: 'q', kind: 'req' }); anims.push(['ca', 'q', { duration: 1300 }]); }
      if (now(1)) { pk = K({ id: 'q', kind: 'req' }); anims.push(['al', 'q', { duration: 1300 }]); }
      if (now(2)) { pk = K({ id: 'a', kind: 'back' }) + K({ id: 'a2', kind: 'back' }); anims.push(['al', 'a', { duration: 1100, back: true }], ['ca', 'a2', { duration: 1100, back: true, delay: 1100 }]); }
    }
    if (s === 1) {
      if (now(1)) { pk = K({ id: 'p1', kind: 'write', shape: 'rect' }); anims.push(['dc', 'p1', { duration: 1400 }]); }
      if (now(2)) { pk = K({ id: 'p2', kind: 'msg' }); anims.push(['ce', 'p2', { duration: 1400 }]); }
      if (at(2)) over += note(TOP_C, 'a few hundred tokens each', 'sand', 2);
    }
    if (s === 2) {
      over += note(TOP_L, '[0.12, -0.48, …] · 768 numbers', 'violet', 0);
      if (at(1)) over += note(TOP_R, 'close numbers = close topics', 'sand', 1);
      if (now(2)) { pk = K({ id: 'v1', kind: 'mine' }); anims.push(['ev', 'v1', { duration: 1500 }]); }
    }
    if (s === 3) {
      over += say(CUST_SAY, 'What is the late fee?', 'ask', 'bl', 0);
      if (at(1)) over += note(LOW_L, 'same model for the question', 'violet', 1);
      if (at(2)) over += note(LOW_R, 'top 2: late fee · refund', 'mint', 2);
      if (now(0)) { pk = K({ id: 'q', kind: 'req' }); anims.push(['ca', 'q', { duration: 1200 }]); }
      if (now(2)) { pk = K({ id: 'h', kind: 'msg' }); anims.push(['av', 'h', { duration: 1400, back: true }]); }
    }
    if (s === 4) {
      over += note(MID_L, 'prompt = 2 chunks + the question', 'sand', 0);
      if (at(1)) over += say({ x: SRC.x, y: BOT_SAY.y - 24 }, 'The late fee is $25.', 'good', 'bl', 1);  // no customer bubble here: one row higher, over its source
      if (at(2)) over += note(SRC, 'source: Late fee policy', 'mint', 2);
      if (now(0)) { pk = K({ id: 'pr', kind: 'msg' }); anims.push(['al', 'pr', { duration: 1300 }]); }
      if (now(1)) { pk = K({ id: 'an', kind: 'back' }) + K({ id: 'an2', kind: 'back' }); anims.push(['al', 'an', { duration: 1100, back: true }], ['ca', 'an2', { duration: 1100, back: true, delay: 1100 }]); }
    }
    if (s === 5) {
      over += say(CUST_SAY, 'I was charged twice.', 'ask', 'bl', 0);
      if (at(1)) over += note(LOW_R, 'refund ranked #3 · dropped', 'danger', 1);
      if (at(2)) over += say(BOT_SAY, 'I do not know.', 'bot', 'bl', 2);
      if (at(3)) over += note(LOW_L, 'print(retrieved)', 'ink', 3);
      if (now(0)) { pk = K({ id: 'q', kind: 'req' }); anims.push(['ca', 'q', { duration: 1200 }]); }
      if (now(1)) { pk = K({ id: 'h', kind: 'empty' }); anims.push(['av', 'h', { duration: 1400, back: true }]); }
      if (now(2)) { pk = K({ id: 'a', kind: 'back' }) + K({ id: 'a2', kind: 'back' }); anims.push(['al', 'a', { duration: 1100, back: true }], ['ca', 'a2', { duration: 1100, back: true, delay: 1100 }]); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A RAG system on an isometric floor. Policy docs flow through a chunker and an embedding model into a vector database. A customer asks your app, the app searches the store, and the LLM answers from the chunks.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var read = s === 0 ? ['Only its training', 'bad'] : s === 1 ? [['Only its training', '5 policy docs', '5 docs, cut into chunks'][b], 'warn']
      : s === 2 && b < 2 ? ['Chunks, as numbers', 'warn'] : ['5 docs, ready to search', 'good'];
    var found = s < 3 || (s === 3 && b < 2) ? ['No search yet', 'warn'] : s === 5 && b >= 1 ? ['2 chunks, not the refund one', 'bad'] : ['2 closest chunks', 'good'];
    var said = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['$35, a guess', 'bad']) : s === 4 && b >= 1 ? ['$25, from the page', 'good']
      : s === 5 ? (b >= 2 ? ['I do not know (honest)', 'warn'] : ['Nothing yet', 'warn']) : ['Nothing yet', 'warn'];
    return [['What can the bot read?', read[0], read[1]], ['What did the search find?', found[0], found[1]], ['What does it answer?', said[0], said[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w01d4', title: 'RAG in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['chunk', '#efb041', 1], ['vector', '#cbbae6']],
    viewBox: [-470, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.337, "beats": [{"t": 0.5, "d": 4.5, "text": "A customer asks your support bot a simple question: what is the late fee?"}, {"t": 5.75, "d": 3.118, "text": "Your app sends the question to the model, and nothing else."}, {"t": 9.618, "d": 6.105, "text": "The model never saw your fee schedule. So it writes the most likely answer: $35."}, {"t": 16.473, "d": 5.564, "text": "Your rule says $25. The answer sounds sure, and it is wrong."}], "rule": ["warn", "The trap", "An answer that sounds sure and is wrong costs more than no answer."]}, {"dur": 14.1, "beats": [{"t": 0.5, "d": 4.732, "text": "Now we fix it. The work starts before any customer asks."}, {"t": 5.982, "d": 2.527, "text": "Your code reads the five policy documents."}, {"t": 9.259, "d": 3.54, "text": "The chunker cuts each document into chunks of a few hundred tokens."}], "rule": null}, {"dur": 15.889, "beats": [{"t": 0.5, "d": 4.606, "text": "The embedding model reads each chunk and writes a list of 768 numbers."}, {"t": 5.856, "d": 5.072, "text": "Think of the list as a profile of the text. Close numbers mean close topics."}, {"t": 11.679, "d": 2.91, "text": "The vector database keeps each chunk next to its numbers."}], "rule": ["tip", "Analogy", "A vector is a personality profile for text. Close scores mean close topics."]}, {"dur": 15.592, "beats": [{"t": 0.5, "d": 3.099, "text": "Now the customer asks the same question again."}, {"t": 4.349, "d": 4.077, "text": "Your app turns the question into numbers with the same embedding model."}, {"t": 9.176, "d": 5.116, "text": "The vector database returns the chunks with the closest numbers. The app keeps the top two."}], "rule": null}, {"dur": 16.383, "beats": [{"t": 0.5, "d": 3.382, "text": "The app puts the two chunks and the question into one prompt."}, {"t": 4.632, "d": 3.61, "text": "The model reads the fee chunk and answers: $25."}, {"t": 8.992, "d": 6.092, "text": "The app also shows the source line. The model stays the same. Only what it reads changes."}], "rule": ["insight", "Key idea", "The model stays the same. Only what it reads changes."]}, {"dur": 22.918, "beats": [{"t": 0.5, "d": 4.867, "text": "Now we break it on purpose. A customer writes: I was charged twice."}, {"t": 6.117, "d": 4.799, "text": "The refund chunk has the answer, but it ranks third. A top two search drops it."}, {"t": 11.665, "d": 4.965, "text": "The model never sees the refund text. The honest answer is: I do not know."}, {"t": 17.381, "d": 4.237, "text": "So when an answer is wrong, print what the search found before you change the prompt."}], "rule": ["next", "Rule", "Print what was retrieved before you touch the prompt."]}]} };
  window.LESSON_STAGE = keep;
})();
