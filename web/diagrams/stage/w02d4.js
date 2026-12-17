/* w02d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d4 · Embeddings: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The customer -(U, 7)-> the embedding model <-(V, 6)- the help pages, then the embedding model -(V, 13)-> the map of
   meaning (a MeaningMap tile, half size 80).
   On the map, a point at local (u, v) sits right by u + v and down by (u - v) / 2: payments to the right,
   passwords at the back, recipes at the front, refunds on the left. Angles follow the worked example (A 0.991, B 0.218, C 0.012).
   Each step is a run of beats (content/w02d4.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { side: G.person(-280, -14), docs: G.docs(-266, 77), emb: G.embedder(-182, 35), map: G.meaningMap(0, -56, 80) };
  // the map is the centrepiece, at the stage centre. Notes go in a mirrored 2 x 2 grid beside it (x -280 and 280,
  // rows -86 and -54): the left column first, then the right one. The two bubbles mirror each other above the grid.
  var CELL = [{ x: -280, y: -86 }, { x: -280, y: -54 }, { x: 280, y: -86 }, { x: 280, y: -54 }];
  var CUST_SAY = { x: -280, y: -132 }, BOT_SAY = { x: 280, y: -132 };
  var STEPS = [
    { t: 'Text becomes an arrow', short: 'The map', sec: 0 },
    { t: 'Similar meanings land close', short: 'Cosine', sec: 1 },
    { t: 'Cosine scores the angle', short: 'Search', sec: 3 },
    { t: 'Search returns the closest', short: 'Traps', sec: 4 },
    { t: 'Where the scores fool you', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var OR = '#f3b47f', BL = '#a9c5e8', GR = '#9fd28f', VI = '#cbbae6';
  // the points on the map: q is the question; A, B, C are the help pages of the worked example
  var Q0 = { u: 48, v: 40, color: OR, label: 'my card got rejected' };
  var A = { u: 54, v: 30, color: OR, label: 'payment declined', ty: 36 };
  var PAY = [{ u: 60, v: 40, color: OR }, { u: 40, v: 50, color: OR }];
  var B = { u: -28, v: 55, color: BL, label: 'reset your password' }, B2 = { u: -40, v: 48, color: BL };
  var C = { u: 41, v: -47, color: GR, label: 'banana bread' }, C2 = { u: 28, v: -56, color: GR };
  var lab = function (p, extra) { return Object.assign({}, p, extra || {}); };
  var bare = function (p) { return Object.assign({}, p, { label: '' }); };
  // the traps: near-identical spots for texts that mean the opposite
  var T1 = { u: 46, v: 38, color: OR, label: 'payment went through' }, T2 = { u: 52, v: 36, color: OR, label: 'payment did not go through', ty: 36 };
  var R1 = { u: -50, v: -20, color: VI, label: 'refund of $50' }, R2 = { u: -44, v: -26, color: VI, label: 'refund of $5,000', ty: 36 };

  // map state per step and beat: {points, arrows, angle}
  function mapAt(s, b) {
    var docs = [bare(A), PAY[0], PAY[1], bare(B), B2, bare(C), C2];
    if (s === 0) return b < 3 ? { points: b >= 2 ? [bare(Q0)] : [] } : { points: [lab(Q0, { hi: true })], arrows: [0] };
    if (s === 1) {
      if (b === 0) return { points: [bare(Q0)].concat(docs) };
      if (b === 1) return { points: [bare(Q0), lab(A, { ty: 0, tx: 20 }), PAY[0], PAY[1], lab(B), B2, lab(C), C2] };
      return { points: [lab(Q0, { hi: true }), lab(A, { hi: true }), PAY[0], PAY[1], bare(B), B2, bare(C), C2] };
    }
    if (s === 2) {
      // b0-b1: q against B, a wide angle; b2: every score; b3: q against A, the same direction
      if (b < 2) return { points: [lab(Q0, { label: 'q' }), bare(A), lab(B, { label: 'B' }), bare(C)], arrows: [0, 2], angle: [0, 2] };
      if (b === 2) return { points: [lab(Q0, { label: 'q' }), lab(A, { label: 'A: 0.991' }), lab(B, { label: 'B: 0.218' }), lab(C, { label: 'C: 0.012' })], arrows: [0, 1, 2, 3], angle: [0, 2] };
      return { points: [lab(Q0, { label: 'q' }), lab(A, { label: 'A: 0.991', hi: true }), lab(B, { label: 'B: 0.218' }), lab(C, { label: 'C: 0.012' })], arrows: [0, 1], angle: [0, 1] };
    }
    if (s === 3) {
      var all = [lab(A, { ty: 0, tx: 20 }), PAY[0], PAY[1], bare(B), B2, bare(C), C2];
      if (b === 0) return { points: all };
      if (b === 1) return { points: [lab(Q0)].concat([bare(A)], all.slice(1)) };
      return { points: [lab(Q0), lab(A, { hi: true })].concat(all.slice(1)), arrows: [0, 1], angle: [0, 1] };
    }
    var t = [bare(A), PAY[0], bare(B), B2, bare(C), C2];
    if (b === 0) return { points: t };
    if (b === 1) return { points: [lab(T1, { hi: true }), lab(T2, { hi: true })].concat(t) };
    return { points: [lab(T1), lab(T2), lab(R1, { hi: b === 2 }), lab(R2, { hi: b === 2 })].concat(t) };
  }
  var HOT = [[[], [], ['ce', 'em'], ['em']], [['de', 'em'], [], [], []], [[], [], [], []],
    [['de', 'em'], ['ce', 'em'], ['em'], []], [[], ['em'], ['em'], []]];
  var HI = [[['side', 'docs'], [], ['emb'], ['map']], [['docs'], ['map'], ['map'], []], [['map'], [], ['map'], []],
    [['docs'], ['side', 'emb'], ['map'], []], [['map'], [], [], []]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { ce: D.Connect(O.side, O.emb, { id: 'ce', variant: v('ce') }), de: D.Connect(O.docs, O.emb, { id: 'de', variant: v('de') }),
      em: D.Connect(O.emb, O.map, { id: 'em', variant: v('em') }) };
    var links = L.ce.svg + L.de.svg + L.em.svg;
    var m = mapAt(s, b);
    var ents = D.Docs({ x: O.docs.x, y: O.docs.y, count: 3, highlight: hi.docs }) +
      D.Person({ x: O.side.x, y: O.side.y, role: 'customer', face: 'right', highlight: hi.side }) +
      D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: hi.emb }) +
      D.MeaningMap({ x: O.map.x, y: O.map.y, s: 80, points: m.points, arrows: m.arrows, angle: m.angle, highlight: hi.map });
    var nm = function (o, text, k, dx, dy) { return P({ x: o.x + (dx || 0), y: G.under(o) + (dy || 0), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.side, 'Customer', 'side', 0, -6) + nm(O.docs, 'Help pages', 'docs') + nm(O.emb, 'Embedding model', 'emb', 16) +
      P({ x: O.map.x + 10, y: O.map.y + 102, text: 'Map of meaning (squashed to 2D)', tone: hi.map ? 'mint' : 'plain' });
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, from, k, o) { return S(Object.assign({ x: where.x, y: where.y, text: text, from: from, tail: 'bl', max: 240, enter: now(k) }, o || {})); };
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, 'my card got rejected', 'person', 0);
      over += pill(CELL[0], 'help page: payment declined', 'plain', 0);
      if (at(1)) over += pill(CELL[1], 'keyword search: 0 matches', 'danger', 1);
      if (at(2)) over += pill(CELL[2], '768 numbers: [0.12, -0.48, 0.03, ...]', 'violet', 2);
      if (at(3)) over += pill(CELL[3], 'similar meaning, similar direction', 'mint', 3);
      if (now(2)) { go('ce', 'm', 'msg', { duration: 1000 }); go('em', 'v', 'mine', { duration: 1100, delay: 1000 }); }
    }
    if (s === 1) {
      if (now(0)) { go('de', 'd', 'write', { duration: 1000 }); go('em', 'v', 'mine', { duration: 1100, delay: 1000 }); }
      over += pill(CELL[0], 'help pages: one vector each', 'plain', 0);
      if (at(1)) over += pill(CELL[1], 'payments · passwords · recipes', 'sand', 1);
      if (at(2)) over += pill(CELL[2], 'no shared words, still close', 'mint', 2);
      if (at(3)) over += pill(CELL[3], 'real vectors: 768 dimensions', 'violet', 3);
    }
    if (s === 2) {
      over += pill(CELL[0], 'the angle between two arrows', 'plain', 0);
      if (at(1)) over += pill(CELL[1], 'cosine = q · A / (|q| × |A|)', 'violet', 1);
      if (at(2)) over += pill(CELL[2], 'A 0.991 · B 0.218 · C 0.012', 'sand', 2);
      if (at(3)) over += pill(CELL[3], '1: same direction · 0: unrelated', 'mint', 3);
    }
    if (s === 3) {
      if (now(0)) { go('de', 'd', 'write', { duration: 1000 }); go('em', 'v', 'mine', { duration: 1100, delay: 1000 }); }
      if (now(1)) { go('ce', 'm', 'msg', { duration: 1000 }); go('em', 'v', 'mine', { duration: 1100, delay: 1000 }); }
      over += pill(CELL[0], 'embed the pages once, store them', 'plain', 0);
      if (at(1)) over += pill(CELL[1], 'embed each question, same model', 'plain', 1);
      if (at(1)) over += say(CUST_SAY, 'my card got rejected', 'person', 1);
      if (at(2)) over += say(BOT_SAY, 'Here is the help page: Payment declined.', 'bot', 2, { verdict: 'right', max: 200 });
      if (at(2)) over += pill(CELL[2], 'the closest page comes back', 'mint', 2);
      if (at(3)) over += pill(CELL[3], 'also: duplicates, topics, labels', 'sand', 3);
    }
    if (s === 4) {
      over += pill(CELL[0], 'good at topic and tone', 'mint', 0);
      if (at(1)) over += pill(CELL[1], 'negation: scores very close', 'danger', 1);
      if (at(2)) over += pill(CELL[2], 'exact amounts blur', 'danger', 2);
      if (at(3)) over += pill(CELL[3], 'a high score is a ranking hint', 'violet', 3);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric map of meaning. An embedding model turns a customer question and the help pages into arrows on a floor tile. Similar meanings point the same way, and the angle between two arrows gives their cosine similarity.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var kw = s === 0 && b < 1 ? ['Not tried yet', 'warn'] : s === 0 ? ['No: no shared words', 'bad'] : s === 4 ? ['No, and embeddings blur too', 'warn'] : ['No, but meaning can', 'good'];
    var how = s === 0 ? (b < 2 ? ['It cannot yet', 'warn'] : ['As arrows: 768 numbers', 'good'])
      : s === 1 ? ['By distance on the map', 'good'] : s === 2 ? ['By the angle: cosine', 'good']
      : s === 3 ? ['Closest vectors first', 'good'] : ['By angle, with blind spots', 'warn'];
    var trust = s < 2 ? ['Not scored yet', 'warn'] : s === 2 ? (b < 2 ? ['Scores come next', 'warn'] : ['A 0.991: a close match', 'good'])
      : s === 3 ? ['For ranking, yes', 'good'] : (b === 0 ? ['On topic, yes', 'good'] : b < 3 ? ['Not on negation or amounts', 'bad'] : ['As a hint: test it', 'warn']);
    return [['Can keyword search find it?', kw[0], kw[1]], ['How does code compare meaning?', how[0], how[1]], ['Can you trust the score?', trust[0], trust[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d4', title: 'Embeddings', level: 'Beginner',
    legend: [['question', '#efb041', 1], ['help page', '#5d5466', 1], ['vector', '#b79ce6'], ['payments', '#f3b47f'], ['passwords', '#a9c5e8']],
    viewBox: [-415, -170, 830, 345],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.322, "beats": [{"t": 0.5, "d": 5.199, "text": "A customer types: my card got rejected. Your help page says: payment declined."}, {"t": 6.449, "d": 3.94, "text": "The two share no words, so a keyword search finds nothing."}, {"t": 11.139, "d": 5.924, "text": "An embedding model turns each text into a fixed list of 768 numbers, called a vector."}, {"t": 17.813, "d": 5.209, "text": "Picture the vector as an arrow. Texts with similar meaning point in similar directions."}], "rule": ["insight", "Key idea", "Same text, same model, same vector: compute it once and store it."]}, {"dur": 26.826, "beats": [{"t": 0.5, "d": 4.471, "text": "Embed the help pages too. Each one gets its own spot on the map."}, {"t": 5.721, "d": 6.605, "text": "Payment texts cluster together. Password questions sit apart, and recipes sit far away."}, {"t": 13.076, "d": 5.139, "text": "So the rejected card lands right next to payment declined, with no shared words."}, {"t": 18.965, "d": 6.561, "text": "Real vectors have hundreds of dimensions. This map squashes them to two, but near and far still hold."}], "rule": ["tip", "Analogy", "GPS coordinates for meaning: similar use, same neighborhood."]}, {"dur": 29.732, "beats": [{"t": 0.5, "d": 3.103, "text": "To compare two vectors, measure the angle between them."}, {"t": 4.354, "d": 6.194, "text": "Cosine similarity is the dot product, divided by the two lengths. It keeps only the direction."}, {"t": 11.298, "d": 11.125, "text": "In the worked example, doc A scores 0.991. Doc B scores 0.218, and doc C 0.012."}, {"t": 23.172, "d": 5.259, "text": "A score of 1 means the same direction. Near 0 means unrelated."}], "rule": ["next", "Rule", "Compare scores only within one model. Rank first, then test any cut-off."]}, {"dur": 18.226, "beats": [{"t": 0.5, "d": 3.039, "text": "Embed the help pages once, and store the vectors."}, {"t": 4.289, "d": 2.491, "text": "Embed each new question with the same model."}, {"t": 7.53, "d": 5.038, "text": "Return the closest pages. This search by meaning is the heart of RAG."}, {"t": 13.318, "d": 3.608, "text": "The same math finds duplicate tickets and groups feedback by topic."}], "rule": ["insight", "Key idea", "Every use asks one question: which stored vectors are closest?"]}, {"dur": 22.273, "beats": [{"t": 0.5, "d": 5.242, "text": "Embeddings capture topic and tone well. They are weaker at logic and exact details."}, {"t": 6.492, "d": 4.474, "text": "Payment went through, and payment did not go through, land almost on top of each other."}, {"t": 11.716, "d": 4.841, "text": "A refund of $50 and a refund of $5,000 blur together too."}, {"t": 17.307, "d": 3.665, "text": "So treat a high score as a ranking hint, and test it on your own pairs."}], "rule": ["warn", "Watch out", "A high score is a ranking hint. Test it on your own pairs."]}]} };
  window.LESSON_STAGE = keep;
})();
