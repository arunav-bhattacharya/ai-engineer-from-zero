/* w05d3 · Embedding models: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w05d3.tour.json). Sam (his question) and the chunks both go into one embedding model, and the model gives vectors.
   Sam -(U)-> model <-(V)- Chunks; model -(U)-> one large place that changes: the meaning map (steps 1, 2, 5), his Mac, coins and an
   hourglass (step 3), Postgres (step 4), private data, a test table and the config (step 6). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var Q = '#f3b47f', C = '#b3d79f', BAD = '#e58f86', V = '#b79ce6';
  // place: the middle of the object that changes. at: a free place next to the object that the note or bubble explains
  var FORM = {
    wide: { viewBox: [-266, -176, 492, 332], map: 50,
      O: { you: G.person(-202, -92), docs: G.docs(-202, 48), emb: G.embedder(-62, -22) }, place: [106, 62],
      at: { ask: [-104, -146, 210, 'bl'] } },
    phone: { viewBox: [-180, -204, 360, 330], map: 42,
      O: { you: G.person(84, -113), docs: G.docs(-126, -85), emb: G.embedder(-49, -46.5) }, place: [84, 20],
      at: { ask: [-20, -176, 200, 'br'] } }
  };
  var STEPS = ['Two models do not mix', 'A label before each text', 'Run it, or rent it', 'The size of a vector', 'Cut, then normalize', 'Pick it, then pin it']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3, 3];
  var HOT = [[['qe'], ['qe', 'em'], ['qe'], ['em']], [['de', 'em'], ['qe', 'em'], ['qe', 'em']], [['em'], ['em'], ['de']], [['em'], ['em'], ['em']], [['em'], [], ['em']], [['de'], ['em'], ['em']]];
  var HI = [[['you'], ['emb'], ['emb'], []], [['docs'], ['you'], ['you']], [['place'], ['place'], ['place']], [['place'], ['emb'], ['place']], [[], [], []], [['docs'], ['place'], ['place']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, X = F.place[0], Y = F.place[1], hi = {};
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var other = s === 0 && at(2), map = s === 0 || s === 1 || s === 4;
    // the object at the changing place: its outline, its drawing and its name
    var obj = map ? [G.meaningMap(X, Y, F.map), null, ''] : s === 2 ? [[G.app(X, Y), 'App', 'His Mac'], [G.coins(X, Y, [1]), 'Coins', 'Price'], [G.hourglass(X, Y), 'Hourglass', 'Time']][b]
      : s === 3 ? [G.vdb(X, Y), 'VectorDB', 'Postgres'] : [[G.vault(X, Y), 'Vault', 'Private data'], [G.table(X, Y, 5, 3), 'Table', 'His own questions'], [G.form(X, Y), 'Form', 'One config']][b];
    // the free place over the object (a phone also has it over Sam and the chunks)
    var LIFT = { App: 42, Coins: 42, Hourglass: 40, VectorDB: 42, Vault: 44, Table: 52, Form: 42 };
    var o = obj[0], top = [X, Y - (LIFT[obj[1]] || 84)], opt = { x: o.x, y: o.y, highlight: hi.place, enter: s === 2 || s === 5 };
    if (obj[1] === 'Coins') opt.stacks = [1];
    if (obj[1] === 'Table') { opt.rows = 5; opt.cols = 3; opt.status = ['ok', 'ok', 'bad', 'ok', 'ok']; }
    if (obj[1] === 'Form') { opt.title = 'config'; opt.rows = [{ label: 'model', mark: 'ok' }, { label: 'labels', mark: 'ok' }]; }
    var L = { qe: D.Connect(O.you, O.emb, { id: 'qe', variant: v('qe') }), de: D.Connect(O.docs, O.emb, { id: 'de', variant: v('de') }), em: D.Connect(O.emb, o, { id: 'em', variant: v('em') }) };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    // pins of the map: [u, v, colour, text, dx, dy]; the text is a pill, as large as the other labels
    var k = F.map / 50, pins = [], arrows = [], tags = '';
    var pin = function (u, w, color, text, tone, dx, dy, dim) {
      pins.push({ u: u * k, v: w * k, color: color, hi: !dim, dim: dim }); arrows.push(pins.length - 1);
      if (text) tags += P({ x: X + (u + w) * k + (dx || 0), y: Y + (u - w) / 2 * k - 31 + (dy || 0), text: text, tone: tone });
    };
    if (s < 2) {
      pin(-36, 4, C, 'right chunk', 'plain', phone ? -24 : -30, 0);
      if (now(1)) pin(-28, 24, Q, 'question', 'mint', 38, 0);
      if (at(s ? 2 : 3)) pin(30, 32, BAD, 'question', 'danger', 4, -9);
    }
    if (s === 4) {
      if (b) pin(4, 42, V, '', '', 0, 0, true);
      if (b === 1) pin(2, 22, BAD, 'cut: length below 1', 'danger', 10, -14); else pin(4, 42, b ? C : V, b ? 'length 1 again' : 'length 1', b ? 'mint' : 'plain', phone ? -6 : 8, -7);
    }

    var ents = D.Person({ x: O.you.x, y: O.you.y, role: 'customer', hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', beard: true, face: 'right', highlight: hi.you }) +
      D.Docs({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) +
      D.Embedder({ x: O.emb.x, y: O.emb.y, mat: other ? 'orange' : s === 2 && b === 1 ? 'blue' : null, highlight: hi.emb }) +
      (map ? D.MeaningMap({ x: X, y: Y, s: F.map, points: pins, arrows: arrows }) : D[obj[1]](opt));
    var nm = function (q, text, on) { return P({ x: q.x, y: G.under(q), text: text, tone: on ? 'mint' : 'plain' }); };
    var over = nm(O.you, 'Sam', hi.you) + nm(O.docs, 'Chunks', hi.docs) + (other ? P({ x: O.emb.x, y: G.under(O.emb), text: 'Another model', tone: 'danger' }) : nm(O.emb, s === 2 && b === 1 ? 'Rented model' : 'Embedding model', hi.emb)) +
      (map ? P({ x: X, y: Y + F.map + 22, text: 'Meaning map', tone: 'plain' }) : nm(o, obj[2], hi.place)) + tags;
    var pk = '', anims = [];
    var note = function (w, text, tone, q) { return '<g class="' + (now(q) ? 'ido-enter' : '') + '">' + P({ x: w[0], y: w[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, a) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, a || {})]); };
    var tag = function (q, up) { return [q.x, phone ? q.y - up : G.under(q) + 23]; };
    if (s === 0) {
      over += S({ x: T.ask[0], y: T.ask[1], text: 'Can I skip the late fee?', tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: now(0) });
      if (at(3)) over += note([O.emb.x, G.under(O.emb) + 23], 'no error', 'danger', 3);
      if (now(0) || now(2)) go('qe', 'q', 'req');
      if (now(1)) { go('qe', 'q', 'req', { duration: 900 }); go('em', 'w', 'mine', { duration: 900, delay: 900 }); }
      if (now(3)) go('em', 'w', 'poison');
    }
    if (s === 1) {
      over += note(tag(O.docs, 26), 'search_document:', 'violet', 0);
      if (at(1)) over += b === 1 ? note(tag(O.you, 50), 'search_query:', 'violet', 1) : note(tag(O.you, 50), 'no label', 'danger', 2);
      go(b ? 'qe' : 'de', 'q', b ? 'req' : 'msg', { duration: 900 }); go('em', 'w', b === 2 ? 'poison' : 'mine', { duration: 900, delay: 900 });
    }
    if (s === 2) {
      over += note(top, ['a call on his Mac is free', '10,000 pages: about $0.16', 'embed every chunk again'][b], ['mint', 'sand', 'danger'][b], b);
      go(b === 2 ? 'de' : 'em', 'w', 'msg');
    }
    if (s === 3) {
      over += note(top, ['768 numbers: 3,080 bytes', 'index limit: 2,000 numbers', 'halfvec: up to 4,000 numbers'][b], ['sand', 'violet', 'mint'][b], b);
      if (b === 1) over += note([O.emb.x, G.under(O.emb) + 23], '3,072 numbers', 'danger', 1);
      if (b === 2) over += note([O.emb.x, G.under(O.emb) + 23], 'fewer numbers', 'mint', 2);
      go('em', 'w', b === 1 ? 'poison' : 'mine');
    }
    if (s === 4) {
      if (b !== 1) go('em', 'w', 'mine');
    }
    if (s === 5) {
      over += note(top, ['only local, or approved', 'right chunk in the top 5?', 'for questions and chunks'][b], ['violet', 'sand', 'mint'][b], b);
      go(b ? 'em' : 'de', 'w', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. The question of Sam and the chunks go into an embedding model, which gives one vector for each text. ' +
        ['With another model, the question lands far from the right chunk.', 'Without its label, the question drifts away from its chunk.', 'The model can run on his Mac, or Sam can rent it.', 'Postgres stores the vectors, and its index has a limit.', 'A cut vector is shorter than 1, and a second normalize step repairs it.', 'Sam checks his data, tests two or three models, and writes the choice in one config.'][s] };
  }
  window.LESSON_STAGE = { id: 'w05d3', title: 'Embedding models', level: 'Beginner',
    legend: [['question', Q], ['chunk', C], ['vector', V], ['wrong place', BAD]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
