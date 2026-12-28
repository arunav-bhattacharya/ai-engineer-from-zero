/* Steps 7 to 9, 12 and 13: two very small models, why no error appears, the space of a vector, the limit of the index */
(function () {
  var k = KIT, S = k.S, w = k.work, v = k.studio, d = k.d3, e = k.v5, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = e.B, FEE = e.FEE, CARD = e.CARD, GREY = e.GREY, OLD = '#4B7BD0', NEW = '#C0583F', z = { on: 0 };

  // step 7: the old model. First number: fee, second number: card
  S[7] = function () {
    var T = e.duo(), P = T.P, Q = T.Q, K = T.K, i2 = { on: 1, off: '2@fee', wait: '@two' }, f = { on: 2, wait: '@fee' }, c = { on: 2, wait: '@card' }, s = T.base([['3@page', '6@page', '8@right'], ['3@debit', '7@page']], ['4@question']);
    s += P.head(0, z, 'Pages: old model') + Q.head(0, z, 'Question: old model') + [P, Q].map(function (t) { return t.head(1, i2, 'Number 1') + t.head(2, { on: 1, off: '2@card', wait: '@two' }, 'Number 2') + t.head(1, f, 'Fee') + t.head(2, c, 'Card'); }).join('');
    s += T.model(112, 'Old model', OLD, 'Fee', 'Card', z, f, c, ['1@model']) + T.modelAsk(112, 0, { on: 1, off: '2@fee', wait: '@two' }) + T.modelAsk(112, 1, { on: 1, off: '2@card', wait: '@two' });
    s += [[P, 0, 1, '3@one'], [P, 0, 2, '3@zero'], [P, 1, 1, '3@zero#2'], [P, 1, 2, '3@one#2'], [Q, 0, 1, '4@one'], [Q, 0, 2, '4@zero']].map(function (q) { return q[0].ask(q[1], q[2], { on: 1, off: q[3], wait: '@numbers' }); }).join('');
    s += T.cell(P, 0, 1, 1, FEE, { on: 3, wait: '@one' }) + T.cell(P, 0, 2, 0, CARD, { on: 3, wait: '@zero' }) + T.cell(P, 1, 1, 0, FEE, { on: 3, wait: '@zero#2' }) + T.cell(P, 1, 2, 1, CARD, { on: 3, wait: '@one#2' }) + T.cell(Q, 0, 1, 1, FEE, { on: 4, wait: '@one' }) + T.cell(Q, 0, 2, 0, CARD, { on: 4, wait: '@zero' });
    s += part(n.chip(96, 488, 90, 1, NAVY, 48) + text(204, 497, '= about this topic', B), KP({ on: 2, off: 5, wait: '@about' })) + part(n.chip(456, 488, 90, 0, GREY, 48) + text(564, 497, '= not about it', B), KP({ on: 2, off: 5, wait: '@about+300' }));
    s += T.ptsHead({ on: 5, wait: '@score' }) + T.ask(0, { on: 5, off: '6@one#4', wait: '@score' }) + T.ask(1, { on: 5, off: '7@zero#5', wait: '@score' }) + K.rules(['5@multiply', '6@one', '7@one'], ['5@add', '6@score', '7@score'], 5, '@multiply', '@add');
    s += T.pair(0, 1, 6, '@one', '6@zero') + T.pair(0, 2, 6, '@zero', '6@score') + K.prod(0, 1, 1, 1, FEE, 6, '@one', '@one#3', 7) + K.prod(1, 0, 0, 0, CARD, 6, '@zero', '@zero#3', 7) + K.sum(1, 6, '@score', '@one#4', 7) + T.pts(0, 1, { on: 6, now: ['8@wins'], wait: '@one#4+300' });
    s += T.pair(1, 1, 7, '@one', '7@zero#3') + T.pair(1, 2, 7, '@zero#3', '7@score') + K.prod(0, 1, 0, 0, FEE, 7, '@one', '@zero#2') + K.prod(1, 0, 1, 0, CARD, 7, '@zero#3', '@zero#4') + K.sum(0, 7, '@score', '@zero#5') + T.pts(1, 0, { on: 7, wait: '@zero#5+300' });
    return { s: s + w.ltag('The right page wins', 96, 616, { on: 8, now: ['8@wins'], wait: '@right' }) };
  };

  // step 8: the new model. Only the question has its numbers
  S[8] = function () {
    var T = e.duo(), P = T.P, Q = T.Q, K = T.K, o = { on: 0, off: '3@question' }, q3 = { on: 3, wait: '@question' }, m = { on: 1, wait: '@new' }, s = T.base([['4@pages', '5@page'], ['4@pages', '6@page', '7@wrong']], ['3@question']);
    s += T.head(P, 'Pages: old model', 'Fee', 'Card', z) + T.head(Q, 'Question: old model', 'Fee', 'Card', o) + T.head(Q, 'Question: new model', 'Card', 'Fee', q3) + T.ptsHead(z);
    s += T.cell(P, 0, 1, 1, FEE, z) + T.cell(P, 0, 2, 0, CARD, z) + T.cell(P, 1, 1, 0, FEE, z) + T.cell(P, 1, 2, 1, CARD, z) + T.cell(Q, 0, 1, 1, FEE, o) + T.cell(Q, 0, 2, 0, CARD, o);
    s += Q.ask(0, 1, { on: 3, off: '3@zero', wait: '@question' }) + Q.ask(0, 2, { on: 3, off: '3@one', wait: '@question' }) + T.cell(Q, 0, 1, 0, CARD, { on: 3, wait: '@zero' }) + T.cell(Q, 0, 2, 1, FEE, { on: 3, wait: '@one' });
    s += T.model(112, 'Old model', OLD, 'Fee', 'Card', z, z, z, ['2@each', '4@old']) + T.model(304, 'New model', NEW, 'Card', 'Fee', m, { on: 1, wait: '@card' }, { on: 1, wait: '@fee' }, ['1@new', '2@own']) + T.modelAsk(304, 0, { on: 1, off: '1@card', wait: '@new' }) + T.modelAsk(304, 1, { on: 1, off: '1@fee', wait: '@new' });
    s += w.ltag('The same two topics', 96, 488, { on: 1, off: 4, now: ['1@topics'], wait: '@same' }) + w.ltag('Each model finds its own order', 96, 546, { on: 2, off: 4, now: ['2@own'], wait: '@own' });
    s += T.pts(0, 1, { on: 0, off: '3@now' }) + T.pts(1, 0, { on: 0, off: '3@now' }) + T.ask(0, { on: 3, off: '5@zero#5', wait: '@now' }) + T.ask(1, { on: 3, off: '6@one#4', wait: '@now' });
    s += w.ltag('The pages keep the old numbers', 96, 488, { on: 4, off: 5, now: ['4@still'], wait: '@still' }) + w.ltag('Which page wins now?', 96, 546, { on: 4, off: 5, now: ['4@which'], wait: '@which' });
    s += K.rules(['5@zero', '6@zero'], ['5@score', '6@score'], 5) + T.pair(0, 1, 5, '@zero', '5@one#2') + T.pair(0, 2, 5, '@one#2', '5@score') + K.prod(0, 0, 1, 0, GREY, 5, '@zero', '@zero#2', 6) + K.prod(1, 1, 0, 0, GREY, 5, '@one#2', '@zero#4', 6) + K.sum(0, 5, '@score', '@zero#5', 6) + T.pts(0, 0, { on: 5, wait: '@zero#5+300' });
    s += T.pair(1, 1, 6, '@zero', '6@one') + T.pair(1, 2, 6, '@one', '6@score') + K.prod(0, 0, 0, 0, GREY, 6, '@zero', '@zero#3') + K.prod(1, 1, 1, 1, GREY, 6, '@one', '@one#3') + K.sum(1, 6, '@score', '@one#4') + T.pts(1, 1, { on: 6, now: ['7@wins'], wait: '@one#4+300' });
    return { s: s + w.ltag('The wrong page wins', 96, 616, { on: 7, now: ['7@wins'], wait: '@wrong' }) };
  };

  // step 9: the count is the same, so the calculation runs. The cure: the pages go through the new model too
  S[9] = function () {
    var t = k.w6, T = e.duo(), P = T.P, Q = T.Q, o = { on: 0, off: '5@pages' }, p5 = { on: 5, wait: '@pages' }, s = T.base([['6@page'], ['4@best']], ['6@page']), cx = [872, 1112], cy = 547, R = 60;
    s += T.head(P, 'Pages: old model', 'Fee', 'Card', o) + T.head(P, 'Pages: new model', 'Card', 'Fee', p5) + T.head(Q, 'Question: new model', 'Card', 'Fee', z) + T.ptsHead(z);
    s += T.cell(P, 0, 1, 1, FEE, o) + T.cell(P, 0, 2, 0, CARD, o) + T.cell(P, 1, 1, 0, FEE, o) + T.cell(P, 1, 2, 1, CARD, o) + T.cell(Q, 0, 1, 0, CARD, z) + T.cell(Q, 0, 2, 1, FEE, z);
    s += [[0, 1, '6@zero'], [0, 2, '6@one'], [1, 1, '6@one'], [1, 2, '6@one']].map(function (q) { return P.ask(q[0], q[1], { on: 5, off: q[2], wait: '@pages' }); }).join('') + T.cell(P, 0, 1, 0, CARD, { on: 6, wait: '@zero' }) + T.cell(P, 0, 2, 1, FEE, { on: 6, wait: '@one' }) + T.cell(P, 1, 1, 1, CARD, { on: 6, wait: '@one' }) + T.cell(P, 1, 2, 0, FEE, { on: 6, wait: '@one' });
    s += T.model(112, 'Old model', OLD, 'Fee', 'Card', z, z, z, []) + T.model(304, 'New model', NEW, 'Card', 'Fee', z, z, z, ['5@new']);
    s += T.pts(0, 0, o) + T.pts(1, 1, { on: 0, off: '5@pages', now: ['4@best'] }) + T.ask(0, { on: 5, off: '6@wins', wait: '@pages' }) + T.ask(1, { on: 5, off: '6@wins', wait: '@pages' }) + T.pts(0, 1, { on: 6, now: ['6@wins'], wait: '@wins' }) + T.pts(1, 0, { on: 6, wait: '@wins' });
    // how many numbers each list has
    var cnt = function (i, a, c, on, at, off, now) { var y = 484 + i * 54; return part('<rect class="hl" x="350" y="' + (y - 26) + '" width="112" height="52" rx="12"/>' + n.chip(356, y, 100, a, c), KP({ on: on, off: off, wait: at, now: now || [] })); }, nm = function (on, at, off) { return ['Numbers of a page', 'Numbers of a question'].map(function (q, i) { return e.pt(q, 96, 492 + i * 54, { on: on, off: off, wait: at }); }).join(''); };
    s += nm(1, '@lists', 5) + cnt(0, 2, GREY, 1, '@lists', '2@seven', ['1@count']) + cnt(1, 2, GREY, 1, '@lists', '2@seven', ['1@count']) + cnt(0, '768', GREY, 2, '@seven', 5, ['2@numbers']) + cnt(1, '768', GREY, 2, '@seven', 5, ['2@numbers']);
    s += w.ltag('The same count', 490, 484, { on: 1, off: 5, now: ['1@same'], wait: '@same' }) + w.ltag('It sees no meaning', 490, 538, { on: 1, off: '2@database', now: ['1@cannot'], wait: '@cannot' }) + w.ltag('So: no error', 490, 538, { on: 2, off: 5, now: ['2@compare'], wait: '@database' }) + w.ltag('The best score is only noise', 96, 600, { on: 4, off: 5, now: ['4@noise'], wait: '@noise' });
    // two real models: every direction is another one
    s += ['Old', 'New'].map(function (q, i) { var o3 = { on: 3, wait: L(3, '@real', 0) + i * 300, now: ['3@directions'] }, A = [[24, 100, 205], [150, 262, 318]][i]; return part('<circle class="halo" cx="' + cx[i] + '" cy="' + cy + '" r="' + (R + 9) + '"/>' + text(cx[i] - R - 14, cy + 8, q, { a: 'end', s: e.bold }), KP(o3)) + t.plot(cx[i], cy, R, { on: 3, wait: o3.wait }) + [FEE, CARD, C.violet].map(function (c, j) { return t.vec(cx[i], cy, R, A[j], .95, c, { on: 3, wait: L(3, '@directions', 0) + i * 250 + j * 120 }); }).join(''); }).join('') + part([['Late fee', FEE, 772], ['Debit card', CARD, 892], ['AutoPay', C.violet, 1040]].map(function (q) { return '<circle class="own" cx="' + q[2] + '" cy="631" r="8" fill="' + q[1] + '"/>' + text(q[2] + 16, 639, q[0], { c: 'k' }); }).join(''), KP({ on: 3, wait: '@directions' }));
    s += w.ltag('The cure: one model for both', 96, 484, { on: 5, off: 7, now: ['5@give'], wait: '@give' }) + w.ltag('The right page wins again', 96, 538, { on: 6, off: 7, now: ['6@again'], wait: '@wins' }) + e.pt('Late fee page: 0 × 0 + 1 × 1 = 1', 96, 600, { on: 6, off: 7, wait: '@one' }) + e.pt('Debit card page: 0 × 1 + 1 × 0 = 0', 96, 636, { on: 6, off: 7, wait: '@one' });
    s += nm(7, '@vector') + cnt(0, '768', GREY, 7, '@vector') + cnt(1, '1,536', NEW, 7, '@another', undefined, ['7@another']) + w.ltag('Another count', 490, 538, { on: 7, now: ['7@another'], wait: '@another' }) + w.chip(96, 606, 632, 'ERROR: different vector dimensions 768 and 1536', { on: 7, now: ['7@error'], wait: '@stops' });
    return { s: s };
  };

  var U = .24, X = 96, H = 58, wd = function (q) { return q * U; }, at = function (a, q, y, m) { return Object.assign({ x: X + (a + q / 2) * U, y: y, rx: -13, ry: -6 }, m); }, hide = function (P) { return Object.assign({}, P, { o: 0 }); }, one = function (id, y, P) { v.move(id, false, [[0, y ? P : hide(P)]]); };

  // step 12: numbers, bytes, gigabytes
  S[12] = function () {
    var s = '', Y1 = 200, Y2 = 346, bw = 198, bar = function (y, m, c, o) { var g = ''; for (var i = 0; i < m; i++) g += '<rect x="' + (300 + i * (bw + 4)) + '" y="' + (y - 17) + '" width="' + bw + '" height="34" rx="8" fill="' + c + '"/>'; return part(g, KP(o)); };
    s += w.txt(X, 142, 'Small model', { on: 1, wait: '@fixed' }, B) + w.txt(X, 288, 'Large model', { on: 1, wait: '@more' }, B) + w.ltag('More numbers, more space', 850, 346, { on: 1, off: 2, now: ['1@space'], wait: '@space' });
    s += e.pt('One number =', 480, Y1 + 8, { on: 2, wait: '@each' }) + [0, 1, 2, 3].map(function (i) { return part(n.chip(660 + i * 92, Y1, 84, 'byte', GREY, 44), KP({ on: 2, wait: L(2, '@four', 0) + i * 130 })); }).join('');
    s += n.eq(X, 450, [{ v: '768 numbers', w: 176, c: C.blue, o: { on: 3, wait: '@seven' } }, '×', { v: '4 bytes', w: 120, c: GREY, o: { on: 3, wait: '@four' } }, '=', { v: 'about 3,000 bytes', w: 244, big: 1, o: { on: 3, now: ['3@three'], wait: '@three' } }]) + e.pt('for one vector', 750, 458.4, { on: 3, wait: '@one' });
    s += n.eq(X, 514, [{ v: '1 million', w: 176, c: C.navy, o: { on: 4, wait: '@million' } }, '×', { v: '3,000 bytes', w: 176, big: 1, o: { on: 4, wait: '@vectors' } }, '=', { v: 'about 3 GB', w: 176, big: 1, o: { on: 4, now: ['4@three'], wait: '@three' } }]);
    s += e.pt('Small: 3 GB', X, 580.4, { on: 4, wait: '@gigabytes' }) + bar(572, 1, C.blue, { on: 4, wait: '@gigabytes' }) + e.pt('Large: 12 GB', X, 630.4, { on: 5, wait: '@four' }) + bar(622, 4, C.navy, { on: 5, wait: '@four' }) + w.ltag('4 times the space', 880, 346, { on: 5, now: ['5@four'], wait: '@four' });
    s += v.scene(v.solid('sza', '768 numbers', wd(768), H, 'sky', { d: 40, fs: 22 }) + v.solid('szb', '3,072 numbers', wd(3072), H, 'blue', { d: 40, fs: 24 }), z, 'q12c', d.CAM);
    return { s: s, go: d.go(5, function (m) { one('sza', m >= 1, at(0, 768, Y1)); one('szb', m >= 1, at(0, 3072, Y2)); }, {
      1: function () { v.move('sza', true, v.slide(at(0, 768, Y1), L(1, '@fixed', 0), 700, -260)); v.move('szb', true, v.slide(at(0, 3072, Y2), L(1, '@more', 0), 800, 360)); },
      5: function () { var a = L(5, '@large', 0), P = at(0, 3072, Y2); v.move('szb', true, [[0, P], [a, P, v.IO], [a + 260, Object.assign({}, P, { z: 40 }), v.IO], [a + 560, P]]); }
    }) };
  };

  // step 13: the index leads the search, and its gate is 2,000 numbers wide
  S[13] = function () {
    var s = '', F = { x: 96, y: 112, w: 560, h: 420 }, q0 = [366, 330], f3 = { on: 1, off: '4@postgres' }, D = [], i, x, y, near = [], rays = '', few = '', far = '', close = '';
    for (i = 0; i < 126; i++) { x = F.x + 26 + (i % 14) * 39 + (i * 37 % 17) - 8; y = F.y + 28 + Math.floor(i / 14) * 45 + (i * 53 % 21) - 10; if (Math.hypot(x - q0[0], y - q0[1]) > 20) D.push([x, y]); }
    D.forEach(function (p) { var c = '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6"/>', l = 'M' + q0 + ' L' + p + ' '; rays += l; if (Math.hypot(p[0] - q0[0], p[1] - q0[1]) < 74) { few += l; close += c; } else far += c; });
    s += part('<rect class="sheet" x="' + F.x + '" y="' + F.y + '" width="' + F.w + '" height="' + F.h + '" rx="12"/>', KP({ on: 0, off: '4@postgres' }));
    s += part('<path class="own" d="' + rays + '" stroke="#9FB4D8" stroke-width="1.500" fill="none"/>', KP({ on: 1, off: '2@index', wait: '@all' })) + part('<circle class="own" cx="' + q0[0] + '" cy="' + q0[1] + '" r="82" fill="#EAF1FD" stroke="#4680DB" stroke-width="3"/><path class="own" d="' + few + '" stroke="#4680DB" stroke-width="2.500" fill="none"/>', KP({ on: 2, off: '4@postgres', wait: '@few' }));
    s += part('<g class="own" fill="#6B7B96">' + far + '</g>', KP({ on: 0, off: '2@few' })) + part('<g class="own" fill="#CBD3E1">' + far + '</g>', KP({ on: 2, off: '4@postgres', wait: '@few' })) + part('<g class="own" fill="#6B7B96">' + close + '</g>', KP({ on: 0, off: '4@postgres' }));
    s += part('<circle class="own" cx="' + q0[0] + '" cy="' + q0[1] + '" r="12" fill="' + C.blue + '" stroke="#fff" stroke-width="3"/>', KP({ on: 1, off: '4@postgres', wait: '@question' })) + w.txt(F.x, 572, 'One dot = many vectors. The blue dot = the question', f3, { c: 'k' });
    s += w.card(700, 112, 484, ['No index', 'Compare with 1 million vectors: slow'], { on: 1, off: '4@postgres', now: ['1@slow'], wait: '@all' }, k.BAD) + w.card(700, 238, 484, ['Index', 'Compare with a few near vectors'], { on: 2, off: '4@postgres', now: ['2@index', '2@few'], wait: '@index' }, GREEN);
    s += k.duoI('vector-store', 700, 364, 484, 'Lesson: Vector databases', 'How an index works', { on: 3, off: '4@postgres', now: ['3@lesson'], wait: '@lesson' }) + w.ltag('Here: only its limit', 700, 500, { on: 3, off: '4@postgres', now: ['3@limit'], wait: '@need' });
    // from here: the gate of the index
    var Y = 206, TR = { x: X + 1000 * U, y: Y, rx: -13, ry: -6 }, Y2 = 440, T2 = { x: X + 2000 * U, y: Y2, rx: -13, ry: -6 }, inn = { z: -16 }, YS = 402, YL = 530;
    s += w.txt(X, 134, 'Index in Postgres', { on: 4, wait: '@index' }, B) + w.ltag('At most 2,000 numbers', X, 288, { on: 4, now: ['4@two'], wait: '@two' }) + w.txt(X, 350, 'Small model', { on: 4, off: '7@or', wait: '@vectors' }, B) + w.txt(X, 474, 'Large model', { on: 4, off: '5@so', wait: '@vectors' }, B);
    s += w.ltag('It does not fit', 880, 140, { on: 5, off: 6, now: ['5@fit'], wait: '@fit' }) + w.card(690, 146, 494, ['Way 1: ask for fewer numbers', 'dimensions = 1536'], { on: 6, now: ['6@fewer'], wait: '@fewer' }, GREEN);
    s += w.txt(X, 366, 'Way 2: 2 bytes for each number', { on: 7, now: [], wait: '@store+200' }, B) + part(n.chip(X, 594, 150, '0.0472131', GREY, 44), KP({ on: 7, wait: '@each#2' })) + w.ar('M258,594 H304', [316, 594], { on: 7, wait: '@little' }, NAVY) + part(n.chip(328, 594, 110, '0.0472', GREY, 44), KP({ on: 7, wait: '@little' })) + w.ltag('A little less exact', 464, 594, { on: 7, now: ['7@less'], wait: '@less' }) + w.ltag('At most 4,000 numbers', X, 524, { on: 8, now: ['8@four'], wait: '@up' });
    s += v.scene(v.glass('ixg', wd(2000) + 26, H + 34, '', { d: 74, r: 22, e: 7, step: 4 }) + v.solid('ixs', '768 numbers', wd(768), H, 'sky', { d: 40, fs: 22 }) + v.solid('ixn', '3,072 numbers', wd(2000) - 4, H, 'blue', { d: 40, fs: 24 }) + v.solid('ixc', '3,072 numbers', wd(3072), H, 'blue', { d: 40, fs: 24 }) + v.solid('ixx', 'Too long', wd(1072), H, 'clay', { d: 40, fs: 24 }) + v.solid('ixm', '1,536 numbers', wd(1536), H, 'mint', { d: 40, fs: 24 }) + v.glass('ixh', wd(4000) + 26, H + 34, '', { d: 74, r: 22, e: 7, step: 4 }) + v.solid('ixp', '3,072 numbers', wd(3072), H, 'mint', { d: 40, fs: 24 }), z, 'q13d', d.CAM);
    var n5 = at(0, 2000, Y, inn), c5 = at(2000, 1072, Y, inn), l5 = at(0, 3072, Y, inn), cL = at(0, 3072, YL), sS = at(0, 768, YS), m6 = at(0, 1536, Y, inn), p7 = at(0, 3072, Y2, inn);
    return { s: s, go: d.go(8, function (m) { one('ixg', m >= 4, TR); one('ixs', m >= 4 && m < 7, sS); one('ixn', m === 5, n5); one('ixc', m === 4, m === 4 ? cL : l5); one('ixx', m === 5, c5); one('ixm', m >= 6, m6); one('ixh', m >= 7, T2); one('ixp', m >= 7, p7); }, {
      4: function () { var a = L(4, '@index', 0), b = Math.max(a + 700, L(4, '@vectors', 0)), G0 = Object.assign({}, TR, { ry: -40, z: -160, o: 0 }); v.move('ixg', true, [[0, G0], [a, G0, v.OUT], [a + 900, TR]]); v.move('ixs', true, v.slide(sS, b, 640, -260)); v.move('ixc', true, v.slide(cL, b + 200, 700, 420)); },
      5: function () { var a = L(5, '@vector', 0), b = Math.max(a + 1000, L(5, '@fit', -200)); v.move('ixn', true, [[0, hide(n5)], [b - 1, hide(n5)], [b, n5]]); v.move('ixc', true, [[0, cL], [a, cL, v.IO], [a + 900, l5], [b, l5], [b + 1, Object.assign({}, l5, { s: .001 })]]); v.move('ixx', true, [[0, hide(c5)], [b - 1, hide(c5)], [b, c5]]); },
      6: function () { var a = L(6, '@ask', 0), up = function (P) { return [[0, P], [a, P, v.IN], [a + 420, Object.assign({}, P, { y: P.y - 24, o: 0 })]]; }; v.move('ixn', true, up(n5)); v.move('ixx', true, up(c5)); v.move('ixm', true, v.drop(m6, Math.max(a + 460, L(6, '@fewer', 0)), 520, 34)); },
      7: function () { var a = L(7, '@store', 0), b = Math.max(a + 900, L(7, '@two', 0)), G0 = Object.assign({}, T2, { ry: -30, z: -160, o: 0 }); v.move('ixs', true, [[0, sS], [a - 500, sS, v.IN], [a - 140, Object.assign({}, sS, { x: sS.x - 260, o: 0 })]]); v.move('ixh', true, [[0, G0], [a, G0, v.OUT], [a + 900, T2]]); v.move('ixp', true, v.drop(p7, b, 520, 34)); }
    }) };
  };
})();
