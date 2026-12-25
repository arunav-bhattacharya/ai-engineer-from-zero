/* Steps 11 to 19: the residual, the norm, the feed-forward network, the two softmaxes, the rotation, the summary. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, J = k.CAST.Jack, WORDS = ['Dog', 'bites', 'man'];
  var tab = function (x, y, z, o, pale) { return t.gr(x, y, 3, 8, z, function (r) { return (pale ? t.P : t.C)[r]; }, o); };
  var plus = function (x, y, o) { return k.part('<circle class="halo" cx="' + x + '" cy="' + y + '" r="32"/><circle cx="' + x + '" cy="' + y + '" r="20" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/><path d="M' + (x - 9) + ',' + y + ' h18 M' + x + ',' + (y - 9) + ' v18" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>', t.KP(o)); };

  // step 11: the change is added to the input
  S[11] = function () {
    var s = '', y = 230, i, X = 96, Y = 352, PPL = [t.TEAM[0], t.TEAM[1], t.TEAM[2], { top: '#A394B8', topD: '#84749B', hair: '#2F2624', cut: 'bun', wears: 'cardigan', skin: '#8A5F47', skinD: '#744D38' }];
    s += tab(96, y - 33, 22, { on: 0, now: ['1@input', '2@input'] }) + t.txt(184, y + 66, 'Input', { on: 0 }, { a: 'middle' }) + t.h(284, 336, y, { on: 0 }) + t.box(348, y - 42, 180, 84, 'model', 'Attention', { on: 0, now: ['1@attention'] });
    s += t.h(540, 592, y, { on: 1, wait: '@replace' }) + tab(606, y - 33, 22, { on: 1, now: ['2@result'], wait: '@replace' }, 1) + t.txt(694, y + 66, 'Result: a change', { on: 1, wait: '@replace' }, { a: 'middle' }) + t.h(792, 832, y, { on: 2, wait: '@adds' }) + plus(856, y, { on: 2, now: ['2@adds'], wait: '@adds' });
    s += t.ar('M184,186 V128 H856 V188', [856, 204], { on: 2, wait: '@input' }, GREEN, { a: 90, w: 3.4 }) + t.h(882, 932, y, { on: 2, wait: '@input' }) + tab(946, y - 33, 22, { on: 2, wait: '@input' }) + t.txt(1034, y + 66, 'Input + change', { on: 2, wait: '@input' }, { a: 'middle' });
    s += t.sheet(X, Y, 300, 250, { on: 3, now: ['3@document', '4@text'] , wait: '@document' }) + [0, 1, 2].map(function (j) { return k.part('<path d="M' + (X + 28) + ',' + (Y + 40 + j * 26) + ' h' + [240, 214, 232][j] + '" stroke="#9AA5BA" stroke-width="7" stroke-linecap="round"/>', { on: 3, cls: 'keep', wait: '@document' }); }).join('');
    s += [0, 1, 2, 3].map(function (j) { return k.part('<path d="M' + (X + 28) + ',' + (Y + 126 + j * 28) + ' h' + [150, 196, 120, 172][j] + '" stroke="' + ['#6484B4', '#748D72', '#C07F6E', '#84749B'][j] + '" stroke-width="7" stroke-linecap="round"/>', { on: 4, cls: 'keep', wait: L(4, '@adds') + j * 380 }); }).join('');
    s += PPL.map(function (p, j) { return t.person(p, 484 + j * 104, 556, 1.4, { on: 0, now: ['3@people', '4@person'] }, { flip: 1, pose: j % 2 ? 'stand' : 'type' }); }).join('') + t.txt(852, 520, '. . .', { on: 3, wait: '@people' }, t.B) + t.tag('32 people', 640, 612, { on: 3, now: ['3@people'], wait: '@people' });
    s += t.tag('Nobody deletes the text', 1050, 470, { on: 4, now: ['4@nobody'], wait: '@nobody' }) + t.tag('The first signal stays', 1050, 526, { on: 5, now: ['5@signal'], wait: '@signal' }) + t.tag('A deep model can learn', 1050, 582, { on: 5, now: ['5@learn'], wait: '@deep' });
    return { s: s };
  };

  // step 12: the norm and the feed-forward network
  S[12] = function () {
    var s = '', y = 160, bx = [['Norm', 120, '1@step', '2@norm'], ['Attention', 172, '1@half'], ['+', 0], ['Norm', 120, '1@step', '2@norm'], ['Feed-forward', 200, '3@feed'], ['+', 0]], x = 96, i;
    s += bx.map(function (b, j) { var o, q = ''; if (j) { q = t.h(x + 6, x + 46, y, { on: 0 }); x += 56; } if (!b[1]) { q += plus(x + 20, y, { on: 0 }); x += 40; } else { q += t.box(x, y - 34, b[1], 68, 0, b[0], { on: 0, now: b.slice(2) }); x += b[1]; } return q; }).join('');
    var V = [4, 1, -6, 2], N = [1.06, .27, -1.59, .53], bar = function (X0, v, c, o) { return k.part('<path d="M' + X0 + ',420 h196" stroke="#9AA5BA" stroke-width="1.8"/>' + v.map(function (q, j) { var h = Math.abs(q) * 17; return '<rect x="' + (X0 + 12 + j * 46) + '" y="' + (q > 0 ? 420 - h : 420) + '" width="34" height="' + h + '" rx="4" fill="' + c + '"/>'; }).join(''), t.KP(o)); };
    s += t.bt(96, 268, 'What a norm does', { on: 0 }) + bar(96, V, '#C48C7D', { on: 1, wait: '@numbers' }) + t.h(306, 354, 420, { on: 1, wait: '@stable' }) + bar(368, N, '#7FA3A0', { on: 1, wait: '@stable' }) + t.tag('A stable range', 466, 500, { on: 1, now: ['1@stable'], wait: '@stable' }) + t.note(96, 590, 'Example numbers', { on: 1, wait: '@numbers' });
    var X = 640, z = 15; s += t.bt(X, 268, 'The feed-forward network', { on: 0 });
    for (i = 0; i < 3; i++) (function (i) { var yy = 312 + i * 66, g = function (xx, n, p, o) { return t.gr(xx, yy, 1, n, z, function () { return (p ? t.P : t.C)[i]; }, o); };
      s += t.box(X, yy - 14, 84, 42, 0, WORDS[i], { on: 4, now: ['4@token'], wait: L(4, '@token') + i * 250 }) + g(X + 100, 8, 0, { on: 4, now: ['4@token'], wait: L(4, '@token') + i * 250 }) + t.h(X + 224, X + 256, yy + 8, { on: 5, wait: '@longer' }) + g(X + 264, 16, 1, { on: 5, now: ['5@longer', '5@changes'], wait: L(5, '@longer') + i * 120 }); })(i);
    for (i = 0; i < 3; i++) (function (i) { var yy = 540 + i * 32; s += t.gr(X + 324, yy, 1, 8, z, function () { return t.C[i]; }, { on: 5, now: ['5@short'], wait: L(5, '@short') + i * 100 }); })(i);
    s += t.v(X + 384, 478, 530, { on: 5, wait: '@short' }) + t.txt(X + 100, 526, '8 numbers', { on: 5, wait: '@longer' }) + t.txt(X + 404, 512, 'then 8 again', { on: 5, wait: '@short' });
    return { s: s };
  };

  // step 13: 176 million and 42 million, to scale
  S[13] = function () {
    var s = '', X = 330, u = 4.3, bar = function (y, v, n, val, c, w, on, now) { return t.txt(X - 20, y + 32, n, { on: 0 }, { a: 'end', s: t.bold }) + t.sheet(X, y, 860, 48, { on: 0 }) + k.part('<rect class="bar" x="' + X + '" y="' + y + '" width="' + v * u + '" height="48" rx="8"/>', { on: on, now: now, wait: w, cls: 'keep' }) + t.txt(X + v * u + 16, y + 32, val, { on: on, wait: w }, t.B); };
    s += t.bt(96, 146, 'Numbers in one block of Llama 3 8B', { on: 0 }) + bar(180, 176, 'Feed-forward', '', 0, '@million', 2, ['2@million']) + bar(262, 42, 'Attention', '42 million', 0, '@million', 3, ['3@million']);
    s += t.txt(X + 20, 212, '', { on: 2 }) + k.part('<text x="' + (X + 24) + '" y="212" style="font-weight:650;fill:#fff">176 million</text>', { on: 2, cls: 'keep', wait: L(2, '@million') + 250 });
    s += t.tag('The famous name', 760, 286, { on: 1, off: 3, now: ['1@famous'], wait: '@famous' }) + t.tag('The larger half', 1010, 142, { on: 1, now: ['1@larger'], wait: '@larger' });
    s += tab(200, 420, 26, { on: 0, now: ['4@input'] }) + t.txt(304, 536, 'Input', { on: 0 }, { a: 'middle' }) + plus(470, 459, { on: 4, now: ['4@adds'], wait: '@adds' }) + tab(530, 420, 26, { on: 4, now: ['4@change'], wait: '@change' }, 1) + t.txt(634, 536, 'Change', { on: 4, wait: '@change' }, { a: 'middle' }) + t.h(756, 836, 459, { on: 4, wait: '@input' }) + tab(856, 420, 26, { on: 4, now: ['4@input'], wait: '@input' }) + t.txt(960, 536, 'The input stays in it', { on: 4, wait: '@stays' }, { a: 'middle' });
    return { s: s, dy: 20 };
  };

  // step 14: softmax
  S[14] = function () {
    var s = '', Y = [180, 250, 320], W = ['man', 'cat', 'bone'], V = ['2.0', '1.0', '0.1'], Pz = [.66, .24, .10], C = ['#8DA3C4', '#93AB90', '#D9A598'], X = 740;
    s += t.bt(96, 146, 'Scores for the next token', { on: 0 }) + W.map(function (w, i) { return t.box(96, Y[i] - 4, 110, 50, 0, w, { on: 0, now: i ? [] : ['1@token'] }) + k.part(t.hl(236, Y[i] - 4, 90, 50, 10) + '<rect class="sheet" x="236" y="' + (Y[i] - 4) + '" width="90" height="50" rx="10"/><text class="mono" text-anchor="middle" x="281" y="' + (Y[i] + 29) + '">' + V[i] + '</text>', { on: 0, now: ['1@scores', '3@scores'], cls: 'keep' }); }).join('');
    s += t.h(344, 408, 271, { on: 2, wait: '@function' }) + t.box(420, 220, 200, 102, 'code', 'Softmax', { on: 2, now: ['2@softmax'], wait: '@function' }) + t.h(632, 696, 271, { on: 3, wait: '@changes' });
    s += W.map(function (w, i) { return t.txt(X, Y[i] + 29, w, { on: 3, wait: L(3, '@parts') + i * 200 }) + k.part('<rect x="' + (X + 80) + '" y="' + (Y[i] - 2) + '" width="' + Pz[i] * 360 + '" height="46" rx="8" fill="' + C[i] + '"/>', { on: 3, cls: 'keep', wait: L(3, '@parts') + i * 200 }) + t.txt(X + 94 + Pz[i] * 360, Y[i] + 29, Pz[i].toFixed(2), { on: 3, wait: L(3, '@parts') + i * 200 }, t.B); }).join('');
    s += k.part(t.hl(X, 412, 440, 54, 12) + k.share(X, 412, 440, 54, [['0.66', .66, C[0]], ['0.24', .24, C[1]], ['', .10, C[2]]]), { on: 3, now: ['3@one'], cls: 'keep', wait: '@add' }) + t.tag('Together: 1', X + 220, 502, { on: 3, now: ['3@one'], wait: '@one' }) + t.note(96, 410, 'Example scores', { on: 0 });
    s += t.box(96, 474, 230, 64, 'model', 'In attention', { on: 4, now: ['4@two'], wait: '@places' }) + t.box(350, 474, 230, 64, 'model', 'At the end', { on: 4, now: ['4@two'], wait: L(4, '@places') + 300 }) + t.tag('Two places, one function', 338, 584, { on: 4, now: ['4@confuse'], wait: '@confuse' });
    s += t.desk(J, 960, 350, 2.2, { on: 0, off: '3@changes' }, 'Jack');
    return { s: s };
  };

  // the path of the model with its two softmaxes
  var path = function (n1, n2, on1, on2, o) {
    return tab(96, 142, 18, { on: 0 }) + t.h(250, 288, 169, { on: 0 }) + t.sheet(300, 116, 340, 106, { on: 0 }) + t.bt(320, 150, 'Block', { on: 0 }) + t.box(400, 146, 216, 58, 'model', 'Softmax 1', { on: on1, now: n1, wait: o && o.w1 }) + t.h(652, 690, 169, { on: 0 }) + t.box(702, 130, 160, 78, 0, 'Last step', { on: 0 }) + t.h(874, 912, 169, { on: 0 }) + t.box(924, 130, 216, 78, 'model', 'Softmax 2', { on: on2, now: n2, wait: o && o.w2 });
  };
  // step 15
  S[15] = function () {
    var s = path(['1@first', '1@attention'], ['3@second'], 0, 0), i, W = ['man', 'cat', 'bone', '. . .'], V = [.55, .2, .1, 0], WW = [['Dog', .3], ['bites', .5], ['man', .2]], C = t.C;
    s += t.v(508, 234, 288, { on: 1, wait: '@inside' }) + t.paper(96, 300, 500, 300, 'Inside attention', '#5E9698', { on: 1, now: ['1@inside'], wait: '@inside' }) + t.v(1032, 220, 288, { on: 3, wait: '@end' }) + t.paper(660, 300, 524, 300, 'At the end of the model', '#84749B', { on: 3, now: ['3@end'], wait: '@end' });
    s += t.txt(122, 398, 'How much does each token count?', { on: 2, wait: '@decides' }) + WW.map(function (w, i) { return t.txt(122, 446 + i * 48, w[0], { on: 2, wait: L(2, '@each') + i * 220 }) + k.part('<rect x="210" y="' + (422 + i * 48) + '" width="' + w[1] * 480 + '" height="34" rx="6" fill="' + C[i] + '"/>', { on: 2, cls: 'keep', wait: L(2, '@each') + i * 220 }); }).join('');
    s += t.txt(686, 398, 'Which token comes next?', { on: 4, wait: '@gives' }) + W.map(function (w, i) { return t.txt(686, 446 + i * 40, w, { on: 4, wait: L(4, '@vocabulary') + i * 150 }) + (V[i] ? k.part('<rect x="770" y="' + (424 + i * 40) + '" width="' + V[i] * 400 + '" height="30" rx="6" fill="#A394B8"/>', { on: 4, cls: 'keep', wait: L(4, '@vocabulary') + i * 150 }) : ''); }).join('');
    s += t.tag('Next token: man', 1050, 556, { on: 4, now: ['4@next'], wait: '@next' }) + t.note(96, 632, 'Example numbers', { on: 2, wait: '@each' });
    return { s: s };
  };

  // step 16: temperature, and the wrong side of the table
  S[16] = function () {
    var s = path(['2@attention'], ['2@second'], 0, 0), X = 96, Y = 298, Z = 640, R = [['0.04', '0.117'], ['0.18', '0.526'], ['0.79', '2.357']];
    s += t.tag('Temperature', 1032, 262, { on: 1, now: ['1@temperature', '2@acts'], wait: '@temperature' }) + t.ar('M1032,238 V228', [1032, 216], { on: 2, wait: '@acts' }, NAVY, { a: -90 }) + t.tag('Stays the same', 508, 262, { on: 2, now: ['2@same'], wait: '@attention' });
    s += t.paper(X, Y, 500, 290, 'Softmax along the wrong side', RED, { on: 3, now: ['3@bug', '4@wrong'], wait: '@quiet' }) + t.txt(X + 474, Y + 43, 'Sum', { on: 4, wait: '@side' }, { a: 'end', s: t.bold });
    s += R.map(function (r, i) { return [0, 1, 2].map(function (c) { return k.part('<rect x="' + (X + 24 + c * 106) + '" y="' + (Y + 78 + i * 56) + '" width="98" height="46" rx="7" fill="' + t.P[c] + '"/>' + k.text(X + 73 + c * 106, Y + 109 + i * 56, r[0], { a: 'middle' }), { on: 4, cls: 'keep', wait: L(4, '@runs') + i * 150 + c * 60 }); }).join('') + t.txt(X + 474, Y + 109 + i * 56, r[1], { on: 4, wait: L(4, '@table') + i * 150 }, { a: 'end', s: 'font-weight:650;fill:#8E4636' }); }).join('');
    s += t.txt(X + 24, Y + 272, 'No error comes', { on: 4, wait: '@error' }, t.B) + t.txt(X + 474, Y + 272, 'Each row must give 1', { on: 6, wait: '@parts' }, { a: 'end' });
    s += t.paper(Z, Y, 544, 290, 'Four shape bugs', '#8793AC', { on: 5, now: ['5@script'], wait: '@script' }) + [['Split into heads', 0], ['Shape of the scores', 1], ['Side of the softmax', 0], ['Mask', 0]].map(function (b, i) { return t.row(Z, Y + 102 + i * 48, 544, b[0], '', { on: 5, now: b[1] ? ['5@stops'] : [], wait: L(5, '@bugs') + i * 180 }) + t.txt(Z + 520, Y + 102 + i * 48, b[1] ? 'stops' : 'runs, wrong numbers', { on: 5, wait: b[1] ? '@stops' : L(5, '@bugs') + 400 + i * 180 }, { a: 'end', s: 'font-weight:650;fill:' + (b[1] ? '#4C7A57' : '#8E4636') }); }).join('');
    s += t.tag('What do the parts add up over?', 640, 618, { on: 6, now: [6], wait: '@ask' });
    s += t.desk(J, 640, 460, 2, { on: 0, off: '3@quiet' }, 'Jack');
    return { s: s };
  };

  var both = function (x, y, r, a, b, o, o2) { var P = function (q, z) { return (x + Math.cos(q) * z) + ',' + (y - Math.sin(q) * z); }, d = a - b; return t.dial(x, y, r, a, NAVY, o) + k.part('<path d="M' + x + ',' + y + ' L' + P(b, r - 14) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + NAVY + '"/>', t.KP(o)) + k.part('<path d="M' + P(b, r * .42) + ' A' + r * .42 + ',' + r * .42 + ' 0 0 0 ' + P(a, r * .42) + '" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>', t.KP(o2)); };
  var turn = function (id, mv, a, b, at, d) { var D = at + d; k.el(id).animate([{ transform: 'rotate(' + a + 'rad)', offset: 0 }, { transform: 'rotate(' + a + 'rad)', offset: at / D, easing: 'ease-in-out' }, { transform: 'rotate(' + b + 'rad)', offset: 1 }], { duration: mv ? D : 1, fill: 'forwards' }); };

  // step 17: the order of the tokens, and a dial for each token
  S[17] = function () {
    var s = '', row = function (y, w, o) { return w.map(function (q, i) { return t.box(96 + i * 122, y, 110, 50, 0, q, o(i)); }).join(''); }, i, DX = [190, 386, 582];
    s += t.desk(J, 386, 440, 1.8, { on: 0, off: '4@rotation', now: ['1@missing'] }) + t.box(700, 380, 340, 100, 0, 'Who bites whom?', { on: 0, off: '4@rotation', now: ['1@missing', '3@scores'] });
    s += row(118, WORDS, function () { return { on: 0, now: ['3@dog'] }; }) + row(186, ['man', 'bites', 'Dog'], function (i) { return { on: 0, now: ['3@man#2'] }; });
    s += t.ar('M478,143 C520,143 520,170 548,174', [560, 177], { on: 3, wait: '@scores' }, NAVY, { a: 14 }) + t.ar('M478,211 C520,211 520,184 548,182', [560, 179], { on: 3, wait: '@scores' }, NAVY, { a: -10 }) + t.box(574, 146, 260, 64, 'model', 'The same scores', { on: 3, now: ['3@same'], wait: '@scores' }) + t.tag('No order in attention', 1020, 178, { on: 2, now: ['2@order'], wait: '@order' });
    s += t.sheet(96, 276, 580, 330, { on: 4, now: ['4@rotation'], wait: '@rotation' }) + t.bt(122, 316, 'A rotation', { on: 4, wait: '@rotation' }) + t.tag('RoPE', 300, 308, { on: 5, now: ['5@rope'], wait: '@rope' });
    for (i = 0; i < 3; i++) s += t.dial(DX[i], 430, 74, 0, NAVY, { on: 4, now: ['6@numbers'], wait: L(4, '@rotation') + 300 + i * 150 }, 'd17' + i) + t.txt(DX[i], 546, 'Position ' + (i + 1), { on: 4, now: [], wait: L(4, '@rotation') + 300 + i * 150 }, { a: 'middle' }) + t.txt(DX[i], 580, WORDS[i], { on: 4, wait: L(4, '@rotation') + 300 + i * 150 }, { a: 'middle', s: t.bold });
    s += t.h(690, 740, 440, { on: 7, wait: '@compares' }) + t.sheet(754, 276, 430, 330, { on: 7, now: ['7@compares'], wait: '@compares' }) + t.bt(780, 316, 'Dog and man, compared', { on: 7, wait: '@compares' }) + both(969, 430, 84, 3, 1, { on: 7, wait: '@two' }, { on: 7, wait: '@difference' }) + t.tag('Only this difference counts', 969, 564, { on: 7, now: ['7@difference'], wait: '@difference' });
    return { s: s, go: { 0: function () { [0, 1, 2].forEach(function (i) { turn('d17' + i, false, 0, 0, 0, 10); }); }, 6: function (mv) { [0, 1, 2].forEach(function (i) { turn('d17' + i, mv, 0, -(i + 1), L(6, '@angle') * k.RATE + i * 500, 900); }); }, 7: function () { [0, 1, 2].forEach(function (i) { turn('d17' + i, false, 0, -(i + 1), 0, 10); }); } } };
  };

  // step 18: two pairs with the same distance; a fast and a slow pair of numbers
  S[18] = function () {
    var s = '', X = [96, 394], N = [[5, 3], [105, 103]], TR = ['@five', '@one'], Z = 720;
    N.forEach(function (n, i) { var x = X[i], o = { on: i ? 1 : 0, wait: i ? TR[i] : 0 };
      s += t.sheet(x, 118, 284, 330, { on: o.on, wait: o.wait, now: ['1' + TR[i]] }) + t.txt(x + 142, 158, 'Positions ' + n[0] + ' and ' + n[1], o, { a: 'middle', s: t.bold }) + both(x + 142, 272, 82, n[0], n[1], o, { on: 2, wait: '@two' }) + t.txt(x + 142, 392, '2 steps apart', { on: 2, wait: '@steps' }, { a: 'middle' }) + t.txt(x + 142, 428, 'Score 2.8867', { on: 2, wait: '@score' }, { a: 'middle', s: t.bold }); });
    s += t.tag('The same score', 378, 492, { on: 2, now: ['2@same'], wait: '@same' });
    [['Fast', 'One turn: about 6 tokens', '3@fast', 'near tokens', '@near'], ['Slow', 'One turn: 54,410 tokens', '4@slowly', 'far tokens', '@far']].forEach(function (q, i) { var y = 118 + i * 175, on = 3 + i, w = i ? '@others' : '@numbers'; s += t.sheet(Z, y, 464, 155, { on: on, now: [q[2]], wait: w }) + t.dial(Z + 82, y + 78, 56, Math.PI / 2, i ? '#84749B' : '#5E9698', { on: on, wait: w }, 'd18' + i) + t.bt(Z + 164, y + 50, q[0], { on: on, wait: w }) + t.txt(Z + 164, y + 86, q[1], { on: on, wait: w }) + t.txt(Z + 164, y + 122, 'Tracks ' + q[3], { on: on, wait: q[4] }); });
    s += t.tag('The score depends on the distance', 378, 560, { on: 5, now: ['5@distance'], wait: '@distance' }) + t.tag('Not on the place', 880, 560, { on: 5, now: ['5@place'], wait: '@place' }) + t.note(Z, 484, 'From the script of the page', { on: 3, wait: '@numbers' });
    s += t.desk(J, 950, 340, 2.2, { on: 0, off: '3@numbers' }, 'Jack');
    return { s: s, go: { 0: function () { [0, 1].forEach(function (i) { turn('d18' + i, false, 0, 0, 0, 10); }); }, 3: function (mv) { turn('d18' + 0, mv, 0, 12.566, 400, 3600); }, 4: function (mv) { turn('d18' + 1, mv, 0, .5, 300, 3000); }, 5: function () { turn('d181', false, 0, .5, 0, 10); } }, dy: 26 };
  };

  // step 19: the summary, and the script
  S[19] = function () {
    var s = '', X = 96, C = ['#C07F6E', NAVY, '#5E9698', '#84749B', '#8E9F66'], R = [['A direct cut mixes the tokens', 'No error comes', 2, '@cut'], ['A block keeps the shape', 'So blocks stack', 3, '@shape'], ['Each block adds its change', 'The input stays', 4, '@adds'], ['Temperature: the last softmax', 'Not the one in attention', 5, '@temperature'], ['A rotation gives the distance', 'Between two tokens', 6, '@rotation']], Z = 640, B = ['Split into heads', 'Shape of the scores', 'Side of the softmax', 'Mask'];
    s += t.desk(J, 760, 290, 1.4, { on: 0, now: ['1@jack'] }) + t.tag('Shapes: right', 1000, 200, { on: 0, now: ['1@shape'] }) + t.tag('Numbers: wrong', 1000, 256, { on: 1, now: ['1@wrong'], wait: '@wrong' });
    s += R.map(function (r, i) { return t.card(X, 112 + i * 104, 470, [r[0], r[1]], { on: r[2], now: [r[2] + r[3]], wait: r[3] === '@cut' ? 0 : 0 }, C[i]); }).join('');
    s += t.paper(Z, 370, 544, 262, 'Now: the script with four shape bugs', '#8793AC', { on: 7, now: ['7@script'], wait: '@page' }) + B.map(function (b, i) { return t.txt(Z + 26, 464 + i * 46, b, { on: 7, wait: L(7, '@four') + i * 120 }) + k.part('<text class="mono" text-anchor="end" x="' + (Z + 518) + '" y="' + (464 + i * 46) + '" style="fill:#8E4636">FAIL</text>', { on: 7, off: i < 2 ? '8@' + ['one', 'time'][i] : 8.5 && 99, cls: 'keep', wait: L(7, '@four') + i * 120 }) + (i < 2 ? k.part('<text class="mono" text-anchor="end" x="' + (Z + 518) + '" y="' + (464 + i * 46) + '" style="fill:#4C7A57">PASS</text>', { on: 8, cls: 'keep', wait: ['@one', '@time'][i] }) : ''); }).join('');
    return { s: s };
  };
})();
