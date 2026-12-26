/* Steps 2 to 10: the log, two hundred CVs (steps 3 and 4 only), the fast search, one box for both texts, the new order, the test, the time, the pool. */
(function () {
  var k = KIT, S = k.S, t = k.r2, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, VIO = '#84749B', IO = 'cubic-bezier(.45,0,.3,1)', N = t.N;
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  var NET = function (id, z) { return '<svg class="a" style="left:-110px;top:-95px;overflow:visible;transform:translateZ(' + z + 'px)" width="220" height="190" viewBox="-110 -95 220 190">' + k.net(id) + '</svg>'; };

  // step 2: the list in the terminal, and the cut in the code
  S[2] = function () {
    var s = '', X = 254, W = 446, R = 724, V = 460, rows = ['R07  Permission taken back', 'R09  Funds not ready', 'R05  Wrong payment type', 'R23  Payment refused', 'R01  Insufficient funds', 'R11  Payment does not match'];
    s += w.who('Sam', 150, 350, 2, { on: 0, now: ['1@sam', '5@sam'] });
    s += w.term(X, 106, W, 400, 'Terminal', { on: 2, now: ['2@log'], wait: '@log' }) + w.cmd(X + 12, 178, W - 24, '$ tail search.log', { on: 2, wait: '@log' }) + rows.map(function (q, i) { return w.cmd(X + 12, 222 + i * 40, W - 24, ' ' + (i + 1) + '  ' + q, { on: 2, now: i === 5 ? ['3@amount', '3@six'] : [], wait: L(2, '@twenty', 0) + i * 130 }); }).join('') + w.cmd(X + 12, 466, W - 24, '... 14 more', { on: 2, wait: L(2, '@twenty', 0) + 800 });
    s += w.ide(R, 106, V, 164, 'answer.py', { on: 4, now: ['4@cuts'], wait: '@line' }, 'the support bot') + w.src(R + 12, 184, V - 24, 14, 'pool = hybrid(question, k=' + C.n('20') + ')', { on: 4, wait: '@line' }) + w.src(R + 12, 224, V - 24, 15, 'best = pool[:' + C.n('4') + ']', { on: 4, now: ['4@four'], wait: '@cuts' });
    s += w.card(R, 300, V, ['Send all 20 texts?', 'Each answer costs more'], { on: 5, now: ['5@all', '5@costs'], wait: '@all' }, BAD) + w.card(R, 412, V, ['And in a long text', 'a fact in the middle gets lost'], { on: 6, now: ['6@miss', '6@middle'], wait: '@miss' }, BAD);
    s += part(label(0, 544, 'The right text: place 6', null, { left: X }), { on: 3, now: ['3@six'], wait: '@six' }) + w.note(X, 604, 'Real order of 20 short help texts', { on: 2, wait: '@twenty' });
    return { s: s, dy: 6 };
  };

  // step 3: an office, a pile of CVs, twenty of them, one talk, a new order
  S[3] = function () {
    var s = '', X = 662, W = 522, a = t.t0, x = function (i) { return X + 26 + i * 52; }, y = 306, card = function (i, hot) { return '<g>' + t.cv(x(i), y, i, .72, hot) + '</g>'; };
    s += t.room({ on: 0 }) + t.dev({ on: 0, now: ['1@sam', '4@sam', '5@he'] }) + t.pile(200, .14, { on: 2, off: '4@kept', wait: '@people' }) + t.pile(1, 1, { on: 5, wait: '@list' }) + t.man({ on: 5, now: ['5@talked', '6@person'], wait: '@talked' }) + t.tag('Sam', [t.e0[0] + 6, t.e0[1] + 4], 130, { on: 0, now: ['1@sam'] }) + t.tag('The person at place 6', [t.m0[0], t.m0[1] + 4], 256, { on: 6, now: ['6@person'], wait: '@person' });
    s += part(label(0, 134, '4 jobs', null, { left: X }), { on: 1, off: 2, now: ['1@four'], wait: '@four' }) + part(label(0, 134, '4 jobs, 200 CVs', null, { left: X }), { on: 2, now: ['2@hundred'], wait: '@hundred' }) + part(label(0, 186, 'Written before the talk', null, { left: X }), { on: 3, off: 4, now: ['3@before'], wait: '@before' }) + part(label(0, 186, '10 seconds for each CV', null, { left: X }), { on: 4, now: ['4@ten'], wait: '@ten' });
    s += N(10).map(function (i) { return part(card(i), KP({ on: 4, wait: L(4, '@kept', 0) + i * 80 })) + part('<text x="' + x(i) + '" y="' + (y - 40) + '" text-anchor="middle" class="k" style="font-size:20px">' + (i + 1) + '</text>', KP({ on: 4, wait: L(4, '@kept', 0) + i * 80 })); }).join('');
    s += part(text(X + W, 368, '... 20 in all', { a: 'end', c: 'k' }), KP({ on: 4, wait: '@twenty' }));
    s += part('<rect x="' + (x(5) - 28) + '" y="' + (y - 34) + '" width="56" height="68" rx="9" fill="none" stroke="' + GREEN + '" stroke-width="2.8"/>', KP({ on: 6, wait: '@six' }));
    s += w.card(X, 398, W, ['In the talk: knows payments best', 'In the CV: not a word about it'], { on: 6, now: ['6@best', '6@not'], wait: '@best' }, GREEN);
    s += part(label(0, 534, 'After the talks: from place 6 to place 1', null, { left: X }), { on: 7, now: ['7@one'], wait: '@one' }) + w.note(X, 600, 'Example numbers', { on: 2, wait: '@hundred' });
    return { s: s };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 106, H = 98, R = [['The quick look at 200 CVs', 'Fast search', 'Rough, but good for thousands', 2, '@quick', '@fast', 'doc'], ['The talk with one person', 'Second step', 'The question and one text together', 3, '@talk', '@second', 'model'], ['The 20 people', 'Pool', 'The texts that the second step gets', 4, '@people', '@pool', 'data'], ['The 4 jobs', '4 places', 'For the model that writes the answer', 5, '@jobs', '@places', 'model']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'In the story', B) + text(M + 40, Y + 35, 'In the support bot', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 16) + '" width="430" height="66" rx="9"/>' + text(X + 28, y + 57, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 7) + '" width="516" height="84" rx="9"/>' + text(M + 40, y + 42, r[1], B) + k.icon(r[6], M + 508, y + 48), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 75, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 49) + ' H' + (M - 12), [M, y + 49], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 594, 'Different: the second step cannot go back to the pile', null, { left: X }), { on: 6, now: ['6@cannot'], wait: '@cannot' });
    return { s: s, dy: 6 };
  };

  // step 5: two boxes of glass. The text goes through the first one before the question comes
  S[5] = function () {
    var s = '', Y = [206, 412], G = function (i) { return { x: 540, y: Y[i], rx: -10, ry: -16 }; }, IN = function (i, m) { return Object.assign({ x: 218, y: Y[i], rx: -10, ry: -12 }, m); }, O = function (i, m) { return Object.assign({ x: 822, y: Y[i], rx: -10, ry: -12 }, m); }, T = [['Help text', 'sand', 'Long before'], ['Question', 'sky', 'Now']];
    s += w.txt(100, 140, 'Long before the question', { on: 3, now: ['3@long'], wait: 0 }, B) + w.txt(100, 346, 'Now', { on: 4, now: ['4@now'], wait: 0 }, B);
    s += part('<path d="M942,' + Y[0] + ' H962 V' + Y[1] + ' H942" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 4, cls: 'draw keep', wait: '@nearest' })) + part(label(0, 309, 'Nearest vectors', null, { left: 980 }), { on: 4, now: ['4@nearest'], wait: '@nearest' });
    s += w.card(100, 520, 520, ['Part 1: count equal words', 'Part 2: compare meaning, with vectors'], { on: 2, now: ['2@equal', '2@meaning'], wait: '@equal' }, NAVY) + w.card(652, 520, 532, ['No part reads both together', 'So the order is rough'], { on: 6, now: ['6@neither', '6@rough'], wait: '@neither' }, BAD);
    s += part(label(0, 134, 'Bi-encoder: two apart', null, { left: 916 }), { on: 7, now: ['7@bi', '7@two#2'], wait: '@bi' }) + part(label(540, 306, 'The same model'), { on: 4, now: ['7@model'], wait: '@gets' });
    s += v.scene([0, 1].map(function (i) { return v.glass('g5' + i, 196, 126, NET('n5' + i, -44).replace('width="220" height="190"', 'width="220" height="190"').replace('translateZ(-44px)', 'translateZ(-44px) scale(.72)'), { d: 84, r: 24, e: 7, step: 5 }) + v.solid('t5' + i, T[i][0], 200, 74, T[i][1], { d: 34, fs: 25 }) + v.solid('o5' + i, i ? '0.02, −0.05, ...' : '0.01, 0.007, ...', 200, 66, 'violet', { d: 32, fs: 24 }); }).join(''), { on: 0 }, 'q5c', d.CAM);
    var trip = function (i, a) { var A = IN(i), M = v.on(G(i), { x: 0, y: 0, z: -34 }), Z = O(i); M.s = .66; v.move('t5' + i, true, [[0, A], [a, A, v.IO], [a + 800, M, v.IO], [a + 1150, M, v.IO], [a + 1900, A]]); v.move('o5' + i, true, [[0, none(M)], [a + 950, none(M)], [a + 1050, M, v.OUT], [a + 1800, Z]]); };
    return { s: s, dy: 6, go: d.go(7, function (n) { [0, 1].forEach(function (i) { put('g5' + i, 1, G(i)); put('t5' + i, i ? n >= 4 : 1, IN(i)); put('o5' + i, n >= 3 + i, O(i)); }); }, {
      1: function () { [0, 1].forEach(function (i) { v.move('g5' + i, true, [[0, Object.assign({}, G(i), { ry: -52, z: -150 }), v.OUT], [1000 + i * 200, G(i)]]); }); v.move('t50', true, v.slide(IN(0), 400, 700, -240)); },
      3: function () { trip(0, L(3, '@vector', 300)); },
      4: function () { trip(1, L(4, '@gets', 0)); }
    }) };
  };

  // step 6: the question and one text go into one box
  S[6] = function () {
    var s = '', G = { x: 690, y: 250, rx: -10, ry: -15 }, A = function (i, m) { return Object.assign({ x: 250, y: 192 + i * 124, rx: -10, ry: -10 }, m); }, M = function (i, m) { var q = v.on(G, { x: 0, y: -48 + i * 96, z: -26 }); return Object.assign(q, m); }, Z = { x: 1070, y: 250, rx: -10, ry: -15 };
    s += part(label(690, 412, 'One model reads both'), { on: 1, now: ['1@same', '4@reads'], wait: '@same' }) + part(label(1070, 354, 'How well does it fit?'), { on: 3, now: ['3@how'], wait: '@number' });
    s += part(label(250, 412, 'Question and text'), { on: 1, off: 2, now: ['1@question'], wait: '@question' }) + part(label(1070, 146, 'Cross-encoder'), { on: 4, now: ['4@cross'], wait: '@cross' });
    s += w.card(90, 150, 356, ['The question', '$40 and $60'], { on: 2, now: ['2@forty'], wait: '@forty' }, NAVY) + w.card(90, 266, 356, ['“The amount ... is not', 'the one that you approved.”'], { on: 2, now: ['2@amount', '2@approved'], wait: '@amount' }, GREEN);
    s += part(label(0, 500, 'Cannot start before the question', null, { left: 90 }), { on: 5, now: ['5@before'], wait: '@cannot' }) + part(label(0, 500, 'Runs one time for each text', null, { left: 540 }), { on: 5, now: ['5@each'], wait: '@run' });
    s += v.scene(v.glass('g6', 356, 226, '', { d: 104, r: 30, e: 9, step: 5 }) + v.solid('a60', 'Agreed to $40, took $60', 310, 72, 'sky', { d: 34, fs: 24 }) + v.solid('a61', 'Payment does not match', 310, 72, 'sand', { d: 34, fs: 24 }) + v.solid('z6', '9 of 10', 170, 96, 'mint', { d: 40, fs: 34 }), { on: 0 }, 'q6c', d.CAM);
    return { s: s, dy: 6, go: d.go(5, function (n) { put('g6', 1, G); [0, 1].forEach(function (i) { put('a6' + i, 1, n >= 1 ? M(i) : A(i)); }); put('z6', n >= 3, Z); }, {
      1: function () { v.move('g6', true, [[0, Object.assign({}, G, { ry: -52, z: -160 }), v.OUT], [1000, G]]); [0, 1].forEach(function (i) { var a = L(1, i ? '@text' : '@question', 0) - 300; v.move('a6' + i, true, [[0, A(i, { x: 10, o: 0 }), v.OUT], [200 + i * 150, A(i, { x: 60 }), v.OUT], [800 + i * 150, A(i)], [Math.max(a, 1000 + i * 150), A(i), v.IO], [Math.max(a, 1000 + i * 150) + 1100, M(i)]]); }); },
      2: function () { [0, 1].forEach(function (i) { var a = L(2, i ? '@amount' : '@forty', 0), P = M(i), U = v.on(G, { x: 0, y: -48 + i * 96, z: 10 }); v.move('a6' + i, true, [[0, P], [a, P, v.IO], [a + 350, U, v.IO], [a + 900, P]]); }); },
      3: function () { var a = L(3, '@number', 0), P = v.on(G, { x: 0, y: 0, z: -60 }); P.s = .5; v.move('z6', true, [[0, none(P)], [a - 60, none(P)], [a, P, v.OUT], [a + 900, Z]]); }
    }) };
  };

  // step 7: twenty blocks get points, take a new order, and the first four go into the lift
  var NEW = t.sorted(t.POINTS), PL = function (i) { return NEW.indexOf(i); };
  S[7] = function () {
    var s = '', x = function (p) { return 120 + p * 54.6; }, Y = 208, A = function (p, m) { return Object.assign({ x: x(p), y: Y, rx: -12, ry: -8 }, m); }, G = { x: 250, y: 440, rx: -10, ry: -14 }, I = function (p, m) { return Object.assign(v.on(G, { x: -108 + p * 72, y: 0, z: -30 }), m); };
    s += t.places(142, { on: 1, wait: '@twenty' });
    var pts = function (ord, o) { return part(N(20).map(function (p) { var q = t.POINTS[ord ? ord[p] : p]; return '<text x="' + x(p).toFixed(1) + '" y="286" text-anchor="middle" style="font-size:22px;font-weight:' + (q > 7 ? 750 : 500) + ';fill:' + (q > 7 ? '#3E7A55' : '#5F6B85') + '">' + q + '</text>'; }).join(''), KP(o)); };
    s += pts(0, { on: 2, off: '3@gets', wait: '@points' }) + pts(NEW, { on: 3, wait: '@moves+500' }) + w.note(1184, 328, 'Points of our run, 0 to 10', { on: 2, wait: '@points' }, 'end');
    s += part(label(250, 562, 'The first 4'), { on: 4, now: ['4@first'], wait: '@first' }) + w.ar('M458,440 H520', [534, 440], { on: 4, now: ['4@model'], wait: '@model' }) + w.card(552, 392, 300, ['Chat model', 'It writes the answer'], { on: 4, now: ['4@model'], wait: '@model' }, VIO);
    s += part(label(0, 562, 'Rank: place', null, { left: 552 }), { on: 5, now: ['5@rank'], wait: '@rank' }) + part(label(0, 562, 'Re: again', null, { left: 728 }), { on: 5, now: ['5@re'], wait: '@re' }) + part(label(0, 442, 'Right text: from 6 to 1', null, { left: 894 }), { on: 3, now: ['3@one', '4@right'], wait: '@one' });
    s += v.scene(v.glass('g7', 318, 142, '', { d: 92, r: 22, e: 7, step: 5 }) + N(20).map(function (i) { return v.solid('b7' + i, t.ORDER[i], 46, 74, i === 5 ? 'mint' : 'sky', { d: 26, fs: 20 }); }).join(''), { on: 0 }, 'q7c', d.CAM);
    return { s: s, dy: 6, go: d.go(5, function (n) { put('g7', n >= 4, G); N(20).forEach(function (i) { var p = n >= 3 ? PL(i) : i; put('b7' + i, n >= 1, n >= 4 && p < 4 ? I(p) : A(p)); }); }, {
      1: function () { var a = L(1, '@twenty', 0) - 900; N(20).forEach(function (i) { v.move('b7' + i, true, v.slide(A(i), Math.max(100, a) + i * 60, 520, 260)); }); },
      2: function () { var a = L(2, '@reads', 0); N(20).forEach(function (i) { var b = a + i * 110; v.move('b7' + i, true, [[0, A(i)], [b, A(i), v.IO], [b + 160, A(i, { y: Y - 16 }), v.IO], [b + 360, A(i)]]); }); },
      3: function () { var a = L(3, '@gets', 0), b = L(3, '@moves', 0); N(20).forEach(function (i) { var c = i === 5 ? b : a + 200, up = i === 5 ? 120 : 0; v.move('b7' + i, true, [[0, A(i)], [c, A(i), v.IO], [c + 450, A((i + PL(i)) / 2, { z: i === 5 ? 140 : -30, y: Y - (i === 5 ? 26 : 0) }), v.IO], [c + 950, A(PL(i))]]); }); },
      4: function () { var a = L(4, '@first', 0); v.move('g7', true, [[0, none(Object.assign({}, G, { ry: -48, z: -140 }))], [60, Object.assign({}, G, { ry: -48, z: -140 }), v.OUT], [700, G]]); N(20).forEach(function (i) { var p = PL(i); if (p < 4) { var b = Math.max(700, a) + p * 160; v.move('b7' + i, true, [[0, A(p)], [b, A(p), v.IO], [b + 450, Object.assign(I(p), { y: I(p).y - 150 }), v.IN], [b + 850, I(p)]]); } else v.move('b7' + i, false, [[0, A(p)]]); }); }
    }) };
  };

  // step 8: one question five times, then twenty questions
  S[8] = function () {
    var s = '', X = 85, W = 480, R = 596, RW = 588, x = function (i) { return R + 34 + i * 27.4; }, dot = function (i, y, ok, o) { return part('<rect x="' + (x(i) - 10) + '" y="' + (y - 14) + '" width="20" height="28" rx="5" fill="' + (ok ? '#CDE5D5' : '#F3D9D0') + '" stroke="' + (ok ? GREEN : BAD) + '" stroke-width="1.6"/>', KP(o)); };
    s += w.ide(X, 106, W, 262, 'rerank.py', { on: 2, now: ['2@prompt'], wait: 0 }, 'the prompt') + w.who('Sam', 330, 360, 2, { on: 0, off: 2, now: ['1@sam'] }) + part('<g transform="translate(760 296) scale(1.15)">' + k.net('m8') + '</g>', KP({ on: 1, off: 2, now: ['1@small'], wait: '@small' })) + part(label(760, 420, 'Small chat model'), { on: 1, off: 2, now: ['1@small'], wait: '@small' }) + [['Score how well the passage', '@prompt'], ['answers the question,', '@prompt'], ['from 0 to 10.', '@points'], ['', 0], ['Question: {question}', '@question'], ['{passage}', '@text']].map(function (q, i) { return q[0] ? w.src(X + 12, 180 + i * 33, W - 24, i + 1, C.s(q[0]), { on: 2, now: ['2' + q[1]], wait: q[1] }) : ''; }).join('');
    s += w.paper(X, 392, W, 176, 'Right reason, 5 answers', NAVY, { on: 3, now: ['3@five'], wait: '@five' }) + w.row(X, 490, W, 'Old order', '0 of 5', { on: 3, now: ['3@old'], wait: '@old' }, w.BAD) + w.row(X, 538, W, 'New order', '5 of 5', { on: 3, now: ['3@all'], wait: '@all' }, w.G);
    s += w.paper(R, 106, RW, 300, '20 questions: right text in the first 4', NAVY, { on: 4, now: ['4@twenty'], wait: '@twenty' }) + [240, 350].map(function (y, j) { return N(20).map(function (i) { return part('<rect x="' + (x(i) - 10) + '" y="' + (y - 14) + '" width="20" height="28" rx="5" fill="#E9EEF6" stroke="#A9B8CF" stroke-width="1.6"/>', KP({ on: 4, wait: L(4, '@twenty', 0) + 300 + j * 200 + i * 60 })); }).join(''); }).join('');
    // the question at place 13 is right before and wrong after
    s += w.txt(R + 24, 206, 'Fast search alone', { on: 5, wait: '@alone' }) + part(text(R + RW - 24, 206, '13 of 20', { a: 'end', s: w.bold }), KP({ on: 5, wait: '@thirteen' })) + N(20).map(function (i) { return dot(i, 240, i < 13, { on: 5, wait: L(5, '@alone', 0) + i * 60 }); }).join('');
    s += w.txt(R + 24, 316, 'With the second step', { on: 5, wait: '@second' }) + part(text(R + RW - 24, 316, '19 of 20', { a: 'end', s: w.bold }), KP({ on: 5, wait: '@nineteen' })) + N(20).map(function (i) { return dot(i, 350, i !== 12, { on: 5, wait: L(5, '@second', 0) + i * 60 }); }).join('');
    s += part('<rect x="' + (x(12) - 16) + '" y="220" width="32" height="150" rx="9" fill="none" stroke="' + BAD + '" stroke-width="2.6"/>', KP({ on: 6, wait: '@one' }));
    s += w.card(R, 432, RW, ['One question got worse: from place 1 to 5', 'The second step can also be wrong'], { on: 6, now: ['6@falls', '7@wrong'], wait: '@falls' }, BAD) + w.note(R, 562, 'Real run: qwen3.5:4b, 20 texts', { on: 4, wait: '@twenty' });
    return { s: s, dy: 6 };
  };

  // step 9: three bars on one scale, then the two other kinds
  S[9] = function () {
    var s = '', X = 400, U = 26, bars = [['Fast search', .1, 'under 0.1 s', 2, '@fast', '#8DA3C4', '@tenth'], ['Chat model, one by one', 22, 'about 20 s', 3, '@chat', '#C07F6E', '@seconds'], ['Chat model, one call', 6, 'about 6 s', 4, '@all', '#84749B', '@six']];
    s += part('<path d="M' + X + ',112 V352" stroke="#B9C1D0" stroke-width="1.8"/>', KP({ on: 2, wait: 0 })) + w.txt(96, 134, 'Time for one question', { on: 2, wait: 0 }, B) + w.who({ who: 'cu14', pose: 'phone', top: '#5E7E9B', topD: '#4B6882', hair: '#2F2A2A', skin: '#A97C5F', skinD: '#946A50', beard: 1, pants: '#3A3F4F', pantsD: '#2D313F' }, 640, 360, 2, { on: 0, off: 2, now: ['1@waits'] }, { pose: 'phone' }, 'Your user') + part(label(640, 452, 'Waits for the answer'), { on: 1, off: 2, now: ['1@waits'], wait: '@waits' });
    bars.forEach(function (q, i) { var y = 180 + i * 72; s += w.txt(96, y + 8, q[0], { on: q[3], wait: q[4] }) + part(t.bar(X, y, Math.max(5, q[1] * U), q[5], 38), { on: q[3], cls: 'draw keep', wait: q[4] }) + part(text(X + Math.max(5, q[1] * U) + (i === 1 ? -16 : 16), y + 8, q[2], i === 1 ? { a: 'end', s: w.bold + ';fill:#fff' } : B), KP({ on: q[3], wait: q[6] })); });
    s += part(label(0, 324, '18 of 20 right', null, { left: 996 }), { on: 4, now: ['4@eighteen'], wait: '@eighteen' }) + part(label(0, 252, '19 of 20 right', null, { left: 996 }), { on: 3, now: [], wait: '@seconds' });
    s += k.e6(96, 398, 530, 'Small cross-encoder', 'About 1,800 texts a second', { on: 5, now: ['5@cross', '5@thousand'], wait: '@cross' }, GREEN) + k.e6(654, 398, 530, 'Rented reranker', 'Your texts go to another company', { on: 6, now: ['6@rent', '6@company'], wait: '@rent' }, NAVY);
    s += w.note(96, 540, 'Listed for a V100 graphics card. We did not run it.', { on: 5, wait: '@makers' }) + w.note(96, 574, 'Our runs: qwen3.5:4b, 20 short texts', { on: 3, wait: '@seconds' });
    return { s: s, dy: 6 };
  };

  // step 10: a tray with five places. The right block stays outside
  S[10] = function () {
    var s = '', M = [0, 1, 2, 3, 4, 5, 6, 7], O5 = [0, 1, 2, 3, 4].sort(function (a, b) { return t.POINTS[b] - t.POINTS[a] || a - b; }), x = function (p) { return 190 + p * 104 + (p > 4 ? 96 : 0); }, Y = 236, A = function (p, m) { return Object.assign({ x: x(p), y: Y, rx: -10, ry: -10 }, m); }, G = { x: x(2), y: Y, rx: -10, ry: -10 };
    s += part(label(x(2), 134, 'Pool: 5 texts'), { on: 2, now: ['2@five', '5@pool'], wait: '@five' }) + part(label(x(5) + 8, 134, 'Outside'), { on: 2, now: ['2@outside'], wait: '@outside' }) + part(label(x(2), 356, 'New order, no answer'), { on: 3, now: ['3@none'], wait: '@none' });
    s += part(label(x(2), 356, 'The second step reads only these'), { on: 1, off: 3, now: ['1@only'], wait: '@only' });
    s += part(label(x(5) + 8, 356, 'The right text'), { on: 2, now: ['2@right'], wait: '@right' });
    s += w.term(96, 408, 560, 176, 'Terminal', { on: 4, now: ['4@error'], wait: '@error' }) + w.cmd(108, 480, 536, '$ python emma_pool.py --llm --pool 5', { on: 4, wait: '@error' }) + w.cmd(108, 524, 536, 'R11 is not in this list', { on: 4, now: ['4@tells'], wait: '@four' });
    s += w.card(690, 408, 494, ['The model still gets 4 texts', 'No error, but a wrong answer'], { on: 4, now: ['4@model'], wait: '@model' }, BAD) + w.card(690, 508, 494, ['Right text not in the pool?', 'Repair the search first'], { on: 5, now: ['5@repair'], wait: '@not' }, GREEN);
    s += v.scene(v.glass('g10', 5 * 104 + 22, 132, '', { d: 96, r: 24, e: 8, step: 5 }) + M.map(function (i) { return v.solid('b10' + i, t.ORDER[i], 82, 92, i === 5 ? 'mint' : 'sky', { d: 32, fs: 26 }); }).join('') + v.solid('x10', 'R11', 82, 92, 'clay', { d: 32, fs: 26 }), { on: 0 }, 'q10c', d.CAM);
    var IN = function (p, m) { return A(p, Object.assign({ z: -26 }, m)); };
    return { s: s, dy: 6, go: d.go(5, function (n) { put('g10', n >= 2, G); M.forEach(function (i) { put('b10' + i, i !== 5 || n < 2, i < 5 && n >= 2 ? IN(n >= 3 ? O5.indexOf(i) : i) : A(i)); }); put('x10', n >= 2, A(5)); }, {
      1: function () { M.forEach(function (i) { v.move('b10' + i, true, v.slide(A(i), 200 + i * 110, 600, 300)); }); },
      2: function () { var a = L(2, '@five', 0), T = Object.assign({}, G, { y: Y - 190, z: 60 }), b = L(2, '@outside', -200); v.move('g10', true, [[0, none(T)], [a, none(T)], [a + 60, T, v.IN], [a + 620, G]]); for (var i = 0; i < 5; i++) v.move('b10' + i, true, [[0, A(i)], [a + 300, A(i), v.IO], [a + 620, IN(i)]]); d.swap('b105', 'x10', [[0, A(5)], [b, A(5), v.IO], [b + 300, A(5, { y: Y - 24 }), v.IN], [b + 640, A(5), v.IO], [b + 900, A(5)]], b + 300); },
      3: function () { var a = L(3, '@puts', 0); for (var i = 0; i < 5; i++) (function (i) { var p = O5.indexOf(i); v.move('b10' + i, true, [[0, IN(i)], [a, IN(i), v.IO], [a + 450, IN((i + p) / 2, { z: p < i ? 20 : -50 }), v.IO], [a + 950, IN(p)]]); })(i); }
    }) };
  };
})();
