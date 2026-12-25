/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.qz, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, small = k.small;
  var bar = function (x, y, w, c, d) { return '<rect x="' + x + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="7" fill="' + c + '" stroke="' + (d || '#8DA3C4') + '" stroke-width="1.4"/>'; };

  // step 1: sixteen does not fit into sixteen
  S[1] = function () {
    var s = '', X = 290, U = 40, G = 350, y = [450, 522, 594];
    s += k.person('Jack', 150, 330, 1.7, { on: 1, now: ['1@jack', '2@he'], wait: 0 }) + part(t.laptop(X, 108, 420, 226), KP({ on: 1, wait: 0 })) + part(t.kids(X + 34, 154, 356), KP({ on: 1, wait: '@list' }));
    var m = k.msg(790, 104, ['Who cannot eat nuts?'], { fill: '#DCE5F4' }); s += part(t.hl(784, 98, m.w + 12, m.h + 12) + m.s, KP({ on: 2, now: ['2@who'], wait: '@who' }));
    s += t.ring(X - 8, 100, 436, 242, { on: 2, now: ['2@list', '3@laptop'], wait: '@list' }) + part(label(X + 210, 392, 'The list stays here'), { on: 2, now: ['2@leave'], wait: '@leave' });
    s += k.brain(960, 246, .82, 'q1', { on: 3, now: ['3@model', '4@it'], wait: '@model' }) + part(arrow('M862,246 H768', [756, 246], NAVY, { a: 180 }), KP({ on: 3, cls: 'draw keep', wait: '@run' })) + part(label(960, 392, '8 billion weights'), { on: 4, now: ['4@eight'], wait: '@eight' });
    s += part(text(96, y[0] + 8, 'Model, normal form', B) + bar(G, y[0], 16 * U, '#B9C9E4'), KP({ on: 5, wait: '@form' })) + part(label(0, y[0], '16 GB', null, { left: G + 16 * U + 16 }), { on: 5, now: ['5@sixteen'], wait: '@sixteen' });
    s += part(text(96, y[1] + 8, 'Laptop memory', B) + '<rect x="' + G + '" y="' + (y[1] - 20) + '" width="' + 16 * U + '" height="40" rx="7" fill="none" stroke="#46536E" stroke-width="2.4"/>', KP({ on: 6, wait: 0 })) + part(label(0, y[1], '16 GB', null, { left: G + 16 * U + 16 }), { on: 6, now: ['6@sixteen'], wait: '@sixteen' }) + part('<rect x="' + (G + 4) + '" y="' + (y[1] - 16) + '" width="220" height="32" rx="5" fill="#E6E1D8"/>' + text(G + 114, y[1] + 8, 'Other programs', { a: 'middle' }), KP({ on: 6, wait: '@everything' })) + part(k.cross(1138, y[0]), KP({ on: 6, wait: '@not' }));
    s += part(text(96, y[2] + 8, 'Same model, small', B) + bar(G, y[2], 5 * U, '#CBDDCB', GREEN), KP({ on: 7, wait: '@same' })) + part(label(0, y[2], 'About 5 GB', null, { left: G + 5 * U + 16 }), { on: 7, now: ['7@five'], wait: '@five' }) + part(label(0, y[2], 'What is gone?', null, { left: G + 5 * U + 196 }), { on: 7, now: ['7@gone'], wait: '@what' });
    return { s: s, go: { 3: function (mv) { k.pulse('q1', mv, [L(3, '@run', 0)]); } } };
  };

  // step 2: bits, bytes, gigabytes
  S[2] = function () {
    var sd = 7, rnd = function () { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, s = '', X = 340, z = 46, bits = '0010010101110100', bx = function (i) { return X + i * z + (i > 7 ? 14 : 0); }, G = 580, i, d = '', c = function (x, y, v) { return '<rect class="pick" x="' + x + '" y="' + y + '" width="40" height="48" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.5"/><text class="mono" x="' + (x + 20) + '" y="' + (y + 32) + '" text-anchor="middle">' + v + '</text>'; };
    s += part(text(96, 118, 'One weight', { c: 'k' }), KP({ on: 1, wait: 0 })) + part(t.hl(88, 128, 176, 54) + text(96, 170, '0.0213', { s: 'font-size:42px;font-weight:650' }), KP({ on: 1, now: ['1@number'], wait: '@zero' }));
    for (i = 0; i < 16; i++) s += part(c(bx(i), 116, bits[i]), KP({ on: 2, now: i === 0 ? ['2@bit'] : [], wait: L(2, '@bits') + i * 90 }));
    s += [0, 8].map(function (a) { return part('<path d="M' + bx(a) + ',174 v8 H' + (bx(a + 7) + 40) + ' v-8" fill="none" stroke="#8793AC" stroke-width="2"/>' + text((bx(a) + bx(a + 7) + 40) / 2, 212, '1 byte', { a: 'middle' }), KP({ on: 3, wait: '@two' })); }).join('') + part(label(0, 206, '16 bits', null, { left: 96 }), { on: 3, now: ['3@sixteen'], wait: '@sixteen' });
    s += part(text(96, 300, '8 billion × 2 bytes', B) + bar(G, 292, 16 * 28, '#B9C9E4'), KP({ on: 4, wait: '@two' })) + part(label(0, 292, '16 GB', null, { left: G + 464 }), { on: 4, now: ['4@sixteen'], wait: '@sixteen' });
    s += part(text(96, 372, '8 billion × about 4 bits', B) + bar(G, 364, 5 * 28, '#CBDDCB', GREEN), KP({ on: 5, wait: '@four' })) + part(label(0, 364, 'About 5 GB', null, { left: G + 156 }), { on: 5, now: ['5@five'], wait: '@five' });
    for (i = 0; i < 4; i++) s += part(c(96 + i * z, 446, '01'[i % 2]), KP({ on: 6, wait: L(6, '@four') + i * 90 }));
    for (i = 0; i < 16; i++) d += '<path d="M' + (X + 14 + i * 50) + ',458 v24" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/>';
    s += part(t.hl(X - 6, 444, 790, 52) + '<path d="M' + (X + 6) + ',470 H' + (X + 772) + '" stroke="#9AA5BA" stroke-width="2"/>' + d, KP({ on: 6, now: ['6@sixteen', '7@sixteen'], wait: '@sixteen' })) + part(text(96, 532, 'Only 16 values', B), KP({ on: 6, wait: '@values' }));
    for (i = 0, d = ''; i < 210; i++) d += '<circle cx="' + (X + 8 + rnd() * 760).toFixed(1) + '" cy="' + (560 + rnd() * 46).toFixed(1) + '" r="3.4"/>';
    s += part('<g fill="#8DA3C4">' + d + '</g>' + text(96, 592, '8 billion numbers', B), KP({ on: 7, wait: '@eight' })) + part(label(0, 528, 'How?', null, { left: X + 350 }), { on: 7, now: ['7@how'], wait: '@numbers' });
    return { s: s };
  };

  // step 3: a size for each child
  S[3] = function () {
    var s = '', X = [310, 440, 570], F = 330, Y = 432, W = 460;
    s += k.person('Jack', 150, F, 1.7, { on: 1, now: ['1@jack', '4@jack'], wait: 0 });
    X.forEach(function (x, i) { s += t.kid(i, x, F, 1.42, { on: 1, off: 2, now: ['1@shirts'], wait: L(1, '@from') + i * 200 }) + t.kid(i, x, F, 1.42, { on: 2, off: '3@nobody', now: ['2@child'], wait: 0 }, { tape: 1 }) + t.kid(i, x, F, 1.42, { on: 3, now: ['4@child'], wait: L(3, '@nobody') });
      s += part(label(x, F + 36, t.CM[i]), { on: 2, off: '3@nobody', now: i ? [] : ['2@sixty'], wait: L(2, '@sixty') + i * 500 }) + part(label(x, F + 36, 'Size ' + t.SIZE[i]), { on: 4, now: ['4@size'], wait: L(4, '@size') + i * 350 }); });
    s += part(k.halo(714, F, 46, 22) + k.draw('Figure', 714, F, 1.7, { flip: 1, top: '#6B7C99', topD: '#566681', hair: '#8C9099', cut: 'bun', wears: 'cardigan', skin: '#8F6750', skinD: '#7C5743', glasses: 1, thing: '<path d="M14.6,-51 h3.4 v21 h-3.4 Z" fill="#F4F6FA" stroke="#5A6884" stroke-width=".7"/><path d="M14.6,-46 h1.8 M14.6,-42 h1.8 M14.6,-38 h1.8 M14.6,-34 h1.8" stroke="#2C4273" stroke-width=".6"/>' }) + label(714, F + 36, 'Tailor'), { on: 2, off: '3@nobody', now: ['2@tailor'], wait: '@tailor' });
    s += part(t.hl(90, Y - 6, W + 12, 184) + k.paper(96, Y, W, 172, 'The list of Jack', '#93AB90') + text(122, Y + 104, 'Child', { c: 'k' }) + text(122, Y + 148, 'Size', { c: 'k' }) + [0, 1, 2].map(function (i) { return text(260 + i * 110, Y + 104, i + 1, { a: 'middle' }); }).join(''), KP({ on: 4, now: ['7@list'], wait: '@writes' }));
    s += t.SIZE.map(function (v, i) { return part(text(260 + i * 110, Y + 148, v, { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, wait: L(4, '@size') + i * 350 })); }).join('');
    s += t.shop({ on: 5, now: ['5@shop'], wait: '@shop' }, 1) + part(t.wall(22, 14, 58, 66), KP({ on: 5, now: ['5@chart', '6@chart'], wait: '@chart' }));
    s += t.chart(620, Y, { on: 6, wait: '@chart' }, ['7@chart']) + t.chartRow(620, Y, 0, { on: 6, wait: '@chart' }) + t.chartRow(620, Y, 1, { on: 6, wait: '@centimeters' });
    return { s: s + part(small(96, 636, 'Example numbers, in cm around the chest'), KP({ on: 2, wait: '@sixty' })) };
  };

  // step 4: the exact number is gone
  S[4] = function () {
    var s = '', X = 420, Y = 104, cx = 200, F = 470, z = 3.6, q = ['66.9 ?', '67.4 ?', '68.2 ?'];
    s += t.kid(0, cx, F, z, { on: 1, now: ['1@child', '1@shirt'], wait: 0 }, { loose: 1 });
    s += part(label(0, 520, 'Child: 67.4', null, { left: 110 }), { on: 1, now: ['1@sixty'], wait: '@sixty' }) + part(label(0, 572, 'Shirt: 69', null, { left: 110 }), { on: 1, now: ['1@shirt'], wait: '@shirt' }) + part(label(0, 546, '1.6 loose', null, { left: 268 }), { on: 2, now: ['2@loose'], wait: '@loose' });
    s += part(k.paper(X, Y, 420, 150, 'The list of Jack', '#93AB90') + text(X + 26, Y + 112, 'Child 1'), KP({ on: 1, wait: '@sixty' })) + part(text(X + 160, Y + 112, '67.4', B), KP({ on: 1, off: '3@list', wait: '@sixty' })) + part(text(X + 300, Y + 112, 'Size 3', B), KP({ on: 1, wait: '@made' })) + t.ring(X + 286, Y + 78, 100, 52, { on: 3, now: ['3@size', '4@size'], wait: '@size' }) + part('<rect x="' + (X + 146) + '" y="' + (Y + 82) + '" width="96" height="44" rx="8" fill="none" stroke="#B9C1D0" stroke-width="1.8" stroke-dasharray="7 6"/>', KP({ on: 3, wait: '@only' }));
    s += part(arrow('M' + (X + 336) + ',246 V296', [X + 336, 308], NAVY, { a: 90 }), KP({ on: 4, cls: 'draw keep', wait: '@alone' })) + q.map(function (v, i) { return part(t.num(X + 336, 338 + i * 58, 130, v), { on: 4, now: ['4@measure'], wait: L(4, '@exact') + i * 220 }); }).join('') + part(label(0, 396, 'Lost for good', null, { right: X + 240 }), { on: 4, now: ['4@lost'], wait: '@lost' });
    s += part(k.halo(1040, 262, 70, 20) + k.draw('TeeShirt', 1040, 180, 1.9, { no: 3 }), { on: 5, now: ['5@shirt'], wait: '@shirt' }) + part(k.tick(1146, 180), KP({ on: 5, wait: '@fine' }));
    s += part(k.halo(1040, 528, 60, 20) + k.draw('DivingSuit', 1040, 440, 1.24), { on: 6, now: ['6@suit'], wait: '@diving' }) + part('<circle cx="1146" cy="440" r="20" fill="#fff" stroke="' + BAD + '" stroke-width="2.2"/>' + text(1146, 448.4, '?', { a: 'middle', s: t.badf }), KP({ on: 6, wait: '@problem' })) + part(label(1040, 584, 'Must fit exactly'), { on: 6, now: ['6@exactly'], wait: '@must' });
    return { s: s + part(small(96, 636, 'Example numbers, in cm around the chest'), KP({ on: 1, wait: '@sixty' })) };
  };

  // step 5: four pairs
  S[5] = function () {
    var s = '', y = [186, 296, 406, 516], A = [['Exact measure', 2, '@measure'], ['Size', 3, '@size'], ['Size chart', 4, '@chart'], ['A little loose', 5, '@loose']], R = [['0.12', 'Weight', '@weight'], ['3', 'Small whole number', '@number'], ['0.044', 'Scale', '@scale'], ['0.01', 'Rounding error', '@error']], V = 730;
    var pic = [k.draw('ShirtChild', 190, 234, 1.2, Object.assign({}, t.KIDS[0], { tape: 1 })), k.draw('TeeShirt', 190, 296, 1.05, { no: 3 }), k.paper(150, 366, 80, 80, '', NAVY) + [0, 1, 2].map(function (i) { return t.dot(166, 390 + i * 19, NAVY, 5) + '<rect x="178" y="' + (386 + i * 19) + '" width="' + (24 + i * 8) + '" height="8" rx="4" fill="#B9C5DA"/>'; }).join(''), k.draw('ShirtChild', 190, 564, 1.2, Object.assign({}, t.KIDS[1], { loose: 1 }))];
    s += part(text(270, 122, 'The T-shirts', B), KP({ on: 1, wait: 0 })) + part(k.draw('TeeShirt', 190, 200, 1.05, {}), KP({ on: 1, off: 2, wait: 0 })) + part(text(V - 60, 122, 'The small file', B), KP({ on: 1, wait: '@file' })) + k.brain(1060, 300, .9, 'q5', { on: 1, off: 2, now: ['1@model'], wait: '@model' }) + part(label(0, 200, 'Weights', null, { left: V - 60 }), { on: 1, off: 2, now: ['1@weights'], wait: '@weights' });
    A.forEach(function (a, i) {
      s += part(k.halo(190, y[i] + 42, 48, 14) + pic[i], { on: a[1], now: [a[1] + a[2]], wait: a[2] }) + part(label(0, y[i], a[0], null, { left: 270 }), { on: a[1], now: [a[1] + a[2]], wait: a[2] });
      s += part(arrow('M492,' + y[i] + ' H638', [650, y[i]], NAVY), KP({ on: a[1], cls: 'draw keep', wait: L(a[1], R[i][2]) - 300 })) + part(t.num(V, y[i], 120, R[i][0]), { on: a[1], now: [a[1] + R[i][2]], wait: R[i][2] }) + part(text(V + 80, y[i] + 8, R[i][1], B), KP({ on: a[1], wait: R[i][2] }));
    });
    s += part(label(640, 604, 'Quantization: exact numbers become fixed steps'), { on: 6, now: ['6@quantization'], wait: '@quantization' });
    return { s: s, go: {} };
  };

  // step 6: four weights by hand
  S[6] = function () {
    var s = '', x = function (i) { return 400 + i * 165; }, W = ['0.12', '−0.31', '0.05', '0.27'], D = ['2.7', '−7.0', '1.1', '6.1'], Z = ['3', '−7', '1', '6'], w = ['@three', '@minus', '@one', '@six'], m = [], i;
    for (i = -7; i <= 7; i++) m.push([680 + i * 48, String(i).replace('-', '−')]);
    s += part(text(96, 142, 'Weights', B), KP({ on: 1, wait: 0 })) + W.map(function (v, i) { return part(t.num(x(i), 134, 130, v), { on: 1, now: i === 1 ? ['2@largest', '4@largest'] : [], wait: L(1, '@four') + i * 160 }); }).join('') + part(text(x(1), 188, 'The largest', { a: 'middle' }), KP({ on: 2, wait: '@largest' }));
    s += part(text(96, 250, 'Whole numbers', B), KP({ on: 3, wait: '@use' })) + part(t.hl(318, 220, 724, 72) + t.line(332, 1028, 242, m), KP({ on: 3, now: ['3@seven'], wait: '@whole' }));
    s += part(text(96, 358, 'One step', B), KP({ on: 4, wait: '@divide' })) + part(k.mono(335, 358, '0.31 ÷ 7 ='), KP({ on: 4, wait: '@divide' })) + part(t.num(x(1) + 15, 350, 120, '0.044'), { on: 4, now: ['4@zero#2'], wait: '@zero' }) + part(label(0, 350, 'This is the scale', null, { left: 670 }), { on: 5, now: ['5@scale'], wait: '@scale' });
    s += part(text(96, 448, 'Weight ÷ 0.044', B), KP({ on: 6, wait: '@divide' })) + D.map(function (v, i) { return part('<text class="mono" x="' + x(i) + '" y="448" text-anchor="middle">' + v + '</text>', KP({ on: 6, wait: L(6, '@divide') + i * 200 })); }).join('') + D.map(function (v, i) { return part(arrow('M' + x(i) + ',460 V477', [x(i), 489], '#8793AC', { a: 90 }), KP({ on: 6, cls: 'draw keep', wait: L(6, '@round') + i * 120 })); }).join('');
    s += part(text(96, 540, 'Rounded', B), KP({ on: 6, wait: '@round' })) + Z.map(function (v, i) { return part(t.num(x(i), 532, 90, v), { on: 7, now: ['7' + w[i]], wait: w[i] }); }).join('');
    s += part('<rect x="330" y="496" width="812" height="112" rx="14" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>' + text(346, 592, 'The file', B), KP({ on: 7, wait: '@file' })) + part(t.num(1060, 532, 120, '0.044') + '', { on: 7, now: ['7@scale'], wait: '@scale' }) + part(text(1060, 586, 'Scale', { a: 'middle' }), KP({ on: 7, wait: '@scale' }));
    return { s: s };
  };

  // step 7: and back
  S[7] = function () {
    var s = '', st = .31 / 7, X = function (v) { return +(640 + v * 1500).toFixed(1); }, W = [.12, -.31, .05, .27], N = [3, -7, 1, 6], T = ['0.12', '−0.31', '0.05', '0.27'], m = [], i, Y = 340;
    for (i = -7; i <= 7; i++) m.push([X(i * st)]);
    s += part(t.num(160, 134, 90, '3'), { on: 1, now: ['1@number', '2@three'], wait: '@number' }) + part(text(222, 142, 'Small number  ×', { c: 'k' }), KP({ on: 1, off: '2@three', wait: 0 })) + part(text(222, 144, '×', B), KP({ on: 2, wait: '@times' })) + part(t.num(310, 134, 110, '0.044'), { on: 2, now: ['2@step'], wait: '@step' }) + part(text(400, 142, 'Scale', { c: 'k' }), KP({ on: 1, off: '2@is', wait: '@scale' }));
    s += part(text(382, 144, '=', B), KP({ on: 2, wait: '@is' })) + part(t.num(465, 134, 110, '0.13'), { on: 2, now: ['2@zero'], wait: '@zero' }) + part(label(0, 134, 'Exact: 0.12', null, { left: 600 }), { on: 2, now: ['2@exact'], wait: '@exact' }) + part(label(0, 134, 'Close, not equal', null, { left: 800 }), { on: 3, now: ['3@close'], wait: '@close' });
    s += part(t.line(X(-.33), X(.33), Y, m), KP({ on: 3, wait: 0 })) + part(text(96, 240, 'All four weights', B), KP({ on: 3, wait: 0 }));
    var pt = function (i, o) { return part(t.dot(X(W[i]), Y - 32, BAD) + text(X(W[i]), Y - 50, T[i], { a: 'middle' }), KP(o)); }, go = function (i, o) { return part('<path class="wire" pathLength="1" d="M' + X(W[i]) + ',' + (Y - 22) + ' L' + X(N[i] * st) + ',' + (Y - 4) + '" stroke="' + BAD + '" stroke-width="3"/>' + t.dot(X(N[i] * st), Y, NAVY, 9), KP(Object.assign({ cls: 'draw keep' }, o))); };
    s += pt(0, { on: 3, wait: '@close' }) + go(0, { on: 3, wait: '@equal' }) + pt(1, { on: 4, wait: '@largest' }) + go(1, { on: 4, wait: '@back' }) + part(label(0, Y + 44, 'Comes back exactly', null, { left: 96 }), { on: 4, now: ['4@exactly'], wait: '@exactly' });
    s += [2, 3].map(function (i) { return pt(i, { on: 5, wait: '@others' }) + go(i, { on: 5, wait: '@move' }); }).join('') + part(label(0, Y + 44, 'To the nearest step', null, { left: 740 }), { on: 5, now: ['5@nearest'], wait: '@nearest' });
    var ru = function (y, g, v, o, name, wd) { var a = [], n; for (n = 0; n * g <= 560; n++) a.push([470 + n * g]); var near = 470 + Math.round((v - 470) / g) * g; return part(t.line(470, 1030, y, a), KP({ on: 6, wait: o })) + part(label(0, y, name, null, { left: 96 }), { on: 6, now: ['6' + o], wait: o }) + part('<path d="M' + v + ',' + (y - 24) + ' H' + near + '" stroke="' + BAD + '" stroke-width="5" stroke-linecap="round"/>' + t.dot(v, y - 24, BAD, 7), KP({ on: 6, wait: wd })); };
    s += ru(490, 28, 744, '@small', 'Small steps, small errors', '@small#2') + ru(580, 140, 688, '@large', 'Large steps, large errors', '@large#2');
    return { s: s };
  };
})();
