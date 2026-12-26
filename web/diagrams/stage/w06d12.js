/* w06d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d12 · Graph search and graph memory in Postgres: the stage is the map of the page. Seven steps, with the names and the order
   of the seven parts (content/w06d12.tour.json). Daniel -(-V)-> Help bot -(U)-> the notes; Help bot -(-U)-> the board.
   The board is the main thing: first the five notes that the search found, then the graph with one magnet for each name and one
   line for each link. The board, the magnets and the lines come from the old scene of this lesson. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say, prism = D.prism;
  var INK = '#211e1b', WOOD = { top: '#ecd2a6', side: '#d6ab72' }, R = 66;   // R: half of a side of the white face
  var n = function (v) { return Math.round(v * 100) / 100; }, xy = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var Q = function (x, y, u, v) { return [x + u + v, y + u / 2 - v / 2]; };   // u along U, v along V
  var quad = function (x, y, hu, hv) { return 'M' + [Q(x, y, -hu, -hv), Q(x, y, -hu, hv), Q(x, y, hu, hv), Q(x, y, hu, -hv)].map(xy).join(' L') + ' Z'; };
  // board: its middle. wire: the arrow from the bot to the board. at: free places, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -205, 492, 352], board: [-112, -73], app: [34, 0], cust: [146, -56], src: [146, 56], bname: [-112, 27], note: [-112, 50],
      ask: [98, -174, 190, 'bl'], bot: [74, -120, 190, 'none'], wire: [[-1, -3.5], [-37, -21.5]] },
    phone: { viewBox: [-180, -206, 360, 400], board: [0, -104], app: [0, 20], cust: [-124, 82], src: [118, 79], bname: [-112, -40], note: [112, -160],
      ask: [-106, 4, 104, 'bl'], bot: [0, 136, 110, 'tl'], wire: [[35, 16.5], [127, -29.5], [82, -52]] }
  };
  var STEPS = ['Two facts, one search', 'Names and links', 'Find the start, then follow', 'Too many links', 'Facts that change', 'Where the links come from', 'When a graph is worth it, and dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['as', 'ab'], ['ca']], [['ab'], ['as', 'ab'], ['as', 'ab']], [['ca'], ['as'], ['ab', 'ca']], [['ab'], ['ab'], ['ab']], [['as'], ['ab'], ['ca', 'ab']], [['as'], ['ab'], ['ab', 'ca']], [['as'], ['ab'], ['ab']]];
  var HI = [['cust', 'src', ''], ['', 'src', 'src'], ['cust', 'src', ''], ['', '', ''], ['src', '', 'cust'], ['src', 'app', 'cust'], ['src', '', 'app']];
  var SRC = ['106 notes', '106 notes', '106 notes', '106 notes', 'A new note', 'Model', '30 questions'];

  function Board(x, y) { return prism(x, y, R + 6, R + 6, 9, WOOD, { sdy: 5, sw: 1.6 }) + '<path d="' + quad(x, y, R, R) + '" fill="#fdfcf9" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.1"/>'; }
  var HEAD = { payee: '#f3b47f', network: '#a9c5e8', bank: '#cbbae6', person: '#fdfaf5', hub: '#efb041', bad: '#e5534b' };
  function Pin(o) {
    var r = o.kind === 'person' ? 5.5 : o.kind === 'hub' ? 12 : 9.5, c = HEAD[o.kind];
    return '<g class="ido-ent ido-pin' + (o.enter ? ' ido-enter' : '') + '">' + D.cyl(o.x, o.y - 5, r, 5, { top: c, side: c, round: c }, { sw: 1.4 }) + '</g>';
  }
  function Line(a, b, tone, id) {
    var d = 'M' + xy([a.x, a.y - 1]) + ' L' + xy([b.x, b.y - 1]), st = { on: ['#c2571a', 3.2, ''], old: ['#8d8377', 2.2, '5 5'], soft: ['#8d8377', 1, ''] }[tone] || ['#7a4a2a', 2, ''];
    return '<path d="' + d + '" fill="none" stroke="' + st[0] + '" stroke-width="' + st[1] + '" stroke-linecap="round"' + (st[2] ? ' stroke-dasharray="' + st[2] + '"' : '') + '/>' + (id ? '<path id="' + id + '" d="' + d + '" fill="none" stroke="none"/>' : '');
  }
  // the arrow between the bot and the board. The board lies on the floor, so its names can stand on it, and the arrow ends at its edge
  function wire(p, variant) {
    return D.Link({ from: p[1], to: p[0], heads: p.length < 3 ? 'both' : 'end', variant: variant }) + (p[2] ? D.Link({ from: p[1], to: p[2], heads: 'end', variant: variant }) : '') +
      '<path id="ab" d="M' + p.map(xy).join(' L') + '" fill="none" stroke="none"/>';
  }
  // a note on the board: a flat card with three grey lines
  function Card(x, y, fill, enter) {
    return '<g class="' + (enter ? 'ido-enter' : '') + '"><path d="' + quad(x, y, 25, 14) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"/><g transform="matrix(1 .5 -1 .5 ' + n(x) + ' ' + n(y) + ')"><path d="M-18,-6 H17 M-18,0 H18 M-18,6 H4" stroke="' + INK + '" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/></g></g>';
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var bx = F.board[0], by = F.board[1], hi = {}; hi[HI[s][b]] = true;
    var O = { app: G.app(F.app[0], F.app[1]), cust: G.person(F.cust[0], F.cust[1]), src: G[s === 5 ? 'model' : 'docs'](F.src[0], F.src[1]) };
    var link = function (id, a, z, o) { return D.Connect(a, z, Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg; };
    var links = link('ca', O.cust, O.app) + link('as', O.app, O.src) + wire(F.wire, HOT[s][b].indexOf('ab') >= 0 ? 'solid' : 'dashed');
    var base = Board(bx, by), lines = '', pins = [], over = '', pk = '', anims = [];
    var tag = function (x, y, text, tone, k) { over += '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone || 'plain' }) + '</g>'; };
    var go = function (id, kind, o) { var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ duration: 1000 }, o || {})]); };
    var say = function (where, text, tone, k) { over += S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var pin = function (p, kind, enter) { pins.push({ x: p.x, y: p.y, kind: kind, enter: enter }); };
    // the places of the magnets: left, back, right, front
    var W = { x: bx - 74, y: by }, N = { x: bx, y: by - 37 }, E = { x: bx + 74, y: by }, V = { x: bx, y: by + 37 };

    if (s === 0) {
      if (at(1)) [[-36, -40], [-36, 0], [-36, 40], [28, -20], [28, 20]].forEach(function (c, i) { var q = Q(bx, by, c[0], c[1]); base += Card(q[0], q[1], i === 1 ? '#dff0de' : i === 4 && at(2) ? '#fbd9d3' : '#fff', now(1)); });
      say(F.ask, 'Which bank gets my payment to Orchard Water?', 'ask', 0);
      if (at(1)) tag(F.note[0], F.note[1], phone ? 'first 5 of 106' : 'the first 5 of 106', 'violet', 1);
      if (at(2)) { tag(O.src.x, G.under(O.src) + 23, 'right bank: place 8', 'danger', 2); say(F.bot, 'Harbor Bank.', 'bad', 2); }
      if (now(0)) go('ca', 'req');
      if (now(1)) { go('as', 'msg', { back: true }); go('ab', 'msg', { delay: 1000 }); }
      if (now(2)) go('ca', 'back', { back: true });
    }
    if (s === 3) {
      var ring = [[-54, -54], [-54, -18], [-54, 18], [-54, 54], [-18, 54], [18, 54], [54, 54], [54, 18], [54, -18], [54, -54], [18, -54], [-18, -54]].map(function (c) { var q = Q(bx, by, c[0], c[1]); return { x: q[0], y: q[1] }; });
      ring.forEach(function (p, i) { pin(p, 'person'); lines += Line(p, ring[(i + 1) % 12], at(1) ? 'soft' : i < 3 ? 'on' : '', i === 0 ? 'w0' : ''); });
      [[0, 5], [2, 9], [3, 7], [1, 8], [4, 10], [6, 11]].forEach(function (e) { lines += Line(ring[e[0]], ring[e[1]], at(1) ? 'soft' : ''); });
      if (at(1)) { var c = { x: bx, y: by }; ring.forEach(function (p, i) { if (!at(2) || i % 3 === 0) lines += Line(c, p, 'on', 'h' + i); }); pin(c, 'hub', now(1)); }
      tag(F.note[0], F.note[1], ['35 paths', '14,030 paths', phone ? 'limit 10: 117' : 'at most 10 links: 117 paths'][b], ['violet', 'danger', 'mint'][b], b);
      if (now(0)) go('w0', 'msg', { delay: 300 });
      if (now(1)) [0, 3, 6, 9].forEach(function (i) { go('h' + i, 'poison', { delay: 400 }); });
      if (now(2)) [0, 3, 6, 9].forEach(function (i) { go('h' + i, 'msg', { delay: 400 }); });
    }
    if (s === 1 || s === 2 || s === 4 || s === 5) {
      var wrong = s === 5 && b === 0, walk = s === 2 && at(2) || s === 5 && at(2), moved = s === 4 && at(1), oct = s === 4 && at(2);
      if (s !== 1 || at(1)) lines += Line(W, wrong ? { x: bx - 40, y: by - 17 } : N, oct || walk ? 'on' : moved ? 'old' : '', 'wn');
      if (s !== 1 || at(2)) lines += Line(N, E, oct || walk ? 'on' : '', 'ne');
      if (moved) lines += Line(W, V, '', 'wv');
      pin(N, 'network', s === 1 && now(0)); pin(W, wrong ? 'bad' : 'payee', s === 1 && now(0)); pin(E, 'bank', s === 1 && now(0));
      if (s === 4) pin(V, 'network', now(0));
      over += P({ x: N.x, y: N.y - 24, text: 'ClearPath', tone: 'plain' }) + P({ x: W.x, y: W.y + 22, text: 'Orchard Water', tone: s === 2 && at(1) ? 'mint' : 'plain' }) + P({ x: E.x, y: E.y + 22, text: 'Cedar Bank', tone: oct || walk ? 'mint' : 'plain' });
      if (s === 4) over += P({ x: V.x, y: V.y + 22, text: 'TrustWire', tone: 'plain' });
    }
    if (s === 1) {
      if (at(1)) tag(O.src.x, G.under(O.src) + 23, b < 2 ? 'the first note' : 'the second note', 'violet', b);
      if (now(0)) go('ab', 'msg');
      if (at(1)) { go('as', 'msg', { back: true }); go('ab', 'msg', { delay: 1000 }); go(b === 1 ? 'wn' : 'ne', 'msg', { delay: 2000 }); }
    }
    if (s === 2) {
      say(F.ask, 'And the bank of the water company of Lakeview?', 'ask', 0);
      if (at(1)) tag(O.src.x, G.under(O.src) + 23, 'finds the start', 'violet', 1);
      if (at(2)) { tag(F.note[0], F.note[1], 'two hops', 'mint', 2); say(F.bot, 'Cedar Bank.', 'good', 2); }
      if (now(0)) go('ca', 'req');
      if (now(1)) { go('as', 'msg', { back: true }); go('ab', 'msg', { delay: 1000 }); }
      if (now(2)) { go('wn', 'msg'); go('ne', 'msg', { delay: 1000 }); go('ab', 'msg', { back: true, delay: 2000 }); go('ca', 'back', { back: true, delay: 3000 }); }
    }
    if (s === 4) {
      if (at(1)) tag(F.note[0], F.note[1], phone ? 'old link: ended' : 'the old link has an end', 'sand', 1);
      if (at(2)) { say(F.ask, 'And my payment in October?', 'ask', 2); say(F.bot, 'Cedar Bank.', 'good', 2); }
      if (now(0)) go('as', 'msg', { back: true });
      if (now(1)) { go('ab', 'msg'); go('wv', 'msg', { delay: 1000 }); }
      if (now(2)) { go('wn', 'msg'); go('ne', 'msg', { delay: 1000 }); go('ca', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 5) {
      tag(F.note[0], F.note[1], b === 0 ? (phone ? 'wrong name' : 'a wrong name: no path') : (phone ? '32 of 32 right' : '32 of 32 links are right'), b ? 'mint' : 'danger', b < 2 ? b : 1);
      if (at(2)) say(F.bot, 'Cedar Bank.', 'good', 2);
      if (now(0)) { go('as', 'msg', { back: true }); go('ab', 'msg', { delay: 1000 }); }
      if (now(1)) go('ab', 'msg');
      if (now(2)) go('ca', 'back', { back: true });
    }
    if (s === 6) {
      if (at(1)) [[-36, -40], [-36, 0], [-36, 40]].forEach(function (c) { var q = Q(bx, by, c[0], c[1]); base += Card(q[0], q[1], '#dff0de', now(1)); });
      if (at(2)) { var u = Q(bx, by, 28, -26), v = Q(bx, by, 28, 26); base += Card(u[0], u[1], '#f8dcc0', true) + Card(v[0], v[1], '#f8dcc0', true); lines += Line({ x: u[0], y: u[1] }, { x: v[0], y: v[1] }, 'on', 'uv'); }
      if (now(0)) { tag(O.src.x, G.under(O.src) + 23, 'from the log', 'violet', 0); go('as', 'msg', { back: true }); }
      if (at(1)) tag(F.note[0], F.note[1], b < 2 ? 'one text: the search' : phone ? 'two texts: links' : 'two texts: build links', b < 2 ? 'mint' : 'violet', b);
      if (now(1)) go('ab', 'msg');
      if (now(2)) { go('ab', 'msg'); go('uv', 'msg', { delay: 1000 }); }
    }
    pins.sort(function (p, q) { return p.y - q.y; });
    var o = O.src, so = { x: o.x, y: o.y, highlight: hi.src };
    var ents = pins.map(Pin).join('') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (s === 5 ? D.Model(Object.assign(so, { mat: b === 0 ? 'orange' : 'blue' })) : D.Docs(so)) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'curly', hair: '#3B2A20', shirt: '#4F8088', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.cust });
    over += P({ x: F.bname[0], y: F.bname[1], text: s === 0 ? 'Found notes' : s === 6 ? 'The questions' : 'The graph', tone: 'plain' }) +
      P({ x: O.app.x, y: G.under(O.app), text: 'Help bot', tone: hi.app ? 'mint' : 'plain' }) + P({ x: O.cust.x, y: G.under(O.cust), text: 'Daniel', tone: hi.cust ? 'mint' : 'plain' }) + P({ x: o.x, y: G.under(o), text: SRC[s], tone: hi.src ? 'mint' : 'plain' });
    return { floor: base, links: links + lines + '<path d="' + quad(bx, by, R + 6, R + 6) + '" fill="none" stroke="none"/>', ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Daniel asks which bank gets his payment. The search gives the help bot five notes, and the note with the right bank is not one of them.', 'A board holds one place for each name. A line goes from Orchard Water to ClearPath, and a second line from ClearPath to Cedar Bank.', 'The search finds the start, Orchard Water. Then the help bot follows two lines on the board to Cedar Bank.', 'The board shows twelve people with lines between them. One shared device in the middle has a line to each of them.', 'Orchard Water has an old line to ClearPath with an end, and a new line to TrustWire. A question about October still ends at Cedar Bank.', 'A model writes the lines from the notes. The help bot compares each name, and then the path is complete.', 'Tom sorts thirty real questions. If the answer is in one text, the search is enough. Many questions need two texts, so he builds links for these facts.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d12', title: 'Graph search and graph memory in Postgres', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['notes', '#efb041', 1], ['too many paths', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d12"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.081, "beats": [{"t": 0.5, "d": 3.423, "text": "Daniel asks which bank gets his payment to Orchard Water."}, {"t": 4.673, "d": 4.241, "text": "The search brings 5 notes, and one names the network, ClearPath."}, {"t": 9.665, "d": 4.116, "text": "The note with the right bank is at place 8, so the bot names a wrong one."}], "rule": ["insight", "Key idea", "The search finds notes that sound like the question. The second note does not name the company."]}, {"dur": 11.128, "beats": [{"t": 0.5, "d": 2.468, "text": "So the app saves each name one time."}, {"t": 3.718, "d": 2.906, "text": "The first note becomes a link from the company to its network."}, {"t": 7.374, "d": 2.454, "text": "The second note becomes a link from the network to its bank."}], "rule": ["next", "Rule", "No link without a source note."]}, {"dur": 14.466, "beats": [{"t": 0.5, "d": 3.235, "text": "Daniel asks again, and this time he does not know the name."}, {"t": 4.485, "d": 4.071, "text": "The search finds the start, a note that names Orchard Water."}, {"t": 9.306, "d": 3.86, "text": "Then one query follows the two links, and the bot says Cedar Bank."}], "rule": ["tip", "Remember", "The search finds the start, and the links give the rest."]}, {"dur": 16.934, "beats": [{"t": 0.5, "d": 5.328, "text": "Other graphs are larger: in our test, one walk between people had 35 paths."}, {"t": 6.578, "d": 5.438, "text": "Then we added one shared device, and the same walk had 14,030 paths."}, {"t": 12.766, "d": 2.868, "text": "So the query follows at most ten links at each step."}], "rule": ["warn", "The trap", "A result with everybody in it says nothing."]}, {"dur": 15.54, "beats": [{"t": 0.5, "d": 3.166, "text": "In November, Orchard Water moves to another network, TrustWire."}, {"t": 4.416, "d": 4.791, "text": "The old link gets an end date, and a new link starts on that day."}, {"t": 9.957, "d": 4.283, "text": "Daniel asks about October, and the walk still ends at Cedar Bank."}], "rule": ["insight", "Key idea", "The day of the payment decides which link is true."]}, {"dur": 14.573, "beats": [{"t": 0.5, "d": 3.878, "text": "A model can read the notes and write the links, but some names are wrong."}, {"t": 5.128, "d": 3.757, "text": "So code compares each name with the tables of the app."}, {"t": 9.635, "d": 3.637, "text": "Now each link is right, and the bot gives Daniel the right bank."}], "rule": ["next", "Rule", "Compare each name that a model writes with your own tables."]}, {"dur": 13.206, "beats": [{"t": 0.5, "d": 2.773, "text": "Tom sorts thirty real questions from the log."}, {"t": 4.023, "d": 3.287, "text": "If the answer stands in one text, the search is enough."}, {"t": 8.06, "d": 3.846, "text": "Many questions need two texts, so he builds links for these facts."}], "rule": ["tip", "Tip", "Start with one or two kinds of links."]}]} };
  window.LESSON_STAGE = keep;
})();
