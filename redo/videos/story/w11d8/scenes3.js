/* Steps 5 to 12: the trip of the weights, its time by hand, faster math, eight users on one trip, the laptop, a fixed group and free places by hand, forty answers. Numbers: labs/w11/trip_steps.py; the laptop: facts/queue.txt */
(function () {
  var k = KIT, S = k.S, t = k.v8, w = k.work, v = k.studio, d = k.d3, L = k.when, e = k.dw, C = k.nums.C, G = k.grid8, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, bold = 'font-weight:650', KC = { c: 'k', a: 'middle' };
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); }, at = function (x, y, m) { return Object.assign({ x: x, y: y, rx: -10, ry: -12 }, m); };
  var MEM = at(250, 262), WM = at(248, 258, { z: -30 }), MATH = at(730, 262);
  var trip = function (a, ms) { return [[a, WM, v.IO], [a + 200, at(330, 258, { z: 30, s: .8 }), v.IO], [a + ms, at(640, 258, { z: 40, s: .56 }), 'ease-in'], [a + ms + 160, at(690, 258, { z: 20, s: .001 })], [a + ms + 170, at(248, 258, { z: -30, s: .001 }), v.OUT], [a + ms + 430, WM]]; };

  // step 5: for each token, all weights come again
  S[5] = function () {
    var s = '', T = function (i) { return at(985 + i * 92, 262); };
    s += part(label(250, 398, 'Memory'), { on: 1, now: ['1@memory', '3@memory'], wait: '@memory' }) + part(label(730, 398, 'Math units'), { on: 2, now: ['2@math', '3@room'], wait: '@math' }) + part(label(1070, 398, 'Tokens'), { on: 2, now: ['2@token'], wait: '@token' });
    s += e.duo(96, 446, 346, 'The weights', 'Billions of numbers', { on: 1, now: ['1@numbers', '3@all'], wait: '@model' }, C.violet, { on: 1, wait: '@numbers' }) + e.duo(467, 446, 346, 'The math units', 'They make the next token', { on: 2, now: ['3@room'], wait: '@math' }, C.blue, { on: 2, off: '3@room', wait: '@make' }) + e.tx(489, 513, 'Almost no room', { on: 3, now: [], wait: '@room' }, { c: 'k' }) + e.duo(838, 446, 346, 'A token', 'A word or a part of a word', { on: 2, now: ['2@word'], wait: '@token' }, C.green, { on: 2, wait: '@word' });
    s += e.sheet(364, 556, 552, 74, { on: 4, now: ['4@trip'], wait: '@trip' }) + e.at(515, 593, 'One trip of all weights', C.violet, { on: 4, now: ['4@trip'], wait: '@trip' }, 262, 46) + e.sg(680, 593, '=', { on: 4, wait: '@gives' }) + e.at(800, 593, 'one token', C.green, { on: 4, now: ['4@token'], wait: '@token' }, 170, 46);
    s += v.scene(v.glass('g5', 260, 200, '', { d: 120, r: 28, e: 8, step: 5 }) + v.solid('w5', 'Weights', 176, 104, 'violet', { d: 60, fs: 32 }) + v.solid('m5', 'Math', 196, 128, 'blue', { d: 56, fs: 34 }) + [0, 1, 2].map(function (i) { return v.solid('t5' + i, ['Your', 'card', 'is'][i], 80, 62, 'mint', { d: 30, fs: 26 }); }).join(''), { on: 0 }, 'q5c', d.CAM);
    var set = function (n) { put('g5', n >= 1, MEM); put('w5', n >= 1, WM); put('m5', n >= 2, MATH); put('t50', n >= 2, T(0)); put('t51', n >= 3, T(1)); put('t52', n >= 4, T(2)); };
    var tok = function (i, a) { v.move('t5' + i, true, [[0, at(850, 262, { s: .001 })], [a, at(850, 262, { s: .001 }), v.OUT], [a + 260, at(870, 262, { z: 40 }), v.IO], [a + 760, T(i)]]); };
    return { s: s, dy: 0, go: d.go(4, set, {
      1: function () { v.move('g5', true, [[0, at(250, 262, { ry: -50, z: -160 }), v.OUT], [1000, MEM]]); v.move('w5', true, v.drop(WM, L(1, '@model', 0), 520, 180)); },
      2: function () { v.move('m5', true, v.slide(MATH, L(2, '@math', 0), 640, 220)); tok(0, L(2, '@token', 200)); },
      3: function () { var a = L(3, '@all', -300); v.move('w5', true, [[0, WM]].concat(trip(Math.max(a, 1), 1000))); tok(1, a + 1200); },
      4: function () { var a = L(4, '@trip', 300); v.move('w5', true, [[0, WM]].concat(trip(a, 1000))); tok(2, a + 1200); }
    }) };
  };

  // step 6: the time of one trip, row by row, and one second cut into 210 trips (to scale)
  S[6] = function () {
    var s = '', y = [146, 212, 278, 344], X0 = 96, W = 1088, YS = 462, i, u = W / 209.4, all = '';
    s += e.sheet(X0, 110, W, 268, { on: 0 }) + [179, 245, 311].map(function (q) { return e.rule(116, q, W - 40, { on: 0 }); }).join('');
    s += e.tx(120, y[0], 'One trip: the full model', { on: 1, wait: '@model' }, B) + e.at(800, y[0], '16 GB', C.violet, { on: 1, now: ['1@sixteen', '3@full'], wait: '@sixteen' }, 130, 44);
    s += e.tx(120, y[1], 'The memory sends in one second', { on: 2, wait: '@memory' }, B) + e.at(800, y[1], '3,350 GB', C.teal, { on: 2, now: ['2@three', '3@many'], wait: '@three' }, 130, 44);
    s += e.tx(120, y[2], 'Trips in one second', { on: 3, wait: '@many' }, B) + e.at(520, y[2], '3,350', C.teal, { on: 4, now: ['4@divide'], wait: '@divide' }, 100, 44) + e.sg(592, y[2], '÷', { on: 4, wait: '@divide' }) + e.at(654, y[2], '16', C.violet, { on: 4, now: ['4@sixteen'], wait: '@sixteen' }, 80, 44) + e.sg(716, y[2], '=', { on: 4, wait: '@sixteen' }) + e.ask(800, y[2], { on: 3, off: '4@two', now: ['3@times'], wait: '@many' }, 130, 44) + e.res(800, y[2], '210', { on: 4, now: ['4@two', '7@two'], wait: '@two' }, 130) + e.tx(884, y[2], 'trips, about', { on: 4, now: [], wait: '@two' }, { c: 'k' });
    s += e.tx(120, y[3], 'The time of one trip', { on: 1, now: ['1@long'], wait: '@long' }, B) + e.at(520, y[3], '1,000', 0, { on: 5, now: ['5@trip'], wait: '@trip' }, 100, 44) + e.sg(592, y[3], '÷', { on: 5, wait: '@trip' }) + e.at(654, y[3], '210', 0, { on: 5, now: ['5@trip'], wait: '@trip' }, 80, 44) + e.sg(716, y[3], '=', { on: 5, wait: '@trip' }) + e.ask(800, y[3], { on: 1, off: '5@five', now: ['1@long'], wait: '@long' }, 130, 44) + e.res(800, y[3], '5', { on: 5, now: ['5@five'], wait: '@five' }, 130) + e.tx(884, y[3], 'thousandths, about', { on: 5, now: [], wait: '@thousandths' }, { c: 'k' });
    // one second
    s += part(text(X0, YS - 48, 'One second', B) + '<rect x="' + X0 + '" y="' + (YS - 36) + '" width="' + W + '" height="72" rx="8" fill="#EEF0F4"/>', KP({ on: 1, now: ['2@one'], wait: '@long' }));
    for (i = 0; i < 209; i++) { all += '<rect x="' + (X0 + i * u + .7).toFixed(2) + '" y="' + (YS - 36) + '" width="' + (u - 1.4).toFixed(2) + '" height="72" fill="#A394B8"/>'; if (i % 21 === 20 || i === 208) { s += part('<g class="own">' + all + '</g>', KP({ on: 4, now: [], wait: L(4, '@two', 0) + Math.floor(i / 21) * 70 })); all = ''; } }
    s += e.tx(X0 + 142, YS - 56, '= 1,000 thousandths of a second', { on: 5, now: [], wait: 0 });
    s += e.tx(X0 + W, YS - 56, 'each line is one trip', { on: 4, now: [], wait: '@times' }, { a: 'end', c: 'k' });
    s += part('<rect class="own" x="' + (X0 - 3) + '" y="' + (YS - 42) + '" width="' + (u + 6).toFixed(1) + '" height="84" rx="4" fill="none" stroke="#1E3566" stroke-width="3"/><path d="M' + (X0 + 3) + ',' + (YS + 44) + ' V' + (YS + 58) + '" stroke="#1E3566" stroke-width="2.4"/>', KP({ on: 5, now: [], wait: '@five' })) + e.at(X0 + 146, YS + 82, 'one trip: 5 thousandths', C.violet, { on: 5, now: ['5@five', '6@trip'], wait: '@five' }, 292, 46) + e.sg(X0 + 320, YS + 82, '=', { on: 6, wait: '@gives' }) + e.at(X0 + 418, YS + 82, 'one token', C.green, { on: 6, now: ['6@token'], wait: '@token' }, 150, 46);
    s += e.duo(652, 508, 532, 'One user: at most 210 tokens', 'in one second', { on: 7, now: ['7@user', '7@tokens'], wait: '@user' }, C.green, { on: 7, wait: '@second' });
    s += w.note(X0, 632, 'A large server chip: the data sheet of the NVIDIA H100', { on: 2, wait: '@three' });
    return { s: s, dy: 0 };
  };

  // step 7: three trips on one line of time. The math is 0.016 thousandths of a second (8 billion weights × 2 operations, 1,000 trillion in one second): a line that is hardly visible
  S[7] = function () {
    var s = '', X0 = 300, u = 48, x = function (ms) { return X0 + ms * u; }, i, R = [{ y: 186, n: 'This chip', on: 0 }, { y: 376, n: 'Math two times as fast', on: 2 }];
    var lane = function (r, j) {
      var q = '', o = { on: j ? 2 : 0, wait: j ? '@buy' : 0 };
      q += e.sheet(96, r.y - 76, 1088, 176, o) + e.tx(120, r.y - 48, r.n, Object.assign({ now: j ? ['2@fast'] : [] }, o), B) + e.tx(120, r.y + 8, 'Trips', o) + e.tx(120, r.y + 64, 'Math units', o);
      for (i = 0; i < 3; i++) q += e.bar(x(i * 5) + 1, r.y + 8, 5 * u - 6, 42, C.violet, 'trip: 5', j ? { on: 4, now: ['4@trip'], wait: L(4, '@trip', 0) + i * 420 } : { on: 0, now: ['5@fewer'] }) + part('<rect class="own" x="' + (x(i * 5) + 2) + '" y="' + (r.y + 46) + '" width="' + (5 * u - 10) + '" height="36" rx="8" fill="' + '#F4F6FA' + '" stroke="#A9B4C8" stroke-width="1.8" stroke-dasharray="6 5"/>' + text(x(i * 5) + 2.5 * u, r.y + 72, 'wait', { a: 'middle', c: 'k' }), KP(j ? { on: 4, now: [], wait: L(4, '@trip', 0) + i * 420 } : { on: 1, now: [], wait: L(1, '@wait', 0) + i * 160 - 300 }))
        + part('<rect class="own" x="' + (x(i * 5 + 5) - (j ? 4.6 : 5.6)) + '" y="' + (r.y + 42) + '" width="' + (j ? 1.6 : 3.2) + '" height="44" fill="#2F62C0"/>', KP(j ? { on: 2, now: [], wait: '@math' } : { on: 1, now: [], wait: '@math' }));
      q += e.tx(1100, r.y - 48, 'Tokens', j ? { on: 3, wait: '@tokens' } : { on: 0 }, { a: 'middle', s: bold }); return q + (j ? part('<rect class="own" x="' + (X0 + 2) + '" y="' + (r.y - 12) + '" width="' + (15 * u - 6) + '" height="40" rx="8" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(X0 + 7.5 * u, r.y + 16, '?', { a: 'middle', s: bold }), KP({ on: 2, off: '4@trip', now: [], wait: '@two' })) : '') + (j ? e.ask(1100, r.y + 12, { on: 3, off: '4@same', now: ['3@many'], wait: '@tokens' }, 84, 46) + e.res(1100, r.y + 12, 3, { on: 4, now: ['4@same', '4@token'], wait: '@same' }, 84) : e.res(1100, r.y + 12, 3, { on: 0, now: ['4@same'] }, 84));
    };
    s += lane(R[0], 0) + lane(R[1], 1) + part([0, 5, 10, 15].map(function (m) { return text(x(m), 506, m, { a: 'middle', c: 'k' }); }).join('') + text(96, 506, 'Thousandths', { c: 'k' }), KP({ on: 0 }));
    s += e.tx(560, R[0].y - 48, 'the math: this thin line at the end of a trip', { on: 1, now: [], wait: '@ready' }, { c: 'k' }) + e.tx(560, R[1].y - 48, 'the line is only half as thick', { on: 2, now: [], wait: '@two' }, { c: 'k' });
    s += e.duo(96, 532, 360, 'Fewer bytes in each trip', 'The trip gets shorter', { on: 5, now: ['5@bytes'], wait: '@bytes' }, C.green, { on: 5, wait: '@each' }) + e.duo(480, 532, 360, 'Fewer trips', 'More tokens from one trip', { on: 5, now: ['5@trips'], wait: '@trips' }, C.green, { on: 5, wait: '@trips' });
    s += t.mini(1010, 568, .48, 1, { on: 6, now: ['6@bus'], wait: '@bus' }) + part(label(1010, 622, 'Almost empty'), { on: 6, now: ['6@empty'], wait: '@almost' });
    return { s: s, dy: 0 };
  };

  // step 8: eight questions at the math units, one trip, eight tokens; then the numbers of the large chip
  S[8] = function () {
    var s = '', E = [0, 1, 2, 3, 4, 5, 6, 7], Q = function (i, m) { return at(600 + (i % 2) * 74, 146 + Math.floor(i / 2) * 64, m); }, T = function (i, m) { return at(1000 + (i % 2) * 74, 146 + Math.floor(i / 2) * 64, m); }, MT = at(822, 262), y = [566, 616];
    s += part(label(250, 398, 'Memory'), { on: 0 }) + part(label(636, 398, 'A batch'), { on: 1, now: ['1@batch', '2@eight'], wait: '@batch' }) + part(label(1036, 398, '8 tokens'), { on: 4, now: ['4@eight'], wait: '@eight' });
    s += e.duo(96, 430, 346, 'One trip', 'The math uses it for all eight', { on: 2, now: ['2@one', '2@all'], wait: '@one' }, C.violet, { on: 2, wait: '@use' }) + e.duo(467, 430, 346, 'The math units', 'They have time for all eight', { on: 3, now: ['3@math', '3@time'], wait: '@math' }, C.blue, { on: 3, wait: '@time' }) + e.duo(838, 430, 346, 'Eight tokens', 'In almost the same time', { on: 4, now: ['4@same'], wait: '@eight' }, C.green, { on: 4, wait: '@same' });
    var row = function (r, name, on, a, b, res, o) { return e.tx(120, y[r], name, { on: on, now: [], wait: o[0] }, B) + e.at(330, y[r], a, C.violet, { on: on, now: r ? ['5@trips'] : [], wait: o[1] }, 90, 42) + e.sg(396, y[r], '×', { on: on, wait: o[2] }) + e.at(452, y[r], b, C.green, { on: on, now: r ? ['5@eight'] : [], wait: o[2] }, 70, 42) + e.sg(510, y[r], '=', { on: on, wait: o[2] }); };
    s += e.sheet(96, 538, 1088, 106, { on: 5, wait: 0 }) + row(0, 'One user', 5, '210', '1', 0, [0, 0, 0]) + e.res(590, y[0], '210', { on: 5, now: ['7@each'], wait: 0 }, 110) + row(1, 'Eight users', 5, '210', '8', 0, ['@two', '@two', '@eight']) + e.ask(590, y[1], { on: 5, off: '6@one', wait: '@eight' }, 110, 42) + e.res(590, y[1], '1,680', { on: 6, now: ['6@seven'], wait: '@one' }, 110) + e.tx(662, y[0], 'tokens in one second', { on: 5, now: [], wait: 0 }, { c: 'k' }) + e.tx(662, y[1], 'almost 1,700', { on: 6, now: [], wait: '@seven' }, { c: 'k' });
    s += e.tx(960, y[0], 'Each user: 210', { on: 7, now: [], wait: '@each' }, B) + e.tx(960, y[1], 'Each user: 210', { on: 7, now: [], wait: '@nobody' }, B) + part(label(836, 398, 'The best case'), { on: 8, now: ['8@best'], wait: '@best' });
    s += v.scene(v.glass('g6', 260, 200, '', { d: 120, r: 28, e: 8, step: 5 }) + v.solid('w6', 'Weights', 176, 104, 'violet', { d: 60, fs: 32 }) + v.solid('m6', 'Math', 150, 128, 'blue', { d: 56, fs: 34 }) + E.map(function (i) { return v.solid('u6' + i, '?', 60, 54, 'sky', { d: 26, fs: 30 }) + v.solid('t6' + i, '', 60, 54, 'mint', { d: 26, fs: 26 }); }).join(''), { on: 0 }, 'q6c', d.CAM);
    return { s: s, dy: 0, go: d.go(8, function (n) { put('g6', 1, MEM); put('w6', 1, WM); put('m6', 1, MT); E.forEach(function (i) { put('u6' + i, n >= 1, Q(i)); put('t6' + i, n >= 4, T(i)); }); }, {
      1: function () { E.forEach(function (i) { v.move('u6' + i, true, v.drop(Q(i), L(1, '@users', 0) + i * 110, 420, 120)); }); },
      2: function () { var a = L(2, '@travel', 0); v.move('w6', true, [[0, WM], [a, WM, v.IO], [a + 200, at(330, 258, { z: 30, s: .8 }), v.IO], [a + 900, at(480, 258, { z: 70, s: .5 }), 'ease-in'], [a + 1100, at(520, 258, { z: 60, s: .001 })], [a + 1110, at(248, 258, { z: -30, s: .001 }), v.OUT], [a + 1370, WM]]); },
      3: function () { E.forEach(function (i) { var A = Q(i), b = L(3, '@time', 0) + i * 130; v.move('u6' + i, true, [[0, A], [b, A, v.IO], [b + 180, Q(i, { z: 60 }), v.IO], [b + 460, A]]); }); },
      4: function () { var a = L(4, '@eight', 0); E.forEach(function (i) { v.move('t6' + i, true, [[0, at(900, 262, { s: .001 })], [a, at(900, 262, { s: .001 }), v.OUT], [a + 200, at(910, 262, { z: 60, s: .7 }), v.IO], [a + 800, T(i)]]); }); }
    }) };
  };

  // step 9: the run on the laptop, one scale: 62, 178, and eight times 62 = 496
  S[9] = function () {
    var s = '', X = 330, u = 1.5, y = [192, 268, 344], q = function (on, wt, now) { return { on: on, wait: wt, now: now || [] }; };
    s += e.sheet(96, 110, 1088, 288, { on: 0 }) + e.tx(120, 136, 'Tokens in one second on a laptop', { on: 0 }, B);
    s += e.tx(120, y[0], 'One user', { on: 0 }) + e.bar(X, y[0], 62 * u, 46, C.blue, '', q(0, 0, ['2@model'])) + e.tx(X + 62 * u + 16, y[0], '62', { on: 0 }, B);
    s += e.tx(120, y[1], 'Eight times 62', q(1, '@best')) + part('<rect class="own" x="' + (X + 1) + '" y="' + (y[1] - 23) + '" width="' + 496 * u + '" height="46" rx="8" fill="#F4F6FA" stroke="#8793AC" stroke-width="2" stroke-dasharray="7 6"/>' + text(X + 248 * u, y[1] + 8.2, 'the best case: 496', { a: 'middle' }), KP(q(1, '@best')));
    s += e.tx(120, y[2], 'Eight users', q(2, '@eight')) + e.bar(X, y[2], 178 * u, 46, C.green, '', q(2, '@almost', ['2@three', '3@not'])) + e.tx(X + 178 * u + 16, y[2], '178', q(2, '@almost'), B) + e.at(X + 178 * u + 200, y[2], '178 ÷ 62 = 2.9', 0, q(2, '@three', ['2@three']), 220, 44);
    s += e.duo(96, 420, 1088, 'A laptop has fewer math units', 'With eight users, they are busy all the time. So eight users do not give eight times the tokens.', q(3, '@laptop', ['3@fewer']), C.blue, q(3, '@fewer'));
    s += e.sheet(96, 520, 532, 92, q(4, '@costs')) + e.sheet(652, 520, 532, 92, q(4, '@costs')) + [[96, 'One user', 1, '@one#2'], [652, 'Eight users', 8, '@eight']].map(function (r) { var p = ''; for (var i = 0; i < r[2]; i++) p += t.head(r[0] + 34 + i * 26, 594, '#5E6B85'); return part('<g class="own">' + k.known('cost', r[0] + 486, 571, 54) + '</g>' + text(r[0] + 24, 556, r[1], B) + p + text(r[0] + 446, 579, 'one hour', { a: 'end', c: 'k' }), KP(q(4, '@costs'))); }).join('') + e.sg(640, 571, '=', q(4, '@same'));
    s += w.note(96, 636, 'A real run of eight requests on our laptop', q(2, '@tried'));
    return { s: s, dy: 0 };
  };

  // step 10: two places, four answers, a fixed group
  S[10] = function () {
    var s = '', i, q = function (on, wt, now, off) { return { on: on, off: off || 0, wait: wt, now: now || [] }; };
    // sentences 1 and 2: ten and three hundred tokens on one scale, and the group that waits
    s += e.sheet(96, 110, 1088, 256, q(1, 0, [], 3)) + e.tx(120, 180, 'A short answer', q(1, 0, [], 3), B) + e.tx(120, 292, 'A long answer', q(1, 0, [], 3), B) + e.bar(330, 180, 24, 70, C.blue, '', q(1, '@ten', ['1@ten'], 3)) + e.tx(368, 180, '10 tokens', q(1, '@ten', [], 3)) + e.bar(330, 292, 720, 70, C.violet, '300 tokens', q(1, '@three', ['1@three', '2@longest'], 3));
    s += part('<rect class="own" x="500" y="145" width="549" height="70" rx="8" fill="#F1F3F7" stroke="#A9B4C8" stroke-width="1.8" stroke-dasharray="6 5"/>' + text(774, 188, 'its place waits', { a: 'middle', c: 'k' }), KP(q(2, '@waits', [], 3))) + e.duo(96, 396, 1088, 'A fixed group', 'All answers start together, and the group ends with its longest answer', q(2, '@fixed', ['2@fixed'], 3), C.navy, q(2, '@waits', [], 3));
    // the calculation
    s += G.list({ on: 3, wait: 0 }, [[4, '@one'], [4, '@nine'], [4, '@one#2'], [4, '@nine#2']], [['4@one', '5@one'], ['4@nine', '5@nine'], ['4@one#2', '7@same'], ['4@nine#2', '7@same']]) + G.card({ on: 3, wait: '@places' });
    s += part('<rect class="sheet" x="96" y="108" width="1088" height="76" rx="12"/>' + text(120, 155, 'Two places and four answers. How many steps?', B), KP(q(3, '@hand', [], '4@one')));
    s += w.txt(1184, 412, 'One field = one token = one step', q(4, '@step'), { c: 'k', a: 'end' });
    s += G.cell(0, 1, 0, q(5, '@one')); for (i = 0; i < 9; i++) s += G.cell(1, 1 + i, 1, q(5, L(5, '@nine', 0) + i * 60)); for (i = 0; i < 8; i++) s += G.hole(0, 2 + i, q(6, L(6, '@eight', 0) - 400 + i * 90));
    s += G.cell(0, 10, 2, q(7, '@second')); for (i = 0; i < 9; i++) s += G.cell(1, 10 + i, 3, q(7, L(7, '@second', 0) + 200 + i * 60)); for (i = 0; i < 8; i++) s += G.hole(0, 11 + i, q(7, L(7, '@same', 0) + 300 + i * 60));
    var br = function (a, b, t, o) { var x0 = G.x(a) + 4, x1 = G.x(b + 1) - 4; return part('<path d="M' + x0 + ',440 V452 H' + x1 + ' V440" fill="none" stroke="#4A5876" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' + text((x0 + x1) / 2, 484, t, { a: 'middle', s: bold }), KP(o)); };
    s += br(1, 9, 'Group one: 9 steps', q(5, '@group')) + br(10, 18, 'Group two: 9 steps', q(7, '@group'));
    s += part('<rect class="own" x="' + (G.x(2) - 2) + '" y="' + (G.Y[0] - 31) + '" width="' + (8 * G.U + 4) + '" height="62" rx="12" fill="none" stroke="#C0583F" stroke-width="3.4"/>', KP(q(6, '@eight'))) + e.at(G.x(6), 406, 'empty for 8 steps', C.clay, q(6, '@eight', ['6@eight']), 230, 44);
    s += e.sheet(300, 512, 720, 86, q(3, '@hand')) + e.tx(326, 555, 'All four answers', q(3, '@hand'), B) + e.tx(936, 555, 'steps', q(3, '@hand'), { c: 'k' }) + e.at(600, 555, '9', 0, q(8, 0), 70, 46) + e.sg(662, 555, '+', q(8, 0)) + e.at(724, 555, '9', 0, q(8, 0), 70, 46) + e.sg(786, 555, '=', q(8, 0)) + e.ask(868, 555, q(3, '@hand', ['3@hand'], '8@eighteen'), 110, 46) + e.res(868, 555, '18', q(8, '@eighteen', ['8@eighteen']), 110) + w.note(96, 632, 'Our example', q(4, '@answers'));
    return { s: s, dy: 0 };
  };

  // step 11: the same table; a free place takes the next answer
  S[11] = function () {
    var s = '', i, q = function (on, wt, now, off) { return { on: on, off: off || 0, wait: wt, now: now || [] }; }, YO = [484, 519], old = function (p, s0, a) { return a < 0 ? G.hole(p, s0, { on: 0 }, YO[p], 30) : '<g opacity=".55">' + G.cell(p, s0, a, { on: 0 }, YO[p], 30) + '</g>'; };
    s += G.list({ on: 0 }, 0, [[], [], ['3@third', '3@one'], ['4@last', '4@nine']]) + G.card({ on: 0 });
    // the old picture, smaller, under the new one
    s += e.tx(96, 452, 'Before: fixed groups', { on: 0 }, B) + e.tx(120, YO[0], 'Place one', { on: 0 }, { c: 'k' }) + e.tx(120, YO[1], 'Place two', { on: 0 }, { c: 'k' }); for (i = 1; i <= 18; i++) s += old(0, i, i === 1 ? 0 : i === 10 ? 2 : -1) + old(1, i, i < 10 ? 1 : 3);
    // the new run
    s += w.txt(96, 416, 'Now: a free place takes the next question', q(2, '@free', [], 6), B) + G.cell(0, 1, 0, q(2, '@after')); for (i = 0; i < 9; i++) s += G.cell(1, 1 + i, 1, q(2, L(2, '@after', 0) + 60 * i));
    var ring = function (s0, o) { return part('<rect class="own" x="' + (G.x(s0) - 3) + '" y="' + (G.Y[0] - 32) + '" width="' + (G.U + 6) + '" height="64" rx="13" fill="none" stroke="#3F8F5F" stroke-width="4"/>', KP(o)); };
    s += ring(2, q(3, '@free', [], '4@after')) + G.cell(0, 2, 2, q(3, '@third')) + ring(3, q(4, '@free', [], 5)) + G.cell(0, 3, 3, q(4, '@goes'));
    s += part('<path d="M' + (G.x(4) + 6) + ',' + G.Y[0] + ' H' + (G.x(6) + 20) + '" stroke="' + C.ochre + '" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>', KP(q(4, '@nine', [], '6@two'))) + e.at(G.x(8) + 60, G.Y[0], 'nine steps, until ?', 0, q(4, '@nine', ['5@which'], '6@two'), 232, 42);
    for (i = 1; i < 9; i++) s += G.cell(0, 3 + i, 3, q(6, L(6, '@nine', 0) + i * 45));
    s += e.at(330, 408, 'step 2', C.teal, q(6, '@two', ['6@two']), 100, 44) + e.sg(400, 408, '+', q(6, '@nine')) + e.at(476, 408, '9 steps', C.ochre, q(6, '@nine', ['6@nine']), 110, 44) + e.sg(552, 408, '=', q(6, '@nine')) + e.res(632, 408, 'step 11', q(6, '@eleven', ['6@eleven']), 122) + e.tx(96, 408, 'The last answer', q(6, '@two'), B);
    s += G.end(11, '', '#3F8F5F', q(6, '@eleven'), 240, 424) + part('<path d="M' + G.x(19) + ',466 V536" stroke="#8793AC" stroke-width="3.4" stroke-linecap="round"/>', KP({ on: 0 }));
    s += part('<rect class="own" x="' + (G.x(9) - 1) + '" y="' + (G.Y[1] - 31) + '" width="' + (G.U + 2) + '" height="62" rx="12" fill="none" stroke="#4680DB" stroke-width="3.4"/>', KP(q(6, '@nine#2', [], 7)));
    s += e.duo(96, 554, 532, 'Everything is ready after 11 steps', 'Before: after 18 steps', q(7, '@everything', ['7@eleven']), C.green, q(7, '@eighteen')) + e.duo(652, 554, 532, 'Two empty places', 'Before: 16. The tokens are the same: 20', q(8, '@two', ['8@two']), C.green, q(8, '@sixteen'));
    for (i = 10; i <= 11; i++) s += G.hole(1, i, q(6, '@eleven'));
    s += part('<rect class="own" x="' + (G.x(10) - 1) + '" y="' + (G.Y[1] - 31) + '" width="' + (2 * G.U + 2) + '" height="62" rx="12" fill="none" stroke="#4680DB" stroke-width="3.4"/>', KP(q(8, '@two')));
    return { s: s, dy: 0 };
  };

  // step 12: forty answers on eight places, as they ran: the fixed group, and the free places that fill at once
  S[12] = function () {
    var s = '', D = window.SLOTS8, x0 = 270, u = 890 / 1500, R0 = function (y, key, on, wt) { return part([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<rect x="' + x0 + '" y="' + (y + i * 17) + '" width="' + ((key === 'static' ? 1500 : 490) * u).toFixed(1) + '" height="13" rx="4" fill="#EAEEF6"/>'; }).join('') + D[key].map(function (q) { return '<rect x="' + (x0 + q[1] * u + .6).toFixed(1) + '" y="' + (y + q[0] * 17) + '" width="' + Math.max(3, q[2] * u - 1.2).toFixed(1) + '" height="13" rx="' + Math.min(4, q[2] * u / 3).toFixed(1) + '" fill="' + (q[2] > 100 ? C.violet : C.blue) + '"/>'; }).join(''), { on: on, cls: 'draw keep', wait: wt }); };
    // the forty answers in their order: a dark square is short, a violet one is long
    s += e.tx(85, 126, 'Forty answers', { on: 1, wait: 0 }, B) + part(D.static.map(function (q, i) { return '<rect x="' + (x0 + i * 22.2).toFixed(1) + '" y="114" width="18" height="24" rx="5" fill="' + (q[2] > 100 ? C.violet : C.blue) + '"/>'; }).join(''), KP({ on: 1, now: [], wait: '@forty' }));
    s += [['Short answer', C.blue, 270, 26], ['Long answer', C.violet, 480, 60], ['Empty place', '#E3E8F2', 720, 60]].map(function (q, i) { return part('<rect x="' + q[2] + '" y="158" width="' + q[3] + '" height="16" rx="4" fill="' + q[1] + '"/>' + text(q[2] + q[3] + 12, 174, q[0], { c: 'k' }), KP({ on: i > 1 ? 2 : 1, now: [], wait: i > 1 ? '@took' : '@answers' })); }).join('');
    s += part('<rect class="hl" x="73" y="196" width="180" height="140" rx="12"/>' + text(85, 248, 'Fixed groups', B), KP({ on: 1, now: ['2@fixed', '2@thousand'], wait: '@eight' })) + part(k.small(85, 282, 'eight places'), KP({ on: 1, off: '2@thousand', wait: '@eight' })) + part(text(85, 284, '1,500 steps'), KP({ on: 2, wait: '@thousand' })) + part([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<rect x="' + x0 + '" y="' + (196 + i * 17) + '" width="890" height="13" rx="4" fill="#EAEEF6"/>'; }).join(''), KP({ on: 1, wait: '@places' })) + R0(196, 'static', 2, '@fixed');
    s += part('<rect class="hl" x="73" y="364" width="180" height="140" rx="12"/>' + text(85, 416, 'Free places', B) + text(85, 444, 'fill at once', B), KP({ on: 1, now: ['3@same', '3@four'], wait: '@places' })) + part('<rect class="own" x="' + (x0 + 1) + '" y="365" width="888" height="130" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x0 + 445, 438, '?', { a: 'middle', s: bold }), KP({ on: 1, off: 3, now: [], wait: '@places' })) + part(text(85, 478, '490 steps'), KP({ on: 3, wait: '@four' })) + R0(364, 'cont', 3, '@same');
    s += w.card(620, 384, 564, ['Continuous batching', 'After each step, the next question gets the place'], { on: 3, now: ['3@continuous'], wait: '@continuous' }, GREEN);
    s += w.note(270, 524, 'A small program counts the steps. No model is inside', { on: 1, wait: '@ran' });
    s += w.card(85, 536, 1099, ['Server programs do this for you, for example vLLM', 'Do not write this part yourself'], { on: 4, now: ['4@programs', '4@write'], wait: '@programs' }, NAVY);
    return { s: s, dy: 0 };
  };
})();
