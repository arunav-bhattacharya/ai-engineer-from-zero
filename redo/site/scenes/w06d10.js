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
