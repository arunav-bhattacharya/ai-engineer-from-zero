/* Steps 10 to 16: after a cut normalize, the full job in four questions, which model, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, w = k.work, v = k.studio, d = k.d3, L = k.w6.L, C = k.tokd, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', TEAL = '#5E9698', PX = 566, PW = 618, z = [0, 0];
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['Which model is right?', 'Local, and tested', 'python'], ['How do both sides match?', 'One file for the name', 'code'], ['Which model made a vector?', 'A column has the name', 'postgres'], ['How to change it later?', 'A new table, then a test', 'github']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 10: one arrow. The grid changes its scale, so the arrow keeps its place on the page while its length goes from 5 to 1
  S[10] = function () {
    var s = '', P = { x: 330, y: 344, rx: 14, ry: -14, s: .95 }, O = [-150, 150], UN = 62, LEN = 310, ang = -Math.atan2(4, 3) * 180 / Math.PI, X = 652, W = 532;
    var row = function (y, a, b, o, c) { return w.row(X, y, W, a, b, o, c); };
    s += w.paper(X, 112, W, 252, 'One small vector', NAVY, { on: 3, wait: '@take' }) + row(208, 'The numbers', '3 and 4', { on: 3, now: ['3@three'], wait: '@three' }) + row(250, 'Length', '5', { on: 3, now: ['3@length'], wait: '@length' }, w.BAD) + row(292, 'Divided by 5', '0.6 and 0.8', { on: 5, now: ['5@divide'], wait: '@divide' }) + row(334, 'Length', '1', { on: 5, now: ['5@length'], wait: '@length' }, w.G);
    s += w.card(X, 252, W, ['First numbers: the most meaning', 'Last numbers: you can cut them off'], { on: 2, off: 3, now: ['2@first', '2@cut'], wait: '@first' }, NAVY);
    s += w.card(X, 388, W, ['Second number cut off: 0.6', 'Length: only 0.6'], { on: 6, now: ['6@cut', '6@length'], wait: '@cut' }, BAD) + w.card(X, 506, W, ['Normalized again: 1', 'Now the scores are right'], { on: 7, now: ['7@again'], wait: '@normalize' }, GREEN);
    s += part(label(330, 430, 'Save space'), { on: 1, off: 3, now: ['1@space'], wait: '@space' }) + part(label(330, 618, 'Same direction, length 1'), { on: 5, off: 6, now: ['5@direction'], wait: '@same' }) + part(label(330, 618, 'Too short'), { on: 6, off: 7, now: ['6@short'], wait: '@short' }) + part(label(330, 618, 'Length 1 again'), { on: 7, now: ['7@again'], wait: '@normalize+400' });
    s += part(label(330, 618, 'Fastest score: multiply and add'), { on: 4, off: 5, now: ['4@multiplies'], wait: '@fastest' });
    // steps 1 and 2: a long row of blocks, the last ones go away
    var BL = 8, bx = function (i, m) { return Object.assign({ x: 134 + i * 56, y: 330, rx: -12, ry: -10 }, m); };
    s += v.scene('<div class="a d3" id="p10">' + d.piece('p10p', 440, 440, 24, 26, ['#FFFFFF', '#F6F9FE', '#E9F0FB', '#9DB4DC'], d.grid(440, 440, 7, 7) + '<svg class="a" style="left:0;top:0" width="440" height="440"><path d="M70,24 V370 H416" fill="none" stroke="#8597B8" stroke-width="3.500" stroke-linecap="round"/></svg>') + d.arrow('a10', LEN, 30, 'blue') + d.arrow('x10', LEN * .6, 30, 'clay') + d.arrow('m10', LEN, 30, 'mint') + '</div>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return v.solid('b10' + i, '', 48, 86, i < 4 ? 'blue' : 'sky', { d: 34 }); }).join(''), { on: 0 }, 'q10c', d.CAM);
    var A = function (r, m) { return Object.assign({ x: O[0], y: O[1], z: 20, rz: r }, m); }, no = { o: 0 }, U1 = { s: .62 };
    return { s: s, dy: 6, go: d.go(7, function (n) { v.move('p10', false, [[0, n < 3 ? Object.assign({}, P, no) : P]]); v.move('a10', false, [[0, A(ang, n === 3 || n === 4 ? {} : n === 5 ? U1 : no)]]); v.move('x10', false, [[0, A(0, n === 6 ? U1 : no)]]); v.move('m10', false, [[0, A(0, n >= 7 ? U1 : no)]]); for (var i = 0; i < BL; i++) v.move('b10' + i, false, [[0, bx(i, n < 3 && !(n === 2 && i > 3) ? {} : no)]]); }, {
      1: function () { for (var i = 0; i < BL; i++) v.move('b10' + i, true, v.slide(bx(i), 100 + i * 90, 560, 240)); },
      2: function () { var a = L(2, '@cut', 0); [4, 5, 6, 7].forEach(function (i, j) { v.move('b10' + i, true, [[0, bx(i)], [a, bx(i), v.IO], [a + 300, bx(i, { x: bx(i).x + 26, z: 40 }), v.IN], [a + 700 + j * 60, bx(i, { x: bx(i).x + 60, y: 470, rz: 14, z: 60 })], [a + 900 + j * 60, bx(i, { x: bx(i).x + 60, y: 500, rz: 18, z: 60, o: 0 })]]); }); [0, 1, 2, 3].forEach(function (i) { var b = L(2, '@first', 0); v.move('b10' + i, true, [[0, bx(i)], [b, bx(i), v.IO], [b + 220, bx(i, { y: 312 }), v.IO], [b + 480, bx(i)]]); }); },
      3: function () { var a = L(3, '@take', -200), b = L(3, '@arrow', 0); v.move('p10', true, [[0, Object.assign({}, P, { ry: -50, z: -160, o: 0 })], [a, Object.assign({}, P, { ry: -50, z: -160, o: 0 }), v.OUT], [a + 900, P]]); [0, 1, 2, 3].forEach(function (i) { v.move('b10' + i, true, [[0, bx(i)], [300, bx(i, no)]]); }); v.move('a10', true, [[0, A(ang, { s: .1, o: 0 })], [b, A(ang, { s: .1, o: 0 }), v.OUT], [b + 700, A(ang)]]); },
      5: function () { var a = L(5, '@divide', 0); v.move('a10', true, [[0, A(ang)], [a, A(ang), v.IO], [a + 900, A(ang, U1)]]); },
      6: function () { var a = L(6, '@cut', 0), Q = A(0, { s: .372 }); v.move('a10', true, [[0, A(ang, U1)], [a, A(ang, U1), v.IO], [a + 900, Q], [a + 901, Object.assign({}, Q, { s: .001 })]]); v.move('x10', true, [[0, A(0, no)], [a + 899, A(0, no)], [a + 900, A(0, U1)]]); },
      7: function () { var a = L(7, '@normalize', 0); v.move('x10', true, [[0, A(0, U1)], [a, A(0, U1)], [a + 1, A(0, { s: .001 })]]); v.move('m10', true, [[0, A(0, { s: .001 })], [a - 1, A(0, { s: .001 })], [a, A(0, { s: .372 }), v.IO], [a + 800, A(0, U1)]]); }
    }) };
  };

  // step 11: the first question of the job, and the small test
  S[11] = function () {
    var s = list([{ now: ['2@which'], q: [2, '@which'], a: [5, '@right'] }, {}, {}, {}]);
    s += w.issue(PX, 106, PW, 126, 'Bot reads wrong pages', 214, { on: 0, now: ['1@issue'] }, { repo: 'bill-app / help-bot', by: 'assigned to Sam' });
    s += w.card(PX, 252, PW, ['Private questions of customers', 'So the model runs on a server of the company'], { on: 3, now: ['3@private', '3@server'], wait: '@private' }, GREEN);
    s += w.ide(PX, 366, PW, 124, 'mini_bench.py', { on: 4, now: ['4@writes', '4@script'], wait: '@writes' }, '6 questions') + w.src(PX + 12, 434, PW - 24, 1, '(' + C.s('"What happens if I pay late?"') + ', ' + C.n('2') + '),', { on: 4, now: ['4@questions'], wait: '@questions' }) + w.src(PX + 12, 470, PW - 24, 2, '(' + C.s('"Is paying by debit card free?"') + ', ' + C.n('1') + '),', { on: 4, now: ['4@chunk'], wait: '@questions+300' });
    s += w.term(PX, 506, PW, 128, 'Terminal', { on: 4, now: ['4@tests'], wait: '@tests' }) + w.cmd(PX + 12, 574, PW - 24, '$ uv run python mini_bench.py', { on: 4, wait: '@tests+200' }) + w.cmd(PX + 12, 608, PW - 24, 'with prefixes  hit@1 6/6', { on: 5, now: ['5@finds'], wait: '@finds' });
    s += part(label(0, 590, 'Better: 20 to 50 questions', null, { left: LX }), { on: 6, now: ['6@twenty'], wait: '@twenty' });
    return { s: s, dy: 2 };
  };

  // step 12: one file, two programs, two columns
  S[12] = function () {
    var s = list([DONE, { now: ['1@both'], q: [1, '@both'], a: [3, '@one'] }, { now: ['4@which'], q: [4, '@which'], a: [5, '@columns'] }, {}]), l = function (i, a, o) { return w.src(PX + 12, 186 + i * 36, PW - 24, i + 1, a, o); };
    s += w.ide(PX, 112, PW, 198, 'embedding.toml', { on: 2, now: ['2@file', '6@file'], wait: '@writes' }, 'the only place') + l(0, 'model = ' + C.s('"nomic-embed-text"'), { on: 2, now: ['2@name'], wait: '@name' }) + l(1, 'pages = ' + C.s('"search_document: "'), { on: 2, now: ['2@labels'], wait: '@labels' }) + l(2, 'questions = ' + C.s('"search_query: "'), { on: 2, now: ['2@labels'], wait: '@labels+300' });
    s += w.card(PX, 350, 296, ['ingest.py', 'Makes the vectors'], { on: 3, now: ['3@script'], wait: '@script' }, VIO) + w.card(PX + 322, 350, 296, ['answer.py', 'Reads the question'], { on: 3, now: ['3@code'], wait: '@code' }, NAVY);
    s += w.ar('M' + (PX + 148) + ',312 V334', [PX + 148, 346], { on: 3, wait: '@script+300' }, NAVY, { a: 90 }) + w.ar('M' + (PX + 470) + ',312 V334', [PX + 470, 346], { on: 3, wait: '@code+300' }, NAVY, { a: 90 });
    s += w.win(PX, 462, PW, 116, 'Table: chunks', 'postgres', { on: 5, now: ['5@table'], wait: '@table' }) + [['content', 0, '@table'], ['embedding', 130, '@table'], ['model', 292, '@model'], ['label', 400, '@label']].map(function (q, i) { return part('<rect class="hl" x="' + (PX + 14 + q[1]) + '" y="528" width="' + (k.tw(q[0]) + 24) + '" height="40" rx="8"/>' + text(PX + 26 + q[1], 556, q[0], i > 1 ? B : {}), KP({ on: 5, now: i > 1 ? ['5' + q[2], '5@columns'] : [], wait: q[2] })); }).join('');
    s += w.chip(PX, 598, PW, 'SystemExit: table and embedding.toml differ', { on: 6, now: ['6@error'], wait: '@stops' });
    s += part(label(0, 590, 'Different: stop with an error', null, { left: LX }), { on: 6, now: ['6@different'], wait: '@different' });
    return { s: s, dy: 2 };
  };

  // step 13: the arrow is right again, and a new model gets a table of its own
  S[13] = function () {
    var s = list([DONE, DONE, DONE, { now: ['2@later'], q: [2, '@what'], a: [4, '@live'] }]), P = { x: 868, y: 344, rx: 56, s: .74 }, F = d.floor('f13', P, d.arrow('g13', 330, 38, 'clay') + d.arrow('a13', 330, 38, 'blue')), g0 = F.deg(0), g1 = F.deg(1), E = { on: 3, wait: '@new' };
    s += part(label(868, 560, 'The old name on both sides'), { on: 1, off: '3@script', now: ['1@old'], wait: '@old' });
    var tb = function (x, a, b, c, o, n) { return w.win(x, 112, 296, 186, a, 'postgres', Object.assign({}, o, { now: n })) + w.txt(x + 24, 206, b, o) + w.txt(x + 24, 246, c, o, { c: 'k' }); };
    s += tb(PX, 'chunks', 'nomic-embed-text', 'The bot uses it', { on: 3, wait: '@bot' }, ['3@old']) + tb(PX + 322, 'chunks_new', 'embeddinggemma-2', 'All vectors again', { on: 3, wait: '@script+300' }, ['3@new']);
    s += w.paper(PX, 320, PW, 122, 'The same test for both tables', NAVY, { on: 4, now: ['4@test'], wait: '@test' }) + w.txt(PX + 24, 414, 'Only a better result goes live', { on: 4, wait: '@better' });
    s += w.pr(PX, 464, PW, 152, 'One place for the embedding model', 215, { on: 5, now: ['5@pull'], wait: '@pull' }) + w.row(PX, 552, PW, 'embedding.toml, ingest.py, answer.py', '+ 2 columns', { on: 5, wait: '@shows' }, w.G) + w.approved(PX + 20, 588, 'Max approved these changes', { on: 5, wait: '@yes' });
    s += v.scene(F.html, { on: 0, off: '3@script' }, 'q13c', d.CAM);
    return { s: s, dy: 2, go: d.go(5, function (n) { F.rest({ good: n >= 1 }); v.move('a13', false, [[0, F.arrow(g0, n >= 1 ? {} : { o: 0 })]]); v.move('g13', false, [[0, F.arrow(g1, n < 1 ? {} : { o: 0 })]]); }, {
      1: function () { var a = L(1, '@puts', 0), A = F.arrow(g1); v.move('g13', true, [[0, A], [a, A, v.IO], [a + 500, F.arrow(-60)], [a + 501, F.arrow(-60, { s: .001 })]]); v.move('a13', true, [[0, F.arrow(-60, { o: 0 })], [a + 499, F.arrow(-60, { o: 0 })], [a + 500, F.arrow(-60), v.IO], [a + 1200, F.arrow(g0 - 5), v.IO], [a + 1550, F.arrow(g0)]]); F.turn(0, Math.max(a + 1500, L(1, '@finds', 0))); }
    }) };
  };

  // step 14: four questions, each with its answer
  S[14] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['Is your text private?', 'Or do you want to start today?', 'A small model on your computer', 'nomic-embed-text, with Ollama', 2, '@private', '@small', GREEN], ['Do you not want a server?', 'Check the rules for your data first', 'Rent a model', 'OpenAI, Voyage AI, Google', 3, '@server', '@rent', NAVY], ['Do users write in many languages?', 'Spanish, Hindi, French ...', 'A model for many languages', 'For example bge-m3', 4, '@languages', '@test', GREEN], ['Do people search a bill number?', 'An exact number', 'A normal database query', 'No embedding model', 5, '@number', '@normal', NAVY]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 15: two columns. Each rule has its reason under it
  S[15] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Same model, same labels', 'Each model has its own directions', 2, '@same', '@directions'], ['Save the name with the vectors', 'You know what made them', 3, '@save', '@know'], ['Normalize after each cut', 'The fastest score needs length 1', 4, '@normalize', '@fastest']]],
      ['Do not', '#F6E9E3', [['Choose only from a ranking', 'Your questions are different', 5, '@choose', '@questions'], ['Take long vectors without a test', 'More numbers are not always better', 6, '@take', '@more'], ['Send private text without a yes', 'Ask your company first', 7, '@send', '@company']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 16: both texts go through the same box of glass
  S[16] = function () {
    var s = '', G = { x: 596, y: 246, rx: -10, ry: -14 }, IN = function (i, m) { return Object.assign({ x: 226, y: 190 + i * 112, rx: -10, ry: -10 }, m); }, OUT = function (i, m) { return Object.assign({ x: 818, y: 190 + i * 112, rx: -10, ry: -10 }, m); }, MID = v.on(G, { x: 0, y: 0, z: -30 });
    s += w.win(938, 144, 246, 204, 'Database', 'postgres', { on: 1, now: ['2@database'], wait: 300 }) + part('<rect class="hl" x="950" y="212" width="222" height="50" rx="9"/>' + text(964, 246, 'Late fees') + k.tick(1148, 236), KP({ on: 3, now: ['3@best'], wait: '@best' })) + w.txt(964, 294, 'Model name', { on: 2, wait: '@database' }, { c: 'k' }) + w.txt(964, 326, 'Label', { on: 2, wait: '@database+300' }, { c: 'k' });
    s += part(label(596, 388, 'One embedding model'), { on: 1, now: ['2@embedding', '3@same', '4@one'], wait: 0 }) + part(label(1036, 388, 'Two models: wrong pages'), { on: 4, now: [], wait: '@bot' });
    s += w.who('Sam', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@open' });
    [['1', 'Find the model name', 'on both sides', 5, '@find'], ['2', 'Write it down', 'next to your vectors', 6, '@write'], ['3', 'Add one test', 'that compares both', 6, '@add']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="260" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    var bl = function (i, t, c) { return v.solid('i16' + i, t, 270, 66, c, { d: 34, fs: 24, sub: ['search_document', 'search_query'][i] }) + v.solid('o16' + i, 'Vector', 158, 60, 'sky', { d: 30, fs: 22 }); };
    s += v.scene(v.glass('g16', 232, 226, '<svg class="a" style="left:-110px;top:-95px;overflow:visible;transform:translateZ(-60px)" width="220" height="190" viewBox="-110 -95 220 190">' + k.net('net16') + '</svg>', { d: 100, r: 30, e: 9, step: 5 }) + bl(0, 'Chunk', 'sand') + bl(1, 'Question', 'blue'), { on: 0 }, 'q16c', d.CAM);
    var trip = function (i, a) { var A = IN(i), Z = OUT(i), M = Object.assign({}, MID, { y: MID.y + (i ? 34 : -34), s: .6 }); v.move('i16' + i, true, [[0, A], [a, A, v.IO], [a + 700, M, v.IO], [a + 1000, M, v.IO], [a + 1700, A]]); v.move('o16' + i, true, [[0, Object.assign({}, M, { s: .5, o: 0 })], [a + 900, Object.assign({}, M, { s: .5, o: 0 })], [a + 1000, Object.assign({}, M, { s: .6 }), v.OUT], [a + 1700, Z]]); };
    return { s: s, dy: 2, go: d.go(6, function (n) { v.move('g16', false, [[0, G]]); [0, 1].forEach(function (i) { v.move('i16' + i, false, [[0, IN(i, n >= 1 ? {} : { o: 0 })]]); v.move('o16' + i, false, [[0, OUT(i, n >= 2 + i ? {} : { o: 0 })]]); }); }, {
      1: function () { v.move('g16', true, [[0, Object.assign({}, G, { ry: -50, z: -160 }), v.OUT], [1100, G]]); [0, 1].forEach(function (i) { v.move('i16' + i, true, v.slide(IN(i), 200 + i * 260, 700, -260)); }); },
      2: function () { trip(0, L(2, '@goes', 0)); }, 3: function () { trip(1, L(3, '@goes', 0)); }
    }) };
  };
})();
