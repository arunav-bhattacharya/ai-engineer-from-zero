/* Steps 2 to 4 and 13 to 15 (5 to 12: scenes3.js, 16 to 18 and 21: scenes4.js): the two waits, the bus (steps 3 and 4 only), the trip of the weights, the batch, the free places, the wait before the first word, the knee, more places, cheaper trips. */
(function () {
  var k = KIT, S = k.S, t = k.v8, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var R = { rx: -10, ry: -12 }, at = function (x, y, m) { return Object.assign({ x: x, y: y }, R, m); };
  var MAX = k.CAST.Max;

  // step 2: the first word and the later words, in the morning and at noon
  S[2] = function () {
    var s = '', X = 254, W = 930, x0 = 470, u = 150, bar = function (y, first, on, wt, c) { var w1 = Math.max(10, first * u); return part('<rect x="' + x0 + '" y="' + (y - 17) + '" width="' + w1 + '" height="34" rx="' + Math.min(9, w1 / 2) + '" fill="' + c + '"/>', KP({ on: 5, now: [], wait: wt })) + part([0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (x0 + w1 + 8 + i * 22) + '" y="' + (y - 13) + '" width="14" height="26" rx="5" fill="#7FA8E8"/>'; }).join(''), KP({ on: 6, now: ['6@time'], wait: '@time' })); };
    s += w.who('Max', 150, 350, 2, { on: 0, now: ['1@max', '3@max'] });
    s += w.card(X, 106, 456, ['The support chat', 'Max builds it'], { on: 1, off: 2, now: ['1@chat'], wait: '@chat' }, NAVY) + w.card(X + 474, 106, 456, ['An open model', 'On the server of his team'], { on: 1, off: 2, now: ['1@model', '1@server'], wait: '@model' }, GREEN);
    s += w.issue(X, 106, W, 126, 'The chat is slow at noon', 91, { on: 2, now: ['2@issue'], wait: '@issue' }, { repo: 'support / chat', by: 'reported by support' });
    s += w.paper(X, 256, W, 214, 'Time until the words come', '#8793AC', { on: 3, now: [], wait: '@measures' });
    s += part(text(X + 24, 366, 'In the morning', B) + text(X + 24, 430, 'At noon', B), KP({ on: 3, wait: '@measures' })) + bar(358, .2, 5, '@fifth', '#7FB89A') + bar(422, 2.96, 5, '@three', '#C9604A') + part(text(1160, 366, '0.2 s', { s: w.bold, a: 'end' }), KP({ on: 5, now: [], wait: '@fifth' })) + part(text(1160, 430, '3.0 s', { s: w.bold, a: 'end' }), KP({ on: 5, now: [], wait: '@three' }));
    s += w.card(X, 494, 456, ['The first word', 'How long does the user wait?'], { on: 3, now: ['3@first', '5@first'], wait: '@first' }, BAD) + w.card(X + 474, 494, 456, ['The later words', 'The time between two words'], { on: 4, now: ['4@time', '6@words'], wait: '@second' }, NAVY);
    s += w.note(X, 622, 'Measured with a practice server', { on: 5, wait: '@fifth' });
    return { s: s, dy: 6 };
  };

  // step 3: the bus at the airport
  S[3] = function () {
    var g = { x: 408, y: 412, f: 1.28 }, H = t.L, X = 780, W = 404, s = t.ground(g, { on: 0 }, { wall: 1 }) + t.sign(g, { on: 0 }) + t.vanB(g, { on: 0, now: ['1@bus', '2@drive'] });
    // one guest, then eight. At the stop, three get off (seats 3, 5, 7), and two of the line take their seats; the last one of the line makes the bus full
    var EZ = 'cubic-bezier(.4,0,.2,1)', LINE = [{ who: 'cu4' }, { who: 'cu9' }, { who: 'cu12' }], LU = [-20, -46, -72], LV = -80, OUT = [3, 5, 7], OU = [54, 78, 100], D = [30, -50], d = function (u, v) { var a = t.at(g, D[0], D[1]), b = t.at(g, u, v); return [a[0] - b[0], a[1] - b[1]]; };
    H.slice(0, 8).forEach(function (h, i) {
      var o = OUT.indexOf(i), j = o; s += t.guest(g, i, h, { on: 2, off: o < 0 ? 0 : '3@get+' + (o * 130 + 100), now: [], wait: i ? '@eight+' + (i * 60 - 60) : '@one' });
      if (j >= 0) s += t.guest(g, i, LINE[j], j < 2 ? { on: 3, now: [], wait: '@take+' + (j * 260 + 250) } : { on: 4, now: [], wait: '@full+250' });
    });
    s += t.vanF(g, { on: 0 });
    [2, 1, 0].forEach(function (j) { s += t.man(g, LU[j], LV, LINE[j], { on: 3, off: j < 2 ? '3@take+' + (j * 260 + 250) : '4@full+250', now: [], wait: '@each+' + j * 90 }, { pose: 'stand' }, 'ln' + j); });
    OUT.forEach(function (i, j) { s += t.man(g, OU[j], LV, H[i], { on: 3, off: '3@seats+' + (400 + j * 80), now: [], wait: '@get+' + (j * 130 + 100) }, { pose: 'stand' }, 'ou' + j); });
    s += t.man(g, LU[1], LV, MAX, { on: 4, now: ['4@new', '5@guest'], wait: '@new' }, { pose: 'stand' });
    s += part(label(300, 598, 'Eight seats'), { on: 1, off: 4, now: ['1@eight'], wait: '@eight' }) + part(label(300, 598, 'The bus is full'), { on: 4, now: ['4@full'], wait: '@full' });
    s += w.card(X, 122, W, ['The drive', 'The same time for one or eight'], { on: 2, now: ['2@drive', '2@same'], wait: '@drive' }, NAVY) + w.card(X, 242, W, ['At each stop', 'Some get off, others get in'], { on: 3, now: ['3@some', '3@people'], wait: '@stop' }, GREEN) + w.card(X, 362, W, ['At noon', 'A new guest waits in the line'], { on: 4, now: ['4@line'], wait: '@noon' }, BAD) + w.card(X, 482, W, ['A faster drive?', 'The guest needs a seat'], { on: 5, now: ['5@seat'], wait: '@faster' }, NAVY);
    return { s: s, go: {
      3: function (mv) {
        OUT.forEach(function (q, j) { var a = L(3, '@get', 0) + j * 130, p = d(OU[j], LV); k.fly('ou' + j, mv, [[0, p, 1], [a, p, 1, EZ], [a + 750, [0, 0], 1]]); });
        [0, 1].forEach(function (j) { var a = L(3, '@people', 0) + j * 260, p = d(LU[j], LV); k.fly('ln' + j, mv, [[0, [0, 0], 1], [a, [0, 0], 1, EZ], [a + 850, p, 1]]); });
      },
      4: function (mv) { var a = L(4, '@bus', 0) - 250, p = d(LU[2], LV); k.fly('ln2', mv, [[0, [0, 0], 1], [a, [0, 0], 1, EZ], [a + 850, p, 1]]); }
    } };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 106, H = 98, R = [['The drive to the next stop', 'One step of the chip', 'One new piece of each answer', 2, '@drive', '@step', 'serve'], ['A guest', 'The question of one user', 'It rides until its answer ends', 3, '@guest', '@question', 'data'], ['A seat', 'A place in the group', 'Eight questions at one time', 3, '@seat', '@place', 'model'], ['The line at the stop', 'The wait for the first word', 'It is long at noon', 4, '@line', '@wait', 'doc']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'At the airport', B) + text(M + 40, Y + 35, 'On the chip', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 16) + '" width="430" height="66" rx="9"/>' + text(X + 28, y + 57, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 7) + '" width="516" height="84" rx="9"/>' + text(M + 40, y + 42, r[1], B) + k.icon(r[6], M + 508, y + 48), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 75, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 49) + ' H' + (M - 12), [M, y + 49], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 594, 'Different: the notes about an answer get longer', null, { left: X }), { on: 5, now: ['5@notes'], wait: '@notes' });
    return { s: s, dy: 6 };
  };





  // step 13: one question goes through the line, then its prompt is read, then the first word comes
  S[13] = function () {
    var s = '', A = at(190, 246), G1 = at(480, 246), I1 = at(478, 243, { z: -28 }), G2 = at(810, 246), I2 = at(808, 243, { z: -28 }), F = at(1090, 246), row = function (y, a, b, val, on, wt, wd, c) { return part('<rect class="hl" x="97" y="' + (y - 30) + '" width="1075" height="46" rx="9"/>' + text(112, y, a, B), KP({ on: on, now: [on + wt], wait: wt })) + part('<rect x="430" y="' + (y - 21) + '" width="' + wd + '" height="28" rx="8" fill="' + c + '"/>' + text(1150, y, val, { a: 'end', s: w.bold }), KP({ on: on, now: [], wait: b })); };
    s += part(label(480, 376, 'One: the line'), { on: 2, now: ['2@first', '2@line'], wait: '@first' }) + part(label(810, 376, 'Two: read the prompt'), { on: 3, now: ['3@reads', '3@prefill'], wait: '@reads' }) + part(label(1090, 376, 'First token'), { on: 3, now: ['3@first'], wait: '@first' }) + part(label(190, 376, 'A question'), { on: 1, off: 2, now: [], wait: 0 });
    s += w.paper(85, 420, 1099, 152, 'The reading alone, on our laptop', '#8793AC', { on: 4, now: [], wait: '@laptop' }) + row(508, 'A short question', '@tenth', '0.09 seconds', 4, '@short', 20, '#7FB89A') + row(554, 'A long text in front', '@half', '2.5 seconds', 5, '@long', 540, '#C9604A');
    s += part(label(640, 614, 'Find out which wait you have'), { on: 6, now: ['6@find'], wait: '@find' });
    s += v.scene(v.glass('g8', 220, 168, '', { d: 104, r: 26, e: 8, step: 5 }) + v.glass('h8', 220, 168, '', { d: 104, r: 26, e: 8, step: 5 }) + v.solid('q8', 'Question', 160, 78, 'sky', { d: 38, fs: 29 }) + v.solid('f8', 'Your', 130, 78, 'mint', { d: 38, fs: 30 }), { on: 0 }, 'q8c', d.CAM);
    return { s: s, dy: 0, go: d.go(6, function (n) { put('g8', n >= 2, G1); put('h8', n >= 3, G2); put('q8', n >= 1, n < 2 ? A : n < 3 ? I1 : I2); put('f8', n >= 3, F); }, {
      1: function () { v.move('q8', true, v.drop(A, 500, 460, 160)); },
      2: function () { v.move('g8', true, v.slide(G1, 100, 640, 220)); var a = Math.max(700, L(2, '@waits', 0)); v.move('q8', true, [[0, A], [a, A, v.IO], [a + 260, at(290, 210, { z: 60 }), v.IO], [a + 900, I1]]); },
      3: function () { v.move('h8', true, v.slide(G2, 100, 640, 220)); var a = Math.max(700, L(3, '@reads', 0)); v.move('q8', true, [[0, I1], [a, I1, v.IO], [a + 300, at(560, 200, { z: 70 }), v.IO], [a + 900, I2]]); var b = Math.max(a + 1000, L(3, '@first', 0)); v.move('f8', true, [[0, at(940, 246, { s: .001 })], [b, at(940, 246, { s: .001 }), v.OUT], [b + 240, at(960, 246, { z: 50 }), v.IO], [b + 800, F]]); }
    }) };
  };

  // step 14: the run of the load test, as solid bars for the tokens and a line for the wait
  var RUN = [[1, 33, .20], [2, 61, .21], [4, 111, .22], [8, 175, .25], [16, 175, 2.96]];
  S[14] = function () {
    var s = '', X0 = 150, U = 118, y0 = 330, h = function (v0) { return v0 * 1.02; }, BX = function (i) { return X0 + 70 + i * U; }, hot = ['@one', '@one+300', '@eight-200', '@eight', '@sixteen'];
    s += part('<path d="M' + X0 + ',' + y0 + ' H' + (X0 + 5 * U + 24) + '" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>' + k.small(85, 132, 'Tokens in a second, all users together') + RUN.map(function (r, i) { return k.small(BX(i), y0 + 32, r[0] + (r[0] > 1 ? ' users' : ' user'), 'middle'); }).join(''), KP({ on: 1, wait: 0 }));
    s += RUN.map(function (r, i) { return part(text(BX(i), y0 - h(r[1]) - 26, String(r[1]), { a: 'middle', s: w.bold }), KP({ on: i < 4 ? 3 : 4, now: i > 2 ? ['4@same'] : [], wait: hot[i] })); }).join('');
    s += part(k.small(85, 416, 'Wait for the first word') + '<path d="M' + X0 + ',600 H' + (X0 + 5 * U + 24) + '" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>', KP({ on: 1, wait: 0 })) + RUN.map(function (r, i) { var H = r[2] * 46; if (i > 3) { var a = L(5, '@wait', 0), b = Math.max(a + 1400, L(5, '@three', 0)), Z = [0, 1, 2, 3, 4, 5]; return Z.map(function (q) { return part('<rect x="' + (BX(i) - 32) + '" y="' + (600 - H * (q + 1) / 6 + 1).toFixed(1) + '" width="64" height="' + (H / 6 - 2).toFixed(1) + '" rx="5" fill="#C9604A"/>', KP({ on: 5, now: [], wait: a + q * (b - a) / 5 })); }).join('') + part(text(BX(i), 600 - H - 12, r[2].toFixed(2) + ' s', { a: 'middle', s: w.bold }), KP({ on: 5, now: ['5@three'], wait: '@three' })); } return part((i === 3 ? '<rect class="hl" x="' + (BX(i) - 44) + '" y="' + (600 - H - 38).toFixed(1) + '" width="88" height="' + (H + 44).toFixed(1) + '" rx="9"/>' : '') + '<rect x="' + (BX(i) - 32) + '" y="' + (600 - H).toFixed(1) + '" width="64" height="' + H.toFixed(1) + '" rx="6" fill="' + (i > 3 ? '#C9604A' : '#7FB89A') + '"/>' + text(BX(i), 600 - H - 12, r[2].toFixed(2) + ' s', { a: 'middle', s: w.bold }), KP({ on: 3, now: i === 3 ? ['5@quarter'] : [], wait: '@word' })); }).join('');
    s += part('<path d="M' + (BX(3) + 40) + ',' + (y0 - h(RUN[3][1]) - 34) + ' H' + (BX(4) - 40) + '" stroke="#8793AC" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>', KP({ on: 4, wait: '@same' }));
    s += w.card(800, 126, 384, ['A practice server', 'Eight places'], { on: 2, now: ['2@practice', '2@eight'], wait: '@practice' }, NAVY) + w.card(800, 246, 384, ['From 1 to 8 users', 'More tokens, no wait'], { on: 3, now: ['3@one', '3@fast'], wait: '@one' }, GREEN) + w.card(800, 366, 384, ['With 16 users', 'No more tokens, a long wait'], { on: 4, now: ['4@sixteen', '5@wait'], wait: '@sixteen' }, BAD) + w.card(800, 486, 384, ['The knee: 8 users', 'After it, only the line grows'], { on: 6, now: ['6@knee', '6@line'], wait: '@knee' }, NAVY);
    s += v.scene(RUN.map(function (r, i) { return v.solid('b9' + i, '', 58, h(r[1]), i < 4 ? 'blue' : 'sky', { d: 30, fs: 20 }); }).join(''), { on: 0 }, 'q9c', d.CAM);
    var P = function (i) { return { x: BX(i), y: y0 - 3 - h(RUN[i][1]) / 2, rx: -8, ry: -16 }; };
    return { s: s, dy: 0, go: d.go(6, function (n) { RUN.forEach(function (r, i) { put('b9' + i, n >= (i < 4 ? 3 : 4), P(i)); }); }, {
      3: function () { [0, 1, 2, 3].forEach(function (i) { v.move('b9' + i, true, v.drop(P(i), Math.max(0, L(3, hot[i], 0) - 200), 460, 130)); }); }, 4: function () { v.move('b94', true, v.drop(P(4), Math.max(0, L(4, '@sixteen', 0) - 200), 460, 130)); }
    }) };
  };

  // step 15: a chip with sixteen holes
  S[15] = function () {
    var N = { x: 372, y: 286, rx: 50, rz: -20, s: .74 }, F = d.chip('c10', 4, 4, N), E = Array.from({ length: 16 }, function (q, i) { return i; }), X = 720, W = 464, s = '';
    s += w.card(X, 112, W, ['No line, and more tokens', '261 in a second, before: 175'], { on: 2, now: ['2@nobody', '2@more'], wait: '@nobody' }, GREEN) + w.card(X, 232, W, ['Each user gets the words more slowly', '59 thousandths of a second for a token'], { on: 3, now: ['3@slowly'], wait: '@slowly' }, BAD) + w.card(X, 352, W, ['The limit was 50', 'No answer was in time'], { on: 4, now: ['4@limit', '4@all'], wait: '@limit' }, BAD) + w.card(X, 472, W, ['Each place needs memory', 'For the notes: the KV cache'], { on: 5, now: ['5@memory', '6@memory'], wait: '@place' }, VIO);
    s += part(label(372, 560, 'Sixteen places'), { on: 1, now: ['1@sixteen'], wait: '@sixteen' }) + part(label(X + W / 2, 604, 'Each extra place has a price'), { on: 6, now: ['6@extra'], wait: '@extra' }) + w.note(85, 622, 'The same practice server, 16 users', { on: 2, wait: '@nobody' });
    s += v.scene(F.wrap(E.map(function (i) { return d.q('e10' + i, i < 8 ? 'mint' : 'sky', '?', 48); }).join('')), { on: 0 }, 'q10c', d.CAM);
    return { s: s, dy: 6, go: d.go(6, function (n) { F.rest(N); E.forEach(function (i) { put('e10' + i, n >= 1, F.hole(i)); }); }, {
      1: function () { v.move('c10', true, [[0, Object.assign({}, N, { rz: -56, z: -200 }), v.OUT], [1100, N]]); var a = Math.max(1000, L(1, '@sixteen', 0)); E.forEach(function (i) { var p = F.hole(i), u = F.hole(i, { z: 200 }), b = a + i * 110; v.move('e10' + i, true, [[0, Object.assign({}, u, { s: .001 })], [b, Object.assign({}, u, { s: .001 }), v.OUT], [b + 140, u, 'ease-in'], [b + 440, p]]); }); },
      3: function () { var a = L(3, '@work', 0); E.forEach(function (i) { var p = F.hole(i); v.move('e10' + i, true, [[0, p], [a + i * 60, p, v.IO], [a + i * 60 + 260, F.hole(i, { z: 62 }), v.IO], [a + i * 60 + 620, p]]); }); }
    }) };
  };

})();
