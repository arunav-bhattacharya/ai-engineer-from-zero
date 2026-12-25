/* w01d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d4 · RAG in one picture: the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w01d4.tour.json). The app stands in the middle, with four arms: the customer (V), the chat model (U), and on the left the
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
  var STEPS = ['The bot invents an answer', 'Three words, two programs', 'Cut documents into chunks', 'Same topic, other words', 'Find the closest chunks', 'Answer from the chunks', 'When the search fails', 'When to use RAG']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 2, 3, 3, 3, 3, 3];
  // links: ca = customer and app, al = app and chat model, ua = the object up left and the app, la = the object low left and the app
  var HOT = [[['ca', 'al'], [], ['al', 'ca']], [['ua', 'la'], ['ca'], ['la', 'al']], [['ua'], ['la']], [['la'], ['la'], ['ua']], [['ca', 'la'], ['ua'], ['ua']], [['al'], ['al'], ['ca']], [['ua'], ['al'], ['ua']], [['ua', 'al'], ['la', 'al'], ['ua', 'la']]];
  var HI = [[['app'], ['up'], ['llm']], [['up', 'low'], ['cust'], ['low', 'llm']], [['up'], ['low']], [['low'], ['low'], ['up']], [['low'], ['up'], ['up']], [['llm'], ['app'], ['cust']], [['up'], ['llm'], ['up']], [['llm'], ['low'], ['low']]];
  var CARDS = [{ c: '#EDB689' }, { c: '#CABBE3' }, { c: '#A6D097' }];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], T = F.at, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var docs = s < 3 || s === 7, chunks = s === 2 && at(1), lowStore = s === 1 || s === 7 && at(1), store = s > 3 && s < 7 || s === 3 && at(2), emb = s > 2 && s < 7;
    var O = { app: G.app(F.app[0], F.app[1]), cust: G.person(F.cust[0], F.cust[1]), llm: G.model(F.llm[0], F.llm[1]) };
    var NAMES = { app: 'PayRiver app', cust: 'Customer', llm: 'Chat model' };
    if (docs) { O.up = G.docs(F.up[0], F.up[1]); NAMES.up = 'Documents'; }
    if (store) { O.up = G.vdb(F.up[0], F.up[1]); NAMES.up = 'Vector database'; }
    if (chunks) { O.low = G.chunks(F.row[0], F.row[1], F.cards); NAMES.low = 'Chunks'; }
    if (emb) { O.low = G.embedder(F.low[0], F.low[1]); NAMES.low = 'Embedding model'; }
    if (lowStore) { O.low = G.vdb(F.low[0], F.low[1]); NAMES.low = 'Store'; }
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = [D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }), D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })];
    if (docs && s > 0) L.push(D.Connect(O.up, O.app, { id: 'ua', variant: v('ua') }));
    if (store) L.push(D.Connect(O.up, O.app, { id: 'ua', heads: 'both', variant: v('ua') }));
    if (O.low) L.push(D.Connect(O.app, O.low, { id: 'la', heads: chunks ? 'end' : 'both', variant: v('la') }));
    var lost = s === 0 && at(2), vdb = function (o, h, en, hit) { return D.VectorDB({ x: o.x, y: o.y, highlight: h, enter: en, hit: hit ? ['#A6D097', '#CABBE3'] : null }); };
    var ents = (docs ? D.Docs({ x: O.up.x, y: O.up.y, highlight: hi.up }) : '') +
      (store ? vdb(O.up, hi.up, s === 3, s === 4 && at(2) || s === 5) : '') +
      D.Person(Object.assign({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', skin: 'light', face: 'left', highlight: hi.cust }, s === 6 ? { hair: '#4A3A30', shirt: '#5E9698' } : { hair: '#6B4A33', shirt: '#A8604F' })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (chunks ? D.Chunks({ x: O.low.x, y: O.low.y, cards: CARDS.slice(0, F.cards), highlight: hi.low, enter: now(1) }) : '') +
      (emb ? D.Embedder({ x: O.low.x, y: O.low.y, highlight: hi.low, enter: s === 3 && now(0) }) : '') +
      (lowStore ? vdb(O.low, hi.low, s === 7 ? now(1) : now(0), false) : '') +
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
      if (at(1)) over += note(T.up, 'no arrow', 'danger', 1);
      if (at(2)) over += say(T.bot, 'Our team is investigating.', 'bad', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('al', 'q2', 'req', { delay: 1100 }); }
      if (now(2)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 1) {
      over += note(T.up, 'program 1', 'violet', 0);
      if (at(1)) over += note(T.app, 'program 2', 'sand', 1);
      if (now(0)) { go('ua', 'd', 'write'); go('la', 'c', 'msg', { delay: 1100 }); }
      if (now(1)) go('ca', 'q', 'req');
      if (now(2)) { go('la', 'h', 'msg', { back: true }); go('al', 'p', 'heavy', { delay: 1100 }); }
    }
    if (s === 2) {
      over += note(T.up, 'one long text', 'sand', 0);
      if (at(1)) over += note(under(O.low), 'one idea in each', 'violet', 1);
      if (now(0)) go('ua', 'd', 'write');
      if (now(1)) go('la', 'c', 'msg');
    }
    if (s === 3) {
      if (at(1)) over += note(under(O.low), '768 numbers', 'violet', 1);
      if (at(2)) over += note(T.up, 'chunk + numbers', 'mint', 2);
      if (now(0)) go('la', 'c', 'msg');
      if (now(1)) go('la', 'n', 'mine', { back: true });
      if (now(2)) go('ua', 'n', 'mine', { back: true });
    }
    if (s === 4) {
      over += say(T.ask, ASK, 'ask', 0) + note(under(O.low), 'question: 768 numbers', 'violet', 0);
      if (at(2)) over += note(T.up, 'refund chunk: 0.72', 'mint', 2);
      if (now(0)) { go('ca', 'q', 'req', { duration: 900 }); go('la', 'q2', 'req', { duration: 900, delay: 900 }); go('la', 'n', 'mine', { duration: 900, back: true, delay: 1800 }); }
      if (now(1)) go('ua', 'n', 'mine', { back: true });
      if (now(2)) go('ua', 'h', 'msg');
    }
    if (s === 5) {
      over += note(T.app, 'rule + 2 chunks + question', 'sand', 0);
      if (at(1)) over += note(T.up, 'source: refund chunk', 'mint', 1);
      if (at(2)) over += say(T.bot, 'Within 5 business days.', 'good', 2);
      if (now(0)) go('al', 'p', 'heavy');
      if (now(1)) go('al', 'a', 'back', { back: true });
      if (now(2)) go('ca', 'a2', 'back', { back: true });
    }
    if (s === 6) {
      over += say(T.ask, 'When can I see my bill?', 'ask', 0) + note(T.up, 'right chunk: place 3', 'danger', 0);
      if (at(1)) over += say(T.bot, 'I do not know.', 'bot', 1);
      if (at(2)) over += note(T.app, 'print the chunks', 'mint', 2);
      if (now(0)) go('ua', 'h', 'msg');
      if (now(1)) { go('al', 'p', 'heavy'); go('al', 'a', 'back', { back: true, delay: 1100 }); }
      if (now(2)) go('ua', 'h', 'msg');
    }
    if (s === 7) {
      over += note(T.up, b ? 'many documents' : 'a few pages', 'sand', b ? 1 : 0);
      if (now(0)) over += note(T.app, 'send all of them', 'mint', 0);
      if (now(1)) over += note(T.app, 'a small prompt', 'mint', 1);
      if (now(2)) over += note(T.app, 'program 1 again', 'violet', 2);
      if (now(0)) { go('ua', 'd', 'write'); go('al', 'p', 'heavy', { delay: 1100 }); }
      if (now(1)) { go('la', 'h', 'msg', { back: true }); go('al', 'p', 'msg', { delay: 1100 }); }
      if (now(2)) { go('ua', 'd', 'write'); go('la', 'c', 'msg', { delay: 1100 }); }
    }
    return { links: L.map(function (c) { return c.svg; }).join(''), ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. A customer asks the PayRiver app, and a chat model answers.' +
        [' The documents with the rules are not connected, so the model guesses.', ' Program 1 fills a store from the documents, and program 2 uses the store for each question.', ' The app cuts the documents into chunks.', ' An embedding model gives each chunk 768 numbers, and a vector database stores both.', ' The question gets numbers too, and the refund chunk is the closest one.', ' The prompt holds the rule, two chunks and the question, and the answer is right.', ' The search leaves the right chunk at place 3, and the model does not know the answer.', ' A few pages go into the prompt in full. Many documents need the store.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d4', title: 'RAG in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['chunk', '#efb041', 1], ['numbers', '#cbbae6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.794, "beats": [{"t": 0.5, "d": 3.672, "text": "The PayRiver app sends the question of a customer to a chat model."}, {"t": 4.922, "d": 5.191, "text": "The rules of the company stay in the project, and no arrow goes from them to the app."}, {"t": 10.864, "d": 3.63, "text": "So the model has only the question, and it sends back a guess."}], "rule": ["warn", "The trap", "The guess sounds sure, and nothing marks it as a guess."]}, {"dur": 13.983, "beats": [{"t": 0.5, "d": 4.649, "text": "The first program reads the documents and fills a store, long before a question comes."}, {"t": 5.899, "d": 2.432, "text": "A question of a customer starts the second program."}, {"t": 9.081, "d": 3.602, "text": "It takes text from the store and sends it to the model with the question."}], "rule": ["insight", "Key idea", "The two programs meet in the store."]}, {"dur": 10.17, "beats": [{"t": 0.5, "d": 4.171, "text": "The first program loads the documents, such as markdown files or PDFs."}, {"t": 5.421, "d": 3.449, "text": "It splits them, and each card in the picture is one chunk."}], "rule": ["tip", "The right size", "A big chunk brings noise. A small chunk can lose the sentence that explains its rule."]}, {"dur": 11.283, "beats": [{"t": 0.5, "d": 2.442, "text": "Each chunk makes a trip to the embedding model."}, {"t": 3.692, "d": 2.63, "text": "The numbers come back: one list for each chunk."}, {"t": 7.072, "d": 2.911, "text": "The chunk and its list go into the store as one row."}], "rule": ["tip", "Which model", "The embedding model writes no text. It only gives numbers."]}, {"dur": 13.682, "beats": [{"t": 0.5, "d": 3.475, "text": "The question makes the same trip, to the same embedding model."}, {"t": 4.725, "d": 3.007, "text": "The app sends the numbers of the question to the store."}, {"t": 8.482, "d": 3.9, "text": "The store sends back two chunks, and the refund chunk is the first."}], "rule": ["warn", "The trap", "Use one embedding model for the chunks and the questions."]}, {"dur": 14.128, "beats": [{"t": 0.5, "d": 4.773, "text": "One prompt goes to the chat model: a rule, two chunks and the question."}, {"t": 6.023, "d": 2.658, "text": "The answer comes back, and now it has a source."}, {"t": 9.431, "d": 3.397, "text": "The app shows the customer the answer and the name of the rule."}], "rule": ["insight", "Key idea", "The model stays the same. Only what it reads changes."]}, {"dur": 14.634, "beats": [{"t": 0.5, "d": 4.091, "text": "Another customer asks about a bill, and the right chunk stays in the store."}, {"t": 5.341, "d": 3.597, "text": "The model gets two wrong chunks, and it says: I do not know."}, {"t": 9.688, "d": 3.646, "text": "Look first at the arrow from the store to the app: what came back?"}], "rule": ["next", "Rule", "If the right chunk is absent, repair the search. If it is there, repair the prompt."]}, {"dur": 13.945, "beats": [{"t": 0.5, "d": 4.342, "text": "With a few pages, the app can send all of them, and it needs no store."}, {"t": 5.592, "d": 3.068, "text": "With many documents, the store keeps each prompt small."}, {"t": 9.411, "d": 3.234, "text": "After a change in a document, only the first program runs again."}], "rule": ["next", "Rule", "First ask: do all the documents fit in one prompt?"]}]} };
  window.LESSON_STAGE = keep;
})();
