/* Steps 9 to 16: the suitcases and prefill, the queue, the load test, the price, the other two ways, the limit, the takeaway. */
(function () {
  var S = KIT.S, k = KIT, P = PRO, t = k.v8, V = P.VAN, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, W = k.when, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, bold = t.bold, L = t.L;
  var BAG = [{ t: '#C9977F', l: '#B5806A', r: '#9C6A56' }, { t: '#A9BDDA', l: '#8DA3C4', r: '#6E86AB' }, { t: '#B4C7B0', l: '#93AB90', r: '#748D72' }, { t: '#CFC5DC', l: '#A394B8', r: '#84749B' }];

  S[9] = function () {
    var g = { x: 400, y: 340, f: 1.42 }, s = t.ground(g, { on: 0 }, { U0: -124, U1: 100 }) + t.sign(g, { on: 0 }, -104) + t.vanB(g, { on: 0, now: ['2@van'] }), i;
    for (i = 0; i < 7; i++) s += t.guest(g, i, L[i], { on: 0, now: ['2@others'] });
    s += t.vanF(g, { on: 0 }, { door: 1 }) + t.man(g, 38, -58, L[8], { on: 1, now: ['1@passenger'], wait: 0 }) + [[8, -62], [22, -84], [48, -92], [68, -74]].map(function (q, i) { return t.bag(g, q[0], q[1], { on: 1, now: ['1@suitcases'], wait: '@four+' + i * 120 }, BAG[i]); }).join('');
    s += part(label(0, 548, 'Four suitcases', null, { left: 85 }), { on: 1, now: ['1@suitcases'], wait: '@suitcases' }) + part(label(0, 548, 'All the others wait', null, { left: 300 }), { on: 2, now: ['2@wait'], wait: '@wait' });
    s += part(label(0, 606, 'Prefill: the time at the door', null, { left: 85 }), { on: 4, now: ['4@prefill'], wait: '@prefill' });
    // the chip reads the question
    var x = 690, w = 490, pg = function (X, y, n) { var o = ''; for (var j = n; j--;) o += k.page(X + j * 9, y - j * 4, .78); return o; };
    s += t.paper(x, 112, w, 176, 'The model reads the full question', NAVY, { on: 3, now: ['3@model'], wait: '@chip' }) + part(k.msg(x + 26, 196, ['Our autopay terms: payments run …', 'Why is my card payment pending?'], { fill: '#DCE5F4' }).s, KP({ on: 3, wait: '@question' })) + part('<g id="s9"><rect x="' + (x + 30) + '" y="197" width="4" height="74" rx="2" fill="' + NAVY + '"/></g>', KP({ on: 3, wait: '@reads' }));
    s += t.paper(x, 312, w, 240, 'Time before the first token', '#8793AC', { on: 5, now: ['5@computer'], wait: '@computer' });
    var u = 277 / 2.54;
    s += part(pg(x + 48, 418, 1) + text(x + 100, 412, 'Short question: 31 tokens'), KP({ on: 5, wait: '@short' })) + t.bar(x + 100, 438, .09 * u, 26, t.WEIGHT, '0.09 s', { on: 5, now: ['5@tenth'], wait: '@tenth' });
    s += part(pg(x + 42, 508, 4) + text(x + 100, 496, 'With a long text: 2,191 tokens'), KP({ on: 6, wait: '@long' })) + t.bar(x + 100, 522, 2.54 * u, 26, NAVY, '2.5 s', { on: 6, now: ['6@two'], wait: '@two' });
    s += part(label(0, 584, 'Then both: about 14 ms for one token', null, { left: x }), { on: 7, now: ['7@same'], wait: '@same' }) + t.note(1180, 636, 'Real run, qwen3.5:4b, the middle of 7 tries', { on: 5, wait: '@computer' }, 'end');
    return { s: s, go: { 3: function (mv) { var a = W(3, '@reads', 0); k.fly('s9', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 1000, [380, 0], 1], [a + 1200, [380, 0], 0]]); }, 4: function () { k.fly('s9', false, [[0, [360, 0], 0]]); }, 5: function () { k.fly('s9', false, [[0, [360, 0], 0]]); }, 6: function () { k.fly('s9', false, [[0, [360, 0], 0]]); }, 7: function () { k.fly('s9', false, [[0, [360, 0], 0]]); } } };
  };

  S[10] = function () {
    var g = { x: 420, y: 408, f: 1.22 }, s = t.ground(g, { on: 0 }, { wall: 1 }) + t.sign(g, { on: 0 }, -146) + t.vanB(g, { on: 0, now: ['1@seats'] }), i, q0 = [30, -76], d = function (n) { return [n * g.f, n * g.f / 2]; };
    for (i = 0; i < 7; i++) s += t.guest(g, i, L[i], { on: 0 });
    s += t.guest(g, 7, L[7], { on: 0, off: '2@gets' }) + t.guest(g, 7, t.MAX, { on: 3, now: ['3@he', '3@moves'], wait: '@takes+500' }) + t.vanF(g, { on: 0 }) ;
    s += t.man(g, 74, -62, L[7], { on: 2, off: 4, now: ['2@passenger'], wait: '@gets' }, { pose: 'walk' });
    // the queue: the last in line stands behind, so draw it first
    [[-106, 3, '@people+500'], [-72, 5, '@people+250'], [-38, 2, 0], [-4, 8, 0]].forEach(function (q, i) { s += t.man(g, q[0], -76, L[q[1]], { on: i < 2 ? 4 : 0, now: i < 2 ? ['4@people'] : ['1@queue', '4@people'], wait: q[2] }, {}, 'q10' + i); });
    s += t.man(g, q0[0], q0[1], t.MAX, { on: 0, off: '3@takes', now: ['1@max', '2@he'] }, {}, 'm10');
    s += part(label(at(g, q0[0], 0)[0] - 76 * g.f, 588, 'Max', null), { on: 0, off: '3@takes', now: ['1@max', '2@he'] }) + part(label(0, 588, 'More people, a longer queue', null, { left: 85 }), { on: 4, now: ['4@longer'], wait: '@longer' });
    // the seats of the van and its queue, and under them the same for the batch and its queue; at the end the chat
    var x = 700, w = 480, C = L.slice(0, 8).map(function (q) { return q.top; }), U = ['#8DA3C4', '#C07F6E', '#93AB90', '#A394B8', '#5E9698', '#C9B08F', '#6E7C97', '#B0757C'], cx = function (i) { return x + 26 + i * 54.5; }, Y = [160, 366], qy = [226, 432];
    var bx = function (X, y, c, mine) { return '<rect x="' + X + '" y="' + y + '" width="46" height="42" rx="7" fill="#fff" stroke="' + (mine ? NAVY : '#B9C1D0') + '" stroke-width="' + (mine ? 2 : 1.5) + '"/>' + (c ? t.head(X + 23, y + 21, c) : ''); }, gap = function (X, y) { return '<rect x="' + X + '" y="' + y + '" width="46" height="42" rx="7" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="5 4"/>'; };
    [['The van: eight seats', '#5E9698', 0, 0, 0, C, '2@gets'], ['The batch: eight places', NAVY, 5, '@happened', 1, U, '6@max']].forEach(function (q) {
      var y = Y[q[4]], o = { on: q[2], wait: q[3] };
      s += t.paper(x, y - 54, w, 112, '', q[1], Object.assign({ now: q[4] ? ['5@chat', '6@batch'] : ['1@seats'] }, o)) + t.line(x + 26, y - 18, q[0], o, bold) + q[5].map(function (c, i) { return part(bx(cx(i), y, c), KP(Object.assign({}, o, { off: i === 7 ? q[6] : undefined }))); }).join('') + part(gap(cx(7), y), KP({ on: q[4] ? 6 : 2, wait: '@' + q[6].slice(2) })) + t.line(x + 26, qy[q[4]] + 29, 'Queue', o);
    });
    // the head of the queue stands under the last seat, so Max goes straight up; the others move one place on
    s += [[8, 0, 0, 6], [2, 0, 0, 5], [5, 4, '@people+250', 5], [3, 4, '@people+500', 4]].map(function (q, i) { return part('<g id="c10' + i + '"><rect class="hl" x="' + (cx(q[3]) - 5) + '" y="' + (qy[0] - 5) + '" width="56" height="52" rx="9"/>' + bx(cx(q[3]), qy[0], L[q[0]].top) + '</g>', KP({ on: q[1], now: i > 1 ? ['4@people'] : [], wait: q[2] })); }).join('');
    [['w10a', 0, 0, 0], ['w10b', 1, 5, '@same']].forEach(function (q) { s += part('<g id="' + q[0] + '"><rect class="hl" x="' + (cx(7) - 5) + '" y="' + (qy[q[1]] - 5) + '" width="56" height="52" rx="9"/>' + bx(cx(7), qy[q[1]], NAVY, 1) + '</g>', KP({ on: q[2], now: q[1] ? ['5@his', '6@waited'] : ['1@max', '2@he'], wait: q[3] })); });
    s += part(text(cx(7) - 16, qy[1] + 29, 'The question of Max', { a: 'end' }), KP({ on: 5, off: '6@place', wait: '@his' }));
    s += t.win(x, 494, w, 124, 'Bank, 12 at noon', { on: 5, now: ['5@bank'], wait: '@chat' }) + part('<rect x="' + (x + 14) + '" y="558" width="76" height="44" rx="14" fill="#F0EDE6"/>' + k.dots(x + 52, 580), KP({ on: 5, off: '6@place', wait: '@chat+300' })) + part(k.msg(x + 14, 557, ['Your payment is likely pending …']).s, KP({ on: 6, wait: '@place+900' }));
    var D = d(34), IN = [0, Y[0] - qy[0]], ON = [54.5, 0], stay = function () { k.fly('w10a', false, [[0, IN, 1]]); ['c100', 'c101'].forEach(function (q) { k.fly(q, false, [[0, ON, 1]]); }); };
    return { s: s, go: {
      3: function (mv) { var a = W(3, '@takes', 0), n = at(g, 36, -44), o = at(g, q0[0], q0[1]); k.fly('m10', mv, [[0, [0, 0], 1], [a - 500 > 0 ? a - 500 : 0, [0, 0], 1], [a + 100, [n[0] - o[0], n[1] - o[1]], 1]]); ['q102', 'q103'].forEach(function (q) { k.fly(q, mv, [[0, [0, 0], 1], [a + 500, [0, 0], 1, 'ease-in-out'], [a + 1200, D, 1]]); }); k.fly('w10a', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 700, IN, 1]]); ['c100', 'c101'].forEach(function (q) { k.fly(q, mv, [[0, [0, 0], 1], [a + 700, [0, 0], 1, 'ease-in-out'], [a + 1300, ON, 1]]); }); },
      4: function () { stay(); ['q100', 'q101', 'q102', 'q103'].forEach(function (q) { k.fly(q, false, [[0, D, 1]]); }); }, 5: function () { stay(); ['q100', 'q101', 'q102', 'q103'].forEach(function (q) { k.fly(q, false, [[0, D, 1]]); }); },
      6: function (mv) { stay(); ['q100', 'q101', 'q102', 'q103'].forEach(function (q) { k.fly(q, false, [[0, D, 1]]); }); var a = W(6, '@place', 0); k.fly('w10b', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 900, IN, 1]]); } } };
  };

  // the real run of facts/bench1.txt: users, tokens in a second, seconds before the first token (p95), share of replies in time
  var RUN = [[1, 32, .24, 100], [2, 62, .21, 100], [4, 109, .21, 100], [8, 182, .22, 100], [16, 182, 3.06, 17], [32, 180, 8.76, 8]];
  S[11] = function () {
    var s = '', x0 = 322, d = 128, w = 64, b1 = 340, b2 = 562, u = 138 / 182, v = 150 / 8.76, on = [3, 3, 3, 3, 4, 4], wt = ['@one', '@one+250', '@one+500', '@eight', '@sixteen', '@sixteen+300'], K = x0 + 3 * d + w + (d - w) / 2;
    s += part(text(85, 212, 'Tokens in', B) + text(85, 244, 'a second', B) + '<path d="M' + (x0 - 14) + ',' + b1 + ' h' + (5 * d + w + 28) + '" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 1, now: [], wait: '@users' })) + part(text(85, 458, 'Wait for the', B) + text(85, 490, 'first word', B) + '<path d="M' + (x0 - 14) + ',' + b2 + ' h' + (5 * d + w + 28) + '" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 1, wait: '@users' }));
    s += t.line(85, 596, 'Users', { on: 0 }) + RUN.map(function (r, i) { return t.line(x0 + i * d + w / 2, 596, String(r[0]), { on: 0 }, bold, 'middle'); }).join('');
    RUN.forEach(function (r, i) {
      var X = x0 + i * d, h = r[1] * u, H = Math.max(1, r[2] * v), late = i > 3, wh = late ? (i === 4 ? '@three' : '@three+300') : on[i] === 3 ? '@first+' + i * 120 : 0;
      s += part('<rect class="hl" x="' + (X - 10) + '" y="' + (b1 - h - 38) + '" width="' + (w + 20) + '" height="' + (h + 38) + '" rx="8"/><rect x="' + X + '" y="' + (b1 - h) + '" width="' + w + '" height="' + h + '" rx="4" fill="' + (i === 3 ? NAVY : t.WEIGHT) + '"/>' + text(X + w / 2, b1 - h - 11, String(r[1]), { a: 'middle', s: bold }), KP({ on: on[i], now: i === 3 ? ['3@tokens', '4@same'] : i === 4 ? ['4@same'] : [], wait: wt[i] }));
      s += part('<rect class="hl' + (late ? ' hbad' : '') + '" x="' + (X - 10) + '" y="' + (b2 - H - 38) + '" width="' + (w + 20) + '" height="' + (H + 38) + '" rx="8"/><rect x="' + X + '" y="' + (b2 - H).toFixed(1) + '" width="' + w + '" height="' + H.toFixed(1) + '" rx="' + (late ? 4 : 1) + '" fill="' + (late ? t.RED : t.WEIGHT) + '"/>' + text(X + w / 2, b2 - H - 11, r[2].toFixed(r[2] < 1 ? 2 : 1) + ' s', { a: 'middle', s: bold }), KP({ on: late ? 5 : 3, now: i === 4 ? ['5@three'] : i < 4 ? ['3@first'] : [], wait: wh }));
    });
    s += t.note(85, 636, 'Real run of a practice server with eight places, no model inside. The wait: 19 of 20 replies started in this time.', { on: 2, wait: '@practice' });
    s += part(label(0, 132, 'Practice server: eight places', null, { left: 85, icon: 'serve' }), { on: 2, now: ['2@server'], wait: '@practice' });
    s += part('<path d="M' + K + ',156 V574" stroke="' + NAVY + '" stroke-width="2.2" stroke-dasharray="7 7"/>', KP({ on: 6, wait: '@point', cls: 'keep plain' })) + part(label(K, 134, 'Knee: the van is full'), { on: 6, now: ['6@knee'], wait: '@knee' });
    s += t.mini(1116, 262, .62, 8, { on: 6, now: ['6@van'], wait: '@van' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', x = 560, w = 620, X = 806, u = 250 / 6.7, y = [222, 300, 474];
    s += t.mini(180, 250, .92, 1, { on: 0, now: ['1@empty'] }, { at: [5] }) + t.mini(400, 250, .92, 8, { on: 0, now: ['1@full'] });
    s += part(label(290, 366, 'One hour: the same cost'), { on: 1, now: ['1@same'], wait: '@same' });
    s += part('<rect class="hl" x="135" y="417" width="310" height="114" rx="16"/>' + k.win(142, 424, 296, 100, 'Chip', 'serve') + text(290, 508, '3 dollars for one hour', { a: 'middle' }), KP({ on: 2, now: ['2@chip'], wait: '@chip' }));
    s += t.paper(x, 112, w, 250, 'Price of a million tokens', '#8793AC', { on: 3, wait: 0 });
    s += t.line(X - 18, y[0] + 8, 'One user', { on: 3, wait: '@one' }, '', 'end') + t.bar(X, y[0], 6.7 * u, 38, t.WEIGHT, '$6.70', { on: 3, now: ['3@six'], wait: '@six' });
    s += t.line(X - 18, y[1] + 8, 'Thirty-two users', { on: 4, wait: '@users' }, '', 'end') + t.bar(X, y[1], .31 * u, 38, NAVY, '$0.31', { on: 4, now: ['4@cents'], wait: '@cents' });
    s += t.paper(x, 388, w, 204, 'Goodput: only the replies in time', GREEN, { on: 5, now: ['5@goodput'], wait: '@late' });
    s += t.seq(10).map(function (i) { return part(t.badge(x + 44 + i * 58, y[2] + 2, i === 9 ? 'bad' : 'ok', 17), KP({ on: 5, wait: i === 9 ? '@late' : '@replies+' + i * 70 })); }).join('');
    s += t.line(X - 18, 552, '1 of 10 is late', { on: 6, wait: '@ten' }, '', 'end') + t.bar(X, 544, .35 * u, 38, GREEN, '$0.35', { on: 6, now: ['6@price'], wait: '@price' });
    s += t.note(1180, 628, 'Example prices', { on: 2, wait: '@example' }, 'end');
    return { s: s };
  };

  // step 13: fewer bits. The four weights and their levels are the example of the lesson about running models yourself: 0.31 / 7 is one level
  S[13] = function () {
    var s = '', x = 85, c = 24, g = 5, w4 = [[-.31, '-0.31', '-0.31'], [.05, '0.05', '0.04'], [.12, '0.12', '0.13'], [.27, '0.27', '0.27']], u = 62, lx = function (v) { return 170 + (v + 8) * u; }, q = .31 / 7;
    s += t.paper(x, 112, 1095, 226, 'The weights of the model', t.WEIGHT, { on: 0, now: ['2@shorter'] });
    s += t.line(x + 26, 218, '16 bits for each weight', { on: 0 }) + part('<rect class="hl" x="372" y="190" width="478" height="40" rx="7"/>' + t.cells(380, 198, t.seq(16), 16, c, g, t.WEIGHT, '#6E86AB'), KP({ on: 0 })) + t.line(862, 218, '16 GB', { on: 0 }, bold);
    s += t.line(x + 26, 264, '4 bits for each weight', { on: 2, wait: '@four' }) + part('<rect class="hl" x="372" y="236" width="130" height="40" rx="7"/>' + t.cells(380, 244, t.seq(4), 16, c, g, NAVY, NAVY), KP({ on: 2, now: ['2@four', '3@quarter'], wait: '@four' })) + t.line(514, 264, '4 GB: a quarter of the trip', { on: 2, wait: '@quarter' }, bold);
    s += part(label(0, 306, 'Memory: 4 GB, not 16 GB', null, { left: x + 26 }), { on: 4, now: ['4@memory'], wait: '@memory' }) + part(label(0, 306, 'Quantization: fewer bits for each weight', null, { left: 470 }), { on: 5, now: ['5@quantization'], wait: '@quantization' });
    s += t.paper(x, 358, 1095, 226, 'The cost: sixteen levels', t.RED, { on: 6, wait: 0 });
    s += part('<path d="M' + lx(-8) + ',508 H' + lx(7) + '" stroke="' + t.MUTE + '" stroke-width="1.6"/>' + t.seq(16, -8).map(function (i) { return '<path d="M' + lx(i) + ',498 V518" stroke="' + t.MUTE + '" stroke-width="2.4"/>'; }).join(''), KP({ on: 6, wait: '@levels' }));
    s += t.line(x + 26, 458, 'Exact', { on: 6, wait: '@weight' }) + t.line(x + 26, 556, 'Stored', { on: 6, wait: '@moves' });
    s += w4.map(function (d, i) { var e = lx(d[0] / q), l = lx(Math.round(d[0] / q)); return part(text(e, 458, d[1], { a: 'middle' }) + '<circle cx="' + e.toFixed(1) + '" cy="476" r="7" fill="' + t.RED + '"/>', KP({ on: 6, wait: '@weight+' + i * 90 })) + part('<path d="M' + e.toFixed(1) + ',484 L' + l + ',498" stroke="' + NAVY + '" stroke-width="2.4"/><circle cx="' + l + '" cy="508" r="8" fill="' + NAVY + '"/>' + text(l, 556, d[2], { a: 'middle', s: bold }), KP({ on: 6, wait: '@moves+' + i * 130 })); }).join('');
    s += part(label(0, 622, 'Test the small version first', null, { left: x }), { on: 7, now: ['7@test'], wait: '@test' }) + t.note(1180, 629, 'Four example weights', { on: 6, wait: '@weight' }, 'end');
    return { s: s };
  };

  // step 14: the guess and the check
  S[14] = function () {
    var s = '', x = 85, X = 400, WD = ['your', 'bill', 'is', 'due', 'Friday'], a = k.words(X, 212, WD, { gap: 12 }), y = 414, h = 172;
    s += t.paper(x, 112, 1095, 282, 'Five guesses, one check', NAVY, { on: 0, now: ['1@fewer'] });
    s += t.line(x + 26, 220, 'The small model guesses', { on: 1, wait: '@small' }) + a.map(function (q, i) { return part(q.s, KP({ on: 1, now: [], wait: '@' + ['your', 'bill', 'is', 'due', 'friday'][i] + (i === 2 ? '#2' : '') })); }).join('');
    s += t.line(x + 26, 290, 'The large model checks', { on: 2, wait: '@large' });
    a.forEach(function (q, i) { var o = { on: 3, wait: i < 4 ? '@four+' + i * 130 : '@friday' }; s += part('<rect x="' + (q.x + 4) + '" y="247" width="' + (q.w - 8) + '" height="4" rx="2" fill="' + NAVY + '"/>', KP({ on: 2, wait: '@checks' })) + t.mark(q.cx, 282, i < 4 ? 'ok' : 'bad', o); });
    var e = a[4]; s += part(label(0, 282, 'Monday', null, { left: e.x + e.w + 14 }), { on: 3, now: ['3@monday'], wait: '@monday' });
    s += part(label(0, 212, 'One trip', null, { left: e.x + e.w + 14 }), { on: 2, now: ['2@one'], wait: '@one' });
    s += part(label(0, 354, 'Speculative decoding: 5 tokens from one trip', null, { left: x + 26 }), { on: 4, now: ['4@speculative'], wait: '@five' });
    s += t.paper(x, y, 465, h, 'What you keep', GREEN, { on: 5, wait: 0 }) + part(label(0, y + 96, 'The same text as without guesses', null, { left: x + 26 }), { on: 5, now: ['5@same'], wait: '@same' });
    s += t.paper(x + 485, y, 610, h, 'The cost', t.RED, { on: 6, wait: 0 }) + part(label(0, y + 88, 'Extra math: best with few users', null, { left: x + 511 }), { on: 6, now: ['6@extra'], wait: '@extra' });
    s += part(label(0, y + 140, 'Slow and often wrong: 0.98 times the speed', null, { left: x + 511 }), { on: 7, now: ['7@slow', '7@faster'], wait: '@slow' });
    s += t.note(x, 622, 'Example words', { on: 1, wait: '@guesses' }) + t.note(1180, 622, 'Calculated: half of the guesses right, each guess costs a fifth of a trip', { on: 7, wait: '@slow' }, 'end');
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = [140, 300, 460], y = 250, N = [.13, .26, .52], c = 33, g = 5, mx = 690, my = 222, h = 230, i;
    s += part('<path d="M100,' + (y + 14) + ' H545" stroke="#A9B5CD" stroke-width="3"/>', KP({ on: 0 }));
    X.forEach(function (q, i) { s += part(k.halo(q, y, 30, 14) + draw('Figure', q - 10, y, 1.12, L[6]), KP({ on: 0, now: [] })) + part(k.halo(q + 30, y + 6, 24, 11) + draw('Trolley', q + 30, y + 6, 1.12, {}), KP({ on: 0, now: ['2@suitcase'] })) + t.line(q + 8, y + 50, 'Stop ' + (i + 1), { on: 0 }, '', 'middle'); });
    s += part(label(308, 136, 'The same size at each stop'), { on: 2, now: ['2@same'], wait: '@same' });
    s += part('<path d="M100,560 H545" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 3, wait: '@notes' }));
    X.forEach(function (q, i) { var H = N[i] * h; s += part('<rect class="hl" x="' + (q - 32) + '" y="' + (560 - H - 42) + '" width="80" height="' + (H + 42) + '" rx="8"/><rect x="' + (q - 22) + '" y="' + (560 - H) + '" width="60" height="' + H + '" rx="4" fill="' + t.NOTE + '"/>' + text(q + 8, 560 - H - 12, N[i] === .52 ? '0.5 GB' : N[i] + ' GB', { a: 'middle', s: bold }) + text(q + 8, 590, ['1,000', '2,000', '4,000'][i], { a: 'middle' }), KP({ on: i === 2 ? 4 : 3, now: i === 2 ? ['4@notes'] : ['3@grow'], wait: i === 2 ? '@thousand' : '@grow+' + i * 300 })); });
    s += part(label(308, 382, 'Notes about one reply (KV cache)'), { on: 3, now: ['3@notes'], wait: '@notes' }) + t.note(308, 624, 'Tokens in the reply', { on: 3, wait: '@token' }, 'middle');
    // the memory of the chip: 80 squares of 1 GB. 16 weights, 17 notes of 32 users
    s += t.line(mx, 204, 'Memory of the chip: 80 GB', { on: 1, wait: 0 }, bold) + part('<rect class="hl" x="' + (mx - 8) + '" y="' + (my - 8) + '" width="391" height="315" rx="10"/>' + t.cells(mx, my, t.seq(80), 10, c, g, t.PALE), KP({ on: 1, now: ['3@chip', '6@memory'], wait: 0 }));
    s += part(t.cells(mx, my, t.seq(16), 10, c, g, t.WEIGHT, '#6E86AB'), KP({ on: 1, wait: 0 })) + part('<rect x="' + (mx + 6 * 38) + '" y="' + (my + 38) + '" width="17" height="33" rx="3" fill="' + t.NOTE + '" stroke="#72824E"/>', KP({ on: 4, wait: '@fill' }));
    s += part(t.cells(mx, my, t.seq(17, 16), 10, c, g, t.NOTE, '#72824E'), KP({ on: 5, now: [], wait: '@users' }));
    s += part(label(0, 560, 'Weights: 16 GB', null, { left: mx - 4 }), { on: 1, now: ['5@weights'], wait: 0 }) + part(label(0, 560, 'Notes, 32 users: 17 GB', null, { left: mx + 212 }), { on: 5, now: ['5@notes'], wait: '@notes' });
    s += part(t.cells(mx, my, t.seq(47, 33), 10, c, g, '#DDE4CB', '#8E9F66'), KP({ on: 6, wait: '@full' })) + part(label(0, 612, 'More users or longer replies fill the rest', null, { left: mx - 4 }), { on: 6, now: ['6@full'], wait: '@full' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', T = [['1', 'Test with more and more users', 1, '@test'], ['2', 'Write down two numbers', 2, '@write'], ['3', 'Find the full van', 3, '@find'], ['4', 'Plan for fewer users', 4, '@plan']], x = 690, y0 = 552;
    T.forEach(function (q, i) { var y = 172 + i * 116; s += part('<rect class="hl" x="85" y="' + (y - 34) + '" width="500" height="68" rx="10"/><circle cx="118" cy="' + y + '" r="17" fill="#E6ECF6"/>' + text(118, y + 8, q[0], { a: 'middle', s: bold }) + text(152, y + 8, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); });
    s += t.paper(x, 112, 490, 492, 'Your own test', NAVY, { on: 1, wait: 0 }) + [1, 2, 4, 8, 16].map(function (n, i) { return t.line(x + 88 + i * 84, y0 + 30, String(n), { on: 1, wait: i ? ['', '@two', '@four', '@eight', '@sixteen'][i] : '@one' }, bold, 'middle'); }).join('') + t.line(x + 24, y0 + 30, 'Users', { on: 1, off: 1 });
    var H = [32, 62, 109, 182, 182], G = [.24, .21, .21, .22, 3.06], X = function (i) { return x + 88 + i * 84; }, b1 = 334, b2 = y0 - 8;
    s += part('<path d="M' + (x + 26) + ',' + b1 + ' H' + (x + 464) + ' M' + (x + 26) + ',' + b2 + ' H' + (x + 464) + '" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 1, wait: 0 }));
    s += t.line(x + 26, 204, 'Tokens in a second', { on: 2, now: [], wait: '@tokens' }) + t.line(x + 26, 392, 'Wait for the first word', { on: 2, wait: '@wait' });
    H.forEach(function (v, i) { s += part('<rect x="' + (X(i) - 22) + '" y="' + (b1 - v * .56) + '" width="44" height="' + v * .56 + '" rx="4" fill="' + (i === 3 ? NAVY : t.WEIGHT) + '"/>', KP({ on: 2, wait: '@tokens+' + i * 110 })) + part('<rect x="' + (X(i) - 22) + '" y="' + (b2 - G[i] * 36).toFixed(1) + '" width="44" height="' + (G[i] * 36).toFixed(1) + '" rx="' + (i > 3 ? 4 : 1) + '" fill="' + (i > 3 ? t.RED : t.WEIGHT) + '"/>', KP({ on: 2, wait: '@first+' + i * 110 })); });
    s += part('<path d="M' + (X(3) + 42) + ',218 V' + (y0 + 40) + '" stroke="' + NAVY + '" stroke-width="2.2" stroke-dasharray="7 7"/>', KP({ on: 3, wait: '@point', cls: 'keep plain' }));
    s += part('<rect x="' + (X(0) - 30) + '" y="' + (y0 + 4) + '" width="' + (X(2) - X(0) + 60) + '" height="38" rx="9" fill="none" stroke="' + GREEN + '" stroke-width="2.6"/>', KP({ on: 4, wait: '@fewer' }));
    s += t.note(1180, 634, 'The run of the practice server', { on: 2, wait: '@tokens' }, 'end');
    return { s: s };
  };
})();
