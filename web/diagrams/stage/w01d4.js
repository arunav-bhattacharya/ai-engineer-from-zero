/* w01d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d4 · RAG in one picture: the map of the page. Six steps, with the names and the order of the six parts
   (content/w01d4.tour.json). The app stands in the middle, with four arms: Kate (V), the chat model (U), and on the left the
   documents or the store (-U), and the chunks or the embedding model (-V). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail].
  var FORM = {
    wide: { viewBox: [-246, -208, 492, 352],
      app: [0, -42], cust: [140, -112], llm: [140, 28], up: [-140, -112], low: [-140, 28], row: [-133, 24.5], cards: 2,
      at: { ask: [94, -178, 190, 'br'], bot: [12, -122, 122, 'none'], up: [-130, -152], app: [0, 56] } },
    phone: { viewBox: [-180, -206, 360, 400],
      app: [0, -28], cust: [126, -91], llm: [126, 35], up: [-119, -87.5], low: [-119, 31.5], row: [-119, 31.5], cards: 2,
      at: { ask: [30, -166, 128, 'br'], bot: [84, 126, 150, 'tr'], up: [-100, -134], app: [0, 69] } }
  };
  var STEPS = ['The bot guesses', 'Cut documents into chunks', 'A tab made of numbers', 'Find the closest chunks', 'Answer from the chunks', 'When the search fails']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['al'], ['al', 'ca']], [['ua'], ['ua', 'la'], []], [['la'], ['la'], ['ua']], [['ca', 'la'], ['ua'], ['ua']], [['al'], ['al', 'ca'], []], [['ua'], ['al', 'ca'], []]];
  var HI = [[['cust'], ['app'], ['llm']], [['up'], ['low'], ['app']], [['low'], ['low'], ['up']], [['low'], ['up'], ['up']], [['app'], ['llm'], ['cust']], [['up'], ['llm'], ['app']]];
  var CARDS = [{ c: '#EDB689' }, { c: '#CABBE3' }, { c: '#A6D097' }];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], T = F.at, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var docs = s < 2, chunks = s === 1 && at(1), store = s > 2 || s === 2 && at(2), emb = s >= 2;
    var O = { app: G.app(F.app[0], F.app[1]), cust: G.person(F.cust[0], F.cust[1]), llm: G.model(F.llm[0], F.llm[1]) };
    var NAMES = { app: 'PayRiver app', cust: 'Kate', llm: 'Chat model' };
    if (docs) { O.up = G.docs(F.up[0], F.up[1]); NAMES.up = 'Documents'; }
    if (store) { O.up = G.vdb(F.up[0], F.up[1]); NAMES.up = 'Vector database'; }
    if (chunks) { O.low = G.chunks(F.row[0], F.row[1], F.cards); NAMES.low = 'Chunks'; }
    if (emb) { O.low = G.embedder(F.low[0], F.low[1]); NAMES.low = 'Embedding model'; }
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = [D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }), D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })];
    if (s === 1) L.push(D.Connect(O.up, O.app, { id: 'ua', variant: v('ua') }));
    if (store) L.push(D.Connect(O.up, O.app, { id: 'ua', heads: 'both', variant: v('ua') }));
    if (O.low) L.push(D.Connect(O.app, O.low, { id: 'la', heads: chunks ? 'end' : 'both', variant: v('la') }));
    var lost = s === 0 && at(2);
    var ents = (docs ? D.Docs({ x: O.up.x, y: O.up.y, highlight: hi.up }) : '') +
      (store ? D.VectorDB({ x: O.up.x, y: O.up.y, highlight: hi.up, enter: s === 2, hit: s === 3 && at(2) || s === 4 ? ['#A6D097', '#CABBE3'] : null }) : '') +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true, face: 'left', highlight: hi.cust }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (chunks ? D.Chunks({ x: O.low.x, y: O.low.y, cards: CARDS.slice(0, F.cards), highlight: hi.low, enter: now(1) }) : '') +
      (emb ? D.Embedder({ x: O.low.x, y: O.low.y, highlight: hi.low, enter: s === 2 && now(0) }) : '') +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: lost ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var nameY = function (o) { return chunks && o === O.low ? o.y + 56 : G.under(o); };   // the row of cards is flat, so its name stands closer
    var over = Object.keys(NAMES).map(function (k) { return P({ x: O[k].x, y: nameY(O[k]), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kd, o) { pk += K({ id: id, kind: kd }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var under = function (o) { return [o.x + 20, nameY(o) + 25]; };
    var ASK = 'I was charged twice. When do I get my money back?';
    if (s === 0) {
      over += say(T.ask, ASK, 'ask', 0);
      if (at(1)) over += note(T.app, 'only the question', 'sand', 1);
      if (at(2)) over += say(T.bot, 'Our team is investigating your duplicate charge.', 'bad', 2) + note(T.up, 'never read', 'danger', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'q', 'req');
      if (now(2)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 1) {
      over += note(T.up, 'too many to send', 'sand', 0);
      if (at(1)) over += note(under(O.low), 'one idea in each', 'violet', 1);
      if (at(2)) over += note(T.app, 'before anyone asks', 'mint', 2);
      if (now(1)) { go('ua', 'd', 'write'); go('la', 'c', 'msg', { delay: 1100 }); }
    }
    if (s === 2) {
      over += note(under(O.low), '768 numbers', 'violet', 0);
      if (at(1)) over += note(T.app, 'one topic: close numbers', 'sand', 1);
      if (at(2)) over += note(T.up, 'chunks and numbers', 'mint', 2);
      if (now(0)) { go('la', 'c', 'msg'); go('la', 'n', 'mine', { back: true, delay: 1100 }); }
      if (now(2)) go('ua', 'n', 'mine', { back: true });
    }
    if (s === 3) {
      over += say(T.ask, ASK, 'ask', 0) + note(under(O.low), 'the question: 768 numbers', 'violet', 0);
      if (at(1)) over += note(T.app, 'a score for each chunk', 'sand', 1);
      if (at(2)) over += note(T.up, 'refund rule: 0.72', 'mint', 2);
      if (now(0)) { go('ca', 'q', 'req', { duration: 900 }); go('la', 'q2', 'req', { duration: 900, delay: 900 }); go('la', 'n', 'mine', { duration: 900, back: true, delay: 1800 }); }
      if (now(1)) go('ua', 'n', 'mine', { back: true });
      if (now(2)) go('ua', 'h', 'msg');
    }
    if (s === 4) {
      over += note(T.app, 'rule + 2 chunks + question', 'sand', 0);
      if (at(1)) over += say(T.bot, 'Within 5 business days.', 'good', 1);
      if (at(2)) over += note(T.up, 'source: refund rule', 'mint', 2);
      if (now(0)) go('al', 'p', 'heavy');
      if (now(1)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 5) {
      over += note(T.up, 'refund rule: place 3', 'danger', 0);
      if (at(1)) over += say(T.bot, 'I do not know.', 'bot', 1);
      if (at(2)) over += note(T.app, 'print the chunks first', 'mint', 2);
      if (now(0)) go('ua', 'h', 'msg');
      if (now(1)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1100 }); }
    }
    return { links: L.map(function (c) { return c.svg; }).join(''), ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Kate asks the PayRiver app, and a chat model answers.' +
        [' The documents with the rules are not connected, so the model guesses.', ' The app cuts the documents into chunks.', ' An embedding model gives each chunk 768 numbers, and a vector database stores both.', ' The question gets numbers too, and the refund rule is the closest chunk.', ' The prompt holds the rule, two chunks and the question, and the answer is right.', ' The search leaves the refund rule at place 3, and the model does not know the answer.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d4', title: 'RAG in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['chunk', '#efb041', 1], ['numbers', '#cbbae6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.262, "beats": [{"t": 0.5, "d": 3.795, "text": "Kate was charged twice, and she asks when she gets her money back."}, {"t": 5.045, "d": 2.502, "text": "The app sends only her question to the model."}, {"t": 8.296, "d": 3.666, "text": "The model never read the rules of the company, so it makes up an answer."}], "rule": ["warn", "The trap", "If a fact is not in the prompt, the model guesses, and the guess sounds sure."]}, {"dur": 13.687, "beats": [{"t": 0.5, "d": 3.918, "text": "The rules stand in many long documents, too many for one prompt."}, {"t": 5.168, "d": 3.993, "text": "So the app cuts them into chunks, with about one idea in each."}, {"t": 9.911, "d": 2.477, "text": "The app does this work before anyone asks."}], "rule": ["tip", "The right size", "A big chunk brings noise. A small chunk can lose the sentence that explains its rule."]}, {"dur": 17.016, "beats": [{"t": 0.5, "d": 4.639, "text": "A second, small model reads each chunk and writes 768 numbers."}, {"t": 5.889, "d": 4.951, "text": "Texts about one topic get similar numbers, also when the words are different."}, {"t": 11.591, "d": 4.125, "text": "Each chunk goes into a store together with its numbers: a vector database."}], "rule": ["tip", "Analogy", "The numbers are like the topic tab on a page in the folder of a lawyer."]}, {"dur": 16.177, "beats": [{"t": 0.5, "d": 4.14, "text": "Kate asks again, and the same small model turns her question into numbers."}, {"t": 5.39, "d": 3.558, "text": "The app compares them with the numbers of each chunk in the store."}, {"t": 9.698, "d": 5.179, "text": "The refund rule wins with 0.72, although it never says charged twice."}], "rule": ["warn", "The trap", "Use one embedding model for the chunks and the questions. Vectors from two models do not line up."]}, {"dur": 14.173, "beats": [{"t": 0.5, "d": 4.174, "text": "The app writes a rule, the best two chunks and the question into one prompt."}, {"t": 5.424, "d": 3.425, "text": "The model reads them, and it answers: within 5 business days."}, {"t": 9.599, "d": 3.273, "text": "Kate can check the answer, because the number stands in the chunk."}], "rule": ["insight", "Key idea", "The model stays the same. Only what it reads changes."]}, {"dur": 13.295, "beats": [{"t": 0.5, "d": 2.715, "text": "Sometimes the search leaves the right chunk in the store."}, {"t": 3.965, "d": 4.373, "text": "Then the model cannot answer, and with a good rule it says: I do not know."}, {"t": 9.087, "d": 2.908, "text": "So print the chunks first, before you change the prompt."}], "rule": ["next", "Rule", "If the right chunk is absent, fix the search. If it is there, fix the prompt."]}]} };
  window.LESSON_STAGE = keep;
})();
