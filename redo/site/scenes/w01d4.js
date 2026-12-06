/* w01d4 · RAG in one picture: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Indexing runs down one U line: Docs -> Chunker -> Embed -> Vector DB.
   Your app is the hub: Customer -(-V, 10 cells)-> App, App -(-V, 8)-> Vector DB, App -(U, 10)-> LLM.
   Note pills sit in free cells: above Embed, right of the customer, right of the LLM, and below the app. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    docs: G.box(-336, -112, 40, 30), chunk: G.box(-224, -56, 36, 28), embed: G.box(-112, 0, 40, 30),
    vdb: G.dot(0, 56, 34), app: G.box(112, 0, 44, 32), llm: G.box(252, 70, 44, 32), cust: G.device(252, -70)
  };
  // free cells for note pills (checked against every object's outline)
  var NOTE_T = { x: -40, y: -96 }, NOTE_TL = { x: -190, y: -150 }, NOTE_R = { x: 368, y: 30 }, NOTE_B = { x: 100, y: 152 }, ASK = { x: 110, y: -110 };
  var NAMES = { docs: ['Docs · 5 policies', 'file'], chunk: ['Chunker', 'zap'], embed: ['Embed model', 'zap'], vdb: ['Vector DB', 'database'],
    app: ['Your app', 'server'], llm: ['LLM', 'zap'], cust: ['Customer', 'user'] };
  var STEPS = [
    { t: 'The bare bot guesses the fee', short: 'Indexing', sec: 0,
      b: 'The customer asks for the late fee. The model never saw your fee schedule, so it writes the most likely answer: <i>$35</i>. Your rule says $25.',
      c: ['warn', 'The trap', 'An answer that sounds sure and is wrong costs more than no answer.'] },
    { t: 'Indexing runs before anyone asks', short: 'Embeddings', sec: 1,
      b: 'Ahead of time, your code splits each doc into chunks of a few hundred tokens and sends each chunk to the embedding model.' },
    { t: 'Each chunk becomes 768 numbers', short: 'Search', sec: 1,
      b: 'The embedding model turns each chunk into a vector. The vector database stores each chunk next to its vector.',
      c: ['tip', 'Analogy', 'A vector is a personality profile for text. Close scores mean close topics.'] },
    { t: 'The question is searched by meaning', short: 'Answer', sec: 2,
      b: 'The app embeds the question with the <i>same</i> model and asks the store for the closest chunks. It keeps the top 2.' },
    { t: 'The model answers from the page', short: 'Break it', sec: 2,
      b: 'The app puts the 2 chunks and the question into one prompt. The model answers <code>$25</code>, and the app shows the source line.',
      c: ['insight', 'Key idea', 'The model stays the same. Only what it reads changes.'] },
    { t: 'A missing chunk means a missing answer', short: '', sec: 3,
      b: 'The refund chunk ranks third, so a top-k of 2 drops it. No prompt text can bring it back. Print what was retrieved first.',
      c: ['next', 'Rule', 'Print what was retrieved before you touch the prompt.'] }
  ];
  function scene(s) {
    var idx = s >= 1 && s <= 2, ask = s === 0 || s >= 3;
    var v = function (on, done) { return on ? 'solid' : (done ? 'dashed' : 'off'); };
    var L = {
      dc: D.Connect(O.docs, O.chunk, { id: 'dc', variant: v(s === 1, s > 1) }),
      ce: D.Connect(O.chunk, O.embed, { id: 'ce', variant: v(s === 1, s > 1) }),
      ev: D.Connect(O.embed, O.vdb, { id: 'ev', variant: v(s === 2, s > 2) }),
      av: D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: v(s === 3 || s === 5, s === 4) }),
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v(ask, false) }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v(s === 0 || s === 4 || s === 5, s === 3) })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var hi = { docs: s === 1, chunk: s === 1, embed: s === 2 || s === 3, vdb: s === 2 || s === 3 || s === 5, app: s === 3 || s === 4, llm: s === 0 || s === 4, cust: s === 0 };
    var ents =
      D.Block({ x: O.docs.x, y: O.docs.y, a: 40, t: 30, mat: 'purple', icon: 'file', label: '', highlight: hi.docs }) +
      D.Block({ x: O.chunk.x, y: O.chunk.y, a: 36, t: 28, mat: 'green', icon: false, label: '', highlight: hi.chunk }) +
      D.Block({ x: O.embed.x, y: O.embed.y, a: 40, t: 30, mat: 'green', icon: 'zap', label: '', highlight: hi.embed }) +
      D.Cylinder({ x: O.vdb.x, y: O.vdb.y, mat: 'store', icon: 'database' }) +
      D.Block({ x: O.app.x, y: O.app.y, a: 44, t: 32, mat: 'blue', icon: 'server', label: '', highlight: hi.app }) +
      D.Block({ x: O.llm.x, y: O.llm.y, a: 44, t: 32, mat: s === 0 ? 'orange' : 'blue', icon: 'zap', label: '', highlight: hi.llm }) +
      D.Device({ x: O.cust.x, y: O.cust.y, highlight: hi.cust, screen: s === 0 ? 'danger' : (s === 4 ? 'green' : 'violet') });
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      if (s === 0 && (k === 'docs' || k === 'chunk' || k === 'embed' || k === 'vdb')) tone = 'plain';
      return P({ x: o.x, y: G.under(o), text: NAMES[k][0], icon: NAMES[k][1], tone: tone });
    }).join('');
    var mid = function (pts, dy) { var m = G.pathMid(pts); return [m[0], m[1] + dy]; };
    var pk = '', anims = [], m;
    if (s === 0) {
      over += P({ x: NOTE_R.x, y: NOTE_R.y, text: '“Usually $35.”', tone: 'danger' });
      over += P({ x: ASK.x, y: ASK.y, text: 'What is the late fee?', tone: 'sand' });
      pk = K({ id: 'q', kind: 'req' }) + K({ id: 'a', kind: 'back' });
      anims.push(['ca', 'q', { duration: 1300 }], ['al', 'a', { duration: 1300 }]);
    }
    if (s === 1) {
      pk = K({ id: 'p1', kind: 'write', shape: 'rect' }) + K({ id: 'p2', kind: 'write', shape: 'rect' });
      anims.push(['dc', 'p1', { duration: 1400 }], ['ce', 'p2', { duration: 1400 }]);
      over += P({ x: NOTE_TL.x, y: NOTE_TL.y, text: 'a few hundred tokens each', tone: 'sand' });
    }
    if (s === 2) {
      pk = K({ id: 'v1', kind: 'mine' });
      anims.push(['ev', 'v1', { duration: 1500 }]);
      over += P({ x: NOTE_T.x, y: NOTE_T.y, text: '[0.12, -0.48, …] · 768 numbers', tone: 'violet' });
    }
    if (s === 3) {
      pk = K({ id: 'q', kind: 'req' }) + K({ id: 'h', kind: 'back' });
      anims.push(['ca', 'q', { duration: 1200 }], ['av', 'h', { duration: 1400, back: true }]);
      over += P({ x: NOTE_T.x, y: NOTE_T.y, text: 'same model for the question', tone: 'violet' });
      over += P({ x: NOTE_B.x, y: NOTE_B.y, text: 'top 2: refund · late fee', tone: 'mint' });
    }
    if (s === 4) {
      pk = K({ id: 'pr', kind: 'req' }) + K({ id: 'an', kind: 'back' });
      anims.push(['al', 'pr', { duration: 1300 }], ['ca', 'an', { duration: 1300, back: true }]);
      over += P({ x: NOTE_R.x, y: NOTE_R.y, text: '“$25” · source: Late fee', tone: 'mint' });
    }
    if (s === 5) {
      pk = K({ id: 'h', kind: 'empty' });
      anims.push(['av', 'h', { duration: 1400, back: true }]);
      over += P({ x: NOTE_B.x, y: NOTE_B.y, text: 'refund ranked #3 · dropped', tone: 'danger' });
      over += P({ x: NOTE_R.x, y: NOTE_R.y, text: '“I don’t know.”', tone: 'sand' });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A RAG system on an isometric floor. Docs flow through a chunker and an embedding model into a vector database. A customer asks your app, the app searches the store, and the LLM answers from the chunks.' };
  }
  window.LESSON_STAGE = {
    id: 'w01d4', title: 'RAG in one picture', level: 'Beginner',
    intro: 'A bot that guessed the fee learns to read the page first. Step through both halves of RAG.',
    learn: ['Why a bare model guesses', 'What indexing stores', 'How a question finds chunks', 'How the prompt grounds the answer', 'Where RAG breaks first'],
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['chunk', '#efb041', 1], ['vector', '#cbbae6']],
    viewBox: [-440, -205, 880, 385],
    steps: STEPS,
    chips: function (s) {
      return [['Docs indexed', s === 0 ? '0' : (s === 1 ? 'chunking' : '5'), s === 0 ? 'bad' : (s === 1 ? 'warn' : 'good')],
        ['Top-k', s >= 3 ? '2' : '–', s === 5 ? 'warn' : (s >= 3 ? 'good' : 'warn')],
        ['Answer', ['$35 · a guess', 'not yet', 'not yet', 'not yet', '$25 · grounded', 'I don’t know'][s], s === 4 ? 'good' : (s === 0 ? 'bad' : 'warn')]];
    },
    scene: scene
  };
})();
