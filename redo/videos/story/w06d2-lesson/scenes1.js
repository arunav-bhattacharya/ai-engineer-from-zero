/* Steps 1 to 3 and 5 to 8 (step 4 is in scenes3.js) */
(function () {
  var k = KIT, S = k.S, t = k.r2, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = t.KP, N = t.N, IO = 'ease-in-out', slot = t.slot, R = t.ORDER.indexOf('R11');

  // step 1: a vague answer
  S[1] = function () {
    var s = '', X = 226, C = 640, W = 440, E = C + W - 14, m;
    s += part(k.halo(140, 420, 40, 19) + k.draw('Figure', 140, 420, 1.22, Object.assign({ pose: 'phone' }, k.CAST.Emma)) + label(140, 462, 'Emma'), { on: 1, now: ['1@emma', '4@emma'] });
    s += part(k.win(X, 106, 370, 210, 'Bill app', 'data', '#F6EBE7') + text(X + 22, 190, 'Electricity', B), KP({ on: 1, wait: '@app' }));
    s += part(k.hi(X + 12, 219, 346) + text(X + 22, 227, 'You agreed to') + text(X + 348, 227, '$40.00', { a: 'end', s: t.bold }), KP({ on: 2, now: ['2@agreed'], wait: '@agreed' })) + part(k.hi(X + 12, 255, 346) + text(X + 22, 263, 'The app tried') + text(X + 348, 263, '$60.00', { a: 'end', s: t.bold }), KP({ on: 2, now: ['2@tried'], wait: '@tried' })) + part(text(X + 22, 300, 'Sent back by the bank', { s: 'font-weight:650;fill:' + BAD }), KP({ on: 3, wait: '@sent' }));
    s += part(k.win(C, 106, W, 400, 'Support bot') + k.input(C + 16, 444, W - 32), KP({ on: 4, wait: '@support' })) + part(k.msg(0, 172, ['I agreed to 40 dollars, but', 'you tried to take 60.'], { right: E }).s, KP({ on: 4, wait: '@what' }));
    m = k.msg(C + 14, 268, ['This error does not match any', 'of your available help texts.', 'Please contact our support', 'team for assistance.']); s += part('<rect class="hl" x="' + (C + 6) + '" y="260" width="' + (m.w + 16) + '" height="' + (m.h + 16) + '" rx="14"/>' + m.s, KP({ on: 5, now: ['5@match'], wait: '@bot' }));
    s += part(k.paper(X, 334, 370, 188, 'Help pages', '#93AB90'), KP({ on: 6, wait: '@pages' })) + part(k.hi(X + 14, 420, 342) + text(X + 26, 428, 'Payment does not match', B) + text(X + 26, 464, 'The amount or the date is not') + text(X + 26, 496, 'the one that you approved.'), KP({ on: 6, now: ['6@exactly'], wait: '@text' }));
    s += N(5).map(function (i) { return part(k.cross(C + 24 + i * 42, 558), KP({ on: 7, wait: L(7, '@five', 0) + i * 260 })); }).join('') + part(label(0, 558, 'Five tries, no right reason', null, { left: C + 222 }), { on: 7, now: ['7@reason'], wait: '@reason' });
    s += part(t.small(96, 622, 'Real answers of a small model on our computer (qwen3.5:4b)'), KP({ on: 7, wait: '@model' }));
    return { s: s };
  };

  // step 2: place six
  S[2] = function () {
    var s = '', Y = 166, Z = 340, go = {};
    s += N(20).map(function (i) { return part('<g id="b2' + i + '">' + t.chip(0, 0, t.CODES[i], 0) + '</g>', KP({ on: 1, wait: L(1, '@twenty', 0) + i * 45 })); }).join('') + part(text(96, 238, 'Twenty help texts, one for each reason of the bank', B), KP({ on: 1, off: '3@right', wait: '@each' }));
    s += t.places(284, { on: 2, wait: '@order' }) + t.cut(262, 396, { on: 2, wait: '@first' }) + part('<rect x="' + (slot(0) - 32) + '" y="296" width="' + (54.6 * 3 + 64) + '" height="88" rx="10" fill="#EEF2F9"/>', KP({ on: 2, wait: '@first' }));
    s += part(arrow('M' + slot(1.5) + ',398 V432', [slot(1.5), 444], NAVY, { a: 90 }), KP({ on: 2, cls: 'draw keep', wait: '@reads' })) + t.model(slot(1.5), 508, .7, 'n22', { on: 2, now: ['2@model', '5@model', '6@model'], wait: '@model' }, 0);
    s += N(20).map(function (i) { return part('<g id="c2' + i + '">' + t.chip(0, 0, t.ORDER[i], 0) + '</g>', KP({ on: 2, off: i === R ? '3@right' : undefined, wait: 0 })); }).join('');
    s += part(t.chip(slot(R), Z, 'R11', 1), KP({ on: 3, wait: '@right' })) + part(label(0, 420, 'The right text: place 6', null, { left: slot(R) - 26 }), { on: 3, now: ['3@six'], wait: '@six' });
    s += part(k.paper(slot(R) - 26, 450, 430, 142, 'R11: Payment does not match', '#93AB90') + text(slot(R) - 4, 536, 'The amount or the date is not the') + text(slot(R) - 4, 568, 'one that you approved.'), KP({ on: 4, wait: '@says' }));
    s += part(label(0, 500, 'The model never saw it', null, { left: 880 }), { on: 5, now: ['5@never'], wait: '@never' }) + part(label(0, 552, 'Place 6 = not found', null, { left: 880 }), { on: 6, now: ['6@same'], wait: '@same' });
    s += part(t.small(96, 634, 'Real run on our computer with 20 short texts that we wrote'), KP({ on: 3, wait: '@place' }));
    go[1] = function (mv) { N(20).forEach(function (i) { k.fly('b2' + i, false, [[0, [slot(i), Y], 1]]); }); N(20).forEach(function (i) { k.fly('c2' + i, false, [[0, [slot(i), Y], 0]]); }); };
    go[2] = function (mv) {
      var T = L(2, '@puts', 0);
      N(20).forEach(function (i) { k.fly('b2' + i, mv, [[0, [slot(i), Y], 1], [T, [slot(i), Y], 1], [T + 60, [slot(i), Y], .22]]); });
      t.ORDER.forEach(function (q, i) { var a = [slot(t.CODES.indexOf(q)), Y]; k.fly('c2' + i, mv, [[0, a, 0], [T, a, 0], [T + 60, a, 1, IO], [T + 1100 + i * 20, [slot(i), Z], 1]]); });
      k.pulse('n22', mv, [L(2, '@reads', 0)]);
    };
    [3, 4, 5, 6].forEach(function (b) { go[b] = function () { N(20).forEach(function (i) { k.fly('b2' + i, false, [[0, [slot(i), Y], .22]]); k.fly('c2' + i, false, [[0, [slot(i), Z], 1]]); }); }; });
    return { s: s, go: go };
  };

  // step 3: why the order is rough
  S[3] = function () {
    var s = '', y = [208, 462], sheet = function (x, yy, w, h) { return '<rect class="sheet pile" x="' + x + '" y="' + yy + '" width="' + w + '" height="' + h + '" rx="10"/>'; }, nx = 700;
    s += part(text(96, 128, 'Ready before the question', B), KP({ on: 1, wait: '@ready' })) + part(sheet(112, y[0] - 38, 364, 104) + sheet(104, y[0] - 46, 364, 104) + sheet(96, y[0] - 54, 364, 104) + text(118, y[0] - 18, 'Payment does not match', B) + text(118, y[0] + 14, 'The amount or the date is not') + text(118, y[0] + 42, 'the one that you approved.'), KP({ on: 0, now: ['5@text'] }));
    s += part(arrow('M486,' + y[0] + ' H508', [520, y[0]], NAVY), KP({ on: 2, cls: 'draw keep', wait: '@turned' })) + t.model(584, y[0], .62, 'n3a', { on: 2, now: ['2@model'], wait: '@model' }, 0) + part(arrow('M650,' + y[0] + ' H680', [692, y[0]], NAVY), KP({ on: 2, cls: 'draw keep', wait: '@into' })) + part(t.nums(nx, y[0], ['0.071', '0.039', '−0.141']), KP({ on: 2, now: ['4@lists'], wait: '@list' }));
    s += part(label(0, 306, 'Nobody knew the question', null, { left: 96 }), { on: 3, now: ['3@nobody'], wait: '@nobody' });
    s += part('<path d="M96,346 H990" stroke="#B9C5DA" stroke-width="2" stroke-dasharray="8 7"/>', KP({ on: 4, wait: 0 })) + part(text(96, 390, 'Now', B), KP({ on: 4, wait: '@now' })) + part(k.msg(96, y[1] - 38, ['I agreed to 40 dollars, but', 'you tried to take 60.'], { fill: '#DCE5F4' }).s, KP({ on: 4, now: ['5@question'], wait: '@question' }));
    s += part(arrow('M430,' + y[1] + ' H508', [520, y[1]], NAVY), KP({ on: 4, cls: 'draw keep', wait: '@becomes' })) + t.model(584, y[1], .62, 'n3b', { on: 4, now: [], wait: '@becomes' }, 0) + part(arrow('M650,' + y[1] + ' H680', [692, y[1]], NAVY), KP({ on: 4, cls: 'draw keep', wait: '@list' })) + part(t.nums(nx, y[1], ['0.066', '0.068', '−0.173'], '#DCE5F4'), KP({ on: 4, now: ['4@lists'], wait: '@numbers' }));
    s += part(arrow('M982,' + y[0] + ' H1090 V293', [1090, 305], NAVY, { a: 90 }) + arrow('M982,' + y[1] + ' H1090 V381', [1090, 369], NAVY, { a: -90 }), KP({ on: 4, cls: 'draw keep', wait: '@compares' })) + part(label(1090, 337, 'Compare'), { on: 4, now: ['4@compares'], wait: '@compares' });
    s += part(label(0, 552, 'No part reads them together', null, { left: 96 }), { on: 5, now: ['5@together'], wait: '@together' }) + part(label(0, 552, 'So the order is rough', null, { left: 700 }), { on: 6, now: ['6@rough'], wait: '@rough' });
    s += part(t.small(96, 622, 'Real numbers of nomic-embed-text. The same search also counts equal words, and it merges both orders.'), KP({ on: 4, wait: '@numbers' }));
    return { s: s, go: { 2: function (mv) { k.pulse('n3a', mv, [L(2, '@turned', 0)]); }, 4: function (mv) { k.pulse('n3b', mv, [L(4, '@becomes', 0)]); } } };
  };

  // step 5: two hundred CVs
  S[5] = function () {
    var s = '', X = 650, p = t.at(-20, 26), z = 5;
    s += t.room({ on: 1, wait: 0 }) + t.table({ on: 1, wait: 0 }) + t.stand(-20, 26, { on: 1, now: ['1@emma', '2@she', '6@emma'] }) + t.tag('Emma', [p[0], p[1] + 2], 262, { on: 1, now: ['1@emma'], wait: '@emma' });
    s += t.tag('Her second café', t.at(70, 40), 376, { on: 2, now: ['2@second'], wait: '@second' });
    s += t.job(X, 106, 310, { on: 2, wait: '@needs' }) + part(['Early shift', 'Many guests', 'Good coffee'].map(function (q, i) { return '<circle cx="' + (X + 32) + '" cy="' + (194 + i * 34 - 8) + '" r="4.5" fill="#6B87B5"/>' + text(X + 50, 194 + i * 34, q); }).join(''), KP({ on: 2, wait: '@waiters' }));
    s += t.pile(200, .14, { on: 3, wait: '@hundred' }) + part(label(0, 612, '200 CVs', [t.t0[0], t.t0[1] - 30 * t.F], { left: 130, from: [180, 592] }), { on: 3, now: ['3@hundred'], wait: '@hundred' });
    s += part(k.halo(1070, 282, 74, 14) + k.draw('Cv', 1070, 196, 1, { s: 2.1, who: t.who(5) }), { on: 3, now: ['3@page', '4@page'], wait: '@page' }) + part(label(1070, 318, 'Written before'), { on: 4, now: ['4@before'], wait: '@before' });
    s += part(text(X, 398, 'One talk', B) + t.bar(X, 424, z, t.W, 26) + text(X + 18, 432, 'half an hour'), KP({ on: 5, wait: '@talk' })) + part(text(X, 484, '200 talks', B) + t.bar(X, 510, 520, t.W, 26), KP({ on: 6, wait: '@talks' })) + part(label(0, 556, '100 hours', null, { left: X }), { on: 6, now: ['6@hours'], wait: '@hours' });
    return { s: s };
  };

  // step 6: the quick look
  var grid = function (i) { return [674 + (i % 10) * 55, 310 + Math.floor(i / 10) * 96]; };
  S[6] = function () {
    var s = '', X = 646, a = t.t0, top = [a[0], a[1] - 48 * t.F], go = {};
    s += t.room({ on: 0 }) + t.emma({ on: 0, now: ['1@she', '3@she'] }) + t.pile(200, .14, { on: 0, off: '3@keeps' }) + t.pile(180, .14, { on: 3, wait: '@keeps' }) + t.tag('Emma', [t.e0[0] + 6, t.e0[1] + 4], 130, { on: 0, now: ['1@she'] }) + part(label(0, 612, '200 CVs', [t.t0[0] + 8, t.t0[1] - 30 * t.F], { left: 246, from: [306, 592] }), { on: 0, off: 3, now: [] });
    s += part(label(0, 130, '10 seconds for each CV', null, { left: X }), { on: 1, now: ['1@ten'], wait: '@ten' }) + part(label(0, 182, '200 CVs: 33 minutes', null, { left: X }), { on: 2, now: ['2@half'], wait: '@half' });
    s += part(N(20).map(function (i) { return '<text x="' + grid(i)[0] + '" y="' + (grid(i)[1] - 39) + '" text-anchor="middle" class="k" style="font-size:20px">' + (i + 1) + '</text>'; }).join(''), KP({ on: 3, wait: '@order' })) + N(20).map(function (i) { return part('<g id="v5' + i + '">' + t.cv(0, 0, i, .72) + '</g>', KP({ on: 3, wait: 0 })); }).join('');
    s += part('<rect x="' + (grid(0)[0] - 26) + '" y="279" width="218" height="64" rx="9" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>', KP({ on: 4, wait: '@first' })) + part(label(0, 182, 'Work in a café', null, { left: X + 270 }), { on: 4, now: ['4@worked'], wait: '@worked' });
    s += part('<rect x="' + (grid(5)[0] - 25) + '" y="279" width="50" height="64" rx="8" fill="none" stroke="' + GREEN + '" stroke-width="2.6"/>', KP({ on: 5, wait: '@six' }));
    s += part(k.halo(720, 598, 58, 12) + k.draw('Cv', 720, 530, 1, { s: 1.7, who: t.who(5) }), { on: 5, now: ['5@man'], wait: '@man' }) + part(label(0, 490, 'Place 6', null, { left: 800 }), { on: 5, now: ['5@six'], wait: '@six' }) + part(label(0, 542, 'Kiosk in a train station', null, { left: 800 }), { on: 5, now: ['5@kiosk'], wait: '@kiosk' }) + part(label(0, 594, 'A rough order', null, { left: 800 }), { on: 6, now: ['6@rough'], wait: '@rough' });
    go[3] = function (mv) { N(20).forEach(function (i) { var T = L(3, '@twenty', 0) + i * 90; k.fly('v5' + i, mv, [[0, top, 0], [T, top, 0], [T + 60, top, 1, IO], [T + 700, grid(i), 1]]); }); };
    [4, 5, 6].forEach(function (b) { go[b] = function () { N(20).forEach(function (i) { k.fly('v5' + i, false, [[0, grid(i), 1]]); }); }; });
    return { s: s, go: go };
  };

  // step 7: the talk
  S[7] = function () {
    var s = '', X = 650, rows = ['Early shift', 'Many guests', 'Good coffee'], y = function (i) { return 186 + i * 40; };
    s += t.room({ on: 0 }) + t.emma({ on: 0, now: ['1@emma', '3@she'] }) + t.man({ on: 1, now: ['1@people', '4@man'], wait: '@people' }) + t.tag('Emma', [t.e0[0] + 6, t.e0[1] + 4], 130, { on: 0, now: ['1@emma'] }) + t.tag('The man from the kiosk', [t.m0[0], t.m0[1] + 4], 256, { on: 4, now: ['4@man'], wait: '@man' });
    s += t.pile(1, 1, { on: 2, wait: '@sheet' }) + t.job(X, 106, 320, { on: 2, wait: '@sheet' }) + rows.map(function (q, i) { return part(k.hi(X + 14, y(i), 292) + '<circle cx="' + (X + 34) + '" cy="' + y(i) + '" r="4.5" fill="#6B87B5"/>' + text(X + 52, y(i) + 8.2, q), KP({ on: 2, now: ['2' + ['@early', '@many', '@good'][i]].concat(i < 2 ? ['4' + ['@eight', '@served'][i]] : []), wait: ['@early', '@many', '@good'][i] })); }).join('');
    s += part(label(0, 126, 'The same job', null, { left: 990 }), { on: 3, now: ['3@each'], wait: '@each' }) + part(label(0, 174, 'for each person', null, { left: 990 }), { on: 3, now: ['3@each'], wait: '@each' });
    s += part(text(X, 346, 'He says:', B), KP({ on: 4, wait: '@man' })) + part(k.msg(X, 362, ['I served 200 people each day,', 'before 8 o’clock.'], { fill: '#EAF1E8' }).s, KP({ on: 4, wait: '@served' })) + part(k.tick(X + 288, y(1)), KP({ on: 4, wait: '@hundred' })) + part(k.tick(X + 288, y(0)), KP({ on: 4, wait: '@before' }));
    s += part(k.halo(710, 602, 50, 10) + k.draw('Cv', 710, 540, 1, { s: 1.5, who: t.who(5) }), { on: 5, now: ['5@cv'], wait: '@cv' }) + part(label(0, 514, 'Kiosk in a train station', null, { left: 780 }), { on: 5, now: ['5@cv'], wait: '@cv' }) + part(label(0, 566, 'Nothing about the guests', null, { left: 780 }), { on: 5, now: ['5@say'], wait: '@say' });
    s += part('<path d="M982,226 H1026 V398 H1014" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>', KP({ on: 6, cls: 'draw keep', wait: '@brings' })) + part(label(0, 312, 'Together', null, { left: 1042 }), { on: 6, now: ['6@together'], wait: '@together' });
    return { s: s };
  };

  // step 8: a new order
  S[8] = function () {
    var s = '', Y = 172, Z = 386, O = t.sorted(t.TALK), D = '#8793AC', go = {}, low = [0, 3];
    s += part(text(96, 116, 'After the quick look', B), KP({ on: 0 })) + N(20).map(function (i) { return part('<rect x="' + (slot(i) - 22) + '" y="' + (Y - 28) + '" width="44" height="56" rx="6" fill="none" stroke="#C3CAD8" stroke-width="1.3" stroke-dasharray="4 4"/>', KP({ on: 0 })); }).join('');
    s += N(20).map(function (i) { return part(text(slot(i), Y + 58, t.TALK[i], { a: 'middle', s: i === 5 ? t.bold + ';fill:' + GREEN : '' }), KP({ on: i === 5 ? 2 : 1, wait: i === 5 ? '@nine' : L(1, '@points', 0) + i * 70 })); }).join('');
    s += part(label(0, 268, 'Example points, 0 to 10', null, { left: 96 }), { on: 1, off: '4@best', now: ['1@points'], wait: '@points' }) + part(text(96, 330, 'After the talks', B), KP({ on: 2, wait: '@moves+1000' }));
    s += N(20).map(function (i) { return part('<g id="v7' + i + '">' + t.cv(0, 0, i, .74, i === 5) + '</g>', KP({ on: 0 })); }).join('');
    s += part(label(0, 462, 'Only 2 points: down', null, { left: slot(O.indexOf(0)) - 40 }), { on: 3, now: ['3@down'], wait: '@down' }) + part(low.map(function (i) { var x = slot(O.indexOf(i)); return '<rect x="' + (x - 25) + '" y="' + (Z - 33) + '" width="50" height="66" rx="8" fill="none" stroke="' + BAD + '" stroke-width="2.2"/>'; }).join(''), KP({ on: 3, wait: '@down' }));
    s += t.cut(340, 430, { on: 4, wait: '@best' }) + part(N(4).map(function (i) { var w = O[i], q = t.who(w); return k.draw('Cook', 150 + i * 74, 590, 1.12, { apron: '#5B7195', top: '#F1EEE8', topD: '#C9CEDA', hair: q.hair, skin: q.skin, flip: 0 }); }).join(''), KP({ on: 4, wait: '@four' })) + part(label(0, 624, 'The best four get the jobs', null, { left: 96 }), { on: 4, now: ['4@jobs'], wait: '@jobs' });
    s += part(text(660, 540, '20 talks', B) + t.bar(780, 532, 28, t.G, 26) + text(820, 540, '10 hours', B), KP({ on: 5, wait: '@ten' })) + part(text(660, 590, '200 talks') + t.bar(780, 582, 280, '#C9D1DF', 26) + text(1072, 590, '100 hours'), KP({ on: 5, wait: '@hundred' }));
    [0, 1].forEach(function (b) { go[b] = function () { N(20).forEach(function (i) { k.fly('v7' + i, false, [[0, [slot(i), Y], 1]]); }); }; });
    go[2] = function (mv) { N(20).forEach(function (i) { var T = L(2, '@moves', 0); if (i !== 5) k.fly('v7' + i, false, [[0, [slot(i), Y], 1]]); else k.fly('v75', mv, [[0, [slot(5), Y], 1], [T, [slot(5), Y], 1, IO], [T + 1300, [slot(0), Z], 1]]); }); };
    go[3] = function (mv) { O.forEach(function (i, j) { var T = L(3, '@some', 0) + j * 60; if (i === 5) k.fly('v75', false, [[0, [slot(0), Z], 1]]); else k.fly('v7' + i, mv, [[0, [slot(i), Y], 1], [T, [slot(i), Y], 1, IO], [T + 1000, [slot(j), Z], 1]]); }); };
    [4, 5].forEach(function (b) { go[b] = function () { O.forEach(function (i, j) { k.fly('v7' + i, false, [[0, [slot(j), Z], 1]]); }); }; });
    return { s: s, go: go };
  };
})();
