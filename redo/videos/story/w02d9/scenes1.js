/* Steps 1 to 10: the code of Jack, the loss, the shapes, the chain of blocks, the heads, the direct cut, the stack of sheets, the repair. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, J = k.CAST.Jack, tok = k.tok;

  // step 1: every shape looks right
  S[1] = function () {
    var s = t.desk(J, 200, 420, 1.75, { on: 0, now: ['1@jack'] }, 'Jack'), X = 392, W = 400, Z = 860;
    s += t.card(96, 118, 240, ['Talk to the team', 'Attention'], { on: 1, now: ['1@talk'], wait: '@talk' });
    s += t.win(X, 118, W, 330, 'Attention', 'code', { on: 0, now: ['1@attention', '2@code'] });
    s += [['q = x @ Wq', '@writes'], ['q = split(q)', '@attention'], ['scores = q @ k', '@model'], ['mixed = w @ v', '@scratch']].map(function (q, i) { return t.mono(X + 26, 214 + i * 60, q[0], { on: 1, wait: q[1] }) + t.ok(X + W - 40, 206 + i * 60, { on: 2, wait: L(2, '@shape') + i * 180 }); }).join('');
    s += t.tag('It runs', X + 90, 494, { on: 2, now: ['2@runs'], wait: '@runs' }) + t.tag('Shapes: right', X + 286, 494, { on: 2, now: ['2@right'], wait: '@right' });
    s += t.gr(Z, 190, 3, 8, 38, function () { return '#A9BEDC'; }, { on: 3, now: ['3@size'], wait: '@shape' }) + t.bt(Z, 158, 'A table of numbers', { on: 3, wait: '@table' });
    s += t.ar('M' + (Z - 22) + ',192 V288', [Z - 22, 302], { on: 3, wait: '@rows' }, NAVY, { a: 90 }) + t.tag('3 rows', Z + 62, 350, { on: 3, now: ['3@rows'], wait: '@rows' }) + t.ar('M' + Z + ',318 H' + (Z + 290), [Z + 304, 318], { on: 3, wait: '@columns' }) + t.tag('8 columns', Z + 224, 350, { on: 3, now: ['3@columns'], wait: '@columns' });
    s += t.shape(Z + 152, 424, '(3, 8)', { on: 3, now: ['3@columns'], wait: L(3, '@columns') + 500 }) + t.txt(Z + 152, 480, 'The shape', { on: 3, wait: L(3, '@columns') + 500 }, { a: 'middle' });
    return { s: s, dy: 56 };
  };

  // step 2: the loss does not fall
  S[2] = function () {
    var X = 420, Y = 130, W = 700, H = 330, s = t.desk(J, 200, 420, 1.75, { on: 0, now: ['5@question'] }, 'Jack');
    s += t.sheet(X, Y, W, H, { on: 0 }) + t.bt(X + 28, Y + 44, 'Loss', { on: 0 }) + t.txt(X + W - 28, Y + H - 20, 'Time of training', { on: 0 }, { a: 'end' });
    s += k.part('<path d="M' + (X + 40) + ',' + (Y + 64) + ' V' + (Y + H - 56) + ' H' + (X + W - 30) + '" fill="none" stroke="#9AA5BA" stroke-width="2"/>', { on: 0, cls: 'keep' });
    s += k.part('<path class="wire dash" d="M' + (X + 48) + ',' + (Y + 100) + ' C' + (X + 180) + ',' + (Y + 210) + ' ' + (X + 300) + ',' + (Y + 248) + ' ' + (X + 640) + ',' + (Y + 256) + '" stroke="#93AB90" stroke-width="3"/>', { on: 2, cls: 'keep', wait: '@measures' }) + t.txt(X + 380, Y + 230, 'It must fall', { on: 2, wait: '@mistakes' });
    s += k.part('<path class="wire" pathLength="1" d="M' + (X + 48) + ',' + (Y + 100) + ' l60,-8 l60,12 l60,-9 l60,6 l60,-7 l60,10 l60,-9 l60,7 l50,-3" stroke="' + RED + '" stroke-width="4"/>', { on: 1, cls: 'draw keep', wait: '@starts' });
    s += t.tag('Never falls', X + 560, Y + 142, { on: 2, now: ['2@never'], wait: '@never' }) + t.tag('The model learns nothing', X + 180, 516, { on: 3, now: ['3@nothing'], wait: '@model' });
    s += t.tag('Shapes: right', X + 104, 580, { on: 4, now: ['4@right'], wait: '@shape' }) + t.tag('Result: wrong', X + 300, 580, { on: 4, now: ['4@wrong'], wait: '@result' }) + t.tag('Why?', X + 446, 580, { on: 5, now: [5], wait: 200 });
    s += t.note(X + W, 492, 'Example curve', { on: 0 }, 'end');
    return { s: s, dy: 10 };
  };

  var WORDS = ['Dog', 'bites', 'man'];
  // step 3: a table goes in, a table of the same size comes out
  S[3] = function () {
    var s = t.desk(J, 200, 530, 1.4, { on: 0, now: ['1@jack'] }), X = 250, Z = 34, y = function (i) { return 134 + i * 62; };
    s += t.card(330, 470, 470, ['The very small model', '3 tokens, 8 numbers for each token', '2 heads, 10 tokens in the vocabulary'], { on: 0, now: ['1@small'] });
    s += WORDS.map(function (w, i) { return t.box(96, y(i), 100, 44, 0, w, { on: 2, now: ['2@three'], wait: L(2, '@three') + i * 250 }) + t.h(204, 240, y(i) + 22, { on: 3, wait: L(3, '@becomes') + i * 200 }) + t.gr(X, y(i) + 5, 1, 8, Z, function (r, c) { return t.C[i]; }, { on: 3, now: ['3@eight'], wait: L(3, '@list') + i * 200 }); }).join('');
    s += t.tag('3 rows, 8 columns', X + 136, 352, { on: 4, now: ['4@table', '4@columns'], wait: '@table' }) + t.shape(X + 136, 408, '(3, 8)', { on: 4, now: ['4@columns'], wait: '@columns' });
    s += t.h(X + 288, 590, 218, { on: 5, wait: '@goes' }) + t.box(602, 158, 200, 120, 'model', 'Block', { on: 5, now: ['5@block'], wait: '@decoder' }) + t.h(812, 862, 218, { on: 6, wait: '@table' });
    s += [0, 1, 2].map(function (i) { return t.gr(880, y(i) + 5, 1, 8, Z, function () { return t.C[i]; }, { on: 6, now: ['6@size'], wait: L(6, '@table') + 300 + i * 150 }); }).join('') + t.shape(1016, 352, '(3, 8)', { on: 6, now: ['6@three'], wait: '@three' }) + t.tag('The same size', 1016, 408, { on: 6, now: ['6@same'], wait: '@same' });
    return { s: s, dy: 6 };
  };

  // step 4: the chain, and the scores at its end
  S[4] = function () {
    var s = '', y = 186, g = function (x, o) { return t.gr(x, y - 27, 3, 8, 18, function (r) { return t.C[r]; }, o); };
    s += g(96, { on: 0, now: ['2@size'] }) + t.h(250, 290, y, { on: 0 }) + t.box(300, y - 46, 150, 92, 'model', 'Block', { on: 0, now: ['2@block'] }) + t.h(462, 502, y, { on: 0 }) + g(514, { on: 0, now: ['2@output', '1@fact'] });
    s += t.h(668, 708, y, { on: 2, wait: '@directly' }) + t.box(720, y - 46, 150, 92, 'model', 'Block', { on: 2, now: ['2@next'], wait: '@next' }) + t.txt(890, y + 6, '. . .', { on: 3, wait: '@thirty' }, t.B) + t.box(944, y - 46, 190, 92, 'model', 'Block 32', { on: 3, now: ['3@blocks'], wait: '@thirty' });
    s += t.shape(168, 262, '(3, 8)', { on: 1, now: ['2@same'], wait: '@key' }) + t.shape(586, 262, '(3, 8)', { on: 1, now: ['2@same'], wait: '@key' }) + t.tag('Llama 3 8B: 32 blocks', 940, 268, { on: 3, now: ['3@llama', '3@blocks'], wait: '@llama' });
    s += t.gr(96, 400, 3, 8, 26, function (r) { return t.C[r]; }, { on: 4, wait: 0 }) + t.h(320, 380, 439, { on: 4, wait: '@last' }) + t.box(392, 392, 190, 94, 'model', 'Last step', { on: 4, now: ['4@step'], wait: '@last' }) + t.h(594, 654, 439, { on: 4, wait: '@gives' });
    s += t.gr(668, 400, 3, 10, 26, function (r, c) { return ['#B9C9E4', '#CFDACD', '#EFD6CE'][r]; }, { on: 4, now: ['4@score'], wait: '@score' }) + t.shape(200, 516, '(3, 8)', { on: 4, wait: 0 }) + t.shape(798, 516, '(3, 10)', { on: 4, now: ['4@vocabulary'], wait: '@vocabulary' });
    s += WORDS.map(function (w, i) { return t.note(944, 420 + i * 26, w, { on: 4, wait: '@token' }); }).join('') + t.note(798, 384, '10 tokens in the vocabulary', { on: 4, wait: '@vocabulary' }, 'middle');
    s += t.tag('Same shape in and out: blocks stack', 615, 604, { on: 5, now: [5], wait: '@keeps' });
    s += t.desk(J, 640, 440, 2.1, { on: 0, off: 4 }, 'Jack');
    return { s: s };
  };

  // step 5: attention, and the heads
  S[5] = function () {
    var s = '', X = [96, 260, 424], y = 230, H = [[640, 126], [640, 376]];
    s += t.bt(96, 146, 'Attention', { on: 0 }) + WORDS.map(function (w, i) { return t.box(X[i], y, 120, 56, 0, w, { on: 0, now: i === 2 ? ['1@token'] : ['1@before'] }); }).join('');
    s += t.ar('M484,220 C474,166 340,166 324,208', [321, 219], { on: 1, wait: '@information' }, NAVY, { a: 105 }) + t.ar('M494,220 C480,120 180,120 158,206', [155, 219], { on: 1, wait: '@before' }, NAVY, { a: 105 }) ;
    s += t.txt(96, 326, 'The last token reads the tokens before it', { on: 1, wait: '@before' });
    s += [0, 1].map(function (h) { var x = H[h][0], yy = H[h][1]; return t.paper(x, yy, 544, 226, 'Head ' + (h + 1), h ? '#84749B' : '#5E9698', { on: 2, now: ['2@heads', '3@head'], wait: L(2, '@several') + h * 400 })
      + WORDS.map(function (w, i) { return t.txt(x + 26, yy + 100 + i * 46, w, { on: 3, wait: '@part' }) + t.gr(x + 130, yy + 77 + i * 46, 1, 4, 34, function () { return (h ? t.P : t.C)[i]; }, { on: 3, now: ['3@part'], wait: L(3, '@part') + i * 150 + h * 300 }); }).join('') + t.txt(x + 300, yy + 146, 'half of each token', { on: 3, wait: '@every' }); }).join('');
    s += t.gr(130, 396, 3, 8, 38, function (r, c) { return t.tok(r, c); }, { on: 2, now: ['3@token'], wait: '@several' }, 12) + t.ar('M456,440 H560 V240 H616', [630, 240], { on: 3, wait: '@gets' }) + t.ar('M456,470 H616', [630, 470], { on: 3, wait: '@gets' }) + t.txt(130, 548, 'Each token: 8 numbers', { on: 2, wait: '@side' });
    s += t.desk(J, 900, 340, 2.3, { on: 0, off: '2@several' }, 'Jack');
    return { s: s };
  };

  // step 6: the cut in the middle of the stored order
  S[6] = function () {
    var s = '', X = 96, H = 800, W = 384, hd = function (h, y) { return t.paper(H, y, W, 240, 'Head ' + (h + 1), h ? '#84749B' : '#5E9698', { on: 2, now: h ? ['2@pieces'] : ['2@pieces', '4@head'], wait: L(2, '@pieces') + h * 250 }); }, i;
    for (i = 0; i < 3; i++) s += t.half(X + 104, 122 + i * 54, i, 0, { on: 0, now: ['1@eight'] }) + t.half(X + 206, 122 + i * 54, i, 1, { on: 0, now: ['1@eight'] }) + t.txt(X, 151 + i * 54, 'Token ' + (i + 1), { on: 0 });
    s += t.note(X + 418, 150, '1a: the first four', { on: 1, wait: '@four' }) + t.note(X + 418, 176, 'numbers of token 1', { on: 1, wait: '@four' }) + hd(0, 110) + hd(1, 376);
    s += t.v(X + 202, 296, 346, { on: 2, wait: '@cuts' }) + t.bt(X, 384, 'The stored order', { on: 2, now: [], wait: '@cuts' });
    for (i = 0; i < 6; i++) s += t.half(X + i * 104 + (i > 2 ? 26 : 0), 404, i >> 1, i % 2, { on: 2, now: ['6@order'], wait: L(2, '@table') + i * 90 });
    s += k.part('<path d="M' + (X + 317) + ',388 V466" stroke="' + RED + '" stroke-width="3.4" stroke-dasharray="8 6" stroke-linecap="round"/>', { on: 2, cls: 'keep', wait: '@directly' }) + t.tag('Cut', X + 317, 494, { on: 2, off: 6, now: ['2@pieces'], wait: '@pieces' });
    s += t.txt(H + W / 2, 260, '?', { on: 3, off: '5@gets', wait: '@guess' }, { a: 'middle', s: 'font-weight:650;font-size:56px' }) + t.txt(H + W / 2, 526, '?', { on: 3, off: '5@two', wait: '@guess' }, { a: 'middle', s: 'font-weight:650;font-size:56px' });
    var yy = [186, 236, 286], f = [[0, 0, '@one'], [0, 1, '@one'], [1, 0, '@half']];
    s += f.map(function (q, j) { return t.half(H + 40, yy[j], q[0], q[1], { on: 5, now: ['5' + q[2]], wait: L(5, q[2]) + (j === 1 ? 250 : 0) }) + t.txt(H + 160, yy[j] + 29, 'Token ' + (q[0] + 1), { on: 5, wait: L(5, q[2]) + (j === 1 ? 250 : 0) }); }).join('');
    s += [[1, 1], [2, 0], [2, 1]].map(function (q, j) { return t.half(H + 40, yy[j] + 266, q[0], q[1], { on: 5, wait: L(5, '@two') + j * 150 }) + t.txt(H + 160, yy[j] + 295, 'Token ' + (q[0] + 1), { on: 5, wait: L(5, '@two') + j * 150 }); }).join('');
    s += t.tag('No token, only an order', X + 317, 494, { on: 6, off: 7, now: ['6@know'], wait: '@know' });
    s += t.shape(X + 75, 566, '(2, 3, 4)', { on: 7, now: ['7@shape'], wait: '@shape' }) + t.tag('Right', X + 212, 566, { on: 7, now: ['7@right'], wait: '@right' }) + t.tag('Numbers in the wrong place', X + 446, 566, { on: 7, now: ['7@wrong'], wait: '@numbers' });
    s += t.desk(J, 980, 340, 2.2, { on: 0, off: '2@pieces' }, 'Jack');
    return { s: s };
  };

  // the places of the hotel story: the team at the left, the stack in the middle, the kitchen and the front desk at the right
  var home = function (i) { return [190 + (i % 2) * 122, 176 + (i >> 1) * 165]; }, stack = function (i, g) { return [500, 122 + i * 50 + (g && i > 2 ? 22 : 0)]; }, side = function (i) { return i < 3 ? [700, 136 + i * 50] : [700, 412 + (i - 3) * 50]; };
  var K = [952, 292], F = [952, 556], ev = function (f) { [0, 1, 2, 3, 4, 5].forEach(f); };

  // step 7: the stack
  S[7] = function () {
    var s = '', i;
    for (i = 0; i < 3; i++) s += t.team(i, { on: 0, now: ['1@team', '2@colleagues', '4@person'] });
    s += t.person(J, 552, 590, 1.35, { on: 0, now: ['1@jack', '4@he', '5@he'] }, {}) + t.tag('Jack', 640, 574, { on: 0, now: ['1@jack', '4@he'] });
    s += t.kitchen(K[0], K[1], 1.75, { on: 0, now: ['3@kitchen', '6@kitchen'] }) + t.ltag('Hotel kitchen', 1012, 150, { on: 0, now: ['3@kitchen', '6@kitchen'] });
    s += t.front(F[0], F[1], 1.75, { on: 0, now: ['3@desk', '6@desk'] }) + t.ltag('Front desk', 1012, 412, { on: 0, now: ['3@desk', '6@desk'] });
    for (i = 0; i < 6; i++) s += t.sh(home(i)[0], home(i)[1], i >> 1, i % 2, { on: 2, now: ['2@sheets', i % 2 ? '3@room' : '3@food', '4@stack'], wait: L(2, '@two') + i * 110 }, 's7' + i);
    s += k.part('<path d="M484,274 H630" stroke="' + RED + '" stroke-width="3.4" stroke-dasharray="8 6" stroke-linecap="round"/>', { on: 5, off: '6@front', cls: 'keep', wait: '@cuts' });
    s += t.h(624, 688, 206, { on: 6, wait: L(6, '@kitchen') }) + t.ar('M624,372 C652,380 650,466 676,474', [688, 480], { on: 6, wait: L(6, '@front') }, NAVY, { a: 20 });
    var to = function (i, p) { return [p[0] - home(i)[0], p[1] - home(i)[1]]; };
    return { s: s, go: {
      2: function () { ev(function (i) { k.fly('s7' + i, false, [[0, [0, 0], 1]]); }); }, 3: function () { ev(function (i) { k.fly('s7' + i, false, [[0, [0, 0], 1]]); }); },
      4: function (mv) { var T = L(4, '@puts'); ev(function (i) { k.fly('s7' + i, mv, [[0, [0, 0], 1], [T + i * 260, [0, 0], 1, 'ease-in-out'], [T + i * 260 + 700, to(i, stack(i)), 1]]); }); },
      5: function (mv) { var T = L(5, '@cuts'); ev(function (i) { k.fly('s7' + i, mv, [[0, to(i, stack(i)), 1], [T, to(i, stack(i)), 1, 'ease-in-out'], [T + 500, to(i, stack(i, 1)), 1]]); }); },
      6: function (mv) { ev(function (i) { var T = i < 3 ? L(6, '@gets') : L(6, '@front') - 150; k.fly('s7' + i, mv, [[0, to(i, stack(i, 1)), 1], [T, to(i, stack(i, 1)), 1, 'ease-in-out'], [T + 800, to(i, side(i)), 1]]); }); }
    } };
  };

  // the two places with the wrong sheets
  var places = function (n1, n2) { return t.kitchen(K[0], K[1], 1.75, { on: 0, now: n1 }) + t.front(F[0], F[1], 1.75, { on: 0, now: n2 }); };
  // step 8: two sheets are in the wrong place; then the real names
  S[8] = function () {
    var s = places(['2@kitchen', '4@kitchen'], ['2@desk', '4@front']), i, bad = function (i, w) { var p = side(i); return k.part('<rect x="' + (p[0] - 5) + '" y="' + (p[1] - 4) + '" width="124" height="52" rx="9" fill="none" stroke="' + RED + '" stroke-width="3.4"/>', { on: 2, cls: 'keep', wait: w }); };
    s += t.ltag('Hotel kitchen', 1012, 150, { on: 0, off: '4@two', now: ['2@kitchen', '4@kitchen'] }) + t.ltag('Front desk', 1012, 412, { on: 0, off: '4@two', now: ['2@desk', '4@front'] }) + t.ltag('Head 1', 1012, 150, { on: 4, now: ['4@heads'], wait: '@two' }) + t.ltag('Head 2', 1012, 412, { on: 4, now: ['4@heads'], wait: '@two' });
    for (i = 0; i < 6; i++) s += t.sh(side(i)[0], side(i)[1], i >> 1, i % 2, { on: 0, now: i === 1 ? ['2@room'] : i === 4 ? ['2@food'] : [] });
    s += bad(1, '@room') + bad(4, '@food') + t.tag('3 sheets', 757, 316, { on: 1, now: ['1@number'], off: '2@but', wait: '@number' }) + t.tag('3 sheets', 757, 592, { on: 1, now: ['1@number'], off: '2@but', wait: '@number' }) + t.tag('Wrong sheet', 757, 316, { on: 2, now: ['2@room'], wait: '@sheet' }) + t.tag('Wrong sheet', 757, 592, { on: 2, now: ['2@food'], wait: '@third' });
    for (i = 0; i < 3; i++) { var y = 176 + i * 165; s += t.team(i, { on: 0, now: ['3@colleague'] }) + t.ltag('Token ' + (i + 1), 190, y - 26, { on: 3, now: ['3@token'], wait: L(3, '@token') + i * 150 }) + t.sh(326, y - 48, i, 0, { on: 3, now: ['3@sheet'], wait: '@sheet' }) + t.sh(448, y - 48, i, 1, { on: 3, now: ['3@sheet'], wait: '@sheet' }) + t.gr(328, y + 14, 1, 8, 27, function (r, c) { return t.tok(i, c); }, { on: 3, now: ['3@half'], wait: L(3, '@half') + i * 120 }, 10); }
    return { s: s };
  };

  // step 9: a row for each colleague
  S[9] = function () {
    var s = '', i, cell = function (i) { return [301 + (i % 2) * 154, 176 + (i >> 1) * 165]; }, end = function (i) { return [700, (i % 2 ? 412 : 136) + (i >> 1) * 50]; };
    for (i = 0; i < 3; i++) s += t.team(i, { on: 0, now: ['1@colleague'] });
    s += places(['2@kitchen', '3@kitchen'], ['2@desk', '3@desk']) + t.ltag('Hotel kitchen', 1012, 150, { on: 0, now: ['2@kitchen', '3@kitchen'] }) + t.ltag('Front desk', 1012, 412, { on: 0, now: ['2@desk', '3@desk'] });
    s += [0, 1].map(function (c) { return k.part('<rect x="' + (288 + c * 154) + '" y="118" width="140" height="450" rx="14" fill="' + (c ? '#EFECF4' : '#E6F0EF') + '"/>', { on: 1, cls: 'keep', wait: '@row' }) + t.txt(358 + c * 154, 150, c ? 'Second' : 'First', { on: 2, wait: c ? '@second' : '@first' }, { a: 'middle' }); }).join('');
    for (i = 0; i < 6; i++) s += t.sh(side(i)[0], side(i)[1], i >> 1, i % 2, { on: 0, now: ['1@sheets', i % 2 ? '2@second' : '2@first'] }, 's9' + i);
    s += t.tag('All food sheets', 757, 316, { on: 3, now: ['3@food'], wait: '@food' }) + t.tag('All room sheets', 757, 592, { on: 3, now: ['3@room'], wait: '@room' });
    var d = function (i, p) { return [p[0] - side(i)[0], p[1] - side(i)[1]]; };
    return { s: s, go: {
      0: function () { ev(function (i) { k.fly('s9' + i, false, [[0, [0, 0], 1]]); }); },
      1: function (mv) { var T = L(1, '@takes'); ev(function (i) { k.fly('s9' + i, mv, [[0, [0, 0], 1], [T + i * 330, [0, 0], 1, 'ease-in-out'], [T + i * 330 + 800, d(i, cell(i)), 1]]); }); },
      2: function (mv) { ev(function (i) { var T = i % 2 ? L(2, '@second') : L(2, '@first'); k.fly('s9' + i, mv, [[0, d(i, cell(i)), 1], [T + (i >> 1) * 200, d(i, cell(i)), 1, 'ease-in-out'], [T + (i >> 1) * 200 + 800, d(i, end(i)), 1]]); }); },
      3: function () { ev(function (i) { k.fly('s9' + i, false, [[0, d(i, end(i)), 1]]); }); }
    } };
  };

  // step 10: the same repair in the code
  S[10] = function () {
    var s = '', i, X = 96, H = 860, y = function (i) { return 330 + i * 56; };
    s += t.paper(X, 110, 1088, 170, 'The split into heads', '#8793AC', { on: 0, now: ['1@repair'] }) + t.mono(X + 26, 212, 'm.reshape(T, H, DH)', { on: 2, wait: '@divide' }) + t.txt(560, 212, '1. Divide each token: (3, 2, 4)', { on: 2, wait: '@halves' }) + t.mono(X + 26, 254, ' .transpose(1, 0, 2)', { on: 3, wait: '@swap' }) + t.txt(560, 254, '2. Swap the axes: (2, 3, 4)', { on: 3, wait: '@axes' });
    for (i = 0; i < 3; i++) s += t.txt(X, y(i) + 29, 'Token ' + (i + 1), { on: 0 }) + t.gr(X + 100, y(i) + 7, 1, 8, 28, function (r, c) { return t.tok(i, c); }, { on: 0, now: ['2@token'] }) + t.half(500, y(i), i, 0, { on: 2, now: ['2@halves'], wait: L(2, '@halves') + i * 120 }) + t.half(612, y(i), i, 1, { on: 2, now: ['2@halves'], wait: L(2, '@halves') + i * 120 });
    s += t.h(436, 486, y(1) + 21, { on: 2, wait: '@divide' }) + t.h(724, 800, y(1) + 21, { on: 3, wait: '@swap' });
    s += [0, 1].map(function (h) { var x = 814 + h * 190; return t.sheet(x, y(0) - 8, 176, 226, { on: 3, now: ['3@head'], wait: '@axes' }) + t.bt(x + 88, y(0) + 26, 'Head ' + (h + 1), { on: 3, wait: '@axes' }, 'middle') + [0, 1, 2].map(function (i) { return t.half(x + 40, y(0) + 46 + i * 54, i, h, { on: 3, now: ['3@half'], wait: L(3, '@head') + i * 200 + h * 100 }); }).join(''); }).join('');
    s += t.ltag('A right shape is no proof', X, 594, { on: 4, now: [4], wait: '@right' }) + t.ltag('Test the values too', 420, 594, { on: 5, now: [5], wait: 0 });
    return { s: s, dy: 10 };
  };
})();
