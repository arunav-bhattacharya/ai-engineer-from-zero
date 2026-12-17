/* w05d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d1 · Why RAG: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub: Customer -(-V, 10 cells)-> App, App -(U, 10)-> LLM.
   The facts reach the app down one U line: Help center -(U, 7)-> Retriever -(U, 7)-> App. Without the retriever
   (long context) the help center links straight to the app along the same line.
   Fine-tuning sits on the right: Training examples -(-U, 6)-> Training run -(-V, 8)-> LLM.
   The context window (a Budget tray) lies on the left, on its own: it shows what the prompt holds.
   Step 2 is flat (no floor): a Sequence, because the RAG run is six messages among four actors, in order.
   Each step is a run of beats (content/w05d1.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(28, -14), cust: G.person(168, -84), llm: G.model(168, 56),
    docs: G.docs(-168, -112), vdb: G.vdb(-70, -63),
    train: G.hourglass(280, 0), ex: G.docs(364, 42)
  };
  var BUD = { x: -280, y: 56 }, CAP = 12;
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: 300, y: -162 }, BOT_SAY = { x: 312, y: -114 }, TOP = { x: 0, y: -150 }, FACT = { x: -300, y: -160 },
    BOTM = { x: 0, y: 140 }, BUD_NOTE = { x: -246, y: 148 }, BUD_NAME = { x: -340, y: 14 }, MID = { x: 0, y: -118 }, BOTR = { x: 246, y: 148 },  // BOTR mirrors BUD_NOTE about the stage centre
    BL = { x: -246, y: 148 }, TR = { x: 246, y: -150 };
  var NAMES = { docs: 'Help center', vdb: 'Retriever', app: 'Your app', llm: 'LLM', cust: 'Customer', train: 'Training run', ex: 'Training examples' };
  var STEPS = [
    { t: 'The model guesses about your docs', short: 'RAG', sec: 0 },
    { t: 'Retrieve, augment, generate', short: 'Long context', sec: 1 },
    { t: 'Small docs fit in the prompt', short: 'Fine-tuning', sec: 2 },
    { t: 'Fine-tuning changes behavior', short: 'Size rule', sec: 3 },
    { t: 'Size decides first', short: 'Two halves', sec: 4 },
    { t: 'A wrong chunk means a wrong answer', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 3, 3, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['al'], ['al', 'ca'], []], [['av'], ['av'], ['al'], ['al', 'ca']], [['da'], ['al'], ['al'], []],
    [['et', 'tl'], [], ['et']], [[], [], ['dv', 'av']], [['dv'], ['ca', 'av'], ['av', 'al'], []]];
  var HI = [[['cust'], ['app'], ['llm'], ['docs']], [['app', 'vdb'], ['vdb'], ['app'], ['llm']], [['docs', 'app'], ['app'], [], []],
    [['train'], ['llm'], ['train']], [[], [], ['vdb']], [['docs', 'vdb'], ['vdb'], ['llm'], ['vdb']]];

  // Step 2 is an order of messages, so it uses a flat kind (grid: false): a Sequence. The actors keep their iso
  // names and materials. Step 5 (two questions, two endings) stays iso: two links with yes or no pills show it.
  var flatNote = function (b, k, x, y, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
  function flatGo(pk, anims, link, id, kind, o) { pk.s += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); }
  // Step 2 · Retrieve, augment, generate: who says what, and when. One message per beat.
  var SEQ = { x: 0, y: -180, w: 760, row: 36, idp: 'sq',
    actors: [{ id: 'cust', name: 'Customer', mat: 'orange' }, { id: 'app', name: 'Your app', mat: 'blue' }, { id: 'vdb', name: 'Retriever', mat: 'purple' }, { id: 'llm', name: 'LLM', mat: 'blue' }],
    msgs: [{ from: 'cust', to: 'app', text: 'When does AutoPay run?' }, { from: 'app', to: 'vdb', text: 'the closest chunks?' },
      { from: 'vdb', to: 'app', text: '1 chunk: AutoPay page', reply: true }, { from: 'app', to: 'llm', text: 'prompt: [1] + question' },
      { from: 'llm', to: 'app', text: '2 days before [1]', reply: true }, { from: 'app', to: 'cust', text: '2 days before [1]', reply: true }],
    phases: [{ at: 1, label: 'A · Retrieve' }, { at: 3, label: 'B · Augment' }, { at: 4, label: 'C · Generate' }] };
  function seqScene(b) {
    var o = Object.assign({}, SEQ, { upto: [1, 2, 3, 5][b], hot: [1, 2, 3, 4][b], hiActors: [['app', 'vdb'], ['vdb'], ['app'], ['llm']][b] });
    var pk = { s: '' }, anims = [], over = '';
    if (b >= 1) over += flatNote(b, 1, 300, -35, 'AutoPay runs 2 days before the due date.', 'violet');
    if (b === 0) { flatGo(pk, anims, 'sq0', 'q0', 'req'); flatGo(pk, anims, 'sq1', 'q', 'req', { delay: 1100 }); }
    if (b === 1) flatGo(pk, anims, 'sq2', 'c', 'msg');
    if (b === 2) flatGo(pk, anims, 'sq3', 'p', 'msg', { duration: 1300 });
    if (b === 3) { flatGo(pk, anims, 'sq4', 'a', 'back', { duration: 1300 }); flatGo(pk, anims, 'sq5', 'a2', 'back', { delay: 1300 }); }
    return { grid: false, links: '', ents: D.Sequence(o), packets: pk.s, over: over, anims: anims,
      label: 'A sequence diagram. The customer asks your app. A: your app asks the retriever for the closest chunks, and it returns one chunk from the AutoPay page. B: your app sends a prompt with that chunk as block one and the question to the LLM. C: the LLM answers 2 days before the due date and cites block one, and your app passes the answer on.' };
  }
  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 1) return seqScene(b);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var rag = s === 1 || s === 5 || (s === 4 && b === 2), long = s === 2, tune = s === 3;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    if (rag) { L.dv = D.Connect(O.docs, O.vdb, { id: 'dv', variant: v('dv') }); L.av = D.Connect(O.vdb, O.app, { id: 'av', variant: v('av') }); }
    if (long) L.da = D.Connect(O.docs, O.app, { id: 'da', variant: v('da'), busy: b === 0 });
    if (tune) { L.et = D.Connect(O.ex, O.train, { id: 'et', variant: v('et') }); L.tl = D.Connect(O.train, O.llm, { id: 'tl', variant: v('tl') }); }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = s === 0 && b >= 2;
    // the context window: what the prompt holds in this beat
    var parts = null;
    if (s === 1 && b >= 2) parts = [{ n: 1, label: 'rules', mat: 'blue' }, { n: 2, label: '[1] chunk', mat: 'purple' }, { n: 1, label: 'question', mat: 'orange' }];
    if (s === 2) parts = [{ n: 1, label: 'rules', mat: 'blue' }, { n: b >= 2 ? 15 : 9, label: 'every page', mat: 'purple' }, { n: 1, label: 'question', mat: 'orange' }];
    if (s === 4) parts = b === 0 ? [{ n: 3, label: 'FAQ', mat: 'purple' }] : b === 1 ? [{ n: 18, label: 'dispute rules', mat: 'purple' }]
      : [{ n: 1, label: 'rules', mat: 'blue' }, { n: 3, label: 'top chunks', mat: 'purple' }, { n: 1, label: 'question', mat: 'orange' }];
    if (s === 5 && b >= 2) parts = [{ n: 1, label: 'rules', mat: 'blue' }, { n: 2, label: 'late fee', mat: 'purple' }, { n: 1, label: 'question', mat: 'orange' }];
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 4 && b === 1 ? 9 : 5, highlight: hi.docs }) +
      (rag ? D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: (s === 1 && b >= 1) || (s === 5 && b === 1) ? ['#9fd28f'] : (s === 5 && b >= 2 ? ['#f3b47f'] : null) }) : '') +
      D.Budget({ x: BUD.x, y: BUD.y, cap: CAP, parts: parts || [], highlight: !!parts && ((s === 2 && b >= 2) || (s === 4 && b < 2)), dim: !parts }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (tune ? D.Docs({ x: O.ex.x, y: O.ex.y, count: 3 }) + D.Hourglass({ x: O.train.x, y: O.train.y, highlight: hi.train }) : '') +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm, dim: s === 4 }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'vdb' && !rag) || ((k === 'train' || k === 'ex') && !tune)) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('') + P({ x: BUD_NAME.x, y: BUD_NAME.y, text: 'Context window', tone: parts ? 'plain' : 'plain' });
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, max: 300, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind, shape: o && o.shape }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, 'When does AutoPay run?', 'ask', 'bl', 0);
      if (at(2)) over += say(BOT_SAY, 'AutoPay runs on the due date.', 'bad', 'bl', 2);
      if (at(3)) over += note(BOTM, 'Help center: 2 days before', 'mint', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'q', 'req');
      if (now(2)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ca', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 1) {
      over += say(CUST_SAY, 'When does AutoPay run?', 'ask', 'bl', -1);
      if (at(1)) over += note(TOP, 'AutoPay runs 2 days before the due date.', 'violet', 1);
      if (at(2)) over += note(BOTM, 'prompt: [1] chunk + the question', 'sand', 2);
      if (at(3)) over += say(BOT_SAY, '2 days before the due date [1].', 'good', 'bl', 3);
      if (now(0)) go('av', 'q', 'req', { back: true });
      if (now(1)) go('av', 'c', 'msg');
      if (now(2)) go('al', 'p', 'msg');
      if (now(3)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ca', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 2) {
      over += note(TOP, 'every page, every call', 'sand', 0);
      if (b === 1) over += note(BUD_NOTE, 'under 200,000 tokens: it fits', 'mint', 1);
      if (at(2)) over += note(BUD_NOTE, 'small machine: 4,096 tokens by default', 'danger', 2);
      if (at(3)) over += note(BOTR, 'cut with no warning: raise the limit', 'ink', 3);
      if (now(0)) { go('da', 'p1', 'msg', { duration: 1200 }); go('da', 'p2', 'msg', { duration: 1200, delay: 600 }); }
      if (now(1) || now(2)) go('al', 'p', 'msg');
    }
    if (s === 3) {
      over += note(BOTR, 'training changes the weights', 'sand', 0);
      if (at(1)) over += note(BL, 'style: learned well · a new fact: poorly', 'violet', 1);
      if (at(2)) over += note(TOP, 'a fee changes: new training run', 'danger', 2);
      if (at(2)) over += note(MID, 'with RAG: one re-index', 'mint', 2);
      if (now(0)) { go('et', 'e1', 'write', { duration: 1100 }); go('tl', 'e2', 'write', { duration: 1100, delay: 1100 }); }
      if (now(2)) go('et', 'e3', 'write', { duration: 1400 });
    }
    if (s === 4) {
      over += note(BUD_NOTE, b === 0 ? 'FAQ: 48,000 tokens · it fits' : b === 1 ? 'dispute rules: 8 million tokens · 40 times the line' : 'RAG: only the top chunks go in', b === 1 ? 'danger' : 'mint', b);
      if (at(2)) over += note(TR, 'weekly changes + sources: RAG', 'mint', 2);  // the same distance as the tray's note, on the top row
      if (now(2)) { go('dv', 'i1', 'msg', { duration: 1100 }); go('av', 'c', 'msg', { duration: 1100, delay: 1100 }); }
    }
    if (s === 5) {
      over += note(BL, 'ingest: offline', 'sand', 0);
      if (at(1)) over += note(TOP, 'query: every question, same model', 'violet', 1);
      over += say(CUST_SAY, 'When does AutoPay run?', 'ask', 'bl', 1);
      if (at(2)) over += say(BOT_SAY, 'I do not know.', 'bot', 'bl', 2);
      if (at(2)) over += note(BOTR, 'retrieved: the late fee chunk', 'danger', 2);
      if (at(3)) over += note(MID, 'look first at what the retriever found', 'ink', 3);
      if (now(0)) { go('dv', 'i1', 'write', { duration: 1100 }); go('dv', 'i2', 'write', { duration: 1100, delay: 700 }); }
      if (now(1)) { go('ca', 'q', 'req', { duration: 1100 }); go('av', 'q2', 'req', { duration: 1100, back: true, delay: 1100 }); }
      if (now(2)) { go('av', 'c', 'msg', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); go('ca', 'a2', 'back', { duration: 1000, back: true, delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Three ways to give a model your facts, on an isometric floor. A customer asks your app, and your app asks the LLM. A retriever between the help center and your app fetches chunks, a context window tray shows what the prompt holds, and a training run on the right changes the model itself.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var read = s === 0 ? ['Only its training', 'bad'] : s === 1 ? (b >= 2 ? ['1 chunk from the AutoPay page', 'good'] : ['Only its training, so far', 'warn'])
      : s === 2 ? (b >= 2 ? ['Only part of the prompt', 'bad'] : ['Every page, on every call', 'good']) : s === 3 ? ['What it learned in training', 'warn']
      : s === 4 ? (b === 1 ? ['Too much to fit', 'bad'] : b === 0 ? ['The whole FAQ', 'good'] : ['The top chunks', 'good'])
      : (b >= 2 ? ['The wrong chunk', 'bad'] : ['The closest chunks', 'good']);
    var from = s === 0 ? ['Nowhere: it guesses', 'bad'] : s === 1 || s === 5 ? ['The retriever', 'good'] : s === 2 ? ['The whole help center', 'good']
      : s === 3 ? ['A new training run', 'warn'] : ['The size decides', 'warn'];
    var said = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['On the due date (a guess)', 'bad']) : s === 1 ? (b >= 3 ? ['2 days before, cited [1]', 'good'] : ['Nothing yet', 'warn'])
      : s === 2 ? (b >= 2 ? ['A guess: the page was cut', 'bad'] : ['2 days before', 'good']) : s === 3 ? ['House style, blurry facts', 'warn']
      : s === 4 ? (b === 2 ? ['FAQ: prompt · rules: RAG', 'good'] : ['Nothing yet', 'warn']) : (b >= 2 ? ['I do not know (honest)', 'warn'] : ['Nothing yet', 'warn']);
    return [['What can the model read?', read[0], read[1]], ['Where do the facts come from?', from[0], from[1]], ['What does it answer?', said[0], said[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w05d1', title: 'Why RAG', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['chunk', '#efb041', 1], ['training data', '#5d5466', 1]],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.815, "beats": [{"t": 0.5, "d": 5.65, "text": "A customer asks your support bot: when does AutoPay run, and what if that day is a holiday?"}, {"t": 6.9, "d": 2.972, "text": "Your app sends the question to the model, and nothing else."}, {"t": 10.622, "d": 5.54, "text": "The model never saw your help center. So it answers with confidence: AutoPay runs on the due date."}, {"t": 16.912, "d": 5.603, "text": "The help center says 2 days before the due date. The answer sounds sure, and it is wrong."}], "rule": ["warn", "The trap", "A model knows only its training data. About your docs, it guesses."]}, {"dur": 21.151, "beats": [{"t": 0.5, "d": 5.528, "text": "Now we fix it. Your app asks the retriever for the chunks closest to the question."}, {"t": 6.778, "d": 3.323, "text": "Retrieve: the retriever finds one chunk from the AutoPay page."}, {"t": 10.852, "d": 4.711, "text": "Augment: your app puts that chunk in the prompt as block one, then the question."}, {"t": 16.312, "d": 3.538, "text": "Generate: the model answers from the chunk, and it cites block one."}], "rule": ["insight", "Key idea", "The model never changes. Only the prompt changes."]}, {"dur": 28.438, "beats": [{"t": 0.5, "d": 7.308, "text": "Now a simpler option. Your app skips the search, and puts every page in the prompt, on every call."}, {"t": 8.058, "d": 5.769, "text": "Under about 200,000 tokens, roughly 500 pages, that works. Prompt caching makes the repeats cheaper."}, {"t": 14.077, "d": 5.769, "text": "One local trap. On a small machine, Ollama sets a context of only 4,096 tokens."}, {"t": 20.096, "d": 7.692, "text": "Some models then lose part of the prompt, with no warning. So raise the context length in the Ollama settings."}], "silent": true, "rule": ["tip", "Tip", "Under about 200,000 tokens, try long context with caching first."]}, {"dur": 21.463, "beats": [{"t": 0.5, "d": 5.808, "text": "Option three trains the model further on your examples. That changes the model itself."}, {"t": 7.058, "d": 5.497, "text": "It learns a style or a format well. A new fact needs many wordings before it sticks."}, {"t": 13.305, "d": 6.858, "text": "Then a fee changes. Fine-tuning needs a new training run. RAG needs one re-index."}], "rule": ["next", "Rule", "Fine-tuning changes how the model behaves. Facts that change go in the prompt."]}, {"dur": 23.449, "beats": [{"t": 0.5, "d": 8.215, "text": "Now choose. Size comes first. A 60-page FAQ is about 48,000 tokens. It fits."}, {"t": 9.465, "d": 6.289, "text": "The dispute rules are 10,000 pages, about 8 million tokens. That is 40 times the line."}, {"t": 16.504, "d": 5.645, "text": "They also change every week, and users want sources. So the dispute rules need RAG."}], "rule": ["next", "Rule", "Size first, then change, then sources, then style."]}, {"dur": 30.696, "beats": [{"t": 0.5, "d": 7.177, "text": "A RAG system has two halves. Ingest runs offline: it loads, chunks, embeds and stores the docs."}, {"t": 8.427, "d": 6.028, "text": "Query runs on every question. It embeds the question with the same model, and finds the closest chunks."}, {"t": 15.205, "d": 6.923, "text": "Now the retriever brings the late fee chunk by mistake. The model has no AutoPay fact, so it says: I do not know."}, {"t": 22.878, "d": 6.518, "text": "No prompt can recover a fact that never arrived. So when an answer is wrong, look first at what the retriever found."}], "rule": ["next", "Rule", "When an answer is wrong, look first at what the retriever found."]}]} };
  window.LESSON_STAGE = keep;
})();
