/* w05d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d4 · Vector databases: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w05d4.tour.json). One chain: Customer <-(U)-> Market app <-(V)-> Postgres (Oracle in step 6) -(U)-> one large place that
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
  var STEPS = ['The slow search', 'Close in numbers', 'From neighbor to neighbor', 'Count what it misses', 'Two mistakes with no error', 'The same search in Oracle', 'When to use an index']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['ad', 'dm'], ['dm']], [['dm'], ['ad', 'dm'], ['ad', 'dm']], [['dm'], ['ad', 'dm'], ['dm']], [['dm'], ['dm'], ['dm']], [['ad', 'dm'], ['dm'], ['dm']], [['dm'], ['dm'], ['dm']], [['dm'], ['dm'], ['dm']]];
  var HI = [[['you'], [], []], [['place'], ['place'], ['app']], [[], [], []], [[], [], []], [[], ['place'], []], [['place'], ['place'], ['place']], [['place'], [], ['place']]];
  // the offers on the map, [u, v]; the question is at [0, 0]. LINKS: the neighbors of the index. The walk goes 0, 1, 2 and stops; 3 is the best offer
  var OFFERS = [[34, 32], [36, 4], [24, -16], [-20, 8], [34, -34], [-4, -38], [-34, -30], [-38, 2], [-34, 36], [4, 38]];
  var LINKS = [[0, 1], [1, 2], [1, 4], [2, 4], [2, 5], [5, 6], [6, 7], [7, 3], [3, 8], [8, 9], [0, 9]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, X = F.place[0], Y = F.place[1], hi = {}, k = F.map / 50;
    HI[s][b].forEach(function (q) { hi[q] = true; });
    var at = function (q) { return b >= q; }, now = function (q) { return b === q; }, v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var map = s === 0 || s === 2 || s === 3 || s === 4 && b !== 1 || s === 6 && b === 1, table = s === 1 || s === 5 && b === 0 || s === 6 && b === 0, plan = s === 4 && b === 1 || s === 6 && b === 2;
    var FX = phone ? X : X + 42, FY = phone ? Y : Y + 21, o = map ? G.meaningMap(X, Y, F.map) : table ? G.table(X, Y, 6, 5) : plan ? G.form(FX, FY) : G.bucket(X, Y);
    var L = { ca: D.Connect(O.you, O.app, { id: 'ca', heads: 'both', variant: v('ca') }), ad: D.Connect(O.app, O.db, { id: 'ad', heads: 'both', variant: v('ad') }), dm: D.Connect(O.db, o, { id: 'dm', heads: 'both', variant: v('dm') }) };
    var links = Object.keys(L).map(function (q) { return L[q].svg; }).join('');

    // the map: which offers are compared (all of them, or only the walk), and what is found
    var all = s === 0, walk = s === 2 ? b : s === 3 || s === 6 ? 2 : s === 4 ? 0 : -1, wide40 = s === 3 && at(1), filter = s === 4 && b === 2;
    var KEEP = [2, 7], pins = [{ u: 0, v: 0, color: ASK, hi: true }], arrows = [];
    OFFERS.forEach(function (p, i) {
      var seen = all ? at(1) : walk >= 1 && i < (walk === 1 ? 2 : 3) || wide40 && i !== 6 && i !== 4;
      var col = i === 3 && s === 3 && b === 0 ? MISS : i === 3 && (wide40 && at(2) || s === 0 && at(1)) || i === 2 && walk === 2 && !wide40 && !all ? FOUND : seen ? '#a9c5e8' : OFFER;
      pins.push({ u: p[0] * k, v: p[1] * k, color: col, hi: col === FOUND || col === MISS, dim: filter && KEEP.indexOf(i) < 0 });
      if (all && at(1)) arrows.push(i + 1);
    });
    var pt = function (i) { var p = OFFERS[i]; return [X + (p[0] + p[1]) * k, Y + (p[0] - p[1]) / 2 * k]; };
    var line = function (i, j, step) {
      var a = pt(i), c = pt(j), d = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / d, uy = (c[1] - a[1]) / d, z = [c[0] - ux * 5, c[1] - uy * 5], f = function (q) { return q.toFixed(1); };
      if (!step) return '<path d="M' + a.map(f).join(' ') + 'L' + c.map(f).join(' ') + '" stroke="#8F9CB4" stroke-width="1.1" fill="none"/>';
      return '<path d="M' + a.map(f).join(' ') + 'L' + f(z[0] - ux * 5) + ' ' + f(z[1] - uy * 5) + '" stroke="#2B3A5C" stroke-width="2.4" fill="none"/><path d="M' + f(z[0]) + ' ' + f(z[1]) + 'L' + f(z[0] - ux * 8 - uy * 4.4) + ' ' + f(z[1] - uy * 8 + ux * 4.4) + 'L' + f(z[0] - ux * 8 + uy * 4.4) + ' ' + f(z[1] - uy * 8 - ux * 4.4) + 'Z" fill="#2B3A5C"/>';
    };
    var net = walk < 0 ? '' : LINKS.map(function (l) { return line(l[0], l[1]); }).join('') + (walk >= 1 ? line(0, 1, true) : '') + (walk >= 2 ? line(1, 2, true) : '') +
      (wide40 ? (at(2) ? [[2, 5], [0, 9], [9, 8], [8, 3]] : [[2, 5], [0, 9], [9, 8]]).map(function (l) { return line(l[0], l[1], true); }).join('') : '');

    var place = map ? D.MeaningMap({ x: X, y: Y, s: F.map, points: [], arrows: [] }) + '<g class="ido-map">' + net + '</g>' + pinsOnly(D.MeaningMap({ x: X, y: Y, s: F.map, points: pins, arrows: arrows }))
      : table ? D.Table({ x: X, y: Y, rows: 6, cols: 5, hl: s === 1 && b === 1 ? [0, 1] : null, status: s === 1 && b === 2 ? ['ok', '', '', 'ok', '', ''] : null, highlight: hi.place })
      : plan ? D.Form({ x: FX, y: FY, title: s === 4 ? 'plan' : 'count', rows: s === 4 ? [{ label: 'scan all', mark: 'bad' }, { label: 'sort', mark: 'bad' }] : [{ label: 'time', mark: 'ok' }, { label: 'found', mark: 'ok' }], highlight: true })
      : D.Bucket({ x: X, y: Y, fill: b === 2 ? .7 : 0, highlight: true, enter: b === 1 });
    var ents = D.VectorDB({ x: O.db.x, y: O.db.y, highlight: hi.db }) + D.App({ x: O.app.x, y: O.app.y }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'customer', hair: '#C9A36B', shirt: '#5D7FB8', skin: 'light', face: 'right', highlight: hi.you }) + place;
    var nm = function (q, text, on) { return P({ x: q.x, y: G.under(q) + (q.r ? 8 : 0), text: text, tone: on ? 'mint' : 'plain' }); };
    var over = nm(O.you, 'Customer', hi.you) + nm(O.app, 'Market app', hi.app) + nm(O.db, s === 5 ? 'Oracle' : 'Postgres', hi.db) +
      (map ? P({ x: X, y: Y + F.map + 22, text: walk < 0 ? 'All offers' : s === 4 && b === 0 ? 'The index' : 'Index of the offers', tone: 'plain' }) : nm(o, table ? (s === 6 ? 'A small table' : 'Table of offers') : plan ? (s === 4 ? 'Query plan' : 'Twenty questions') : 'Vector pool', hi.place));
    // the free place over the object that changes
    var top = [plan ? FX : X, Y - (map ? F.map + 18 : table ? 60 : plan ? 42 - (FY - Y) : 34)];
    var pk = '', anims = [];
    var note = function (w, text, tone, q) { return '<g class="' + (now(q) ? 'ido-enter' : '') + '">' + P({ x: w[0], y: w[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, a) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, a || {})]); };
    var trip = function () { go('ad', 'q', 'req', { duration: 800 }); go('dm', 'q2', 'req', { duration: 800, delay: 800 }); };
    if (s === 0) {
      over += S({ x: T.ask[0], y: T.ask[1], text: 'A light wooden ladder?', tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: now(0) });
      if (at(1)) over += b === 1 ? note(top, 'compares all 300,000', 'sand', 1) : note(top, 'more offers, more work', 'danger', 2);
      if (now(0)) go('ca', 'q', 'req'); else trip();
    }
    if (s === 1) {
      over += note(top, ['one row: text and vector', 'the distance to each row', 'the closest rows go back'][b], ['violet', 'sand', 'mint'][b], b);
      if (b) trip(); else go('dm', 'r', 'msg');
    }
    if (s === 2) {
      over += note(top, ['links to similar offers', 'each step is closer', 'no closer neighbor: stop'][b], ['violet', 'sand', 'mint'][b], b);
      if (now(1)) trip(); if (now(2)) go('dm', 'a', 'back', { back: true });
    }
    if (s === 3) {
      over += note(top, ['missed, and no error', 'a longer list', 'the best one: found'][b], ['danger', 'sand', 'mint'][b], b);
      go('dm', 'a', b === 0 ? 'poison' : 'back', { back: true });
    }
    if (s === 4) {
      over += note(top, ['another distance: no help', 'it reads all rows', '40 candidates, 4 left'][b], ['danger', 'danger', 'danger'][b], b);
      go('dm', 'a', 'msg');
    }
    if (s === 5) {
      over += note(top, ['a vector column', 'its size is 0 at the start', 'now the index has room'][b], ['violet', 'danger', 'mint'][b], b);
      go('dm', 'a', 'msg');
    }
    if (s === 6) {
      over += note(top, ['few rows: read them all', 'many rows: use the index', 'after each change'][b], ['mint', 'violet', 'sand'][b], b);
      go('dm', 'a', b ? 'msg' : 'back', b ? {} : { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. A customer asks a market app for a ladder, and the app asks a database. ' +
        ['Exact search compares the question with every offer on the map.', 'Each offer is one row of a table, with its text and its vector.', 'The index links similar offers, and the search takes a few steps toward the question.', 'The search misses the best offer. With more candidates, it finds it.', 'With another distance, Postgres reads every row. A filter leaves only 4 of 40 candidates.', 'In Oracle, the index needs a memory pool, and the pool starts at 0.', 'A small table needs no index, and a large one does.'][s] };
  }
  // the pins and the arrows of a map without its floor, so that the links of the index lie between the floor and the pins
  function pinsOnly(svg) { var i = svg.search(/<path d="M[^"]*" stroke="[^"]*" stroke-width="3"|<circle/); return '<g class="ido-map">' + svg.slice(i); }
  window.LESSON_STAGE = { id: 'w05d4', title: 'Vector databases (pgvector, Oracle)', level: 'Beginner',
    legend: [['question', ASK], ['offer', OFFER], ['found', FOUND], ['missed', MISS]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.653, "beats": [{"t": 0.5, "d": 4.986, "text": "A customer sends a question to the market app, and the app sends it to Postgres."}, {"t": 6.236, "d": 5.132, "text": "Postgres compares it with every one of the 300,000 offers on the map."}, {"t": 12.117, "d": 4.236, "text": "More offers arrive, and each new one is one more comparison."}], "rule": ["insight", "Key idea", "The time of an exact search grows in step with the table."]}, {"dur": 15.523, "beats": [{"t": 0.5, "d": 3.973, "text": "One offer is one row: its text, its price and its vector."}, {"t": 5.223, "d": 5.0, "text": "The app sends the vector of the question, and the operator measures the distance to each row."}, {"t": 10.973, "d": 3.25, "text": "The rows with the smallest distance go back to the app."}], "rule": ["tip", "Tip", "A smaller distance means a closer meaning."]}, {"dur": 14.82, "beats": [{"t": 0.5, "d": 3.95, "text": "Peter adds an index, and lines appear between offers that are close."}, {"t": 5.2, "d": 4.01, "text": "The question enters at one offer, and moves along a line to a closer one."}, {"t": 9.961, "d": 3.559, "text": "The last offer has no closer neighbor, so its row goes back."}], "rule": ["insight", "Key idea", "The index is fast, because most rows are never read."]}, {"dur": 14.865, "beats": [{"t": 0.5, "d": 4.967, "text": "The best ladder is in another corner of the map, and the walk never came near it."}, {"t": 6.217, "d": 4.519, "text": "Peter gives the search a longer list of candidates, so it walks more lines."}, {"t": 11.486, "d": 2.079, "text": "Now the walk gets to the best ladder too."}], "rule": ["next", "Rule", "Compare the index with exact search on real questions."]}, {"dur": 15.971, "beats": [{"t": 0.5, "d": 5.002, "text": "A teammate asks with another distance, and the lines of the index are of no use."}, {"t": 6.252, "d": 3.307, "text": "The plan shows it: Postgres scans everything and sorts."}, {"t": 10.31, "d": 4.361, "text": "With a filter on one region, only about 4 of 40 candidates stay on the map."}], "rule": ["warn", "Watch out", "Read the plan, and count the rows that come back."]}, {"dur": 18.512, "beats": [{"t": 0.5, "d": 4.187, "text": "Another team has its offers in Oracle, with a vector column of its own type."}, {"t": 5.437, "d": 6.705, "text": "Its HNSW index lives in a memory pool, and a new database has a pool of size zero."}, {"t": 12.892, "d": 4.32, "text": "A database administrator gives the pool some memory, and then the index can be built."}], "rule": ["warn", "The trap", "Size the vector pool before you create the index."]}, {"dur": 13.865, "beats": [{"t": 0.5, "d": 3.974, "text": "A small table needs no lines: Postgres reads all of it at once."}, {"t": 5.224, "d": 2.701, "text": "A large table with a slow plan gets the index."}, {"t": 8.675, "d": 3.89, "text": "And after each change, Peter runs his twenty questions again."}], "rule": ["next", "Rule", "First the plan, then the index, then the count."]}]} };
  window.LESSON_STAGE = keep;
})();
