/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, t = k.qz, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, small = k.small;
  var BL = '#B9C9E4', GR = '#CBDDCB';

  // step 8: one chart from the smallest child to Jack, then two charts
  S[8] = function () {
    var s = '', F = 336, px = function (v) { return 250 + (v - 60) * 14.5; }, M = [63.1, 65.9, 67.4, 69.2, 71.8], C = ['#8E9F66', '#A394B8', '#5E9698', '#8DA3C4', '#C07F6E'], ord = [2, 3, 0, 4, 1], one = [60, 70, 80, 90, 100, 110, 120], ch = [59, 64, 69, 74, 79], ad = [100, 105, 110, 115, 120], Y = 474, Z = 574;
    var near = function (v, l) { return l.reduce(function (a, b) { return Math.abs(b - v) < Math.abs(a - v) ? b : a; }); }, mk = function (l) { return l.map(function (v) { return [px(v), v]; }); };
    var hop = function (v, l, y, c, o) { return part('<path class="wire" pathLength="1" d="M' + px(v) + ',' + (y - 30) + ' L' + px(near(v, l)) + ',' + (y - 13) + '" stroke="' + c + '" stroke-width="3"/>', KP(Object.assign({ cls: 'draw keep' }, o))); };
    s += ord.map(function (n, i) { return t.kid(n, 130 + i * 88, F, 1.36, { on: 1, now: ['1@children', '3@children'], wait: 0 }); }).join('') + k.solid(k.draw('Figure', 640, F, 2.7, k.CAST.Jack), { on: 1, now: ['1@jack', '4@jack'], wait: '@jack' }, k.halo(640, F, 78, 36)) + part(label(306, F + 38, 'The children'), { on: 1, now: ['1@children', '3@children'], wait: '@children' }) + part(label(640, F + 42, 'Jack'), { on: 1, now: ['1@jack', '4@jack'], wait: '@jack' });
    s += t.shop({ on: 2, now: ['2@shop', '5@shops'], wait: '@shop' }, 1) + part(t.wall(22, 14, 58, 66), KP({ on: 2, off: 5, now: ['2@chart'], wait: '@chart' })) + t.shop({ on: 5, now: ['5@shops'], wait: '@one' }, 2) + part(t.wall(12, 16, 76, 64), KP({ on: 5, now: ['5@one', '6@chart'], wait: '@one' }));
    s += part(text(84, Y + 8, 'One chart', B), KP({ on: 2, wait: '@chart' })) + part(t.line(px(60), px(120), Y, mk(one)), KP({ on: 2, wait: '@seven' })) + M.map(function (v, i) { return part(t.dot(px(v), Y - 36, C[i]), KP({ on: 2, wait: L(2, '@smallest') + i * 90 })); }).join('') + part(t.dot(px(118.2), Y - 36, '#A9744F', 11), KP({ on: 2, wait: '@jack' }));
    s += t.ring(px(60) - 26, Y - 54, 216, 100, { on: 3, off: 4, now: ['3@large'], wait: '@step' }) + M.map(function (v, i) { return hop(v, one, Y, C[i], { on: 3, wait: '@same' }); }).join('') + part(label(0, Y - 40, '4 of 5 get size 70', null, { left: px(80) - 40 }), { on: 3, now: ['3@size'], wait: '@same' });
    s += hop(118.2, one, Y, '#A9744F', { on: 4, wait: '@right' }) + part(k.tick(px(120) + 30, Y - 36), KP({ on: 4, wait: '@right' })) + part(k.xmark(px(60) - 24, Y - 36), KP({ on: 4, wait: '@bad' }));
    s += part(text(84, Z + 8, 'Two charts', B), KP({ on: 5, wait: '@one' })) + part(t.line(px(59), px(79), Z, mk(ch), '#47787B'), KP({ on: 5, wait: '@children' })) + part(t.line(px(100), px(120), Z, mk(ad)), KP({ on: 5, wait: '@adults' })) + part(label(0, Z, 'Children', null, { left: px(79) + 26 }), { on: 5, now: ['5@children'], wait: '@children' }) + part(label(0, Z, 'Adults', null, { right: px(100) - 26 }), { on: 5, now: ['5@adults'], wait: '@adults' });
    s += M.map(function (v, i) { return part(t.dot(px(v), Z - 36, C[i]), KP({ on: 6, wait: L(6, '@small') + i * 90 })) + hop(v, ch, Z, C[i], { on: 6, wait: L(6, '@steps') + i * 90 }); }).join('') + part(t.dot(px(118.2), Z - 36, '#A9744F', 11), KP({ on: 6, wait: '@small' })) + hop(118.2, ad, Z, '#A9744F', { on: 6, wait: '@steps' });
    return { s: s + part(small(84, 638, 'Example numbers, in cm'), KP({ on: 2, wait: '@smallest' })) };
  };

  // step 9: a table with one scale, then with one scale for each group
  S[9] = function () {
    var s = '', sd = 11, rnd = function () { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, X = 96, Y = 112, p = 13, g = 14, V = [], c, r, BIG = { '6,10': 1, '13,37': 1 }, SH = ['#D5DFEE', '#B4C4DE', '#8DA3C4', '#6E86AB'], q = function (c) { return X + c * p + Math.floor(c / 16) * g; }, w = function (r) { return Y + r * p + Math.floor(r / 8) * g; };
    for (r = 0; r < 16; r++) for (c = 0; c < 48; c++) V.push([r, c, rnd(), rnd() < .074 && !Object.keys(BIG).some(function (b) { b = b.split(','); return Math.abs(b[0] - r) < 2 && Math.abs(b[1] - c) < 2; })]);
    // f: gives the colour of one number
    var grid = function (f) { var m = {}; V.forEach(function (v) { var a = f(v); if (!a) return; (m[a] = m[a] || []).push('M' + q(v[1]) + ',' + w(v[0]) + 'h11v11h-11z'); }); return Object.keys(m).map(function (a) { return '<path d="' + m[a].join('') + '" fill="' + a + '"/>'; }).join(''); };
    var big = function (v) { return BIG[v[0] + ',' + v[1]]; }, sh = function (v) { return SH[Math.floor(v[2] * 4)]; }, grp = function (v) { return Math.floor(v[0] / 8) + ',' + Math.floor(v[1] / 16); }, W = 48 * p + 2 * g, H = 16 * p + g, R = 780, T0 = '#F0EEE9', bg = '<rect x="' + (X - 6) + '" y="' + (Y - 6) + '" width="' + (W + 10) + '" height="' + (H + 10) + '" fill="#FBFAF7"/>';
    s += part(grid(sh), KP({ on: 1, wait: 0 })) + part(grid(function (v) { return big(v) && NAVY; }) + Object.keys(BIG).map(function (b) { b = b.split(','); return '<rect x="' + (q(+b[1]) - 4) + '" y="' + (w(+b[0]) - 4) + '" width="19" height="19" rx="4" fill="' + NAVY + '" stroke="#fff" stroke-width="1.5"/>'; }).join(''), KP({ on: 1, wait: '@larger' }));
    s += part(label(0, 134, 'A million small numbers', null, { left: R }), { on: 2, now: ['2@million'], wait: '@million' }) + part(label(0, 186, '20 very large ones', null, { left: R }), { on: 2, now: ['2@twenty'], wait: '@twenty' });
    var bigs = Object.keys(BIG).map(function (b) { b = b.split(','); return '<rect x="' + (q(+b[1]) - 4) + '" y="' + (w(+b[0]) - 4) + '" width="19" height="19" rx="4" fill="' + NAVY + '" stroke="#fff" stroke-width="1.5"/>'; }).join('');
    s += part(bg + grid(function (v) { return big(v) ? NAVY : v[3] ? SH[2] : T0; }) + bigs, KP({ on: 3, wait: '@became' })) + part(label(0, 254, 'One scale: 93% became zero', null, { left: R }), { on: 3, now: ['3@ninety'], wait: '@ninety' });
    s += part(bg + grid(function (v) { return big(v) ? NAVY : BIG['6,10'] && (grp(v) === '0,0' || grp(v) === '1,2') && !v[3] ? T0 : sh(v); }) + bigs, KP({ on: 4, wait: '@group' })) + part([0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (q((i % 3) * 16) - 5) + '" y="' + (w(i > 2 ? 8 : 0) - 5) + '" width="' + (16 * p + 8) + '" height="' + (8 * p + 8) + '" rx="6" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>'; }).join(''), KP({ on: 4, wait: '@group' }));
    s += part(label(0, 306, 'One scale for each 128', null, { left: R }), { on: 4, now: ['4@one'], wait: '@one' }) + part(label(0, 358, 'Average error: 13%', null, { left: R }), { on: 5, now: ['5@thirteen'], wait: '@thirteen' });
    s += part(small(X, 372, 'A picture of our test with random numbers'), KP({ on: 2, wait: '@million' }));
    // the file: a scale before each group, and the room of one number
    s += part(text(X, 452, 'The file', B), KP({ on: 6, wait: '@file' })) + [0, 1, 2].map(function (i) { var x = 250 + i * 316; return part('<rect x="' + (x + 84) + '" y="420" width="212" height="48" rx="8" fill="#EAF0F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(x + 190, 452, '128 numbers', { a: 'middle' }), KP({ on: 6, wait: L(6, '@file') + i * 150 })) + part(label(0, 444, 'Scale', null, { left: x - 14 }), { on: 6, now: ['6@scales'], wait: L(6, '@many') + i * 150 }); }).join('');
    s += part(text(X, 560, 'One number', B), KP({ on: 7, wait: '@room' })) + [0, 1, 2, 3].map(function (i) { return part('<rect x="' + (250 + i * 100) + '" y="528" width="94" height="48" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.5"/>' + text(297 + i * 100, 560, '1 bit', { a: 'middle' }), KP({ on: 7, wait: L(7, '@four') + i * 100 })); }).join('') + part('<rect x="650" y="528" width="18" height="48" rx="5" fill="' + NAVY + '"/>', KP({ on: 7, wait: '@little' })) + part(label(0, 552, 'A little more than 4 bits', null, { left: 690 }), { on: 7, now: ['7@more'], wait: '@little' });
    return { s: s };
  };

  // step 10: size and speed
  S[10] = function () {
    var s = '', y = [390, 460, 530], N = ['16 bits', '8 bits', 'About 4 bits'], G = [14.96, 7.95, 4.58], GT = ['15.0 GiB', '8.0 GiB', '4.6 GiB'], V = [29, 51, 72], w = ['5@twenty', '6@fifty', '6@seventy'], a = 264, b = 700, i, d = '';
    for (i = 0; i < 48; i++) d += '<rect x="' + (120 + (i % 16) * 15) + '" y="' + (176 + Math.floor(i / 16) * 15) + '" width="11" height="11" rx="2" fill="' + ['#D5DFEE', '#B4C4DE', '#8DA3C4'][(i * 7) % 3] + '"/>';
    s += part(t.hl(90, 98, 292, 146) + k.paper(96, 104, 280, 134, 'Memory', '#8793AC') + d, KP({ on: 1, now: ['2@memory'], wait: 0 })) + part(label(0, 272, 'All its weights', null, { left: 96 }), { on: 2, now: ['2@weights'], wait: '@weights' });
    s += k.brain(560, 162, .74, 'q10', { on: 2, now: ['2@model'], wait: '@model' }) + part(arrow('M394,162 H466', [478, 162], NAVY), KP({ on: 2, cls: 'draw keep', wait: '@reads' })) + part(arrow('M642,162 H706', [718, 162], GREEN) + label(0, 162, 'New token', null, { left: 730 }), { on: 2, now: ['2@token'], cls: 'draw', wait: '@token' }) + part(label(0, 162, 'Fewer bytes, less time', null, { left: 910 }), { on: 3, now: ['3@less'], wait: '@fewer' });
    s += part(text(a, 340, 'The file', B) + text(b, 340, 'Tokens in a second', B) + '<path class="rule" d="M96,354 H1190"/>', KP({ on: 4, wait: '@test' }));
    N.forEach(function (n, i) {
      s += part(text(96, y[i] + 8, n, B), KP({ on: 4, wait: L(4, '@three') + i * 200 })) + part('<rect class="bar" x="' + a + '" y="' + (y[i] - 18) + '" width="' + (G[i] * 17.5).toFixed(1) + '" height="36" rx="6"/>' + text(a + G[i] * 17.5 + 14, y[i] + 8, GT[i]), KP({ on: 4, now: ['4@forms'], wait: L(4, '@three') + 100 + i * 200 }));
      s += part('<rect class="bar" x="' + b + '" y="' + (y[i] - 18) + '" width="' + V[i] * 5.6 + '" height="36" rx="6"/>' + text(b + V[i] * 5.6 + 14, y[i] + 8, V[i], B), KP({ on: +w[i][0], now: [w[i]], wait: w[i].slice(1) }));
    });
    return { s: s + part(small(96, 606, 'One Llama model with 8 billion weights, from the table of llama.cpp'), KP({ on: 4, wait: '@test' })), go: { 2: function (mv) { k.pulse('q10', mv, [L(2, '@reads', 0)]); } } };
  };

  // step 11: what the small forms lost
  S[11] = function () {
    var s = '', X = 96;
    s += k.table(X, 104, 700, [X + 30, X + 390], ['Form', 'Quality lost'], [['Normal form', '–'], ['8 bits with a point', 'Almost nothing'], ['8 bits, whole numbers', 'About 1 to 3%'], ['4 bits', 'Close to 8 bits']], { on: 1, wait: 0, rows: [{ on: 1, now: [], wait: '@large' }, { on: 2, now: ['2@nothing', '2@point'], wait: '@eight' }, { on: 3, now: ['3@one'], wait: '@whole' }, { on: 4, now: ['4@close'], wait: '@four' }] });
    s += part(small(X, 408, 'A study of Llama 3.1 models (Kurtic and others)'), KP({ on: 1, wait: '@study' }));
    s += part(k.halo(1000, 270, 76, 20) + k.draw('TeeShirt', 1000, 186, 1.9, {}), { on: 5, now: ['5@jobs'], wait: '@jobs' }) + part(label(1000, 306, 'Most jobs: 4 bits'), { on: 5, now: ['5@four'], wait: '@four' });
    s += part(k.halo(1000, 552, 60, 20) + k.draw('DivingSuit', 1000, 462, 1.24), { on: 6, now: ['6@suit'], wait: '@diving' }) + part(label(1000, 606, 'Your job?'), { on: 6, now: ['6@job'], wait: '@job' }) + part(label(0, 409, 'An average', null, { left: 640 }), { on: 6, now: ['6@average'], wait: '@average' });
    s += part(t.hl(X - 6, 434, 612, 196) + k.paper(X, 440, 600, 184, 'Your own questions', GREEN), KP({ on: 7, now: ['7@questions'], wait: '@test' })) + [0, 1, 2].map(function (i) { return part(text(X + 28, 536 + i * 34, i + 1, { c: 'k' }) + '<rect x="' + (X + 58) + '" y="' + (521 + i * 34) + '" width="' + [380, 300, 340][i] + '" height="14" rx="7" fill="#D3D8E3"/><rect x="' + (X + 540) + '" y="' + (515 + i * 34) + '" width="26" height="26" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 7, wait: L(7, '@questions') + i * 160 })); }).join('');
    return { s: s };
  };

  // step 12: the bits in the name
  S[12] = function () {
    var s = '', X = 96, nx = 160, cw = 13.8, y = [196, 252], hi = function (i, a, n, o) { return part('<rect class="hl" x="' + (nx + a * cw - 3) + '" y="' + (y[i] - 18) + '" width="' + (n * cw + 6) + '" height="36" rx="6" style="fill:#B9CDF0"/>', KP(o)); };
    s += part(k.win(X, 104, 1090, 182, 'Download page', 'data', '#EDF1F8') + '<path class="rule" d="M' + (X + 24) + ',224 H' + (X + 1066) + '"/>', KP({ on: 1, wait: 0 }));
    s += hi(0, 7, 2, { on: 2, now: ['2@q4', '2@four', '5@bits'], wait: 0 }) + hi(1, 9, 2, { on: 3, now: ['3@sixteen'], wait: 0 });
    s += [['e4b-it-q4_K_M', '6.6 GB'], ['e4b-it-bf16', '16 GB']].map(function (f, i) { return part(k.page(X + 34, y[i], .6) + k.mono(nx, y[i] + 8, f[0]) + text(X + 1064, y[i] + 8, f[1], { a: 'end', s: 'font-weight:650' }), KP({ on: 1, wait: L(1, '@name') + i * 250 })); }).join('');
    s += part(label(0, 330, 'q4 = about 4 bits', null, { left: X }), { on: 2, now: ['2@four'], wait: '@q4' }) + part(label(0, 330, 'q8 = about 8 bits', null, { left: 340 }), { on: 2, now: ['2@eight'], wait: '@q8' }) + part(label(0, 330, '16 = normal form', null, { left: 584 }), { on: 3, now: ['3@normal'], wait: '@sixteen' });
    var c = [[96, 230, '8 billion weights', '@weights'], [376, 110, '4 bits', '@bits'], [536, 60, '8', '@eight']], sg = ['×', '÷'], Y = 446;
    s += part(text(X, 400, 'Calculate it yourself', B), KP({ on: 4, wait: '@calculate' }));
    c.forEach(function (q, i) { s += part('<rect class="card" x="' + q[0] + '" y="' + (Y - 23) + '" width="' + q[1] + '" height="46" rx="8"/>' + text(q[0] + q[1] / 2, Y + 8.4, q[2], { a: 'middle' }), { on: 5, now: ['5' + q[3]], wait: q[3] }) + (i ? part(text(c[i - 1][0] + c[i - 1][1] + 25, Y + 9, sg[i - 1], { a: 'middle', s: 'font-weight:650;font-size:28px' }), KP({ on: 5, wait: ['', '@multiply', '@divide'][i] })) : ''); });
    s += part(text(621, Y + 9, '=', { a: 'middle', s: 'font-weight:650;font-size:28px' }), KP({ on: 6, wait: 0 })) + part(label(0, Y, '4 GB', null, { left: 646 }), { on: 6, now: ['6@gigabytes'], wait: '@gigabytes' });
    s += part(text(X, 526, 'Your sum', B) + bar(260, 518, 4 * 100, BL), KP({ on: 6, wait: '@gigabytes' })) + part(text(X, 586, 'The real file', B) + bar(260, 578, 4 * 100, BL), KP({ on: 6, wait: '@real' })) + part(bar(664, 578, 86, NAVY, NAVY) + text(707, 626, 'The scales', { a: 'middle' }), KP({ on: 6, wait: '@scales' })) + part(label(0, 578, 'About 5 GB', null, { left: 770 }), { on: 6, now: ['6@larger'], wait: '@larger' });
    return { s: s };
  };
  function bar(x, y, w, c, d) { return '<rect x="' + x + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="7" fill="' + c + '" stroke="' + (d || '#8DA3C4') + '" stroke-width="1.4"/>'; }

  // step 13: the memory of the laptop
  S[13] = function () {
    var s = '', X = 290, U = 66, x0 = 96, Y = 490, i, m = k.msg(850, 116, ['Who cannot eat nuts?'], { fill: '#DCE5F4' }), seg = function (a, n, c, d) { return '<rect x="' + (x0 + a * U + 3) + '" y="' + (Y - 27) + '" width="' + (n * U - 6) + '" height="54" rx="7" fill="' + c + '" stroke="' + d + '" stroke-width="1.4"/>'; };
    s += k.person('Jack', 150, 330, 1.7, { on: 1, now: ['1@jack', '6@jack'], wait: 0 }) + part(t.laptop(X, 108, 520, 226) + t.kids(X + 34, 154, 326), KP({ on: 1, wait: 0 }));
    s += part(text(x0, 442, 'Laptop memory: 16 GB', B) + '<rect x="' + (x0 - 3) + '" y="' + (Y - 33) + '" width="' + (16 * U + 6) + '" height="66" rx="11" fill="#fff" stroke="#46536E" stroke-width="2.4"/>', KP({ on: 1, wait: '@sixteen' }));
    s += k.brain(X + 442, 208, .66, 'q13', { on: 2, now: ['2@file', '6@model'], wait: '@small' }) + part(seg(0, 5, GR, GREEN) + text(x0 + 2.5 * U, Y + 8, 'Weights: about 5', { a: 'middle' }), KP({ on: 2, wait: '@five' })) + t.ring(x0 + 1, Y - 29, 5 * U - 2, 58, { on: 2, now: ['2@five'], wait: '@five' });
    for (i = 0; i < 4; i++) s += part(seg(5 + i, 1, BL, '#8DA3C4'), KP(i ? { on: 4, wait: L(4, '@long') + i * 260 } : { on: 3, wait: '@chat' }));
    s += part(label(0, Y + 62, 'Open chat: grows with the text', null, { left: x0 + 5 * U }), { on: 3, now: ['3@grows'], wait: '@chat' }) + part(label(0, Y + 62, 'About 4', null, { left: x0 + 5 * U + 380 }), { on: 4, now: ['4@four'], wait: '@four' });
    s += part('<path d="M' + (x0 + 4) + ',' + (Y + 92) + ' v10 H' + (x0 + 9 * U - 4) + ' v-10" fill="none" stroke="#8793AC" stroke-width="2.2"/>' + label(x0 + 4.5 * U, Y + 126, 'Together about 9 GB'), { on: 5, now: ['5@nine'], wait: '@together' }) + part(seg(9, 7, '#EFECE5', '#C9C2B4') + text(x0 + 12.5 * U, Y + 8, 'Room for other programs', { a: 'middle' }), KP({ on: 5, wait: '@room' }));
    s += part(t.hl(844, 110, m.w + 12, m.h + 12) + m.s, KP({ on: 6, now: ['6@ask'], wait: '@ask' })) + t.ring(X - 8, 100, 536, 242, { on: 6, now: ['6@stays'], wait: '@stays' }) + part(label(X + 260, 380, 'The list stays here'), { on: 6, now: ['6@stays'], wait: '@stays' });
    return { s: s + part(small(1152, 636, 'Example: 8 billion weights', 'end'), KP({ on: 2, wait: '@five' })), go: { 6: function (mv) { k.pulse('q13', mv, [L(6, '@ask', 0)]); } } };
  };

  // step 14: try it
  S[14] = function () {
    var s = '', X = 96, y = [108, 240], C = 426, F = 562;
    s += part(t.hl(X - 6, y[0] - 6, 302, 108) + t.file(X, y[0], 290, 'Your model', 'q4: 4 bits'), KP({ on: 1, now: ['1@model', '5@small'], wait: '@model' })) + t.ring(X + 58, y[0] + 50, 128, 35, { on: 1, now: ['1@bits'], wait: '@bits' });
    s += part(label(0, 384, 'Weights × bits ÷ 8', null, { left: X }), { on: 2, now: ['2@calculate'], wait: '@calculate' }) + part(text(X + 250, 392, '≈', { s: 'font-weight:650;font-size:28px' }) + label(0, 384, 'Size of the file', null, { left: X + 284 }), { on: 2, now: ['2@file'], wait: '@compare' }) + part(k.tick(X + 498, 384), KP({ on: 2, wait: '@file' }));
    s += part(t.hl(X - 6, y[1] - 6, 302, 108) + t.file(X, y[1], 290, 'The same model', 'q8: 8 bits'), KP({ on: 3, now: ['3@eight'], wait: '@same' }));
    var row = function (r, ok) { return k.cells(C, y[r] + 60, 20, 20, function () { return 'off'; }, { on: 4, wait: '@twenty', step: 30 }, 27, 31) + k.cells(C, y[r] + 60, 20, 20, function (i) { return ok(i) ? 'ok' : 'bad'; }, { on: 4, wait: '@count', step: 45 }, 27, 31); };
    s += part(text(C - 14, y[0] + 26, 'The same 20 questions', B), KP({ on: 4, wait: '@same' })) + row(0, function (i) { return i !== 6 && i !== 15 && i !== 18; }) + row(1, function (i) { return i !== 6 && i !== 15; });
    s += part(label(0, y[0] + 60, '17 right', null, { left: 1054 }), { on: 5, now: ['5@counts'], wait: '@two' }) + part(label(0, y[1] + 60, '18 right', null, { left: 1054 }), { on: 5, now: ['5@counts'], wait: '@counts' }) + part(small(C - 14, y[1] + 98, 'Example counts'), KP({ on: 4, wait: '@count' })) + part(label(0, 384, 'Keep the small one', null, { left: 944 }), { on: 5, now: ['5@keep'], wait: '@keep' });
    s += k.person('Jack', 330, F, 1.7, { on: 6, now: ['6@good'], wait: 0 }, { tag: 0 }) + [0, 4, 2, 3, 1].map(function (n, i) { return t.kid(n, 450 + i * 104, F, 1.42, { on: 6, now: ['6@good'], wait: 120 * (i + 1) }, { loose: 1, top: '#5E9698', topD: '#47787B', mood: 'happy' }); }).join('') + part(label(630, 616, 'Good, as long as your answers stay right'), { on: 6, now: ['6@answers'], wait: '@long' });
    return { s: s };
  };
})();
