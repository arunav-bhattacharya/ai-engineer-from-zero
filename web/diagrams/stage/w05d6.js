/* w05d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d6 · Build: first RAG bot, part 1: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w05d6.tour.json). The help bot is the hub with four arms: Nina (up left), the index (up right, meta.json in step 3),
   the embedding model (down right, a database in step 5) and the seven help pages (down left). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: a free place for a bubble, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -178, 492, 364], app: [0, 0], nina: [-154, -77], idx: [140, -70], emb: [140, 70], docs: [-154, 77], ask: [-88, -150, 200, 'bl'] },
    phone: { viewBox: [-180, -196, 360, 380], app: [-14, 0], nina: [-126, -56], idx: [112, -63], meta: [126, -70], emb: [126, 70], db: [112, 63], docs: [-126, 56], ask: [-92, -154, 130, 'bl'] }
  };
  var STEPS = ['Seven pages to search', 'Ingest writes the index', 'One file names the model', 'Search on each question', 'A file is enough here']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 4, 4];
  // links: na = Nina and the bot, ai = the bot and the index, ae = the bot and the model (or the database), da = the pages and the bot
  var HOT = [[['na'], ['da'], ['ai']], [['da'], ['ae'], ['ai']], [['ai'], ['ae'], ['ai', 'ae']], [['na', 'ae'], ['ai'], [], []], [['ai'], [], [], ['da', 'ai']]];
  var HI = [[['nina'], ['docs'], ['idx']], [['docs'], ['emb'], ['idx']], [['idx'], ['emb'], ['idx']], [['emb'], ['idx'], ['app'], ['idx']], [['idx'], ['emb'], ['docs'], ['app']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var meta = s === 2, db = s === 4, none = s === 0 || s === 1 && b < 2, other = meta && now(1), ingest = s === 1 || db && at(3);
    var g = function (kind, k, r, c) { return G[kind](F[k][0], F[k][1], r, c); };
    var O = { nina: g('person', 'nina'), app: g('app', 'app'), idx: meta ? g('form', F.meta ? 'meta' : 'idx') : g('table', 'idx', 5, 3), emb: g(db ? 'vdb' : 'embedder', db && F.db ? 'db' : 'emb'), docs: g('docs', 'docs') };
    var N = { nina: 'Nina', app: ingest ? 'Ingest' : 'Help bot', idx: meta ? 'meta.json' : 'Index', emb: db ? (at(1) ? 'No database yet' : 'Database') : other ? 'Other model' : 'Embedding model', docs: '7 help pages' };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('na', 'nina', 'app', 'both') + link('ai', 'app', 'idx', s === 1 ? 'end' : 'both') + link('ae', 'app', 'emb', 'both') + link('da', 'docs', 'app', 'end');
    var X = O.idx, row = function (t, m) { return { label: t, mark: m }; }, hl = s === 3 ? (at(3) ? [1] : at(2) ? [0, 1, 2, 3] : null) : null;
    var ents = D.Person({ x: O.nina.x, y: O.nina.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: 'right', highlight: hi.nina }) +
      (meta ? D.Form({ x: X.x, y: X.y, mat: 'purple', rows: [row('model', at(2) ? 'ok' : ''), row('size'), row('prefix')], highlight: hi.idx }) :
        D.Table({ x: X.x, y: X.y, rows: 5, cols: 3, header: false, hl: hl, dim: none, highlight: hi.idx, enter: s === 1 && now(2) })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Docs({ x: O.docs.x, y: O.docs.y, count: 7, highlight: hi.docs }) +
      (db ? D.VectorDB({ x: O.emb.x, y: O.emb.y, dim: true, highlight: hi.emb }) : D.Embedder({ x: O.emb.x, y: O.emb.y, mat: other ? 'orange' : null, highlight: hi.emb }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], edge = phone ? 174 : 204;
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object, and it ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(w - edge, Math.min(edge - w, O[k].x)), y: G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Can you waive my late fee?', 'ask', 0);
      if (at(1)) over += note('docs', 'one has the answer', 'sand', 1);
      if (at(2)) over += note('idx', 'no index yet', 'danger', 2);
      if (now(0)) go('na', 'q', 'req');
    }
    if (s === 1) {
      over += note('docs', '27 chunks', 'violet', 0);
      if (at(1)) over += note('emb', '768 numbers each', 'violet', 1);
      if (at(2)) over += note('idx', 'saved one time', 'mint', 2);
      if (now(0)) for (var i = 0; i < 3; i++) go('da', 'd' + i, 'msg', { delay: i * 450 });
      if (now(1)) { go('ae', 't', 'msg'); go('ae', 'v', 'mine', { back: true, delay: 1000 }); }
      if (now(2)) for (var j = 0; j < 3; j++) go('ai', 'w' + j, 'mine', { delay: j * 450 });
    }
    if (s === 2) {
      over += note('idx', 'names the model', 'violet', 0);
      if (now(1)) over += note('emb', 'no error, only noise', 'danger', 1);
      if (at(2)) over += note('emb', 'the same one', 'mint', 2);
      if (now(0)) go('ai', 'w', 'msg');
      if (now(1)) go('ae', 'x', 'poison', { back: true });
      if (now(2)) { go('ai', 'r', 'msg', { back: true }); go('ae', 'q', 'req', { delay: 1000 }); }
    }
    if (s === 3) {
      over += say(F.ask, 'Can you waive my late fee?', 'ask', 0);
      if (now(1)) over += note('idx', '27 scores', 'violet', 1);
      if (now(2)) over += note('idx', 'the best 4', 'violet', 2);
      if (at(2)) over += note('app', 'drops low scores', 'sand', 2);
      if (at(3)) over += note('idx', 'courtesy waiver', 'mint', 3);
      if (now(0)) { go('na', 'q', 'req'); go('ae', 'q2', 'req', { delay: 1000 }); go('ae', 'v', 'mine', { back: true, delay: 2000 }); }
      if (now(1)) go('ai', 'v', 'mine');
      if (now(2)) for (var m = 0; m < 4; m++) go('ai', 'h' + m, 'back', { back: true, delay: m * 300 });
    }
    if (s === 4) {
      if (b < 2) over += note('idx', 'about 83 KB', 'mint', 0);
      if (at(2)) over += note('docs', 'one page changed', 'violet', 2);
      if (now(2)) over += note('idx', 'has the old text', 'danger', 2);
      if (at(3)) over += note('idx', 'new again', 'mint', 3);
      if (now(0)) { go('ai', 'q', 'req'); go('ai', 'r', 'back', { back: true, delay: 1000 }); }
      if (now(3)) { go('da', 'd', 'msg'); go('ai', 'w', 'mine', { delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Nina asks the help bot about a late fee. Seven help pages are in a folder, and the bot has no index yet.', 'Ingest cuts the pages into 27 chunks. The embedding model makes 768 numbers for each one, and ingest saves them as the index.',
        'The file meta.json names the model of the index. The search takes the model from this file, because the scores of another model are noise.', 'The bot compares the question of Nina with all 27 rows. It keeps the best four, and the courtesy waiver is one of them.',
        'The index is about 83 KB, so no database is necessary. After an edit of a page, ingest runs again.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d6', title: 'Build: first RAG bot, part 1', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['text', '#efb041', 1], ['numbers', '#b79ce6'], ['best chunks', '#9fd28f'], ['wrong model', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.242, "beats": [{"t": 0.5, "d": 3.172, "text": "Nina asks the help bot: can you waive my late fee?"}, {"t": 4.422, "d": 3.686, "text": "Seven short help pages are in a folder, and one of them has the answer."}, {"t": 8.857, "d": 3.084, "text": "But the bot has no index yet, so it cannot search the pages."}], "rule": ["tip", "Tip", "Look at the pages before you index them. The index is only as good as the folder."]}, {"dur": 18.046, "beats": [{"t": 0.5, "d": 5.651, "text": "A job called ingest cuts the pages at their headings, into 27 chunks."}, {"t": 6.901, "d": 4.676, "text": "An embedding model turns each chunk into a row of 768 numbers."}, {"t": 12.327, "d": 4.419, "text": "Ingest saves all the rows one time, before Nina asks."}], "rule": ["insight", "Key idea", "Rows and texts are in the same order, so a score finds its text."]}, {"dur": 16.066, "beats": [{"t": 0.5, "d": 3.967, "text": "Next to the rows, ingest saves a small file with the name of the model."}, {"t": 5.217, "d": 4.806, "text": "If a different model reads the question, no error comes, but the scores are noise."}, {"t": 10.773, "d": 3.993, "text": "So the search takes the model from this file, and the scores are true."}], "rule": ["next", "Rule", "Read the model from the index, never from the environment."]}, {"dur": 19.633, "beats": [{"t": 0.5, "d": 4.769, "text": "Now Nina asks again, and the same model turns her question into numbers."}, {"t": 6.019, "d": 4.32, "text": "The bot compares them with all 27 rows, and each row gets a score."}, {"t": 11.089, "d": 3.85, "text": "It keeps the best four, and it drops each one below the minimum score."}, {"t": 15.688, "d": 2.645, "text": "The chunk about the courtesy waiver is one of them."}], "rule": ["warn", "Watch for", "The first minimum score is only a guess. Tune it with your own questions."]}, {"dur": 19.175, "beats": [{"t": 0.5, "d": 4.658, "text": "All the rows are about 83 KB, and one search takes microseconds."}, {"t": 5.908, "d": 3.263, "text": "A database has nothing to speed up here, so it can wait."}, {"t": 9.921, "d": 4.279, "text": "But the index is a copy, and after an edit it still has the old text."}, {"t": 14.95, "d": 2.925, "text": "So run ingest again after every edit of a page."}], "rule": ["next", "Rule", "Run ingest again after every edit of a page."]}]} };
  window.LESSON_STAGE = keep;
})();
