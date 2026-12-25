/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.fe, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, tok = k.tok, small = k.small, M = t.M, badf = t.badf;
  var RUNS = 'Real runs on our computer (qwen3.5:4b)';

  // step 1: the bill, and one right answer in a hundred
  S[1] = function () {
    var s = '', X = 316, C = 720, row = function (i, a, b, o) { return part(k.hi(X + 12, 198 + i * 46, 316) + text(X + 30, 206 + i * 46, a) + text(X + 310, 206 + i * 46, b, { a: 'end', s: 'font-weight:650' }), KP(o)); };
    s += k.person('Jack', 176, 540, 1.24, { on: 1, now: ['1@jack', '5@jack'], wait: 0 }, { pose: 'phone' }) + t.club({ x: 184, y: 254, f: 1.15 }, { on: 1, now: ['1@club'], wait: '@bill' }) + part(label(184, 338, 'Club house'), { on: 1, now: ['1@club'], wait: '@club' });
    s += part(k.paper(X, 110, 340, 306, 'Electricity bill', '#5E9698'), KP({ on: 1, wait: '@electricity' })) + row(0, 'Balance', '1,240', { on: 2, now: ['2@balance'], wait: '@balance' }) + row(1, '5th: paid', '30', { on: 3, now: ['3@little'], wait: '@paid' }) + row(2, '20th: due date', '', { on: 3, now: ['3@due'], wait: '@due' }) + row(3, '22nd: paid', '450', { on: 3, now: ['3@large'], wait: '@large' }) + row(4, 'Late fee', '30', { on: 4, now: ['4@late'], wait: '@late' });
    var m = k.msg(0, 178, ['How much do I still owe?', 'Give me only the number.'], { right: C + 456 });
    s += part(k.win(C, 110, 470, 230, 'Chat app', 'chat'), KP({ on: 5, wait: '@asks' })) + part(t.hl(m.x - 6, 172, m.w + 12, m.h + 12) + m.s, KP({ on: 5, now: ['5@much'], wait: '@much' }));
    s += part(label(0, 298, 'Right answer: 790', null, { left: C + 16 }), { on: 6, now: ['6@seven'], wait: '@right' });
    s += k.cells(629, 456, 100, 20, function (i) { return i === 47 ? 'ok' : 'bad'; }, { on: 7, wait: '@hundred', step: 14 }, 26, 29.4) + part(label(0, 618, '1 of 100 is right', null, { right: 1200 }), { on: 7, now: ['7@one#2'], wait: '@one#2' }) + part(small(616, 625, RUNS), KP({ on: 7, wait: '@hundred' }));
    return { s: s };
  };

  // step 2: the same model writes steps
  S[2] = function () {
    var s = '', X = 300, y = function (i) { return 264 + i * 56; }, ln = function (i, h, o) { return part(k.hi(X + 20, y(i), 470) + h, KP(o)); }, m = k.msg(0, 176, ['Work through it step by step.'], { right: X + 496 });
    s += k.person('Jack', 176, 420, 1.24, { on: 1, wait: 0 }, { pose: 'phone' }) + part(k.win(X, 110, 510, 330, 'Chat app', 'chat'), KP({ on: 1, wait: 0 })) + part(t.hl(m.x - 6, 170, m.w + 12, m.h + 12) + m.s, KP({ on: 1, now: ['1@work'], wait: '@work' }));
    s += k.brain(1010, 210, .94, 'n2', { on: 1, now: ['2@model', '6@model'], wait: '@request' });
    s += ln(0, k.mono(X + 36, y(0) + 8, '1240 - 30 - 450 = 760'), { on: 2, now: ['2@balance'], wait: '@balance' }) + ln(1, text(X + 36, y(1) + 8, 'The late fee applies.') + k.mono(X + 288, y(1) + 8, '+ 30'), { on: 3, now: ['3@late'], wait: '@late' }) + ln(2, text(X + 36, y(2) + 8, 'Answer:') + k.mono(X + 134, y(2) + 8, '790'), { on: 4, now: ['4@answer'], wait: '@answer' }) + part(k.tick(X + 206, y(2)), KP({ on: 4, wait: '@seven' }));
    s += part(arrow('M896,210 H834', [822, 210], GREEN, { a: 180 }), KP({ on: 2, cls: 'draw keep', wait: '@writes' }));
    s += k.cells(118, 516, 20, 20, function (i) { return i < 16 ? 'ok' : 'bad'; }, { on: 5, wait: '@twenty', step: 45 }, 38, 46) + part(small(98, 580, RUNS), KP({ on: 5, wait: '@twenty' })) + part(label(0, 516, '16 of 20', null, { left: 1040 }), { on: 5, now: ['5@sixteen'], wait: '@sixteen' });
    s += part(label(1010, 372, 'Same model'), { on: 6, now: ['6@same'], wait: '@same' }) + part(label(1010, 424, 'Only new: the steps'), { on: 6, now: ['6@steps'], wait: '@steps' });
    return { s: s, go: { 2: function (mv) { k.pulse('n2', mv, [L(2, '@model', 0)]); } } };
  };

  // step 3: a time at once
  S[3] = function () {
    var s = '', h = { x: 306, y: 372, f: 1.14 }, a = t.at(h, 6, -10), b = t.at(h, -44, -34), c = t.at(h, -14, -50), H = { x: 950, y: 280, f: .98 }, q = function (u, v) { return t.at(H, u, v, 11); }, p1 = q(-116, 6), p2 = q(-92, -18), p3 = q(-132, -26);
    s += part(k.under(h.x, h.y, 104, 62, h.f) + k.draw('ClubRoom', h.x, h.y, h.f), { on: 1, now: [], wait: 0 }) + part(k.draw('Backpack', b[0], b[1], h.f) + k.draw('Backpack', c[0], c[1], h.f, { c: 'blue' }), KP({ on: 1, wait: '@trips' }));
    s += k.solid(k.draw('Figure', a[0], a[1], h.f, Object.assign({ pose: 'phone' }, k.CAST.Jack)), { on: 1, now: ['1@jack', '4@jack'], wait: 0 }, k.halo(a[0], a[1], 34, 15)) + part(label(152, 494, 'Jack', [a[0], a[1] + 6]), { on: 1, now: ['1@jack', '4@jack'], wait: 0 });
    s += t.harbour(H, 'f3', { on: 2, wait: '@island' }, ['2@ferry'], { wait: '@ferry' }) + part(label(950, 442, 'The ferry leaves at 10:00'), { on: 2, now: ['2@ten', '5@later'], wait: '@ten' });
    s += k.person('', 650, 560, 1.14, { on: 3, now: ['3@father'], wait: '@father' }, Object.assign({ pose: 'phone', flip: 1, tag: 'A father' }, t.DAD)) + t.say(646, 404, 'When do we meet?', 650, { on: 3, off: 6, now: ['3@when'], wait: '@when' });
    s += t.say(a[0], 236, 'At half past eight.', a[0], { on: 4, now: ['4@half'], wait: '@half' }) + part(k.halo(900, 556, 74, 74) + k.draw('WallClock', 900, 556, .98, { h: 8, m: 30 }), { on: 4, now: ['4@half'], wait: '@half' }) + part(text(992, 550, '8:30', B) + text(992, 582, 'He says it at once'), KP({ on: 4, wait: '@eight' }));
    s += k.solid([[p3, t.KID], [p1, { top: '#5E9698', topD: '#47787B', hair: '#4A3325' }], [p2, { top: '#8DA3C4', topD: '#6E86AB', hair: '#33302F', skin: '#8F6750', skinD: '#7C5743', bag: '#8E9F66' }]].map(function (z) { return k.draw('Pupil', z[0][0], z[0][1], .5, z[1]); }).join(''), { on: 6, now: ['6@group'], wait: '@group' }, k.halo(p1[0], p1[1], 60, 30)) + part(k.cross(950 + 240, 330), KP({ on: 6, wait: '@misses' }));
    return { s: s, go: { 0: function () { k.fly('f3', false, [[0, [0, 0], 1]]); }, 5: function () { k.fly('f3', false, [[0, [0, 0], 1]]); }, 6: function (mv) { var w = L(6, '@misses') - 500; k.fly('f3', mv, [[0, [0, 0], 1], [Math.max(100, w), [0, 0], 1, 'ease-in-out'], [Math.max(100, w) + 1500, [70 * H.f, 35 * H.f], 1]]); } } };
  };

  // step 4: with a pencil, from the end to the start
  S[4] = function () {
    var s = '', X = 440, Y = 104, W = 370, T = 870, c = { x: 214, y: 540, f: 1 }, st = { x: 620, y: 526, f: .68 }, h = { x: 1032, y: 516, f: .6 };
    s += t.table(236, 262, 1.5, { on: 1, now: ['1@jack'], wait: 0 }) + part(label(236, 370, 'Jack'), { on: 1, now: ['1@jack'], wait: 0 }) + t.sheet(X, Y, W, 262, { on: 1, wait: '@sheet' });
    s += t.harbour(h, 'f4', { on: 2, wait: '@ferry' }, ['2@ferry']) + t.line(X, Y, W, 0, { on: 2, now: ['2@ten'], wait: '@ten' }) + t.line(X, Y, W, 1, { on: 2, now: ['2@half'], wait: '@half' }) + part(label(h.x, 626, 'Harbour 9:30'), { on: 2, now: ['2@half'], wait: '@half' });
    s += t.stop(st, { on: 3, now: ['3@train'], wait: '@train' }) + part(arrow('M750,526 H870', [882, 526], NAVY), KP({ on: 3, cls: 'draw keep', wait: '@fifty' })) + part(text(818, 508, '50 min', { a: 'middle' }), KP({ on: 3, wait: '@fifty' }));
    s += part(k.paper(T, Y, 320, 170, 'Trains on Sunday', '#8DA3C4'), KP({ on: 3, wait: '@sunday' })) + ['8:10', '9:10'].map(function (v, i) { return part(k.hi(T + 12, Y + 92 + i * 44, 296, !!i) + text(T + 30, Y + 100 + i * 44, v, B) + text(T + 106, Y + 100 + i * 44, 'arrives ' + ['9:00', '10:00'][i]), KP({ on: 3, now: [i ? '4@late' : '4@eight'], wait: L(3, '@ten') + i * 300 })); }).join('');
    s += part(k.xmark(T + 290, Y + 136), KP({ on: 4, wait: '@late' })) + part(k.tick(T + 288, Y + 92), KP({ on: 4, wait: '@need' })) + t.line(X, Y, W, 2, { on: 4, now: ['4@eight'], wait: '@eight' }) + part(label(st.x, 626, 'Station 8:10'), { on: 4, now: ['4@eight'], wait: '@eight' });
    s += part(arrow('M342,526 H476', [488, 526], NAVY), KP({ on: 5, cls: 'draw keep', wait: '@walk' })) + part(text(414, 508, '15 min', { a: 'middle' }), KP({ on: 5, wait: '@fifteen' })) + t.club(c, { on: 5, now: ['5@walk', '6@meet'], wait: '@walk' });
    s += t.line(X, Y, W, 3, { on: 6, now: ['6@five'], wait: '@five' }) + part(label(c.x, 626, 'Club house 7:55'), { on: 6, now: ['6@five'], wait: '@five' }) + part(text(T + 4, 330, '8:30', { s: badf }) + '<path d="M' + (T) + ',322 h58" stroke="' + BAD + '" stroke-width="2.4"/>' + text(T + 76, 330, 'was too late'), KP({ on: 6, wait: '@not' }));
    return { s: s };
  };

  // step 5: each line is the start of the next one
  S[5] = function () {
    var s = '', X = 380, Y = 110, W = 430, G = 104, y = function (i) { return Y + t.SH + 8 + i * G; }, i, ob = [['Ferry', 0, 26, .74], ['Harbour', 0, 6, .29], ['TrainStop', 0, 6, .36], ['ClubHouse', 0, 16, .62]];
    var row = function (i, now) { var r = t.PLAN[i]; return part(k.hi(X + 14, y(i), W - 28) + text(X + 66, y(i) + 9, r[0], { s: 'font-size:27px' }) + text(X + W - 32, y(i) + 9, r[1], { a: 'end', s: 'font-size:27px;font-weight:650' }), KP({ on: 1, now: now, wait: 0 })); };
    s += k.person('Jack', 190, 570, 1.3, { on: 1, now: ['1@jack'], wait: 0 }, { pose: 'carry', slip: 1 }) + part(k.paper(X, Y, W, 482, 'The way back', t.SAGE), KP({ on: 1, wait: 0 })) + row(0, []) + row(1, []) + row(2, ['5@trains']) + row(3, []);
    for (i = 0; i < 3; i++) s += t.hook(X + 36, y(i) + 10, G - 10, NAVY, { on: 2, wait: L(2, '@start') + i * 420 });
    s += part(k.cloud(206, 226, 230, 190, 200, 440) + text(206, 194, 'Ferry', { a: 'middle' }) + text(206, 232, 'Train', { a: 'middle' }) + text(206, 270, 'Walk', { a: 'middle' }), KP({ on: 3, wait: '@ferry' })) + part(k.cross(306, 146), KP({ on: 3, wait: '@same' }));
    s += ob.map(function (o, i) { return part(k.halo(900, y(i) + 10, 72, 34) + k.draw(o[0], 900, y(i) + (i === 0 ? 8 : 2), o[3]), { on: 4, now: i === 2 ? ['5@trains'] : [], wait: L(4, '@each') + i * 320 }); }).join('');
    s += part(label(0, y(2), 'Few on a Sunday', null, { right: 1200 }), { on: 5, now: ['5@few'], wait: '@few' });
    return { s: s };
  };

  // step 6: the steps are the paper of the model
  S[6] = function () {
    var s = '', X = 96, Y = 250, W = 370, R = 640, RW = 550, y = function (i) { return Y + t.SH + i * 60; }, i, Tk = k.words(760, 152, ['1240', '-', '30', '-', '450', '='], { pad: 26, gap: 12 });
    var ln = function (i, h, o) { return part(k.hi(R + 14, y(i), RW - 28) + h, KP(o)); };
    s += t.sheet(X, Y, W, 316, { on: 1, wait: 0 }, 'The sheet of Jack') + t.all(X, Y, W, { on: 1, wait: 0 }, 60) + k.brain(R + 28, 146, .52, 'n6', { on: 1, now: ['1@model', '5@model'], wait: '@model' }) + part(arrow('M716,152 H734', [746, 152], NAVY), KP({ on: 2, cls: 'draw keep', wait: '@writes' }));
    s += Tk.map(function (w, i) { return part(w.s + '<rect x="' + (w.cx - 13) + '" y="184" width="26" height="9" rx="4.5" fill="#8DA3C4"/>', KP({ on: 2, off: 3, wait: L(2, '@small') + i * 170 })); }).join('') + part(small(760, 222, 'The same small work for each token'), KP({ on: 2, off: 3, wait: '@same' }));
    s += part(label(0, 152, '790', null, { left: 780 }), { on: 3, now: ['3@first'], wait: '@first' }) + part(text(878, 142, 'One token must hold', { s: '' }) + text(878, 172, 'the full result'), KP({ on: 3, wait: '@full' }));
    s += part(k.paper(R, Y, RW, 316, 'The reply with steps', '#8793AC'), KP({ on: 4, wait: 0 })) + ln(0, k.mono(R + 66, y(0) + 8, '1240 - 30 - 450 = 760'), { on: 4, now: ['4@one'], wait: '@writes' }) + t.hook(R + 36, y(0) + 6, 54, NAVY, { on: 4, wait: '@reads' }) + ln(1, text(R + 66, y(1) + 8, 'The late fee applies.'), { on: 4, wait: '@again' });
    s += t.hook(R + 36, y(1) + 6, 54, NAVY, { on: 5, wait: 0 }) + ln(2, k.mono(R + 66, y(2) + 8, '760 + 30 = 790'), { on: 5, wait: 0 }) + part(arrow('M484,' + (Y + 158) + ' H608', [620, Y + 158], NAVY), KP({ on: 5, cls: 'draw keep', wait: '@paper' })) + t.hook(R + 36, y(2) + 6, 54, NAVY, { on: 5, wait: '@paper' }) + ln(3, text(R + 66, y(3) + 8, 'Answer: 790', B), { on: 5, wait: '@paper' });
    for (i = 0; i < 3; i++) s += t.hook(X + 34, y(i) + 6, 54, NAVY, { on: 1, wait: L(1, '@same') + i * 200 });
    s += part(label(R + RW / 2, 606, 'Chain of thought'), { on: 6, now: ['6@chain'], wait: '@chain' });
    return { s: s, go: { 2: function (mv) { k.pulse('n6', mv, [L(2, '@writes', 0)]); } } };
  };

  // step 7: the answer first, or last
  S[7] = function () {
    var s = '', G = [470, 858], W = 330, y = function (i) { return 206 + i * 52; };
    var rep = function (g, title, list, c, o) { return part(k.paper(G[g], 110, W, 250, title, c), KP(o)) + list.map(function (r, i) { var a = r === 'Answer'; return part(k.hi(G[g] + 14, y(i), W - 28) + text(G[g] + 32, y(i) + 8, r, a ? B : {}) + t.grey(G[g] + 130, y(i), a ? 70 : [150, 120, 160][i], a ? '#8DA3C4' : 0), KP({ on: o.on, now: a ? [g ? '4@answer' : '1@order', '6@end'] : [], wait: (typeof o.wait === 'string' ? L(o.on, o.wait) : 0) + 250 + i * 260 })); }).join(''); };
    s += k.person('Jack', 160, 330, 1.2, { on: 1, now: ['2@jack'], wait: 0 }, { pose: 'phone' }) + rep(0, 'Steps first', ['Step 1', 'Step 2', 'Answer'], GREEN, { on: 1, wait: 0 }) + part(label(0, 398, '16 of 20', null, { left: G[0] }), { on: 1, now: ['1@important'], wait: '@order' }) + k.cells(G[0] + 16, 452, 20, 10, function (i) { return i < 16 ? 'ok' : 'bad'; }, { on: 1, wait: '@important', step: 30 }, 28, 33);
    s += t.say(200, 156, 'At half past eight.', 166, { on: 2, now: ['2@half'], wait: '@half' }) + part(k.page(300, 294, 1.3) + text(300, 366, 'Too late', { a: 'middle', s: badf }), KP({ on: 2, wait: '@paper' }));
    s += k.person('', 160, 568, 1.2, { on: 3, now: ['3@father'], wait: '@father' }, Object.assign({ pose: 'phone', tag: 'A father' }, t.DAD)) + part(text(214, 520, '8:30', B) + k.cross(290, 512), KP({ on: 3, wait: '@wrong' }));
    s += rep(1, 'Answer first', ['Answer', 'Step 1', 'Step 2'], BAD, { on: 4, wait: '@answer' });
    s += k.cells(G[1] + 16, 452, 10, 10, function (i) { return i < 3 ? 'ok' : 'bad'; }, { on: 5, wait: '@ten', step: 60 }, 28, 33) + part(label(0, 398, '3 of 10', null, { left: G[1] }), { on: 5, now: ['5@three'], wait: '@three' }) + part(small(G[0], 534, RUNS), KP({ on: 1, wait: '@important' }));
    s += part(arrow('M829,136 V336', [829, 348], NAVY, { a: 90 }), KP({ on: 6, cls: 'draw keep', wait: '@start' })) + part(label(0, 592, 'A later step cannot repair it', null, { left: G[0] + 200 }), { on: 6, now: ['6@repair'], wait: '@later' });
    return { s: s };
  };
})();
