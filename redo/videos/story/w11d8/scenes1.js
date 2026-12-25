/* Steps 1 to 8: the two waits, the chip, the time of one trip, the van, the pairs, the batch, the seats, the forty replies. */
(function () {
  var S = KIT.S, k = KIT, P = PRO, t = k.v8, V = P.VAN, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, W = k.when, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, bold = t.bold, L = t.L;
  var REPLY = ['Your payment is likely', 'pending due to verification', 'or processing delays …'];

  S[1] = function () {
    var s = '', X = [250, 730], w = 450, y = 112, h = 356, R = function (x, p) { return part('<rect class="hl" x="' + (x + 6) + '" y="246" width="' + (w - 12) + '" height="118" rx="14"/>' + k.msg(x + 14, 252, REPLY).s, KP(p)); };
    var q = function (x, p) { return part(k.msg(0, 176, ['Why is my payment pending?'], { right: x + w - 14 }).s, KP(p)); };
    s += part(k.halo(150, 440, 40, 19) + draw('Figure', 150, 440, 1.22, Object.assign({ pose: 'phone' }, t.MAX)) + label(150, 482, 'Max'), { on: 1, now: ['1@max'] });
    s += t.win(X[0], y, w, h, 'Bank, 8 in the morning', { on: 1, wait: '@chat' }) + part(k.input(X[0] + 16, y + h - 62, w - 32), KP({ on: 1, wait: '@chat' })) + q(X[0], { on: 1, wait: '@why' });
    s += R(X[0], { on: 2, now: ['2@reply'], wait: '@reply' }) + part(label(X[0] + w / 2, 510, 'Starts at once'), { on: 2, now: ['2@once'], wait: '@starts' });
    s += t.win(X[1], y, w, h, 'Bank, 12 at noon', { on: 3, wait: '@noon' }) + part(k.input(X[1] + 16, y + h - 62, w - 32), KP({ on: 3, wait: '@noon' })) + q(X[1], { on: 3, wait: '@question' });
    s += part('<rect x="' + (X[1] + 14) + '" y="252" width="76" height="44" rx="14" fill="#F0EDE6"/>' + k.dots(X[1] + 52, 274), KP({ on: 3, off: '4@words', wait: '@waits' })) + part(label(X[1] + w / 2, 510, 'Some seconds before the first word'), { on: 3, now: ['3@seconds', '6@wait'], wait: '@seconds' });
    s += R(X[1], { on: 4, now: ['4@words'], wait: '@words+500' });
    s += part(label((X[0] + X[1] + w) / 2, 568, 'The same model, the same question'), { on: 5, now: ['5@model'], wait: '@model' });
    s += part(label((X[0] + X[1] + w) / 2, 624, 'What did Max wait for?'), { on: 6, now: ['6@what'], wait: '@what' }) + t.note(85, 632, 'Example', { on: 2, wait: '@reply' });
    return { s: s };
  };

  // the weights of the chip in step 2: sixteen squares in the two columns at the right of the memory
  var WL = []; for (var i = 0; i < 80; i++) if (i % 10 > 7) WL.push(i);
  var REST = t.seq(80).filter(function (i) { return i % 10 < 8; });

  S[2] = function () {
    var s = '', x = 116, y = 222, c = 33, g = 5, mx = 748, cx = x + 8 * 38 + 35.5, cy = y + 149.5, blk = '<g transform="translate(-35.5 -149.5)">' + t.cells(0, 0, t.seq(16), 2, c, g, t.WEIGHT, '#6E86AB') + '</g>';
    s += part(k.halo(1126, 520, 70, 50) + k.dev('chat', 1126, 500, .95), KP({ on: 0, now: ['1@chat'] })) + part(label(1126, 568, 'Bank chat'), { on: 0, now: ['1@chat'] });
    s += part('<rect class="hl" x="78" y="105" width="904" height="494" rx="20"/>' + k.win(85, 112, 890, 480, 'Chip in a data center (GPU)', 'serve'), KP({ on: 1, now: ['1@chip'], wait: '@chip' }));
    s += t.line(x, 204, 'Memory', { on: 2, wait: '@memory' }, bold) + part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="391" height="315" rx="10"/>' + t.cells(x, y, REST, 10, c, g, t.PALE) + t.cells(x, y, WL, 10, c, g, t.PALE), KP({ on: 2, now: ['2@memory'], wait: '@memory' })) + t.note(x, 562, '80 GB: one square is 1 GB', { on: 2, wait: '@large' });
    s += part('<rect class="hl" x="' + (cx - 42) + '" y="' + (cy - 156) + '" width="84" height="313" rx="8"/><g transform="translate(' + cx + ' ' + cy + ')">' + blk + '</g>', KP({ on: 3, now: ['3@gigabytes', '6@weights'], wait: '@sixteen' })) + part(label(0, 196, 'Weights: 16 GB', null, { right: 516 }), { on: 3, now: ['3@weights'], wait: '@weights' });
    s += t.line(mx, 204, 'Math units', { on: 4, wait: '@math' }, bold) + part('<rect class="hl" x="' + (mx - 8) + '" y="' + (y - 8) + '" width="201" height="201" rx="10"/>' + t.cells(mx, y, t.seq(25), 5, c, g, '#DCEBEA', t.MATH), KP({ on: 4, now: ['4@math'], wait: '@math' }));
    s += part(text(1126, 204, 'Next token', { a: 'middle', c: 'k' }) , KP({ on: 4, wait: '@token' })) + part(arrow('M950,314 H1040', [1054, 314], NAVY), { on: 4, cls: 'draw keep', wait: '@next' });
    s += ['Your', 'payment', 'is'].map(function (q, i) { return part(label(1126, 262 + i * 52, q), { on: i ? 6 : 4, now: i ? [] : ['4@word'], wait: i ? '@again+' + (i - 1) * 500 : '@token' }); }).join('');
    s += part(arrow('M1126,398 V432', [1126, 446], NAVY, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@again+500' });
    s += part('<rect class="hl" x="' + (mx - 8) + '" y="458" width="26" height="26" rx="6"/><rect x="' + mx + '" y="467" width="8" height="8" fill="' + t.RED + '"/>', KP({ on: 5, now: ['5@small'], wait: '@small' })) + part(label(0, 471, 'Small store', [mx + 12, 471], { left: mx + 40, from: [mx + 40, 471] }), { on: 5, now: ['5@store'], wait: '@small' }) + t.note(mx + 40, 516, 'Some tens of MB', { on: 5, wait: '@store' });
    s += part(arrow('M514,372 H722', [736, 372], NAVY), { on: 6, cls: 'draw keep', now: [], wait: '@travel' });
    s += part('<g id="w2" opacity="0">' + blk + '</g>', KP({ on: 6, wait: '@weights', cls: 'keep plain' }));
    return { s: s, go: { 6: function (mv) { var a = W(6, '@travel', 0), f = [cx, cy], m = [560, 372], e = [712, 372]; if (!mv) { k.morph('w2', false, [[0, e, .27, 0]]); return; } k.morph('w2', mv, [[0, f, 1, 0], [a, f, 1, .95], [a + 450, m, .27, .95], [a + 1050, e, .27, .95], [a + 1200, e, .27, 0], [a + 1250, f, 1, 0], [a + 1600, f, 1, .95], [a + 2050, m, .27, .95], [a + 2650, e, .27, .95], [a + 2800, e, .27, 0]]); } } };
  };

  var X0 = 340, MS = 700 / t.TRIP;      // the start of the bars and the width of one ms, the same in steps 3 and 6
  S[3] = function () {
    var s = '', y = [186, 252], rw = 560 / 27.6;
    s += t.line(85, 134, 'One token for one user, on the chip in the data center', { on: 0 }, bold);
    s += t.line(X0 - 18, y[0] + 8, 'Trip of the weights', { on: 0 }, '', 'end') + t.bar(X0, y[0], t.TRIP * MS, 36, NAVY, '4.8 ms', { on: 1, now: ['1@trip'], wait: '@takes' });
    s += t.line(X0 - 18, y[1] + 8, 'Math for one user', { on: 2, wait: '@math' }, '', 'end') + t.bar(X0, y[1], t.ONE * MS, 36, t.MATH, '0.016 ms', { on: 2, now: ['2@small'], wait: '@ready' });
    s += part('<rect class="hl" x="478" y="' + (y[1] - 25) + '" width="570" height="50" rx="10"/><rect x="486" y="' + (y[1] - 18) + '" width="554" height="36" rx="6" fill="none" stroke="#8793AC" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(763, y[1] + 8, 'The math units wait', { a: 'middle' }), KP({ on: 3, now: ['3@wait'], wait: '@wait' }));
    s += part(label(0, 318, 'At most about 210 tokens in a second', null, { left: X0 }), { on: 4, now: ['4@limit'], wait: '@limit' }) + t.note(1180, 325, 'Calculated: 16 GB at 3.35 TB/s', { on: 1, wait: '@takes' }, 'end');
    s += t.paper(85, 368, 1095, 220, 'Our own computer, one user at a time', '#8793AC', { on: 5, wait: '@measured' });
    s += t.line(X0 - 18, 474, 'Model of 4.0 GB', { on: 5, wait: '@models' }, '', 'end') + t.bar(X0, 466, 15.8 * rw, 36, t.WEIGHT, '16 ms for one token', { on: 5, now: ['5@one'], wait: '@models' });
    s += t.line(X0 - 18, 544, 'Model of 7.6 GB', { on: 6, wait: '@model' }, '', 'end') + t.bar(X0, 536, 27.6 * rw, 36, NAVY, '28 ms for one token', { on: 6, now: ['6@more'], wait: '@double' });
    s += t.note(1180, 622, 'Real run, qwen3.5:4b and qwen3.5:9b, the middle of 8 tries', { on: 5, wait: '@computer' }, 'end');
    return { s: s };
  };

  S[4] = function () {
    var g = { x: 438, y: 412, f: 1.28 }, s = t.ground(g, { on: 0 }, { wall: 1 }) + t.sign(g, { on: 0 }) + t.vanB(g, { on: 1, now: ['1@van'], wait: '@van' }), m = [36, -76];
    [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { s += t.guest(g, i, L[i], { on: 6, now: [], wait: '@passenger+' + i * 130 }); });
    s += t.guest(g, 7, t.MAX, { on: 4, now: ['4@one'], wait: '@one' }) + t.vanF(g, { on: 1, wait: '@van' }) + t.free(g, t.seq(8), { on: 3, off: '4@one', wait: '@eight' });
    s += t.man(g, m[0], m[1], t.MAX, { on: 1, off: '4@one', now: ['1@max'], wait: 0 }) + part(label(at(g, m[0], m[1])[0], 600, 'Max', null), { on: 1, off: '4@one', now: ['1@max'], wait: 0 });
    s += part(label(0, 600, 'Eight seats', null, { left: 85 }), { on: 3, off: 5, now: ['3@eight'], wait: '@eight' });
    s += part(label(0, 600, 'Driver and fuel: always the same cost', null, { left: 85 }), { on: 5, off: 6, now: ['5@pays'], wait: '@driver' }) + part(label(0, 600, 'A passenger in each seat', null, { left: 85 }), { on: 6, now: ['6@passenger'], wait: '@passenger' });
    // the route
    var x0 = 806, x1 = 1106, y0 = 246, y1 = 322, r = 30;
    s += t.paper(730, 112, 450, 266, 'The route', '#5E9698', { on: 2, now: ['2@circle'], wait: '@drives' }) + part('<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" rx="' + r + '" fill="none" stroke="#A9B5CD" stroke-width="5"/>', KP({ on: 2, wait: '@circle' }));
    s += [['Airport', 866, y0, -26, '@airport'], ['Car park', 1046, y0, -26, '@car'], ['Hotel', 1046, y1, 36, '@hotels'], ['Hotel', 866, y1, 36, '@hotels+300']].map(function (q) { return part('<circle cx="' + q[1] + '" cy="' + q[2] + '" r="8.5" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/>' + text(q[1], q[2] + q[3], q[0], { a: 'middle' }), KP({ on: 2, wait: q[4] })); }).join('');
    s += part('<g id="r4">' + '<circle r="17" fill="#fff"/>' + t.icon(0, 0, 1.35) + '</g>', KP({ on: 2, wait: '@circle', cls: 'keep plain' }));
    // the same drive with one and with eight
    s += [[838, 1, '1 passenger', '@one'], [1076, 8, '8 passengers', '@eight']].map(function (q) { return t.mini(q[0], 482, .74, q[1], { on: 4, now: ['4' + q[3]], wait: q[3] }, q[1] === 1 ? { at: [5] } : {}) + part(text(q[0], 582, q[2], { a: 'middle' }), KP({ on: 4, wait: q[3] })) + part(arrow('M' + (q[0] - 76) + ',602 H' + (q[0] + 66), [q[0] + 80, 602], NAVY), { on: 4, cls: 'draw keep', wait: q[3] }); }).join('') + part(text(957, 636, 'Almost the same time', { a: 'middle', s: bold }), KP({ on: 4, wait: '@same' }));
    var P0 = [866, y0], ring = [[P0, 0], [[1046, y0], 900], [[1076, y0], 1050], [[1106, y0 + 30], 1200], [[1106, y1 - 30], 1320], [[1076, y1], 1470], [[1046, y1], 1620], [[866, y1], 2500], [[836, y1], 2650], [[806, y1 - 30], 2800], [[806, y0 + 30], 2920], [[836, y0], 3070], [P0, 3220]];
    return { s: s, go: { 2: function (mv) { var a = W(2, '@airport', 0); k.fly('r4', mv, [[0, P0, 1]].concat(ring.map(function (q) { return [a + q[1], q[0], 1]; }))); }, 3: function () { k.fly('r4', false, [[0, P0, 1]]); }, 4: function (mv) { var a = W(4, '@drive', 0); k.fly('r4', mv, [[0, P0, 1], [a, P0, 1, 'ease-in-out'], [a + 1500, [1046, y0], 1]]); }, 5: function () { k.fly('r4', false, [[0, [1046, y0], 1]]); }, 6: function () { k.fly('r4', false, [[0, [1046, y0], 1]]); } } };
  };

  S[5] = function () {
    var X = 85, w = 500, X2 = 670, w2 = 510, y0 = 220, g = 84, s = '', ic;
    s += t.paper(X, 112, w, 488, 'The van', '#5E9698', { on: 0 }) + t.paper(X2, 112, w2, 488, 'The chip', NAVY, { on: 0 });
    var dot = function (n, x, y) { var o = '<path d="M' + x + ',' + y + ' h' + (n - 1) * 21 + '" stroke="#A9B5CD" stroke-width="3"/>'; for (var i = 0; i < n; i++) o += '<circle cx="' + (x + i * 21) + '" cy="' + y + '" r="5.6" fill="' + (n === 2 && i === 0 ? '#fff' : NAVY) + '" stroke="' + NAVY + '" stroke-width="2"/>'; return o; };
    var tok = function (n, x, y) { return t.seq(n).map(function (i) { return '<rect x="' + (x + i * 19) + '" y="' + (y - 8) + '" width="15" height="16" rx="3" fill="' + (n === 2 && i === 0 ? '#DCE5F4' : NAVY) + '" stroke="' + NAVY + '" stroke-width="1.4"/>'; }).join(''); };
    var row = function (x, w, y, pic, s0, p) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 38) + '" width="' + (w - 24) + '" height="76" rx="9"/>' + pic + text(x + 138, y + 8, s0), KP(p)); };
    var R = [
      [1, draw('VanMini', X + 72, y0 + 4, .38, { n: 8 }), 'The drive to the next stop', '@drive', t.cells(X2 + 26, y0 - 21, t.seq(6), 2, 12, 3, t.WEIGHT, '#6E86AB') + arrow('M' + (X2 + 64) + ',' + y0 + ' H' + (X2 + 78), [X2 + 92, y0], NAVY) + t.cells(X2 + 99, y0 - 13, t.seq(4), 2, 11, 3, '#DCEBEA', t.MATH), 'One trip of the weights', '@trip'],
      [2, draw('Figure', X + 72, y0 + g + 30, .78, t.MAX), 'A passenger', '@passenger', k.msg(X2 + 20, y0 + g - 23, ['Why?']).s, 'One user with a question', '@user'],
      [3, dot(2, X + 62, y0 + 2 * g), 'One stop further', '@stop', tok(2, X2 + 54, y0 + 2 * g), 'One more token', '@token'],
      [4, dot(5, X + 30, y0 + 3 * g), 'Many stops', '@many', tok(5, X2 + 26, y0 + 3 * g), 'A long reply', '@reply'],
      [5, '<g transform="translate(' + (X + 74) + ' ' + (y0 + 4 * g + 22) + ') scale(1.05)">' + P.box(0, 0, -9, 8, -8, 8, 3, 16, { t: '#A9BDDA', l: '#8DA3C4', r: '#6E86AB' }) + P.box(0, 0, -12, -8.5, -8, 8, 3, 43, { t: '#A9BDDA', l: '#8DA3C4', r: '#6E86AB' }) + '</g>', 'A seat', '@seat', '<rect x="' + (X2 + 30) + '" y="' + (y0 + 4 * g - 17) + '" width="84" height="34" rx="7" fill="none" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="6 5"/>', 'A place in the batch', '@place']];
    R.forEach(function (q, i) {
      var y = y0 + i * g;
      s += row(X, w, y, q[1], q[2], { on: q[0], now: [q[0] + (q[0] === 4 ? '@passenger' : q[3])], wait: q[0] === 4 ? '@passenger' : q[3] });
      if (i === 4) s += row(X2, w2, y, q[4], 'A place in the group', { on: 5, off: '6@batch', now: ['5@place'], wait: '@place' }) + row(X2, w2, y, q[4], q[5], { on: 6, now: ['6@batch'], wait: '@batch+450' });
      else s += row(X2, w2, y, q[4], q[5], { on: q[0], now: [q[0] + q[6]], wait: q[6] });
      s += part(arrow('M' + (X + w + 10) + ',' + y + ' H' + (X2 - 24), [X2 - 10, y], NAVY), { on: q[0], cls: 'draw keep', wait: q[0] === 4 ? '@passenger' : q[6] });
    });
    s += part(label((X2 * 2 + w2) / 2, 634, 'Batch: the group that shares one trip'), { on: 6, now: ['6@batch'], wait: '@group' });
    return { s: s, dy: -8 };
  };

  S[6] = function () {
    var s = '', y = 124, c = 21, g = 5, mx = 372, ux = 560, C = ['#8DA3C4', '#C07F6E', '#93AB90', '#A394B8', '#5E9698', '#C9B08F', '#6E7C97', NAVY], blk = '<g transform="translate(-23.5 -101.5)">' + t.cells(0, 0, t.seq(16), 2, c, g, t.WEIGHT, '#6E86AB') + '</g>', cy = y + 101.5;
    s += part('<rect class="hl" x="91" y="' + (y - 9) + '" width="65" height="221" rx="8"/><g transform="translate(123.5 ' + cy + ')">' + blk + '</g>', KP({ on: 0, now: ['2@weights'] })) + t.line(128, 362, 'Weights', { on: 0 }, '', 'middle');
    s += part('<rect class="hl" x="' + (mx - 9) + '" y="' + (cy - 72) + '" width="143" height="143" rx="8"/>' + t.cells(mx, cy - 62.5, t.seq(25), 5, c, g, '#DCEBEA', t.MATH), KP({ on: 0, now: ['2@math'] })) + t.line(mx + 6, 326, 'Math units', { on: 0 });
    s += part(arrow('M166,' + cy + ' H344', [358, cy], NAVY), KP({ on: 0 })) + part(arrow('M508,' + cy + ' H534', [548, cy], NAVY), { on: 2, cls: 'draw keep', wait: '@use' }) + part('<g id="w6" opacity="0">' + blk + '</g>', KP({ on: 2, wait: '@weights', cls: 'keep plain' }));
    t.seq(8).forEach(function (i) {
      var Y = y + 5 + i * 28.2;
      s += part('<rect class="hl" x="' + (ux - 2) + '" y="' + (Y - 13) + '" width="146" height="27" rx="6"/>' + t.head(ux + 14, Y, C[i]) + text(ux + 36, Y + 7, i === 7 ? 'Max' : 'User ' + (i + 1), { s: 'font-size:21px' }), KP({ on: 1, now: ['1@users'], wait: '@eight+' + i * 90 }));
      s += [0, 1].map(function (j) { return part('<rect x="' + (ux + 160 + j * 46) + '" y="' + (Y - 9) + '" width="38" height="18" rx="4" fill="' + C[i] + '"/>', KP({ on: j ? 4 : 2, wait: j ? '@tokens' : '@all+300' })); }).join('');
    });
    s += part(label(988, 158, 'One trip'), { on: 2, off: 5, now: ['2@one'], wait: '@one' }) + part(label(1012, 214, 'Eight tokens'), { on: 4, off: 5, now: ['4@eight'], wait: '@eight' });
    // the bars of step 3 again
    var b = [432, 494], q = { on: 0, off: 5 };
    s += t.line(X0 - 18, b[0] + 8, 'Trip of the weights', q, '', 'end') + t.bar(X0, b[0], t.TRIP * MS, 36, NAVY, '4.8 ms', Object.assign({ now: ['4@time'] }, q));
    s += t.line(X0 - 18, b[1] + 8, 'Math for one user', { on: 0, off: '3@eight' }, '', 'end') + t.bar(X0, b[1], t.ONE * MS, 36, t.MATH, '0.016 ms', { on: 0, off: '3@eight' });
    s += t.line(X0 - 18, b[1] + 8, 'Math for eight users', { on: 3, off: 5, wait: '@eight+450' }, '', 'end') + t.bar(X0, b[1], t.EIGHT * MS, 36, t.MATH, '0.13 ms', { on: 3, off: 5, now: ['3@small'], wait: '@eight+450' });
    s += t.note(1180, 560, 'Calculated from the data sheet of the chip', { on: 0, off: 5 }, 'end');
    // the real run
    var u = 270 / 178, v = 270 / 40, py = 384;
    s += t.paper(85, py, 1095, 220, 'Our own computer, a small model', '#8793AC', { on: 5, wait: '@tried' });
    s += t.small && part(t.small(111, py + 92, 'Tokens in a second, all users together') + t.small(690, py + 92, 'Time for one token, for each user'), KP({ on: 5, wait: '@model' }));
    s += [['1 user', py + 130, 5, '@computer'], ['8 users', py + 184, 6, '@eight']].map(function (q) { return t.line(196, q[1] + 8, q[0], { on: q[2], wait: q[3] }, '', 'end'); }).join('') + t.bar(214, py + 130, 62 * u, 34, t.WEIGHT, '62', { on: 5, wait: '@computer' }) + t.bar(214, py + 184, 178 * u, 34, NAVY, '178', { on: 6, now: ['6@tokens'], wait: '@eight' });
    s += [['1 user', py + 130, '@users'], ['8 users', py + 184, '@longer']].map(function (q) { return t.line(776, q[1] + 8, q[0], { on: 7, wait: '@user' }, '', 'end'); }).join('') + t.bar(794, py + 130, 15 * v, 34, t.WEIGHT, '15 ms', { on: 7, wait: '@user' }) + t.bar(794, py + 184, 40 * v, 34, t.RED, '40 ms', { on: 7, now: ['7@longer'], wait: '@waited' });
    s += t.note(1180, 636, 'Real run, qwen3.5:4b, the middle of 5 tries', { on: 5, wait: '@computer' }, 'end');
    return { s: s, go: { 2: function (mv) { var a = W(2, '@travel', 0), f = [123.5, cy], m = [210, cy], e = [338, cy]; if (!mv) { k.morph('w6', false, [[0, e, .34, 0]]); return; } k.morph('w6', mv, [[0, f, 1, 0], [a, f, 1, .95], [a + 450, m, .34, .95], [a + 1150, e, .34, .95], [a + 1300, e, .34, 0]]); }, 3: function () { k.morph('w6', false, [[0, [338, cy], .34, 0]]); }, 4: function (mv) { var f = [123.5, cy], m = [210, cy], e = [338, cy]; if (!mv) { k.morph('w6', false, [[0, e, .34, 0]]); return; } k.morph('w6', mv, [[0, f, 1, .95], [350, m, .34, .95], [850, e, .34, .95], [950, e, .34, 0]]); } } };
  };

  S[7] = function () {
    var g = { x: 408, y: 336, f: 1.36 }, h = { x: 990, y: 336, f: 1.36 }, G0 = { U0: -124, U1: 100 }, s = '', T = { top: '#5E9698', topD: '#47787B' }, i, co = L.concat(L).slice(0, 8).map(function (q) { return Object.assign({}, q, T); }), out = [0, 1, 3, 4, 6, 7], gone = [[84, -58], [66, -86], [44, -62]];
    s += t.ground(g, { on: 0 }, G0) + t.vanB(g, { on: 1, now: ['1@vans', '3@van'], wait: 0 });
    co.forEach(function (c, i) { var o = out.indexOf(i); s += t.guest(g, i, c, { on: 1, off: o < 0 ? undefined : o < 3 ? '2@off' : '3@two', wait: '@group+' + i * 80 }); });
    s += t.free(g, out.slice(0, 3), { on: 2, off: '3@six', wait: '@seats' }) + t.free(g, out, { on: 3, now: [], wait: '@six+300' }) + t.vanF(g, { on: 1, wait: 0 });
    gone.forEach(function (p, i) { s += t.man(g, p[0], p[1], co[out[i]], { on: 2, off: 3, wait: '@off+' + i * 150 }, { pose: 'walk' }); });
    s += t.man(g, -40, -76, L[8], { on: 2, now: ['2@nobody'], wait: '@nobody' }) + part(k.cross(at(g, -40, -76)[0] + 34, at(g, -40, -76)[1] - 62), KP({ on: 2, wait: '@nobody+300' }));
    s += part(label(343, 530, 'One closed group'), { on: 1, now: ['1@closed'], wait: '@closed' }) + part(label(343, 588, '2 passengers, 6 empty seats'), { on: 3, now: ['3@six'], wait: '@six' });
    // the way of the closed group: its seats at three stops
    s += t.paper(700, 176, 480, 270, 'Seats of the closed group', '#8793AC', { on: 1, off: 4, wait: '@group' });
    s += [['Start', 8, 1, '@eight'], ['Next hotel', 5, 2, '@off'], ['Last hotel', 2, 3, '@last']].map(function (q, i) { var y = 276 + i * 62; return part('<rect class="hl" x="712" y="' + (y - 28) + '" width="456" height="56" rx="8"/>' + text(726, y + 8, q[0]) + t.seq(8).map(function (j) { var f = j < q[1]; return '<rect x="' + (872 + j * 36) + '" y="' + (y - 14) + '" width="28" height="28" rx="5" fill="' + (f ? '#5E9698' : '#FBFAF7') + '" stroke="' + (f ? '#47787B' : '#8793AC') + '" stroke-width="1.5"' + (f ? '' : ' stroke-dasharray="4 4"') + '/>'; }).join(''), KP({ on: q[2], off: 4, now: [q[2] + q[3]], wait: q[3] })); }).join('');
    // the shuttle van
    var N = [L[0], L[1], L[2], L[3], L[4], L[5], L[6], L[7]];
    s += t.ground(h, { on: 4, wait: 0 }, G0) + t.sign(h, { on: 4, wait: 0 }, -104) + t.vanB(h, { on: 4, now: ['4@shuttle'], wait: 0 });
    N.forEach(function (c, i) { s += t.guest(h, i, c, { on: 4, off: i === 7 || i === 3 ? '5@off' : undefined, wait: 0 }); });
    s += t.guest(h, 3, L[8], { on: 5, wait: '@take+200' }) + t.guest(h, 7, t.MAX, { on: 5, wait: '@take' }) + t.vanF(h, { on: 4, wait: 0 });
    s += t.man(h, 80, -60, L[7], { on: 5, wait: '@off' }, { pose: 'walk' }) + t.man(h, 58, -88, L[3], { on: 5, wait: '@off+200' }, { pose: 'walk' });
    s += [[14, L[8]], [-20, t.MAX]].reverse().map(function (q, i) { return t.man(h, q[0], -76, q[1], { on: 4, off: '5@take', wait: 0 }); }).join('') + [[-54, L[2]], [-88, L[4]]].map(function (q, i) { return t.man(h, q[0], -76, q[1], { on: 4, now: ['5@queue'], wait: 0 }, {}, 'q7' + i); }).join('');
    s += part(label(925, 530, 'The shuttle van'), { on: 4, now: ['4@shuttle'], wait: '@shuttle' }) + part(label(925, 588, 'Almost no empty seat'), { on: 6, now: ['6@full'], wait: '@almost' });
    return { s: s, go: { 5: function (mv) { var a = W(5, '@take', 0) + 300, d = [34 * h.f * 1, 17 * h.f]; ['q70', 'q71'].forEach(function (q, i) { k.fly(q, mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 700, [d[0] * 2, d[1] * 2], 1]]); }); }, 6: function () { ['q70', 'q71'].forEach(function (q) { k.fly(q, false, [[0, [68 * h.f, 34 * h.f], 1]]); }); } } };
  };

  S[8] = function () {
    var D = window.SLOTS8, x = 85, px = 1040 / 1500, H = 17, c = { 10: '#C9B08F', 20: '#93AB90', 40: '#8DA3C4', 300: NAVY }, s = '', y = [196, 436];
    var chart = function (y0, L, w, o) { return part('<rect class="hl" x="' + (x - 8) + '" y="' + (y0 - 8) + '" width="' + (w * px + 16) + '" height="' + (8 * H + 13) + '" rx="8"/><rect x="' + x + '" y="' + y0 + '" width="' + w * px + '" height="' + (8 * H - 3) + '" fill="#F1EFEA"/>' + L.map(function (q) { return '<rect x="' + (x + q[1] * px + .4).toFixed(1) + '" y="' + (y0 + q[0] * H) + '" width="' + (q[2] * px - .8).toFixed(1) + '" height="' + (H - 3) + '" rx="2" fill="' + c[q[2]] + '"/>'; }).join(''), KP(o)); };
    s += t.line(x, 176, 'Static batch', { on: 2, now: [], wait: '@static' }, bold) + t.note(x + 160, 176, 'runs until the longest reply ends', { on: 2, wait: '@longest' });
    s += t.line(x, 416, 'Continuous batch', { on: 3, wait: '@continuous' }, bold) + t.note(x + 216, 416, 'the next user takes a free place at once', { on: 3, wait: '@next' });
    s += part('<rect x="' + x + '" y="' + y[0] + '" width="' + 1500 * px + '" height="' + (8 * H - 3) + '" fill="#F1EFEA"/>', KP({ on: 2, wait: '@static' })) + part('<rect x="' + x + '" y="' + y[1] + '" width="' + 490 * px + '" height="' + (8 * H - 3) + '" fill="#F1EFEA"/>', KP({ on: 3, wait: '@continuous' }));
    s += [['10', 10], ['20', 20], ['40', 40], ['300', 300]].map(function (q, i) { return '<rect x="' + (x + 312 + i * 72 + (i > 2 ? 0 : 0)) + '" y="118" width="16" height="16" rx="3" fill="' + c[q[1]] + '"/>' + t.small(x + 334 + i * 72, 133, q[0]); }).reduce(function (a, b) { return a + b; }, t.small(x, 133, 'Forty replies. Tokens in one reply:')).replace(/^/, '<g>').replace(/$/, '</g>').replace(/^(.*)$/, function (m) { return part(m, KP({ on: 0 })); });
    // before the full run: the first closed group, and the first places that get free
    var some = function (y0, L, o) { return part(L.map(function (q) { return '<rect x="' + (x + q[1] * px + .4).toFixed(1) + '" y="' + (y0 + q[0] * H) + '" width="' + (q[2] * px - .8).toFixed(1) + '" height="' + (H - 3) + '" rx="2" fill="' + c[q[2]] + '"/>'; }).join(''), KP(Object.assign({ now: [] }, o))); };
    s += some(y[0], D.static.filter(function (q) { return q[1] < 300; }), { on: 2, wait: '@group' }) + some(y[1], D.cont.filter(function (q) { return q[1] === 0; }), { on: 3, wait: '@batch' }) + some(y[1], D.cont.filter(function (q) { return q[1] > 0 && q[1] < 40; }), { on: 3, wait: '@takes' });
    s += chart(y[0], D.static, 1500, { on: 4, now: ['5@static'], wait: '@replies' }) + chart(y[1], D.cont, 490, { on: 4, now: ['6@continuous'], wait: '@both' });
    s += part(label(0, 366, '1,500 trips, 22 % of the places busy', null, { right: x + 1040 }), { on: 5, now: ['5@trips'], wait: '@one' });
    s += part(label(0, 502, '490 trips, 68 % of the places busy', null, { left: x + 490 * px + 34 }), { on: 6, now: ['6@trips'], wait: '@four' });
    s += t.note(x, 612, 'Real run of our simulation: eight places, one token for each user in one trip', { on: 4, wait: '@same' });
    return { s: s };
  };
})();
