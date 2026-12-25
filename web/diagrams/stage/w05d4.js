/* w05d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d4 · Vector databases: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w05d4.tour.json). One chain: Peter <-(U)-> Market app <-(V)-> Postgres (Oracle in step 6) -(U)-> one large place that
   changes: the map of the offers with the question in its middle (exact search, the walk of the index, the miss), the table, the
   query plan, the vector pool. The lines on the map are the links and the steps of the index. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var ASK = '#f3b47f', OFFER = '#c3cfe3', FOUND = '#89c082', MISS = '#e58f86';
  var FORM = {
    wide: { viewBox: [-266, -146, 492, 284], map: 46,
      O: { you: G.person(-220, -34), app: G.app(-126, 13), db: G.vdb(-14, -43) }, place: [126, 27],
      at: { ask: [-150, -118, 220, 'bl'] } },
    phone: { viewBox: [-180, -210, 360, 376], map: 42,
      O: { you: G.person(-122, -136), app: G.app(-10, -80), db: G.vdb(116, -17) }, place: [-80, 81],
      at: { ask: [6, -186, 210, 'bl'] } }
  };
  var STEPS = ['Compare with all of them', 'Vectors in a normal table', 'Follow the neighbors', 'Fast, but it can miss', 'Prove that it is used', 'The same search in Oracle']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['ad', 'dm'], ['dm']], [['dm'], ['ad', 'dm'], ['ad', 'dm']], [['dm'], ['ad', 'dm'], ['dm']], [['dm'], ['dm'], ['dm']], [['dm'], ['dm'], ['dm']], [['ad'], ['dm'], ['dm']]];
  var HI = [[['you'], [], []], [['place'], ['place'], ['place']], [[], [], []], [[], [], []], [['db'], ['place'], ['place']], [['db'], ['place'], []]];
  // the offers on the map, [u, v]; the question is at [0, 0]. LINKS: the neighbors of the index. The walk goes 0, 1, 2 and stops; 3 is the best offer
  var OFFERS = [[34, 32], [36, 4], [24, -16], [-20, 8], [34, -34], [-4, -38], [-34, -30], [-38, 2], [-34, 36], [4, 38]];
  var LINKS = [[0, 1], [1, 2], [1, 4], [2, 4], [2, 5], [5, 6], [6, 7], [7, 3], [3, 8], [8, 9], [0, 9]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, X = F.place[0], Y = F.place[1], hi = {}, k = F.map / 50;
    HI[s][b].forEach(function (q) { hi[q] = true; });
    var at = function (q) { return b >= q; }, now = function (q) { return b === q; }, v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var map = s === 0 || s === 2 || s === 3 || s === 4 && b === 0 || s === 5 && b !== 1, table = s === 1, plan = s === 4 && at(1), pool = s === 5 && b === 1;
    var o = map ? G.meaningMap(X, Y, F.map) : table ? G.table(X, Y, 6, 5) : plan ? G.form(X, Y) : G.bucket(X, Y);
    var L = { ca: D.Connect(O.you, O.app, { id: 'ca', heads: 'both', variant: v('ca') }), ad: D.Connect(O.app, O.db, { id: 'ad', heads: 'both', variant: v('ad') }), dm: D.Connect(O.db, o, { id: 'dm', heads: 'both', variant: v('dm') }) };
    var links = Object.keys(L).map(function (q) { return L[q].svg; }).join('');

    // the map: which offers are compared (all of them, or only the walk), and what is found
    var all = s === 0 || s === 5 && b === 2, walk = s === 2 ? b : s === 3 || s === 4 ? 2 : s === 5 && b === 0 ? 2 : -1, wide40 = s === 3 && b === 1, filter = s === 3 && b === 2;
    var KEEP = [2, 7], pins = [{ u: 0, v: 0, color: ASK, hi: true }], arrows = [];
    OFFERS.forEach(function (p, i) {
      var seen = all ? s === 5 || at(1) : walk >= 1 && i < (walk === 1 ? 2 : 3) || wide40 && i !== 6 && i !== 4;
      var col = i === 3 && s === 3 && b === 0 ? MISS : i === 3 && (wide40 || s === 0 && at(1) || s === 5 && b === 2) || i === 2 && walk === 2 && !wide40 && !all ? FOUND : seen ? '#a9c5e8' : OFFER;
      pins.push({ u: p[0] * k, v: p[1] * k, color: col, hi: col === FOUND || col === MISS, dim: filter && KEEP.indexOf(i) < 0 });
      if (all && (s === 5 || at(1))) arrows.push(i + 1);
    });
    var pt = function (i) { var p = OFFERS[i]; return [X + (p[0] + p[1]) * k, Y + (p[0] - p[1]) / 2 * k]; };
    var line = function (i, j, step) {
      var a = pt(i), c = pt(j), d = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / d, uy = (c[1] - a[1]) / d, z = [c[0] - ux * 5, c[1] - uy * 5], f = function (q) { return q.toFixed(1); };
      if (!step) return '<path d="M' + a.map(f).join(' ') + 'L' + c.map(f).join(' ') + '" stroke="#8F9CB4" stroke-width="1.1" fill="none"/>';
      return '<path d="M' + a.map(f).join(' ') + 'L' + f(z[0] - ux * 5) + ' ' + f(z[1] - uy * 5) + '" stroke="#2B3A5C" stroke-width="2.4" fill="none"/><path d="M' + f(z[0]) + ' ' + f(z[1]) + 'L' + f(z[0] - ux * 8 - uy * 4.4) + ' ' + f(z[1] - uy * 8 + ux * 4.4) + 'L' + f(z[0] - ux * 8 + uy * 4.4) + ' ' + f(z[1] - uy * 8 - ux * 4.4) + 'Z" fill="#2B3A5C"/>';
    };
    var net = walk < 0 ? '' : LINKS.map(function (l) { return line(l[0], l[1]); }).join('') + (walk >= 1 ? line(0, 1, true) : '') + (walk >= 2 ? line(1, 2, true) : '') +
      (wide40 ? [[2, 5], [0, 9], [9, 8], [8, 3]].map(function (l) { return line(l[0], l[1], true); }).join('') : '');

    var place = map ? D.MeaningMap({ x: X, y: Y, s: F.map, points: [], arrows: [] }) + '<g class="ido-map">' + net + '</g>' + pinsOnly(D.MeaningMap({ x: X, y: Y, s: F.map, points: pins, arrows: arrows }))
      : table ? D.Table({ x: X, y: Y, rows: 6, cols: 5, hl: b === 1 ? [0, 1] : null, status: b === 2 ? ['ok', '', '', 'ok', '', ''] : null, highlight: hi.place })
      : plan ? D.Form({ x: X, y: Y, title: 'plan', rows: b === 1 ? [{ label: 'scan all', mark: 'bad' }, { label: 'sort', mark: 'bad' }] : [{ label: 'index', mark: 'ok' }, { label: 'limit', mark: 'ok' }], highlight: true })
      : D.Bucket({ x: X, y: Y, fill: 0, highlight: true, enter: true });
    var ents = D.VectorDB({ x: O.db.x, y: O.db.y, highlight: hi.db }) + D.App({ x: O.app.x, y: O.app.y }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'customer', hair: '#7A4A2C', shirt: '#5F6F52', skin: 'light', beard: true, hat: 'straw', face: 'right', highlight: hi.you }) + place;
    var nm = function (q, text, on) { return P({ x: q.x, y: G.under(q) + (q.r ? 8 : 0), text: text, tone: on ? 'mint' : 'plain' }); };
    var over = nm(O.you, 'Peter', hi.you) + nm(O.app, 'Market app') + nm(O.db, s === 5 ? 'Oracle' : 'Postgres', hi.db) +
      (map ? P({ x: X, y: Y + F.map + 22, text: walk < 0 ? 'All offers' : 'Index of the offers', tone: 'plain' }) : nm(o, table ? 'Table of offers' : plan ? 'Query plan' : 'Vector pool', hi.place));
    // the free place over the object that changes
    var top = [X, Y - (map ? F.map + 18 : table ? 60 : plan ? 42 : 34)];
    var pk = '', anims = [];
    var note = function (w, text, tone, q) { return '<g class="' + (now(q) ? 'ido-enter' : '') + '">' + P({ x: w[0], y: w[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, a) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, a || {})]); };
    var trip = function () { go('ad', 'q', 'req', { duration: 800 }); go('dm', 'q2', 'req', { duration: 800, delay: 800 }); };
    if (s === 0) {
      over += S({ x: T.ask[0], y: T.ask[1], text: 'A light wooden ladder?', tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: now(0) });
      if (at(1)) over += b === 1 ? note(top, 'compares all, misses nothing', 'mint', 1) : note(top, '768 million multiplications', 'danger', 2);
      if (now(0)) go('ca', 'q', 'req'); else trip();
    }
    if (s === 1) {
      over += note(top, ['one row: text and vector', 'smaller distance: closer', 'and only his region'][b], ['violet', 'sand', 'mint'][b], b);
      if (b) trip(); else go('dm', 'r', 'msg');
    }
    if (s === 2) {
      over += note(top, ['links to similar offers', 'each step is closer', 'no closer neighbor: stop'][b], ['violet', 'sand', 'mint'][b], b);
      if (now(1)) trip(); if (now(2)) go('dm', 'a', 'back', { back: true });
    }
    if (s === 3) {
      over += note(top, ['missed, and no error', 'more candidates: found', '40 candidates, 4 left'][b], ['danger', 'mint', 'danger'][b], b);
      go('dm', 'a', b === 0 ? 'poison' : 'back', { back: true });
    }
    if (s === 4) {
      over += note(top, ['fast, if it is used', 'other distance: reads all rows', 'then compare with exact'][b], ['sand', 'danger', 'mint'][b], b);
      go('dm', 'a', 'msg');
    }
    if (s === 5) {
      over += note(top, ['the same kind of query', 'its size is 0 until you set it', 'other distance: reads all rows'][b], ['sand', 'danger', 'danger'][b], b);
      if (now(0)) go('ad', 'q', 'req'); else go('dm', 'a', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Peter asks a market app for a ladder, and the app asks a database. ' +
        ['Exact search compares his question with every offer on the map.', 'Each offer is one row of a table, with its text and its vector.', 'The index links similar offers, and the search takes a few steps toward the question.', 'The search stops at a good offer and misses the best one. A filter leaves only 4 of 40 candidates.', 'The query plan shows if the database uses the index or reads every row.', 'In Oracle, the index needs a memory pool, and the pool starts at 0.'][s] };
  }
  // the pins and the arrows of a map without its floor, so that the links of the index lie between the floor and the pins
  function pinsOnly(svg) { var i = svg.search(/<path d="M[^"]*" stroke="[^"]*" stroke-width="3"|<circle/); return '<g class="ido-map">' + svg.slice(i); }
  window.LESSON_STAGE = { id: 'w05d4', title: 'Vector databases (pgvector, Oracle)', level: 'Beginner',
    legend: [['question', ASK], ['offer', OFFER], ['found', FOUND], ['missed', MISS]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.635, "beats": [{"t": 0.5, "d": 3.612, "text": "Peter looks for a used ladder in a market with a million offers."}, {"t": 4.862, "d": 3.913, "text": "Exact search compares his question with every offer, and it never misses."}, {"t": 9.525, "d": 3.811, "text": "But that is 768 million multiplications for each question."}], "rule": ["insight", "Key idea", "With some thousand texts, exact search is fast enough, and it misses nothing."]}, {"dur": 14.855, "beats": [{"t": 0.5, "d": 4.103, "text": "Postgres keeps each offer as one row, with its text and its vector."}, {"t": 5.353, "d": 4.628, "text": "A query sorts the rows by distance, and a smaller distance means a closer meaning."}, {"t": 10.731, "d": 2.823, "text": "The same query can also keep only the region of Peter."}], "rule": ["tip", "Tip", "Start with the database that you already run."]}, {"dur": 15.089, "beats": [{"t": 0.5, "d": 3.548, "text": "An index links each offer to a few offers that are similar to it."}, {"t": 4.798, "d": 4.043, "text": "The search starts at one offer, and goes to the neighbor that is closer."}, {"t": 9.591, "d": 4.198, "text": "When no neighbor is closer, it stops, after only a few comparisons."}], "rule": ["insight", "Key idea", "The index is fast, because it skips most of the rows."]}, {"dur": 14.614, "beats": [{"t": 0.5, "d": 3.792, "text": "The best ladder is in another place, and no error comes."}, {"t": 5.042, "d": 3.476, "text": "With more candidates, the search finds it, but it takes more time."}, {"t": 9.268, "d": 4.046, "text": "Then a filter keeps one region, and only about 4 of 40 candidates are left."}], "rule": ["warn", "Watch out", "Check the row count of every filtered vector search."]}, {"dur": 14.235, "beats": [{"t": 0.5, "d": 3.202, "text": "An index helps Peter only if the query really uses it."}, {"t": 4.452, "d": 4.043, "text": "With another distance than the index, Postgres reads every row."}, {"t": 9.245, "d": 3.691, "text": "So read the query plan, and compare the rows with exact search."}], "rule": ["next", "Rule", "Order by the matching distance operator, ascending, with a LIMIT."]}, {"dur": 17.391, "beats": [{"t": 0.5, "d": 3.711, "text": "The market can also run on Oracle, with the same kind of query."}, {"t": 4.961, "d": 4.816, "text": "But its fast index lives in a memory pool, and that pool starts at zero."}, {"t": 10.527, "d": 5.565, "text": "With another distance than the index, Oracle also reads every row, with no error."}], "rule": ["warn", "The trap", "Size the vector pool first, and look for the index in the plan."]}]} };
  window.LESSON_STAGE = keep;
})();
