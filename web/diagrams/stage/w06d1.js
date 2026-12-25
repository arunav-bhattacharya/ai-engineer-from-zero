/* w06d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d1 · Hybrid search: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w06d1.tour.json). It has the places of scenes/w06d2.js, so that the next lesson continues this map: Sam and the chat model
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
  var STEPS = ['The code gets lost', 'Rare words weigh more', 'Opposite blind spots', 'Merge by place', 'Count on your own questions', 'Run it inside Postgres']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 4, 3, 3];
  // links: s = Sam, m = the model, v = the search by meaning, w = the search by words, g = the merge
  var HOT = [[['s'], ['v'], ['v', 'm'], ['s']], [['w'], ['w'], ['w']], [['s'], ['w'], ['v']], [['v', 'w'], [], ['g'], ['m', 's']], [['w'], ['v'], ['g']], [['v', 'w', 'g'], ['w'], ['w']]];
  var HI = [[['sam'], ['vdb'], ['llm'], ['llm']], [['words'], ['words'], ['words']], [['sam'], ['words'], ['vdb']], [['vdb', 'words'], ['merge'], ['merge'], ['llm']], [['words'], ['vdb'], ['merge']], [['merge'], ['words'], ['words']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var merge = s >= 3, words = s >= 1, pg = s === 5, v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { s: D.Connect(O.sam, O.app, { id: 's', heads: 'both', g1: 6, g2: 6, variant: v('s') }), m: D.Connect(O.app, O.llm, { id: 'm', heads: 'both', variant: v('m') }) };
    var to = merge ? O.merge : O.app, h = merge ? 'end' : 'both';
    L.v = D.Connect(O.vdb, to, { id: 'v', heads: h, variant: v('v'), prefer: 'V' });
    if (words) L.w = D.Connect(O.words, to, { id: 'w', heads: h, variant: v('w'), prefer: 'V' });
    if (merge) L.g = D.Connect(O.merge, O.app, { id: 'g', heads: 'both', variant: v('g') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join(''), lost = s === 0 && at(3);
    var ents = D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb }) + (words ? D.Lens({ x: O.words.x, y: O.words.y, highlight: hi.words, enter: s === 1 && now(0) }) : '') +
      (merge ? D.Podium({ x: O.merge.x, y: O.merge.y, highlight: hi.merge, enter: s === 3 && now(0) }) : '') + D.App({ x: O.app.x, y: O.app.y }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: lost ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'customer', hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', beard: true, face: 'left', highlight: hi.sam });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.sam, 'Sam', 'sam') + nm(O.app, 'Bill app', 'app') + nm(O.llm, 'Chat model', 'llm') + nm(O.vdb, pg ? 'pgvector' : phone ? 'By meaning' : 'Search by meaning', 'vdb') +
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
    if (s === 4) {
      over += note(wd, '31 of 40', 'sand', 0);
      if (at(1)) over += note(T.mean, '26 of 40', 'sand', 1);
      if (at(2)) over += note(mg, '33 of 40', 'mint', 2);
      if (now(0)) go('w', 'c', 'msg');
      if (now(1)) go('v', 'c', 'msg');
      if (now(2)) go('g', 'c', 'back');
    }
    if (s === 5) {
      over += note(mg, 'all in one query', 'mint', 0);
      if (at(1)) over += note(wd, at(2) ? 'extension: real BM25' : 'same weight for all', at(2) ? 'mint' : 'danger', at(2) ? 2 : 1);
      if (now(0)) { go('v', 'a', 'msg', { duration: 1000 }); go('w', 'c', 'msg', { duration: 1000 }); go('g', 'r', 'back', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('w', 'c', 'back');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Sam asks the bill app, and a chat model answers. ' +
        ['The search by meaning puts the right text at place 6, and the model reads only the first 4.', 'The search by words finds R03 in one text, and puts it at place 2.', 'For a question in everyday words, only the search by meaning finds the right text.', 'A merge makes one list out of the two, and the right text is at place 3.',
          'In 40 questions, the search by words is right 31 times, the search by meaning 26 times, and the merge 33 times.', 'In Postgres, one query runs pgvector, the full-text search and the merge.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d1', title: 'Hybrid search', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['texts', '#efb041', 1], ['answer or right text', '#9fd28f']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 20.592, "beats": [{"t": 0.5, "d": 4.043, "text": "A payment of Sam comes back, so he asks about the code R03."}, {"t": 5.293, "d": 4.909, "text": "The search compares meaning, and all 20 texts say almost the same."}, {"t": 10.952, "d": 4.644, "text": "The right text comes at place 6, but the model reads only the first 4."}, {"t": 16.346, "d": 2.945, "text": "So the bot says that it does not know the code."}], "rule": ["warn", "The trap", "The right text exists. A short code changes its vector only a little."]}, {"dur": 13.389, "beats": [{"t": 0.5, "d": 3.391, "text": "An older kind of search looks for each word of the question."}, {"t": 4.641, "d": 4.753, "text": "R03 is in only one text, so this word weighs a lot."}, {"t": 10.144, "d": 1.945, "text": "Now the right text is at place 2."}], "rule": ["insight", "Key idea", "The fewer texts a word is in, the higher its weight."]}, {"dur": 14.822, "beats": [{"t": 0.5, "d": 4.621, "text": "Next, Sam asks a question without a code, in everyday words."}, {"t": 5.871, "d": 3.989, "text": "The right text uses other words, so the word search does not find it."}, {"t": 10.61, "d": 2.912, "text": "The search by meaning finds it, at place 4."}], "rule": ["next", "Rule", "Exact words and meaning fail in opposite places. Run both searches."]}, {"dur": 19.183, "beats": [{"t": 0.5, "d": 3.936, "text": "For the question about R03, the app now has two lists."}, {"t": 5.186, "d": 4.437, "text": "The merge forgets the scores, and it uses only the place in each list."}, {"t": 10.373, "d": 4.09, "text": "The right text is on both lists, so it moves to place 3."}, {"t": 15.213, "d": 2.671, "text": "The model reads it, and Sam gets the reason."}], "rule": ["insight", "Key idea", "A good place on both lists beats a first place on one list."]}, {"dur": 14.564, "beats": [{"t": 0.5, "d": 4.376, "text": "In a test with 40 questions, the word search is right 31 times."}, {"t": 5.626, "d": 3.006, "text": "The search by meaning is right 26 times."}, {"t": 9.382, "d": 3.882, "text": "The merge is right 33 times, and that is the best total."}], "rule": ["tip", "Tip", "The merge does not win each time. Count with real questions from your users."]}, {"dur": 13.404, "beats": [{"t": 0.5, "d": 3.563, "text": "One query in Postgres can run both searches and the merge."}, {"t": 4.813, "d": 3.74, "text": "But its own word search gives a rare word no extra weight."}, {"t": 9.304, "d": 2.8, "text": "For that, add an extension with the real formula."}], "rule": ["warn", "Watch out", "The full-text search of Postgres is not BM25."]}]} };
  window.LESSON_STAGE = keep;
})();
