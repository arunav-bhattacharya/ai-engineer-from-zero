/* w02d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d4 · Embeddings: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w02d4.tour.json). Step 1: Emma -(U)-> Help search -(V)-> Help pages. Steps 2 to 6: Emma -(U)-> Embedding model,
   Texts -(V)-> Embedding model -(V)-> Map of meaning (a MeaningMap tile). Step 6: the database (Postgres) stands in the place of the map.
   Step 8: Emma -> two searches (by words, by meaning) -> Help pages. A point (u, v) of the map sits right by u + v and down by
   (u - v) / 2. The angles in step 4 are the worked example of the page (0.991, 0.218). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // first: the places of step 1. src: on a phone, Emma and the texts share one place, because a step needs only one of them.
  var FORM = {
    wide: { viewBox: [-324, -158, 492, 360], size: 74, cust: [-280, -16], docs: [-268, 110], emb: [-148, 50], map: [4, -26], ask: [-210, -114, 200, 'bl'],
      first: { cust: [-250, -34], emb: [-78, 52], docs: [94, -34], ask: [-190, -130, 200, 'bl'] },
      two: { cust: [-250, 0], word: [-78, -86], emb: [-78, 86], docs: [94, 0], ask: [-228, -104, 140, 'bl'] },
      db: { cust: [-240, -16], docs: [-228, 110], emb: [-108, 50], map: [44, -26], ask: [-172, -114, 200, 'bl'] } },
    phone: { viewBox: [-180, -200, 360, 400], size: 58, cust: [32, -106], docs: [32, -106], emb: [-120, -30], map: [44, 52], ask: [-78, -152, 124, 'br'],
      first: { cust: [-92, -86], emb: [84, 2], docs: [-80, 84], ask: [-2, -152, 210, 'bl'] },
      two: { cust: [0, -56], word: [-112, 0], emb: [112, 0], docs: [0, 56], ask: [-98, -128, 128, 'br'] },
      db: { cust: [68, -106], docs: [68, -106], emb: [-84, -30], map: [80, 52], ask: [-42, -152, 124, 'br'] } }
  };
  var STEPS = ['Other words, no result', 'A place for each text', 'The nearest text wins', 'The angle is the score', 'Pairs decide the places', 'Emma repairs the search', 'Near is only a hint', 'When to use embeddings']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ce'], [], ['ce', 'ed']], [['de'], ['em'], ['de', 'em']], [['ce'], ['em'], []], [[], [], []], [['de'], ['em'], []], [[], ['de', 'em'], ['ce', 'em']], [[], [], []], [['cw', 'wd'], ['ce', 'ed'], ['cw', 'wd', 'ce', 'ed']]];
  var HI = [[['cust'], ['docs'], ['emb']], [['emb'], ['map'], ['docs']], [['emb'], ['map'], ['map']], [['map'], ['map'], ['map']], [['docs'], ['map'], ['map']], [['map'], ['emb', 'map'], ['map']], [['map'], ['map'], ['map']], [['word'], ['emb'], ['word', 'emb']]];
  var OR = '#f3b47f', BL = '#a9c5e8', GR = '#9fd28f', VI = '#cbbae6';
  // the texts on the map, for a tile with the half size 80
  var Q = { u: 54, v: 41, color: OR }, A = { u: 38, v: 22, color: VI }, B = { u: -28, v: 55, color: BL }, C = { u: 30, v: -52, color: GR };
  var MORE = [{ u: -44, v: 46, color: BL }, { u: 14, v: -60, color: GR }];
  function pin(p, label, o) { return Object.assign({}, p, label ? { name: label, hi: true } : {}, o || {}); }

  function mapAt(s, b, phone) {
    var pages = [A, B, C].concat(MORE);
    if (s === 1) return b === 0 ? { points: [] } : b === 1 ? { points: [pin(A, 'payment declined')] } : { points: [pin(A, 'payment declined'), pin(B, 'passwords'), pin(C, 'recipes', { below: 1 })].concat(MORE) };
    if (s === 2) return b === 0 ? { points: pages } : b === 1 ? { points: [pin(Q, 'the question')].concat(pages) } : { points: [pin(Q, 'the question'), pin(A, 'payment declined', { below: 1 })].concat(pages.slice(1)) };
    if (s === 3) return b === 0 ? { points: [pin(Q, 'the question'), A, B], arrows: [0, 1, 2] } : b === 1 ? { points: [pin(Q, 'the question'), pin(A, 'payment declined', { below: 1 }), B], arrows: [0, 1], angle: [0, 1] } :
      { points: [pin(Q, 'the question'), A, pin(B, 'passwords')], arrows: [0, 2], angle: [0, 2] };
    if (s === 4) {
      var q = b === 0 ? { u: -20, v: 54, color: OR } : { u: 54, v: 41, color: OR }, a = b === 0 ? { u: 40, v: -30, color: OR, below: 1 } : { u: 38, v: 22, color: OR };
      return { points: [pin(q, 'a question'), pin(a, 'its answer', b ? { below: 1 } : null)].concat(b === 0 ? [{ u: 36, v: 30, color: GR }] : b === 1 ? [C] : [B, C].concat(MORE)) };
    }
    return b === 0 ? { points: [pin({ u: 44, v: 40, color: OR }, 'went through'), pin({ u: 52, v: 32, color: OR }, 'did not go through', { below: 1 })] } :
      { points: [{ u: 44, v: 40, color: OR }, { u: 52, v: 32, color: OR }, pin({ u: 4, v: -46, color: BL }, 'pay my bill'), pin({ u: 36, v: -36, color: BL }, 'settle my balance', { below: 1 })] };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], db = s === 5, two = s === 7, H = s === 0 ? F.first : two ? F.two : db ? F.db : F, z = F.size, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var texts = s === 1 || s === 4, O = { emb: s === 0 ? G.app(H.emb[0], H.emb[1]) : G.embedder(H.emb[0], H.emb[1]) };
    if (!phone || s === 0 || two || !(texts || db && b < 2)) O.cust = G.person(H.cust[0], H.cust[1]);
    if (!phone || s === 0 || two || texts || db && b < 2) O.docs = G.docs(H.docs[0], H.docs[1]);
    if (two) O.word = G.app(H.word[0], H.word[1]); else if (db) O.map = G.vdb(H.map[0], H.map[1]); else if (s > 0) O.map = G.meaningMap(H.map[0], H.map[1], z);
    var N = { cust: 'Emma', docs: s === 4 ? 'Pairs of texts' : 'Help pages', emb: s === 0 ? 'Help search' : 'Embedding model', map: db ? 'Postgres' : 'Map of meaning', word: 'Search by words' };
    if (two) N.emb = 'Search by meaning';
    var link = function (id, a, y, o) { var A = O[a], Y = y === 'back' ? { x: O.emb.x, y: O.emb.y, a: 120, t: 28 } : O[y]; return A && Y ? D.Connect(A, Y, Object.assign({ id: id, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = two ? link('cw', 'cust', 'word') + link('ce', 'cust', 'emb') + link('wd', 'word', 'docs') + link('ed', 'emb', 'docs') : link('ce', 'cust', s === 0 || phone ? 'emb' : 'back', s === 0 ? { heads: 'both' } : null) + (s === 0 ? link('ed', 'emb', 'docs', { heads: 'both' }) : link('de', 'docs', 'emb')) + link('em', 'emb', 'map');
    var m = s > 0 && !db && !two ? mapAt(s, b, phone) : null, k = z / 80;
    if (m) m.points = m.points.map(function (p) { return Object.assign({}, p, { u: p.u * k, v: p.v * k }); });
    var ents = (O.word ? D.App({ x: O.word.x, y: O.word.y, mat: 'slab', highlight: hi.word }) : '') + (db ? D.Cylinder({ x: O.map.x, y: O.map.y, mat: 'purple', icon: 'database', highlight: hi.map }) : O.map ? D.MeaningMap({ x: O.map.x, y: O.map.y, s: z, points: m.points, arrows: m.arrows, angle: m.angle, highlight: hi.map }) : '') +
      (O.cust ? D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7F9158', skin: 'light', face: phone && s > 0 ? 'left' : 'right', highlight: hi.cust }) : '') +
      (s === 0 ? D.App({ x: O.emb.x, y: O.emb.y, highlight: hi.emb }) : D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: hi.emb })) +
      (O.docs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 3, highlight: hi.docs }) : '');
    var under = function (i) { return G.under(O[i]) + (i === 'docs' ? 5 : 0); };
    var over = Object.keys(O).map(function (i) { return P({ x: O[i].x, y: under(i), text: N[i], tone: hi[i] ? 'mint' : 'plain' }); }).join('');
    // the names of the texts on the map: a white tag of the map, over the head of the pin or under its foot (below)
    if (m) m.points.forEach(function (p) {
      if (!p.name) return;
      var LS = (D.labelScale || 1) * (D.labelBase || 1), w = D.measure(p.name) * 11.5 * LS / 10.5 + 12, h = 17 * LS, x = O.map.x + p.u + p.v, y = O.map.y + (p.u - p.v) / 2 + (p.below ? 13 : -33);
      var tag = '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="5" fill="#fff" stroke="#8F9CB4" stroke-width=".9"/>';
      over += P({ x: x, y: y, text: p.name, bare: true, tone: 'violet' }).replace('<text', tag + '<text');
    });
    var pk = '', anims = [];
    var say = function (text, tone, from) { var w = H.ask; return S({ x: w[0], y: w[1], text: text, tone: tone, tail: w[3], max: w[2], hold: phone, enter: now(from) }); };
    var note = function (i, text, tone, from) { return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: O[i].x, y: under(i) + 23, text: text, tone: tone }) + '</g>'; };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1100 }, o || {})]); };
    if (s === 0) {
      over += say('My card got rejected in a shop.', 'ask', 0);
      if (at(1)) over += note('docs', 'payment declined', 'violet', 1);
      if (at(2)) over += note('emb', '0 pages found', 'danger', 2);
      if (now(0)) go('ce', 'q', 'req');
      if (now(2)) { go('ed', 'q', 'req'); go('ce', 'a', 'poison', { back: true, delay: 1100 }); }
    }
    if (s === 1) {
      over += note('emb', '768 numbers', 'violet', 0);
      if (at(2)) over += note('map', 'saved, one time', 'mint', 2);
      if (now(0)) go('de', 'd', 'write');
      if (now(1)) go('em', 'v', 'mine');
      if (now(2)) { go('de', 'd', 'write'); go('em', 'v', 'mine', { delay: 1100 }); }
    }
    if (s === 2) {
      over += say('My card got rejected in a shop.', 'ask', 0);
      if (at(2)) over += note('map', 'nearest page: score 0.65', 'mint', 2);
      if (now(0)) go('ce', 'q', 'req');
      if (now(1)) go('em', 'v', 'mine');
    }
    if (s === 3) over += note('map', ['one arrow for each text', 'small angle: near 1', 'wide angle: near 0'][b], ['sand', 'mint', 'danger'][b], b);
    if (s === 4) {
      over += note('map', ['one pair, still far apart', 'the pair moves closer', 'same use, same corner'][b], ['sand', 'violet', 'mint'][b], b);
      if (now(0)) go('de', 'd', 'write');
      if (now(1)) go('em', 'v', 'mine');
    }
    if (db) {
      over += note('map', ['one new column', '768 numbers for each page', 'payment declined: first'][b], ['violet', 'violet', 'mint'][b], b);
      if (now(1)) { go('de', 'd', 'write'); go('em', 'v', 'mine', { delay: 1100 }); }
      if (now(2)) { over += say('My card got rejected in a shop.', 'ask', 2); go('ce', 'q', 'req'); go('em', 'v', 'mine', { delay: 1100 }); }
    }
    if (two) {
      over += say(['Payment 118-204', 'My card got rejected.', 'Payment 118-204, rejected'][b], 'ask', b) + note('word', 'exact codes', b === 1 ? 'sand' : 'mint', 0);
      if (at(1)) over += note('emb', 'own words', 'mint', 1);
      if (b !== 1) { go('cw', 'q', 'req'); go('wd', 'q2', 'req', { delay: 1100 }); }
      if (b > 0) { go('ce', 'p', 'req'); go('ed', 'p2', 'req', { delay: 1100 }); }
    }
    if (s === 6) over += note('map', ['opposite, but score 0.98', 'the same, but only 0.76', 'test your own pairs'][b], ['danger', 'danger', 'mint'][b], b);
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Emma types her question into the help search. The help page has other words, so the search finds nothing.', 'An embedding model turns each help page into numbers, and the numbers are a place on a map of meaning.',
        'The question of Emma gets a place on the same map, next to the page payment declined.', 'Arrows go from the middle of the map to the texts. A small angle gives a score near 1, a wide angle a score near 0.',
        'Pairs of texts train the model. The two texts of a pair move closer on the map.', 'A script gives the help pages to the embedding model, and Postgres saves the numbers. The query of Emma then puts the nearest page first.', 'Two texts with opposite meanings stand almost together, and two texts with the same meaning stand further apart.', 'Two searches lead to the help pages. The search by words finds exact codes, and the search by meaning finds pages for own words.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d4', title: 'Embeddings', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['help page', '#efb041', 1], ['numbers', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.456, "beats": [{"t": 0.5, "d": 3.918, "text": "Emma, a developer, types the words of a customer into the help search of her app."}, {"t": 5.168, "d": 4.555, "text": "The right page exists, but its title uses other words: payment declined."}, {"t": 10.473, "d": 2.684, "text": "The search compares only words, so it finds nothing."}], "rule": ["warn", "The trap", "Keyword search works in every demo that uses the right words."]}, {"dur": 14.688, "beats": [{"t": 0.5, "d": 3.88, "text": "An embedding model can read a text and turn it into a list of numbers."}, {"t": 5.13, "d": 3.203, "text": "This list is the place of the text on a map of meaning."}, {"t": 9.084, "d": 4.304, "text": "Emma does this one time for each help page, and saves the places."}], "rule": ["insight", "Key idea", "The same text and the same model give the same numbers. Compute them once and store them."]}, {"dur": 13.661, "beats": [{"t": 0.5, "d": 3.582, "text": "Now Emma asks again, and the same model reads the question."}, {"t": 4.832, "d": 3.91, "text": "768 numbers come out, and they put a new pin on the map."}, {"t": 9.493, "d": 2.868, "text": "The search returns the page with the nearest pin."}], "rule": ["insight", "Key idea", "Each search by meaning asks one thing: which stored text is closest?"]}, {"dur": 15.684, "beats": [{"t": 0.5, "d": 2.893, "text": "Each pin gets an arrow from the middle of the map."}, {"t": 4.143, "d": 4.805, "text": "The arrow to payment declined points almost the same way, so its score is near one."}, {"t": 9.698, "d": 4.686, "text": "The arrow to the password page points another way, so its score is low."}], "rule": ["next", "Rule", "A score of 1 means the same direction. A score near 0 means unrelated."]}, {"dur": 16.917, "beats": [{"t": 0.5, "d": 4.054, "text": "The model learned these places from pairs, such as a question and its answer."}, {"t": 5.304, "d": 5.035, "text": "In the training, the two pins of a pair move together, and other pins move away."}, {"t": 11.089, "d": 4.527, "text": "At the end, bills are in one corner, and recipes are in another one."}], "rule": ["insight", "Key idea", "Similar means used in similar ways. It does not mean the same."]}, {"dur": 14.896, "beats": [{"t": 0.5, "d": 3.445, "text": "Emma adds one column for the numbers to the table of the help pages."}, {"t": 4.695, "d": 3.35, "text": "A script sends each page through the model and into this column."}, {"t": 8.796, "d": 4.8, "text": "At each search, the question takes the same way, and the nearest page comes back first."}], "rule": ["tip", "Key idea", "One column, one script, one query, one test."]}, {"dur": 14.764, "beats": [{"t": 0.5, "d": 4.467, "text": "Went through, and did not go through: these two pins stand almost together."}, {"t": 5.717, "d": 2.635, "text": "Two ways to say that you pay a bill stand further apart."}, {"t": 9.102, "d": 4.361, "text": "So a high score is a hint, and Emma tests the search with real questions."}], "rule": ["warn", "Watch out", "Rank by score first. Then test any limit on your own pairs."]}, {"dur": 12.833, "beats": [{"t": 0.5, "d": 2.792, "text": "An exact code goes to the search by words."}, {"t": 4.042, "d": 3.737, "text": "A question in own words goes to the search by meaning."}, {"t": 8.53, "d": 3.003, "text": "With both in one text, the two searches run together."}], "rule": ["next", "Rule", "Use one model for the pages and the questions. If you change it, embed everything again."]}]} };
  window.LESSON_STAGE = keep;
})();
