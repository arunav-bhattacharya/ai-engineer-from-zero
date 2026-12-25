/* w06d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d1 · Hybrid search: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w06d1.tour.json). It has the places of scenes/w06d2.js, so that the next lesson continues this map: the person (a customer, or Sam, the developer) and the chat model
   at the app, then the merge (from step 4), with the search by meaning on its U line and the search by words on its V line. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]. mean and words are free places, the other notes stand under a name
  var FORM = {
    wide: { viewBox: [-266, -210, 492, 362],
      O: { app: G.app(34, 0), sam: G.person(146, -56), llm: G.model(146, 56), merge: G.podium(-64, -49), vdb: G.vdb(-176, -105), words: G.lens(-176, 7) },
      at: { ask: [98, -176, 160, 'bl'], bot: [74, -122, 190, 'none'], mean: [-176, -150], words: [-176, 96] } },
    phone: { viewBox: [-175, -190, 360, 384],
      O: { app: G.app(56, 0), sam: G.person(140, 42), llm: G.model(-98, 77), merge: G.podium(-70, -63), vdb: G.vdb(56, -126), words: G.lens(-140, -98) },
      at: { ask: [84, 168, 160, 'tr'], bot: [32, 112, 128, 'bl'], mean: [56, -171], words: [-105, -143] } }
  };
  var STEPS = ['The code gets lost', 'Rare words weigh more', 'Opposite blind spots', 'Merge by place', 'Run it inside Postgres', 'Count on your own questions', 'When you need both', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 4, 3, 3, 3, 3];
  // links: s = Sam, m = the model, v = the search by meaning, w = the search by words, g = the merge
  var HOT = [[['s'], ['v'], ['v', 'm'], ['s']], [['w'], ['w'], ['w']], [['s'], ['w'], ['v']], [['v', 'w'], [], ['g'], ['m', 's']], [['v', 'w', 'g'], ['w'], ['w']], [['w'], ['v'], ['g']], [['v', 'w'], ['v'], ['s']], [['w', 'v'], ['v', 'w', 'g'], ['s']]];
  var HI = [[['sam'], ['vdb'], ['llm'], ['llm']], [['words'], ['words'], ['words']], [['sam'], ['words'], ['vdb']], [['vdb', 'words'], ['merge'], ['merge'], ['llm']], [['merge'], ['words'], ['words']], [['words'], ['vdb'], ['merge']], [['vdb', 'words'], ['vdb'], ['app']], [['vdb', 'words'], ['merge'], ['sam']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    if (phone && (s === 5 || s === 7)) O = Object.assign({}, O, { sam: G.person(152, 48) });
    var merge = s >= 3, words = s >= 1, pg = s === 4, dev = s === 5 || s === 7, v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { s: D.Connect(O.sam, O.app, { id: 's', heads: 'both', g1: 6, g2: 6, variant: v('s') }), m: D.Connect(O.app, O.llm, { id: 'm', heads: 'both', variant: v('m') }) };
    var to = merge ? O.merge : O.app, h = merge ? 'end' : 'both';
    L.v = D.Connect(O.vdb, to, { id: 'v', heads: h, variant: v('v'), prefer: 'V' });
    if (words) L.w = D.Connect(O.words, to, { id: 'w', heads: h, variant: v('w'), prefer: 'V' });
    if (merge) L.g = D.Connect(O.merge, O.app, { id: 'g', heads: 'both', variant: v('g') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join(''), lost = s === 0 && at(3);
    var ents = D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb }) + (words ? D.Lens({ x: O.words.x, y: O.words.y, highlight: hi.words, enter: s === 1 && now(0) }) : '') +
      (merge ? D.Podium({ x: O.merge.x, y: O.merge.y, highlight: hi.merge, enter: s === 3 && now(0) }) : '') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: lost ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person(Object.assign({ x: O.sam.x, y: O.sam.y, face: 'left', highlight: hi.sam }, dev ? { role: 'engineer', hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', beard: true } : { role: 'customer', cut: 'bun', hair: '#2B2320', shirt: '#B07A54', skin: 'dark' }));
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = P({ x: O.sam.x - (phone && !dev ? 8 : 0), y: G.under(O.sam), text: dev ? 'Sam' : 'Customer', tone: hi.sam ? 'mint' : 'plain' }) + nm(O.app, 'Support bot', 'app') + nm(O.llm, 'Chat model', 'llm') + nm(O.vdb, pg ? 'pgvector' : phone ? 'By meaning' : 'Search by meaning', 'vdb') +
      (words ? P({ x: O.words.x + (phone ? 6 : 0), y: O.words.y + (phone ? -22 : 66), text: pg ? 'Full text' : phone ? 'By words' : 'Search by words', tone: hi.words ? 'mint' : 'plain' }) : '') + (merge ? nm(O.merge, 'Merge', 'merge') : '');
    var pk = '', anims = [], under = function (o) { return [o.x, G.under(o) + 23]; }, wd = T.words, mg = under(O.merge), rd = under(O.llm);
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(T.ask, 'My payment came back with R03. Why?', 'ask', 0);
      if (at(1)) over += note(T.mean, at(2) ? 'right text: place 6' : '20 texts, all alike', at(2) ? 'danger' : 'violet', at(2) ? 2 : 1);
      if (at(2)) over += note(rd, 'reads the first 4', 'sand', 2);
      if (at(3)) over += say(T.bot, 'Your code is not in my list.', 'bad', 3);
      if (now(0)) go('s', 'q', 'req');
      if (now(1)) go('v', 'q', 'req', { back: true });
      if (now(2)) { go('v', 'r', 'msg', { duration: 1000 }); go('m', 'p', 'msg', { duration: 1000, delay: 1000 }); }
      if (now(3)) go('s', 'a', 'back', { back: true });
    }
    if (s === 1) {
      over += note(wd, ['looks for each word', 'R03: in 1 of 20 texts', 'right text: place 2'][b], ['sand', 'violet', 'mint'][b], b);
      if (now(0)) go('w', 'q', 'req', { back: true });
      if (now(2)) go('w', 'r', 'back');
    }
    if (s === 2) {
      over += say(T.ask, 'Did you cancel it yourselves?', 'ask', 0);
      if (at(1)) over += note(wd, 'not found', 'danger', 1);
      if (at(2)) over += note(T.mean, 'right text: place 4', 'mint', 2);
      if (now(0)) go('s', 'q', 'req');
      if (now(1)) go('w', 'q', 'req', { back: true });
      if (now(2)) go('v', 'r', 'back');
    }
    if (s === 3) {
      over += note(T.mean, 'R03: place 6', 'violet', 0) + note(wd, 'R03: place 2', 'violet', 0);
      if (at(1)) over += note(mg, at(2) ? 'R03: place 3' : 'only the places', at(2) ? 'mint' : 'sand', at(2) ? 2 : 1);
      if (at(3)) over += say(T.bot, 'The bank found no account with that number.', 'good', 3);
      if (now(0)) { go('v', 'a', 'msg'); go('w', 'c', 'msg'); }
      if (now(2)) go('g', 'r', 'back');
      if (now(3)) { go('m', 'p', 'msg', { duration: 1000 }); go('s', 'a', 'back', { back: true, duration: 1000, delay: 1000 }); }
    }
    if (s === 5) {
      over += note(wd, '31 of 40', 'sand', 0);
      if (at(1)) over += note(T.mean, '26 of 40', 'sand', 1);
      if (at(2)) over += note(mg, '33 of 40', 'mint', 2);
      if (now(0)) go('w', 'c', 'msg');
      if (now(1)) go('v', 'c', 'msg');
      if (now(2)) go('g', 'c', 'back');
    }
    if (s === 4) {
      over += note(mg, 'all in one query', 'mint', 0);
      if (at(1)) over += note(wd, at(2) ? 'extension: real BM25' : 'same weight for all', at(2) ? 'mint' : 'danger', at(2) ? 2 : 1);
      if (now(0)) { go('v', 'a', 'msg', { duration: 1000 }); go('w', 'c', 'msg', { duration: 1000 }); go('g', 'r', 'back', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('w', 'c', 'back');
    }
    if (s === 6) {
      if (b === 0) over += note(T.mean, 'everyday words', 'violet', 0) + note(wd, 'codes, names', 'violet', 0) + note(mg, 'both kinds', 'mint', 0);
      if (b === 1) over += note(T.mean, 'enough alone', 'mint', 1) + note(wd, 'not needed', 'sand', 1);
      if (at(2)) over += say(T.ask, 'Where is order 84213?', 'ask', 2) + note(under(O.app), 'WHERE id = 84213', 'mint', 2);
      if (now(0)) { go('v', 'a', 'msg'); go('w', 'c', 'msg'); }
      if (now(1)) go('v', 'a', 'back');
      if (now(2)) { go('s', 'q', 'req', { duration: 1000 }); go('s', 'a', 'back', { back: true, duration: 1000, delay: 1000 }); }
    }
    if (s === 7) {
      if (b === 0) over += note(T.mean, 'the same texts', 'sand', 0) + note(wd, 'R03 is r03', 'sand', 0);
      if (b === 1) over += note(T.mean, '20 texts', 'violet', 1) + note(wd, '20 texts', 'violet', 1) + note(mg, 'keeps 4', 'mint', 1);
      if (at(2)) over += note(T.mean, 'place 6', 'sand', 2) + note(wd, 'place 2', 'sand', 2) + say(T.ask, 'The words found it.', 'ask', 2);
      if (now(1)) { go('v', 'a', 'msg', { duration: 1000 }); go('w', 'c', 'msg', { duration: 1000 }); go('g', 'r', 'back', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('s', 'l', 'msg', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. A person asks the support bot, and a chat model answers. ' +
        ['The search by meaning puts the right text at place 6, and the model reads only the first 4.', 'The search by words finds R03 in one text, and puts it at place 2.', 'For a question in everyday words, only the search by meaning finds the right text.', 'A merge makes one list out of the two, and the right text is at place 3.',
          'In Postgres, one query runs pgvector, the full-text search and the merge.', 'In 40 questions, the search by words is right 31 times, the search by meaning 26 times, and the merge 33 times.', 'Codes and everyday words need both searches. For one exact order, the bot asks the database.', 'Each search sends 20 texts, the merge keeps 4, and Sam logs the place in both lists.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d1', title: 'Hybrid search', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['texts', '#efb041', 1], ['answer or right text', '#9fd28f']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.287, "beats": [{"t": 0.5, "d": 4.017, "text": "A question about the code R03 goes to the support bot."}, {"t": 5.267, "d": 3.946, "text": "The bot asks only one search, and this search knows meaning."}, {"t": 9.963, "d": 4.011, "text": "It gives four texts to the model, and the right one is number 6."}, {"t": 14.724, "d": 3.262, "text": "The model cannot know the code, so the customer gets no reason."}], "rule": ["warn", "The trap", "The right text exists. A short code changes its vector only a little."]}, {"dur": 13.698, "beats": [{"t": 0.5, "d": 4.023, "text": "Now the bot has a second place to search: an index of words."}, {"t": 5.273, "d": 4.635, "text": "Only one of 20 texts has R03, so this word decides."}, {"t": 10.658, "d": 1.74, "text": "The right text is at place 2."}], "rule": ["insight", "Key idea", "The fewer texts a word is in, the higher its weight."]}, {"dur": 13.445, "beats": [{"t": 0.5, "d": 3.419, "text": "The next customer writes no code, only everyday words."}, {"t": 4.669, "d": 3.697, "text": "The index of words has no match, and gives nothing back."}, {"t": 9.116, "d": 3.029, "text": "The search by meaning has the right text at place 4."}], "rule": ["next", "Rule", "Exact words and meaning fail in opposite places. Run both searches."]}, {"dur": 17.102, "beats": [{"t": 0.5, "d": 2.73, "text": "Both searches now send their lists to the merge."}, {"t": 3.98, "d": 2.812, "text": "The scores stay behind, and only the places count."}, {"t": 7.542, "d": 4.244, "text": "R03 is on both lists, so it gets place 3."}, {"t": 12.536, "d": 3.266, "text": "The model reads the text, and the customer gets the reason."}], "rule": ["insight", "Key idea", "A good place on both lists beats a first place on one list."]}, {"dur": 13.591, "beats": [{"t": 0.5, "d": 3.253, "text": "The two searches and the merge can all live in Postgres."}, {"t": 4.503, "d": 2.834, "text": "But its text search gives each word the same weight."}, {"t": 8.086, "d": 4.204, "text": "An extension adds the real formula, and the bot stays as it is."}], "rule": ["warn", "Watch out", "The full-text search of Postgres is not BM25."]}, {"dur": 15.367, "beats": [{"t": 0.5, "d": 5.124, "text": "Sam sends 40 test questions through both searches. The words find 31."}, {"t": 6.374, "d": 3.288, "text": "The search by meaning finds only 26 of them."}, {"t": 10.412, "d": 3.655, "text": "The merge finds 33, and Sam saves this number in a test."}], "rule": ["tip", "Tip", "Run the test after each change of the search."]}, {"dur": 15.044, "beats": [{"t": 0.5, "d": 4.479, "text": "Codes and everyday words come from the same users, so this bot needs both."}, {"t": 5.729, "d": 3.244, "text": "If they only describe problems, the search by meaning is enough."}, {"t": 9.724, "d": 4.02, "text": "For one exact order, the bot asks the database, and no model."}], "rule": ["next", "Rule", "Look at the questions first, and then choose the search."]}, {"dur": 14.787, "beats": [{"t": 0.5, "d": 3.472, "text": "Both sides get the same small letters and the same words."}, {"t": 4.722, "d": 3.77, "text": "Each search sends 20 texts, and the merge keeps 4."}, {"t": 9.242, "d": 4.246, "text": "Sam logs both places, so a wrong answer shows which search failed."}], "rule": ["tip", "Start here", "Write ten questions of your own users, five of them with a code or a name."]}]} };
  window.LESSON_STAGE = keep;
})();
