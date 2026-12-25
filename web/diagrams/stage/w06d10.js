/* w06d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d10 · Fresh answers: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w06d10.tour.json) and of the lesson video. The bot is the middle of an X: customer -(-V)-> bot, index -(U)-> bot,
   bot -(-V)-> cache, and the help pages stand behind the index on the U line.
   The fourth place holds what the step is about: the agent, the stored answer, the score or the test.
   The numbers on the notes come from the lab runs (rag/ingest_events.py, rag/cache_probe.py). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-271, -186, 492, 362],
      O: { app: [34, 0], leo: [146, -56], side: [146, 56], vdb: [-78, -56], cache: [-78, 56], docs: [-190, -112] },
      at: { ask: [84, -162, 190, 'bl'], bot: [76, -122, 180, 'none'], docs: [-180, -148], vdb: [-52, -98] } },
    phone: { viewBox: [-175, -196, 360, 376],
      O: { app: [0, -13], leo: [-126, -76], side: [-126, 50], vdb: [112, -69], cache: [126, 50], docs: [0, -125] },
      at: { ask: [-100, -158, 118, 'bl'], bot: [0, 96, 116, 'none'], docs: [0, -160], vdb: [112, -112] } }
  };
  var STEPS = ['The old price comes back', 'A version for each text', 'Three checks before a hit', 'Filter by reader first', 'Same score, other question', 'Test every reply', 'When to store an answer', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 3, 4, 3, 3, 3];
  // the drawing of each step: 0 the old answer, 1 the version, 2 the reader, 3 the checks, 4 the score, 5 the test, 6 what to store, 7 the entry and the log
  var DRAW = [0, 1, 3, 2, 4, 5, 6, 7];
  var SIDE = ['', '', 'Support agent', 'Stored answer', 'Score', 'Test', 'Database', 'Entry'], KIND = ['form', 'form', 'person', 'form', 'gauge', 'form', 'vdb', 'form'];
  var HOT = [[['la', 'va', 'ac'], ['dv'], ['la', 'ac']], [['dv'], ['dv'], []], [['sa', 'va'], ['la', 'va'], ['sa', 'va']],
    [['ac', 'sa'], ['sa'], ['sa', 'va'], ['la', 'va']], [['ac', 'sa'], ['la', 'ac'], ['la', 'ac'], ['va']], [['sa', 'la', 'ac', 'va', 'dv'], ['ac', 'sa'], ['ac', 'sa', 'la']], [['la', 'va', 'ac'], ['la', 'sa'], ['la', 'va']], [['ac', 'sa'], ['ac'], ['ac', 'sa']]];
  var HI = [[['leo'], ['docs', 'vdb'], ['cache']], [['docs'], ['vdb'], ['vdb']], [['side'], ['vdb'], ['side']],
    [['cache'], ['side'], ['side'], ['leo']], [['side'], ['side'], ['side'], ['cache']], [['side'], ['cache'], ['side']], [['cache'], ['side'], ['leo']], [['side'], ['cache'], ['side']]];
  var row = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var no = s; s = DRAW[s];
    var F = FORM[phone ? 'phone' : 'wide'], T = F.at, C = F.O, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var O = { app: G.app(C.app[0], C.app[1]), leo: G.person(C.leo[0], C.leo[1]), vdb: G.vdb(C.vdb[0], C.vdb[1]), docs: G.docs(C.docs[0], C.docs[1]),
      cache: { x: C.cache[0], y: C.cache[1], a: 34, t: 30 }, side: G[KIND[s]](C.side[0], C.side[1]) };
    var side = !!SIDE[s], v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: v(id) }).svg; };
    var links = link('la', 'leo', 'app') + link('va', 'vdb', 'app') + link('ac', 'app', 'cache') + link('dv', 'docs', 'vdb', 'end') + (side ? link('sa', 'side', 'app') : '');
    var card = s === 3 ? { title: 'Answer', rows: [row('question', at(1) ? 'ok' : null), row('reader', at(1) ? 'ok' : null), row('source', at(2) ? 'bad' : null)] }
      : s === 7 ? (at(2) ? { title: 'Log', rows: [row('hit', 'ok'), row('miss', null), row('stale', 'bad')] } : { title: 'Answer', rows: ['question', 'reader', 'source'].map(function (r) { return row(r, 'ok'); }) })
      : { title: 'Test', rows: ['edit', 'copy', 'delete', 'access'].map(function (r) { return row(r, now(0) ? null : now(1) ? 'bad' : 'ok'); }) };
    var pos = { x: O.side.x, y: O.side.y, highlight: hi.side, enter: now(0) }, put = function (o) { return Object.assign({}, pos, o); };
    var ents = D.Docs({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) + D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null }) +
      D.App({ x: O.app.x, y: O.app.y }) + D.Cylinder({ x: O.cache.x, y: O.cache.y, rx: 34, h: 30, mat: 'yellow', icon: 'zap' }) +
      (!side ? '' : s === 2 ? D.Person(put({ role: 'agent', face: phone ? 'right' : 'left' })) : s === 4 ? D.Gauge(put({ value: .77 })) : s === 6 ? D.VectorDB({ x: O.side.x, y: O.side.y, highlight: hi.side }) : D.Form(put(card))) +
      D.Person({ x: O.leo.x, y: O.leo.y, role: 'customer', cut: 'pony', hair: '#2E221D', shirt: '#7E6BA6', legs: '#2F3A52', skin: 'tan', face: phone ? 'right' : 'left', highlight: hi.leo });
    var over = [['docs', 'Help pages', 1], ['vdb', 'Search index', 1], ['cache', 'Answer cache', 1], ['side', s === 7 && at(2) ? 'Log' : SIDE[s], side], ['app', 'Support bot', 1], ['leo', 'Customer', 1]].map(function (n) {
      return n[2] ? P({ x: O[n[0]].x, y: G.under(O[n[0]]), text: n[1], tone: hi[n[0]] ? 'mint' : 'plain' }) : '';
    }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { over += S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note: at its place (docs, vdb), or 23 units under the name of its object
    var note = function (key, text, tone, k) { var p = T[key] || [O[key].x, G.under(O[key]) + 23]; over += '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: p[0], y: p[1], text: text, tone: tone }) + '</g>'; };
    var go = function (id, name, kind, o) { pk += K({ id: name, kind: kind }); anims.push([id, name, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      say(T.ask, 'What is the late fee?', 'ask', 0);
      if (at(2)) say(T.bot, 'The late fee is $25.', 'bad', 2); else say(T.bot, 'The late fee is $25.', 'bot', 0);
      if (at(1)) note('docs', 'now: $30', 'mint', 1);
      if (at(2)) note('cache', 'the old answer', 'danger', 2); else note('cache', 'stores: $25', 'violet', 0);
      if (now(0)) { go('la', 'q', 'req'); go('va', 'r', 'back', { delay: 1000 }); go('ac', 'w', 'write', { delay: 2000 }); }
      if (now(1)) go('dv', 'e', 'write');
      if (now(2)) { go('la', 'q', 'req'); go('ac', 'x', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      note('docs', 'one edit', 'sand', 0);
      if (at(2)) { note('vdb', 'now version 2', 'mint', 2); note('cache', 'old: version 1', 'danger', 2); }
      else if (at(1)) note('vdb', '1 new, 1 reused', 'mint', 1);
      if (now(0) || now(1)) go('dv', 'e', 'write');
    }
    if (s === 2) {
      note('docs', 'one staff page', 'violet', 0);
      if (at(1)) note('vdb', 'reader first', 'mint', 1);
      if (at(2)) note('side', 'no access now', 'danger', 2); else note('side', 'can read it', 'mint', 0);
      if (now(1)) { go('la', 'q', 'req'); go('va', 'q2', 'req', { back: true, delay: 1000 }); }
      else { go('sa', 'q', 'req'); go('va', 'q2', 'req', { back: true, delay: 1000 }); }
    }
    if (s === 3) {
      if (at(2)) { note('side', 'version 1 is old', 'danger', 2); note('cache', 'entry removed', 'sand', 2); note('vdb', 'version 2', 'mint', 2); }
      else if (at(1)) note('side', '2 of 3 pass', 'mint', 1);
      if (!at(2)) note('cache', 'a second copy', 'violet', 0);
      if (at(3)) { say(T.ask, 'What is the late fee?', 'ask', 3); say(T.bot, 'The late fee is $30.', 'good', 3); go('va', 'r', 'back'); go('la', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(0)) go('ac', 'w', 'msg', { back: true });
      if (now(2)) go('va', 'q', 'req', { back: true });
    }
    if (s === 4) {
      if (now(1)) { say(T.ask, 'What is the late fee amount?', 'ask', 1); note('side', '0.77: right hit', 'mint', 1); }
      if (at(2)) { say(T.ask, 'How do I turn AutoPay on?', 'ask', 2); note('side', '0.77: wrong hit', 'danger', 2); }
      if (at(3)) note('cache', 'a high limit', 'mint', 3);
      if (now(0)) go('ac', 'w', 'msg', { back: true });
      if (now(1) || now(2)) { go('la', 'q', 'req'); go('ac', 'x', now(1) ? 'back' : 'poison', { back: true, delay: 1000 }); }
      if (now(3)) go('va', 'r', 'back');
    }
    if (s === 5) {
      note('docs', 'four changes', 'sand', 0);
      if (at(2)) { note('cache', '0 leaks', 'mint', 2); note('side', 'all pass', 'mint', 2); }
      else if (at(1)) note('cache', '8 leaks', 'danger', 1);
      if (now(0)) { go('sa', 'q', 'req'); go('dv', 'e', 'write', { delay: 1000 }); }
      if (now(1)) go('ac', 'x', 'poison', { back: true });
      if (now(2)) go('la', 'a', 'back', { back: true });
    }
    if (s === 6) {
      if (!phone && b < 2) note('docs', b ? 'this is not on a page' : 'one page has the answer', b ? 'sand' : 'mint', b);
      if (now(0)) { say(T.ask, 'What is the late fee?', 'ask', 0); note('cache', 'store it', 'mint', 0); go('la', 'q', 'req'); go('va', 'r', 'back', { delay: 1000 }); go('ac', 'w', 'write', { delay: 2000 }); }
      if (now(1)) { say(T.ask, 'What is my balance?', 'ask', 1); note('side', 'each time', 'mint', 1); go('la', 'q', 'req'); go('sa', 'd', 'req', { back: true, delay: 1000 }); }
      if (now(2)) { say(T.ask, 'Can I pay in cash?', 'ask', 2); say(T.bot, 'I do not know.', 'bot', 2); note('cache', 'do not store it', 'sand', 2); if (!phone) note('docs', 'no page about cash', 'sand', 2); go('la', 'q', 'req'); go('va', 'r', 'back', { delay: 1000 }); }
    }
    if (s === 7) {
      note('docs', 'the sources', 'violet', 0);
      if (now(1)) note('cache', 'empty it one time', 'sand', 1);
      if (at(2)) note('side', 'one word each', 'mint', 2); else note('side', 'no empty field', 'mint', 0);
      if (now(0)) go('ac', 'w', 'write'); if (now(2)) go('sa', 'l', 'write', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[no].t + '. A customer asks the support bot. The bot takes an answer from its answer cache, or it searches an index of the help pages.' + (side ? ' The fourth place shows: ' + SIDE[s] + '.' : '') };
  }
  window.LESSON_STAGE = { id: 'w06d10', title: 'Fresh answers: edits, access and caches', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['event', '#5d5466', 1], ['old answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.015, "beats": [{"t": 0.5, "d": 6.321, "text": "A customer asks for the late fee. The bot says $25, and it stores this answer."}, {"t": 7.571, "d": 5.154, "text": "At noon, the help page changes to $30, and the index gets the new text."}, {"t": 13.475, "d": 4.24, "text": "The next question comes, and the bot takes the old answer from its cache."}], "rule": ["warn", "The trap", "A hit in the cache skips the search. So a fresh index does not help."]}, {"dur": 14.799, "beats": [{"t": 0.5, "d": 2.95, "text": "Each change of a page goes to the index as one event."}, {"t": 4.2, "d": 4.079, "text": "The index embeds only the changed text, and it keeps the other vectors."}, {"t": 9.03, "d": 4.469, "text": "The new text is version 2, but the stored answer still names version 1."}], "rule": ["insight", "Key idea", "A citation with a version shows later that an answer came from older text."]}, {"dur": 17.583, "beats": [{"t": 0.5, "d": 3.544, "text": "Before a stored answer goes out, the bot looks at three things."}, {"t": 4.794, "d": 2.494, "text": "The question is close enough, and the reader is the same."}, {"t": 8.038, "d": 4.54, "text": "But the source is version 1, so the bot removes the answer and searches again."}, {"t": 13.328, "d": 2.954, "text": "Now the customer hears the right fee: $30."}], "rule": ["next", "Rule", "Three checks: the question, the reader and the version of each source."]}, {"dur": 15.661, "beats": [{"t": 0.5, "d": 3.886, "text": "One help page is for staff only, and a support agent asks about it."}, {"t": 5.136, "d": 4.071, "text": "The search reads the access list first, so a customer never gets this page."}, {"t": 9.957, "d": 4.404, "text": "When the agent loses the right, the next search drops the page at once."}], "rule": ["insight", "Key idea", "A page that the reader cannot see never gets a score, so it cannot reach the prompt."]}, {"dur": 22.553, "beats": [{"t": 0.5, "d": 3.206, "text": "To compare two questions, the cache has only a score."}, {"t": 4.456, "d": 4.734, "text": "Late fee and late fee amount get 0.77, and one answer fits both."}, {"t": 9.941, "d": 5.335, "text": "AutoPay on and AutoPay off also get 0.77, and they need two answers."}, {"t": 16.026, "d": 5.227, "text": "So Leo sets a high limit. The bot searches one more time, and the answer is right."}], "rule": ["warn", "Watch out", "No single threshold separates these two pairs. Measure with your own questions."]}, {"dur": 16.766, "beats": [{"t": 0.5, "d": 5.085, "text": "Leo tests a full day: questions, four changes, and the questions again."}, {"t": 6.335, "d": 4.016, "text": "Without the checks, the test finds 8 leaks of old or denied answers."}, {"t": 11.101, "d": 4.365, "text": "With the checks, it finds none, and the test runs on each change of the code."}], "rule": ["next", "Rule", "Run this test after each change of the code. One leak must stop the release."]}, {"dur": 17.114, "beats": [{"t": 0.5, "d": 4.356, "text": "Many customers ask for the late fee, so this answer goes into the cache."}, {"t": 5.606, "d": 4.56, "text": "A balance belongs to one person, so the bot asks the database each time."}, {"t": 10.916, "d": 4.898, "text": "Sometimes the bot does not know. It does not store that."}], "rule": ["tip", "Tip", "A new page can bring the answer tomorrow."]}, {"dur": 16.044, "beats": [{"t": 0.5, "d": 4.364, "text": "Each entry in the cache keeps its question, its reader and its sources."}, {"t": 5.614, "d": 4.988, "text": "After the first release, Leo empties the cache, because the old entries have no source."}, {"t": 11.352, "d": 3.393, "text": "The log says hit, miss or stale for each question."}], "rule": ["next", "Rule", "If the log never says stale, look at your checks."]}]} };
  window.LESSON_STAGE = keep;
})();
