/* Steps 1 to 9: the code runs, a shape, the block and its heads, the direct cut, the sheets of the guests, the two steps, the scores, the residual */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, u = k.dv, KP = w.KP, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, BAD = k.BAD, B = w.B, C = k.tokd, G = w.G, BADT = w.BAD, J = k.CAST.Jack, L = t.L;
  var tab = function (x, y, z, o, n) { return t.gr(x, y, n || 3, 8, z, function (r) { return t.C[r]; }, o); };

  // step 2: the code runs, the loss stays
  S[2] = function () {
    var s = t.desk(J, 190, 330, 1.6, { on: 0, now: ['1@jack'] }, 'Jack'), X = 390, W = 420, Z = 838;
    s += w.card(96, 470, 262, ['Server of the team', 'Runs Llama 3 8B'], { on: 0, now: ['1@server'] });
    s += w.ide(X, 112, W, 262, 'block.py', { on: 0, now: ['2@writes'] }) + [[C.k('def') + ' ' + C.f('block') + '(x):', '@writes'], ['  x = x + ' + C.f('attention') + '(x)', '@block'], ['  x = x + ' + C.f('network') + '(x)', '@scratch'], ['  ' + C.k('return') + ' x', '@scratch']].map(function (q, i) { return w.src(X + 12, 188 + i * 44, W - 24, i + 1, q[0], { on: i ? 2 : 0, wait: i ? L(2, q[1]) + (i === 3 ? 300 : 0) : 0 }); }).join('');
    s += [0, 1, 2, 3].map(function (i) { return part('<rect class="hl" x="' + (Z - 6) + '" y="' + (112 + i * 70) + '" width="358" height="62" rx="11"/><rect class="sheet" x="' + Z + '" y="' + (118 + i * 70) + '" width="346" height="50" rx="9"/>' + text(Z + 173, 151 + i * 70, ['Block 1', 'Block 2', 'Block 3', '. . . and many more'][i], { a: 'middle', s: w.bold }), KP({ on: 0, now: ['1@inside'], wait: 300 + i * 220 })); }).join('');
    s += w.term(X, 402, 794, 222, 'Training', { on: 2, wait: '@trains', now: ['2@trains'] }) + w.cmd(X + 12, 476, 770, '$ uv run python train.py', { on: 2, wait: '@trains+300' }) + ['step  100   loss 2.31', 'step  500   loss 2.30', 'step 2000   loss 2.31'].map(function (q, i) { return w.cmd(X + 12, 516 + i * 38, 400, q, { on: 3, now: ['3@number', '4@same'], wait: L(3, '@number') + i * 500 }); }).join('');
    s += part('<text class="mono term" x="860" y="516">no error</text>', { on: 4, cls: 'code dark', wait: '@error' }) + part('<text class="mono term" x="860" y="554" style="fill:#FF6B5E">The loss must fall</text>', { on: 3, cls: 'code dark', wait: '@fall' });
    s += part(label(0, 602, 'Where is the fault?', null, { left: 96 }), { on: 5, now: ['5@where'], wait: '@where' });
    return { s: s, dy: 4 };
  };

  // 3D diagrams: the pieces of the three words from the opening, as solid blocks, and one glass tray for each head
  var v3 = k.low, CAM = [2600, '40% 30%'], INK = '#1B2438', C3 = [['#B4C7F0', '#96B0E4', '#829FDA', '#6280BD', INK], ['#AEDDD7', '#90CBC4', '#7ABAB2', '#57968E', INK], ['#D3C8F0', '#BFB1E5', '#AD9DD9', '#8775BB', INK]], P3 = [['#DDE6FA', '#CEDAF5', '#BECDEF', '#98ABD8', INK], ['#D9F0EC', '#C8E7E2', '#B5DBD5', '#86B9B1', INK], ['#EDE7FA', '#E1D9F5', '#D3C8EE', '#AA9AD4', INK]];
  var put = function (id, P) { v3.move(id, false, [[0, P]]); }, off = function (P) { return Object.assign({}, P, { o: 0 }); }, pc = function (id, i, W, H, name) { return v3.solid(id, name || (i >> 1) + 1 + 'ab'[i % 2], W || 98, H || 44, (i % 2 ? P3 : C3)[i >> 1], { d: 30, fs: 24, r: 12 }); };
  // a piece flies from one place to another one: it comes nearer on its way
  var fly = function (P, Q, a, ms) { ms = ms || 850; return [[0, off(P)], [a, off(P)], [a + 80, P, v3.IO], [a + ms * .5, { x: (P.x + Q.x) / 2, y: Math.min(P.y, Q.y) - 26, z: 130, rx: P.rx, ry: P.ry }, v3.IO], [a + ms, Q]]; };
  var WORDS = ['Dog', 'bites', 'man'];
  // step 3: the shape is the size of the table
  S[3] = function () {
    var s = '', X = 250, Z = 44, y = function (i) { return 176 + i * 62; }, i;
    s += part('<rect class="sheet" x="96" y="112" width="560" height="510" rx="12"/>' + text(122, 152, 'A text with three tokens', B), KP({ on: 0 }));
    for (i = 0; i < 3; i++) s += t.box(122, y(i), 104, 46, 0, WORDS[i], { on: i ? 2 : 1, now: ['2@tokens'], wait: i ? L(2, '@three') + i * 200 : 0 }) + t.gr(X, y(i) + 1, 1, 8, Z, function () { return t.C[i]; }, { on: 3, now: ['3@eight'], wait: L(3, '@eight') + i * 200 });
    s += t.ar('M242,176 V340', [242, 354], { on: 4, wait: '@rows' }, NAVY, { a: 90 }) + part(label(174, 400, '3 rows'), { on: 4, now: ['4@rows'], wait: '@rows' }) + t.ar('M250,372 H586', [602, 372], { on: 4, wait: '@columns' }) + part(label(430, 408, '8 columns'), { on: 4, now: ['4@columns'], wait: '@columns' });
    s += part('<path d="M122,452 H630" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 6, wait: 0 })) + w.txt(122, 484, 'A text with two tokens', { on: 6, wait: 0 }, B);
    for (i = 0; i < 2; i++) s += t.box(122, 502 + i * 54, 104, 46, 0, ['Dog', 'bites'][i], { on: 6, now: [], wait: '@two' }) + (function (i) { return t.gr(X, 503 + i * 54, 1, 8, Z, function () { return t.C[i]; }, { on: 6, wait: '@two' }); })(i);
    s += w.term(690, 112, 494, 300, 'Python', { on: 0, now: ['5@python'] }) + w.cmd(702, 184, 470, '&gt;&gt;&gt; text = "Dog bites man"', { on: 0 }) + w.cmd(702, 226, 470, '&gt;&gt;&gt; x.shape', { on: 5, now: ['5@shape'], wait: '@python' }) + w.cmd(702, 268, 470, '(3, 8)', { on: 5, now: ['5@three'], wait: '@three' }) + w.cmd(702, 324, 470, '&gt;&gt;&gt; short.shape', { on: 6, wait: '@shape' }) + w.cmd(702, 366, 470, '(2, 8)', { on: 6, now: ['6@two#2'], wait: '@shape+300' });
    s += u.duo(690, 440, 494, 'What a shape says', 'The size: rows and columns', { on: 7, now: ['7@size'], wait: 0 }, '#7FA487') + u.duo(690, 548 - 4, 494, 'What it does not say', 'If the numbers are right', { on: 7, now: ['7@nothing'], wait: '@nothing' }, RED);
    s += u.duo(690, 440, 494, 'First check: the sizes', 'Is a table too small or too large?', { on: 1, off: 2, now: ['1@sizes'], wait: '@size' }, NAVY);
    return { s: s, dy: 2 };
  };

  // step 4: the block keeps the size; attention with two heads
  S[4] = function () {
    var s = '', y = 172, X = [122, 262, 402], H = [660, 926];
    s += tab(96, y - 33, 22, { on: 0, now: ['1@table'] }) + t.h(284, 330, y, { on: 0 }) + '' + t.h(524, 572, y, { on: 1, wait: '@comes' }) + tab(584, y - 33, 22, { on: 1, now: ['1@same', '2@output'], wait: '@comes' }) + t.h(772, 820, y, { on: 2, wait: '@directly' }) + '' + t.txt(1040, y + 8, '. . .', { on: 2, wait: '@next' }, B);
    s += t.txt(184, y + 66, '(3, 8)', { on: 0 }, { a: 'middle' }) + t.txt(672, y + 66, '(3, 8)', { on: 1, wait: '@same' }, { a: 'middle' });
    s += w.paper(96, 290, 526, 332, 'Attention', '#5E9698', { on: 3, now: ['3@attention'], wait: 0 }) + WORDS.map(function (q, i) { return t.box(X[i], 480, 116, 56, 0, q, { on: 3, wait: 200 + i * 160, now: i === 2 ? ['4@token'] : ['4@before'] }); }).join('');
    s += t.ar('M320,472 C312,424 204,424 186,462', [181, 473], { on: 4, wait: '@information' }, NAVY, { a: 112 }) + t.ar('M452,472 C440,424 344,424 326,462', [321, 473], { on: 4, wait: '@information' }, NAVY, { a: 112 }) + t.ar('M474,472 C450,376 196,376 166,460', [162, 473], { on: 4, wait: '@before' }, NAVY, { a: 105 }) + t.txt(122, 588, 'Each token reads the tokens before it', { on: 4, wait: '@before' });
    s += [0, 1].map(function (h) { return part(text(H[h] + 129, 326, 'Head ' + (h + 1), { a: 'middle', s: w.bold }), KP({ on: 5, wait: L(5, '@two') + h * 300 })) + t.txt(H[h] + 129, 610, '4 numbers each', { on: 6, wait: '@four' }, { a: 'middle' }) + t.txt(H[h] + 129, 472, '?', { on: 5, off: '6@four', wait: L(5, '@side') + h * 300 }, { a: 'middle', s: 'font-weight:650;font-size:52px' }); }).join('');
    s = v3.scene(v3.solid('b4a', 'Block', 158, 78, 'white', { d: 66, fs: 24, r: 16 }) + v3.solid('b4b', 'Next block', 176, 78, 'white', { d: 66, fs: 24, r: 16 }) + [0, 1].map(function (h) { return v3.glass('g4' + h, 226, 218, '', { d: 74, r: 24, e: 7 }) + [0, 1, 2].map(function (i) { return pc('p4' + h + i, i * 2 + h, 176, 48, WORDS[i]); }).join(''); }).join(''), { on: 0 }, 'c4', CAM) + s;
    s += part(label(922, 262, 'How does he cut the table?'), { on: 7, now: ['7@cut'], wait: '@cut' });
    var BA = { x: 427, y: y + 2, rx: -10, ry: -12 }, BB = { x: 925, y: y + 2, rx: -10, ry: -12 }, GP = function (h) { return { x: H[h] + 129, y: 456, rx: -10, ry: -10 }; }, in4 = function (h, i) { return v3.on(GP(h), { x: 0, y: -64 + i * 64, z: -16 }); }, go = {};
    for (var n = 0; n < 8; n++) (function (n) { go[n] = function (mv) {
      put('b4a', BA); put('b4b', n >= 2 ? BB : off(BB)); [0, 1].forEach(function (h) { put('g4' + h, n >= 5 ? GP(h) : off(GP(h))); [0, 1, 2].forEach(function (i) { put('p4' + h + i, n >= 6 ? in4(h, i) : off(in4(h, i))); }); });
      if (n === 1) v3.move('b4a', mv, [[0, BA], [L(1, '@block'), BA, v3.IO], [L(1, '@block') + 350, Object.assign({}, BA, { z: 70 }), v3.IO], [L(1, '@block') + 950, BA]]);
      if (n === 2) v3.move('b4b', mv, v3.slide(BB, L(2, '@directly'), 620, 160));
      if (n === 5) [0, 1].forEach(function (h) { v3.move('g4' + h, mv, v3.slide(GP(h), L(5, '@two') + h * 300, 700, 160)); });
      if (n === 6) [0, 1].forEach(function (h) { [0, 1, 2].forEach(function (i) { v3.move('p4' + h + i, mv, v3.drop(in4(h, i), L(6, '@four') + (2 - i) * 170 + h * 120, 560)); }); });
    }; })(n);
    return { s: s, dy: 2, go: go };
  };

  // step 7: the cut in the middle of the stored order
  S[7] = function () {
    var s = '', X = 96, H = 800, W = 384, i, hd = function (h, y) { return part(text(H + 20, y + 26, 'Head ' + (h + 1), B), KP({ on: 4, wait: L(4, '@each') + h * 250 })); };
    s += w.ide(X, 112, 672, 134, 'block.py', { on: 0, now: ['1@reshape'] }) + w.src(X + 12, 186, 648, 1, '# x has the shape (3, 8)', { on: 0 }) + w.src(X + 12, 224, 648, 2, 'heads = x.' + C.f('reshape') + '(' + C.n('2') + ', ' + C.n('3') + ', ' + C.n('4') + ')', { on: 1, now: ['2@line', '7@shape'], wait: '@uses' });
    s += t.shape(X + 80, 294, '(2, 3, 4)', { on: 2, now: ['7@shape'], wait: '@two' }) + t.txt(X + 170, 302, '2 heads, 3 tokens, 4 numbers', { on: 2, wait: '@two' });
    s += t.bt(X, 366, 'The row in memory', { on: 0, now: [] });
    // the long row of blocks is in one piece; the cut pushes its two halves apart, and each half goes into the tray of a head
    s += v3.scene([0, 1].map(function (h) { return v3.glass('g7' + h, 156, 196, '', { d: 74, r: 24, e: 7 }); }).join('') + [0, 1, 2, 3, 4, 5].map(function (i) { return pc('p7' + i, i) + pc('q7' + i, i, 112, 46); }).join(''), { on: 0 }, 'c7', CAM);
    s += t.note(X, 456, '1a: the first four numbers of token 1. 1b: the last four.', { on: 3, wait: '@token' });
    s += part('<path d="M' + (X + 317) + ',372 V430" stroke="' + RED + '" stroke-width="3.4" stroke-dasharray="8 6" stroke-linecap="round"/>', { on: 4, cls: 'keep', wait: '@cuts' }) + t.tag('The cut', X + 317, 494, { on: 4, now: ['4@cuts'], wait: '@middle' });
    s += hd(0, 112) + hd(1, 382);
    var yy = [182, 236, 290], f = [[0, 0, '@one'], [0, 1, '@one'], [1, 0, '@half']];
    s += f.map(function (q, j) { var o = { on: 5, now: ['5' + q[2]], wait: L(5, q[2]) + (j === 1 ? 250 : 0) }; return t.txt(H + 204, yy[j] + 29, 'Token ' + (q[0] + 1), o); }).join('');
    s += [[1, 1], [2, 0], [2, 1]].map(function (q, j) { var o = { on: 6, now: j ? ['6@three'] : [], wait: j * 150 }; return t.txt(H + 204, yy[j] + 299, 'Token ' + (q[0] + 1), o); }).join('');
    s += part(label(0, 352, 'No token 3', null, { left: H + 204 }), { on: 6, now: ['6@nothing'], wait: '@nothing' });
    s += u.duo(X, 530, 324, 'Shape: right', 'No error comes', { on: 7, now: ['7@right'], wait: '@shape' }, '#7FA487', 0, { on: 7, wait: '@error' }) + u.duo(X + 348, 530, 324, 'Numbers: wrong', 'Token 3 is not in head 1', { on: 7, now: ['7@wrong'], wait: '@numbers' }, RED);
    var row = function (i, cut) { return { x: X + 49 + i * 104 + (cut && i > 2 ? 26 : 0) + (cut ? 0 : 13), y: 408, rx: -12, ry: -4 }; }, GP = function (h) { return { x: H + 98, y: 258 + h * 270, rx: -10, ry: -12 }; }, inT = function (i) { return v3.on(GP(i > 2 ? 1 : 0), { x: 0, y: -54 + (i % 3) * 54, z: -16 }); }, go = {};
    for (var n = 0; n < 8; n++) (function (n) { go[n] = function (mv) {
      [0, 1].forEach(function (h) { put('g7' + h, n >= 4 ? GP(h) : off(GP(h))); }); for (var j = 0; j < 6; j++) { put('p7' + j, n >= 3 || !j ? row(j, n >= 4) : off(row(j))); put('q7' + j, n >= (j > 2 ? 6 : 5) ? inT(j) : off(inT(j))); }
      if (n === 3) for (j = 1; j < 6; j++) v3.move('p7' + j, mv, v3.slide(row(j), L(3, '@long') + (j - 1) * 170, 520, 200));
      if (n === 4) { for (j = 0; j < 6; j++) v3.move('p7' + j, mv, [[0, row(j)], [L(4, '@cuts'), row(j), v3.OUT], [L(4, '@cuts') + 420, row(j, 1)]]); [0, 1].forEach(function (h) { v3.move('g7' + h, mv, v3.slide(GP(h), L(4, '@each') + h * 250, 640, 160)); }); }
      if (n === 5) [0, 1, 2].forEach(function (j) { v3.move('q7' + j, mv, fly(row(j, 1), inT(j), j === 2 ? L(5, '@half') : L(5, '@one') + j * 220)); });
      if (n === 6) [3, 4, 5].forEach(function (j) { v3.move('q7' + j, mv, fly(row(j, 1), inT(j), (j - 3) * 170)); });
    }; })(n);
    return { s: s, dy: 2, go: go };
  };

  // the places of the hotel story: the team at the left, the stack in the middle, the kitchen and the front desk at the right
  var home = function (i) { return [190 + (i % 2) * 122, 176 + (i >> 1) * 165]; }, stack = function (i, g) { return [500, 122 + i * 50 + (g && i > 2 ? 22 : 0)]; }, side = function (i) { return i < 3 ? [700, 136 + i * 50] : [700, 412 + (i - 3) * 50]; };
  var K = [952, 292], F = [952, 556], ev = function (f) { [0, 1, 2, 3, 4, 5].forEach(f); };

  var places = function (n1, n2) { return t.kitchen(K[0], K[1], 1.75, { on: 0, now: n1 }) + t.front(F[0], F[1], 1.75, { on: 0, now: n2 }); };
  // step 5: one stack of sheets
  S[5] = function () {
    var s = '', i;
    for (i = 0; i < 3; i++) s += t.team(i, { on: 0, now: ['2@guests', '3@guest'] });
    s += t.kitchen(K[0], K[1], 1.75, { on: 0, now: ['4@kitchen', '5@kitchen'] }) + t.ltag('Kitchen', 1012, 150, { on: 0, now: ['4@kitchen', '5@kitchen'] });
    s += t.front(F[0], F[1], 1.75, { on: 0, now: ['1@desk', '4@desk'] }) + t.ltag('Clerk', 1012, 412, { on: 0, now: ['1@desk', '4@desk'] });
    for (i = 0; i < 6; i++) s += t.sh(home(i)[0], home(i)[1], i >> 1, i % 2, { on: 2, now: [i % 2 ? '2@room' : '2@food', '3@stack'].concat(i === 1 ? ['5@room'] : i === 4 ? ['5@food'] : []), wait: L(2, '@two') + i * 110 }, 's7' + i);
    s += k.part('<path d="M484,274 H630" stroke="' + RED + '" stroke-width="3.4" stroke-dasharray="8 6" stroke-linecap="round"/>', { on: 4, off: '4@kitchen', cls: 'keep', wait: '@cuts' });
    s += t.h(624, 688, 206, { on: 4, off: 5, wait: '@kitchen' }) + t.ar('M624,372 C652,380 650,466 676,474', [688, 480], { on: 4, off: 5, wait: '@desk' }, NAVY, { a: 20 });
    var to = function (i, p) { return [p[0] - home(i)[0], p[1] - home(i)[1]]; };
    var bad = function (i, x) { var p = side(i); return part('<rect x="' + (p[0] - 5) + '" y="' + (p[1] - 4) + '" width="124" height="52" rx="9" fill="none" stroke="' + RED + '" stroke-width="3.4"/>', { on: 5, cls: 'keep', wait: x }); };
    s += bad(1, '@room') + bad(4, '@missing') + t.tag('3 sheets', 757, 316, { on: 4, now: ['5@number'], off: '5@room', wait: L(4, '@kitchen') + 900 }) + t.tag('3 sheets', 757, 592, { on: 4, now: ['5@number'], off: '5@room', wait: L(4, '@desk') + 150 }) + t.tag('Wrong sheet', 757, 316, { on: 5, wait: '@room' }) + t.tag('Wrong sheet', 757, 592, { on: 5, wait: '@missing' });
    return { s: s, go: {
      0: function () { ev(function (i) { k.fly('s7' + i, false, [[0, [0, 0], 1]]); }); }, 2: function () { ev(function (i) { k.fly('s7' + i, false, [[0, [0, 0], 1]]); }); },
      3: function (mv) { var T = L(3, '@six'); ev(function (i) { k.fly('s7' + i, mv, [[0, [0, 0], 1], [T + i * 260, [0, 0], 1, 'ease-in-out'], [T + i * 260 + 700, to(i, stack(i)), 1]]); }); },
      4: function (mv) { var c = L(4, '@cuts'), a = L(4, '@kitchen'), d = L(4, '@desk'); ev(function (i) { var T = Math.max(c + 700, i < 3 ? a : d); k.fly('s7' + i, mv, [[0, to(i, stack(i)), 1], [c, to(i, stack(i)), 1, 'ease-in-out'], [c + 500, to(i, stack(i, 1)), 1], [T, to(i, stack(i, 1)), 1, 'ease-in-out'], [T + 800, to(i, side(i)), 1]]); }); },
      5: function () { ev(function (i) { k.fly('s7' + i, false, [[0, to(i, side(i)), 1]]); }); }
    } };
  };

  // step 6: a row for each guest
  S[6] = function () {
    var s = '', i, cell = function (i) { return [301 + (i % 2) * 154, 176 + (i >> 1) * 165]; }, end = function (i) { return [700, (i % 2 ? 412 : 136) + (i >> 1) * 50]; };
    for (i = 0; i < 3; i++) s += t.team(i, { on: 0, now: ['1@guest'] });
    s += places(['2@kitchen', '3@kitchen'], ['2@desk', '3@desk']) + t.ltag('Kitchen', 1012, 150, { on: 0, now: ['2@kitchen', '3@kitchen'] }) + t.ltag('Clerk', 1012, 412, { on: 0, now: ['2@desk', '3@desk'] });
    s += [0, 1].map(function (c) { return k.part('<rect x="' + (288 + c * 154) + '" y="118" width="140" height="450" rx="14" fill="' + (c ? '#EFECF4' : '#E6F0EF') + '"/>', { on: 1, cls: 'keep', wait: '@row' }) + t.txt(358 + c * 154, 150, c ? 'Second' : 'First', { on: 2, wait: c ? '@second' : '@first' }, { a: 'middle' }); }).join('');
    for (i = 0; i < 6; i++) s += t.sh(side(i)[0], side(i)[1], i >> 1, i % 2, { on: 0, now: ['1@sheets', i % 2 ? '2@second' : '2@first'] }, 's9' + i);
    s += t.tag('All food sheets', 757, 316, { on: 3, now: ['3@food'], wait: '@food' }) + t.tag('All room sheets', 757, 592, { on: 3, now: ['3@room'], wait: '@room' });
    var d = function (i, p) { return [p[0] - side(i)[0], p[1] - side(i)[1]]; };
    return { s: s, go: {
      0: function () { ev(function (i) { k.fly('s9' + i, false, [[0, [0, 0], 1]]); }); },
      1: function (mv) { var T = L(1, '@gives'); ev(function (i) { k.fly('s9' + i, mv, [[0, [0, 0], 1], [T + i * 330, [0, 0], 1, 'ease-in-out'], [T + i * 330 + 800, d(i, cell(i)), 1]]); }); },
      2: function (mv) { ev(function (i) { var T = i % 2 ? L(2, '@second') : L(2, '@first'); k.fly('s9' + i, mv, [[0, d(i, cell(i)), 1], [T + (i >> 1) * 200, d(i, cell(i)), 1, 'ease-in-out'], [T + (i >> 1) * 200 + 800, d(i, end(i)), 1]]); }); },
      3: function () { ev(function (i) { k.fly('s9' + i, false, [[0, d(i, end(i)), 1]]); }); }
    } };
  };

  // step 8: the same two steps in the code
  S[8] = function () {
    var s = '', i, X = 96, y = function (i) { return 328 + i * 56; };
    s += w.ide(X, 112, 640, 172, 'block.py', { on: 0, now: ['1@code'] }) + w.src(X + 12, 188, 616, 1, 'heads = x.' + C.f('reshape') + '(' + C.n('2') + ', ' + C.n('3') + ', ' + C.n('4') + ')', { on: 0, off: '3@first' }) + w.src(X + 12, 188, 616, 1, 'heads = x.' + C.f('reshape') + '(' + C.n('3') + ', ' + C.n('2') + ', ' + C.n('4') + ')', { on: 3, now: ['3@reshape'], wait: '@first' }, 'add') + w.src(X + 12, 230, 616, 2, 'heads = heads.' + C.f('transpose') + '(' + C.n('1') + ', ' + C.n('0') + ', ' + C.n('2') + ')', { on: 5, now: ['5@swap'], wait: '@then' }, 'add');
    s += u.duo(764, 112, 420, 'Guest = token', 'Sheet = half of its numbers', { on: 2, now: ['2@token', '2@sheet'], wait: '@guest' }, NAVY, {}, { on: 2, wait: '@sheet' });
    for (i = 0; i < 3; i++) s += t.txt(X, y(i) + 29, 'Token ' + (i + 1), { on: 0 }) + (function (i) { return t.gr(X + 100, y(i) + 7, 1, 8, 28, function (r, c) { return t.tok(i, c); }, { on: 0, now: ['2@token'] }); })(i);
    s += t.h(436, 486, y(1) + 21, { on: 3, wait: '@reshape' }) + t.h(724, 800, y(1) + 21, { on: 5, wait: '@swap' }) + t.shape(604, 530, '(3, 2, 4)', { on: 3, now: ['3@three'], wait: '@three' }) + t.txt(604, 586, 'A row is one token', { on: 4, wait: '@row' }, { a: 'middle' }) + t.shape(208, 530, '(3, 8)', { on: 0 });
    s += [0, 1].map(function (h) { return t.bt(902 + h * 190, y(0) - 4, 'Head ' + (h + 1), { on: 5, wait: '@swap' }, 'middle'); }).join('') + v3.scene([0, 1].map(function (h) { return v3.glass('g8' + h, 150, 196, '', { d: 70, r: 24, e: 7 }); }).join('') + [0, 1, 2, 3, 4, 5].map(function (i) { return pc('p8' + i, i) + pc('q8' + i, i, 108, 46); }).join(''), { on: 0 }, 'c8', CAM);
    s += t.shape(997, 568, '(2, 3, 4)', { on: 7, now: ['7@shape'], wait: '@two' }) + t.txt(997, 622, 'Now the numbers are right', { on: 7, wait: '@now' }, { a: 'middle', s: w.G.s });
    var tk = function (j) { return { x: 548 + (j % 2) * 108, y: y(j >> 1) + 21, rx: -12, ry: -4 }; }, gd = function (j) { return { x: 250 + (j % 2) * 112, y: y(j >> 1) + 21, z: 20, rx: -12, ry: -4 }; }, GP = function (h) { return { x: 902 + h * 190, y: 444, rx: -10, ry: -12 }; }, inT = function (j) { return v3.on(GP(j % 2), { x: 0, y: -54 + (j >> 1) * 54, z: -16 }); }, go = {};
    for (var n = 0; n < 8; n++) (function (n) { go[n] = function (mv) {
      [0, 1].forEach(function (h) { put('g8' + h, n >= 5 ? GP(h) : off(GP(h))); }); for (var j = 0; j < 6; j++) { put('p8' + j, n >= 3 ? tk(j) : off(tk(j))); put('q8' + j, n >= 6 ? inT(j) : off(inT(j))); }
      if (n === 3) for (j = 0; j < 6; j++) v3.move('p8' + j, mv, fly(gd(j), tk(j), L(3, '@reshape') + (j >> 1) * 260, 900));
      if (n === 4) for (j = 0; j < 6; j++) v3.move('p8' + j, mv, [[0, tk(j)], [L(4, '@row') + (j >> 1) * 200, tk(j), v3.IO], [L(4, '@row') + (j >> 1) * 200 + 300, Object.assign({}, tk(j), { z: 60 }), v3.IO], [L(4, '@row') + (j >> 1) * 200 + 800, tk(j)]]);
      if (n === 5) [0, 1].forEach(function (h) { v3.move('g8' + h, mv, v3.slide(GP(h), L(5, '@swap') + h * 200, 640, 140)); });
      if (n === 6) for (j = 0; j < 6; j++) v3.move('q8' + j, mv, fly(tk(j), inT(j), L(6, j % 2 ? '@second' : '@first') + (j >> 1) * 200));
    }; })(n);
    return { s: s, dy: 4, go: go };
  };

  // step 9: one head: the table of the scores
  S[9] = function () {
    var s = '', X = 250, Y = 196, Z = 84, i, c, V = [['1.0', '', ''], ['0.4', '0.6', ''], ['0.3', '0.6', '0.1']];
    s += part('<rect class="sheet" x="96" y="112" width="480" height="502" rx="12"/>' + text(122, 152, 'Head 1: a score for each pair', B), KP({ on: 2, now: ['2@head'], wait: 0 }));
    for (i = 0; i < 3; i++) s += t.txt(X - 24, Y + i * Z + 50, WORDS[i], { on: 2, wait: 0 }, { a: 'end', s: w.bold }) + t.txt(X + i * Z + 40, Y + 3 * Z + 32, WORDS[i], { on: 2, wait: 0 }, { a: 'middle' });
    for (i = 0; i < 3; i++) for (c = 0; c < 3; c++) {
      var later = c > i, x = X + c * Z, yy = Y + i * Z;
      s += part('<rect class="hl" x="' + (x - 3) + '" y="' + (yy - 3) + '" width="' + (Z - 2) + '" height="' + (Z - 2) + '" rx="10"/><rect x="' + x + '" y="' + yy + '" width="' + (Z - 8) + '" height="' + (Z - 8) + '" rx="8" fill="#DCE5F4"/>', KP({ on: 2, now: i === 2 ? (c === 1 ? ['6@two'] : c === 0 ? ['6@one'] : ['7@itself']) : [], wait: 500 + (i * 3 + c) * 160 }));
      if (later) s += part('<rect x="' + x + '" y="' + yy + '" width="' + (Z - 8) + '" height="' + (Z - 8) + '" rx="8" fill="#E9E6DF"/>', KP({ on: 4, wait: '@closes' })) + part(k.xmark(x + 38, yy + 38), KP({ on: 4, wait: '@closes' }));
      else s += part(text(x + 38, yy + 46, V[i][c], { a: 'middle', s: w.bold }), KP({ on: 5, wait: L(5, '@parts') + i * 200 }));
    }
    s += part(text(X, 536, '3 × 3 = 9 scores', { c: 'k' }), KP({ on: 3, wait: '@nine' })) + part(text(X, 576, 'Closed: later tokens', { c: 'k' }), KP({ on: 4, wait: '@cells' }));
    s += w.ide(612, 112, 572, 172, 'block.py', { on: 0, now: ['1@lines'] }) + w.src(624, 182, 548, 3, 'scores = score_pairs(heads)', { on: 0, now: ['2@score'] }) + w.src(624, 219, 548, 4, 'scores[later] = -' + C.f('inf'), { on: 4, now: ['4@code'], wait: '@code' }) + w.src(624, 256, 548, 5, 'parts = ' + C.f('softmax') + '(scores)', { on: 5, now: ['5@softmax'], wait: '@softmax' });
    s += t.sheet(612, 314, 572, 300, { on: 5, wait: '@row' }) + t.bt(638, 354, 'The row of token 3 adds up to 1', { on: 5, now: [], wait: '@one' }) + [['Dog', .3, '6@one', 6, '@one'], ['bites', .6, '6@two', 6, '@six'], ['man', .1, '7@itself', 7, '@tenth']].map(function (r, i) { var y = 378 + i * 52, o = { on: r[3], now: [r[2]], wait: r[4] }; return t.txt(638, y + 30, WORDS[i], { on: 5, wait: '@one' }) + part('<rect class="hl" x="724" y="' + (y - 4) + '" width="' + (r[1] * 480 + 8) + '" height="48" rx="9"/><rect x="728" y="' + y + '" width="' + r[1] * 480 + '" height="40" rx="7" fill="' + t.C[i] + '"/>', KP(o)) + t.txt(740 + r[1] * 480, y + 28, r[1].toFixed(1), { on: r[3], wait: r[4] }, B); }).join('');
    s += t.txt(638, 580, 'New numbers for “man”: a mix of all three', { on: 8, wait: '@mixes' }, w.G) + t.note(1184, 640, 'Example numbers', { on: 5, wait: '@parts' }, 'end');
    return { s: s, dy: 0 };
  };

  var plus = function (x, y, o) { return part('<circle class="halo" cx="' + x + '" cy="' + y + '" r="32"/><circle cx="' + x + '" cy="' + y + '" r="20" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/><path d="M' + (x - 9) + ',' + y + ' h18 M' + x + ',' + (y - 9) + ' v18" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>', KP(o)); };
  // step 10: the result is added to the input; the norm
  S[10] = function () {
    var s = '', y = 220, i;
    s += tab(96, y - 33, 22, { on: 0, now: ['1@input', '2@input'] }) + t.txt(184, y + 66, 'Input', { on: 0 }, { a: 'middle' }) + t.h(284, 336, y, { on: 0 }) + t.box(348, y - 42, 180, 84, 'model', 'Attention', { on: 0, now: ['1@attention'] });
    s += t.h(540, 592, y, { on: 1, wait: '@result' }) + t.gr(606, y - 33, 3, 8, 22, function (r) { return t.P[r]; }, { on: 1, now: ['2@result'], wait: '@result' }) + t.txt(694, y + 66, 'Result', { on: 1, wait: '@result' }, { a: 'middle' }) + t.h(792, 832, y, { on: 2, wait: '@adds' }) + plus(856, y, { on: 2, now: ['2@adds'], wait: '@adds' });
    s += t.ar('M184,176 C184,112 230,116 300,116 H760 C830,116 856,130 856,176', [856, 194], { on: 2, wait: '@input' }, GREEN, { a: 90, w: 3.4 }) + t.h(882, 932, y, { on: 2, wait: '@input' }) + tab(946, y - 33, 22, { on: 2, wait: '@input' }) + t.txt(1034, y + 66, 'Output', { on: 2, wait: '@input' }, { a: 'middle' }) + part(label(560, 150, 'Residual connection'), { on: 4, now: ['4@residual'], wait: '@residual' });
    s += t.sheet(96, 330, 520, 292, { on: 3, now: [], wait: 0 }) + t.bt(122, 372, 'One number, for example', { on: 3, wait: 0 }) + [['Input', '2.0', '@two'], ['Result', '0.1', '@tenth'], ['Output', '2.1', '@output']].map(function (r, i) { return part('<rect class="hl" x="112" y="' + (388 + i * 50) + '" width="488" height="44" rx="8"/>' + text(126, 418 + i * 50, (i === 1 ? '+ ' : i === 2 ? '= ' : '') + r[0]) + text(586, 418 + i * 50, r[1], { a: 'end', s: w.bold }), KP({ on: 3, now: ['3' + r[2]], wait: r[2] })); }).join('') + t.txt(126, 588, '32 blocks add, and the input stays in', { on: 5, wait: '@blocks' }, w.G);
    var V = [4, 1, -6, 2], N = [1.06, .27, -1.59, .53], bar = function (X0, v, c, o) { return part('<path d="M' + X0 + ',478 h196" stroke="#9AA5BA" stroke-width="1.8"/>' + v.map(function (q, j) { var h = Math.abs(q) * 14; return '<rect x="' + (X0 + 12 + j * 46) + '" y="' + (q > 0 ? 478 - h : 478) + '" width="34" height="' + h + '" rx="4" fill="' + c + '"/>'; }).join(''), KP(o)); };
    s += t.sheet(652, 330, 532, 292, { on: 5, wait: '@after' }) + t.bt(678, 372, 'The norm, before each part', { on: 5, now: [], wait: '@after' }) + bar(678, V, '#C48C7D', { on: 6, wait: '@norm' }) + t.h(884, 934, 478, { on: 6, wait: '@stable' }) + bar(948, N, '#7FA3A0', { on: 6, wait: '@stable' }) + t.txt(678, 602, 'Too big', { on: 6, wait: '@norm' }, { c: 'k' }) + t.txt(948, 602, 'In a stable range', { on: 6, now: [], wait: '@range' }, w.G);
    return { s: s, dy: 0 };
  };
})();
