/* Steps 2 to 10: five ideas, the car (steps 3 and 4 only), the way of the right text, the three places, the repairs, another tool, two studies, the hit rate. */
(function () {
  var k = KIT, S = k.S, t = k.a1, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };

  // step 2: an issue with ideas, and one wrong answer
  S[2] = function () {
    var s = '', X = 254, W = 560, R = 838, V = 346;
    s += w.who('Kate', 150, 350, 2, { on: 0, now: ['1@kate', '5@kate'] });
    s += w.issue(X, 106, W, 126, 'Bot gives wrong answers', 318, { on: 2, now: ['2@issue'], wait: 0 }, { repo: 'bill-app / support-bot', by: 'open for 3 weeks' });
    [['max', 'Take a larger model', '@larger'], ['nina', 'Write a new prompt', '@prompt'], ['leo', 'Cut smaller pieces of text', '@pieces']].forEach(function (q, i) { s += w.comment(X, 248 + i * 108, W, q[0], [[q[1], 'It helped another team', { on: 2, wait: q[2] }]], { on: 2, now: ['2' + q[2], '3@helped'], wait: q[2] }); });
    s += w.card(R, 112, V, ['What is broken?', 'Nobody says it'], { on: 4, now: ['4@no', '4@broken'], wait: '@no' }, BAD) + w.card(R, 236, V, ['Not first: a repair', 'First: one wrong answer'], { on: 5, now: ['5@starts', '5@wrong'], wait: '@start' }, GREEN);
    s += w.note(X, 596, 'Example issue', { on: 2, wait: 0 });
    return { s: s, dy: 6 };
  };

  // step 3: the car
  S[3] = function () {
    var f = 1.5, X = 420, Y = 398, s = '', Q = PRO.Q, at = function (u, v) { var q = Q(0, 0, u, v); return [X + f * q[0], Y + f * q[1]]; }, c = at(-14, 14), a = at(76, 6), b = at(-66, -44), g = [c[0] + 1.9 * 10, c[1] + 1.9 * 12.4], Z = 860;
    s += t.pic('Workshop', X, Y, f, { on: 0 }) + t.pic('Car', c[0], c[1], 1.9, { on: 0, now: ['1@car'], off: '4@looked' }, {}, [90, 44]) + t.pic('Car', c[0], c[1], 1.9, { on: 4, now: ['4@brakes'], off: '5@one', wait: '@looked' }, { wheel: 0 }, [90, 44]) + t.pic('Car', c[0], c[1], 1.9, { on: 5, now: ['5@drive'], wait: '@one' }, {}, [90, 44]);
    s += part('<g fill="none" stroke="' + t.RED + '" stroke-width="3.4" stroke-linecap="round"><path d="M' + (g[0] + 30) + ',' + (g[1] + 10) + ' q10,8 6,20 M' + (g[0] + 42) + ',' + (g[1] + 2) + ' q18,14 10,36 M' + (g[0] + 54) + ',' + (g[1] - 6) + ' q26,20 14,52"/></g>', KP({ on: 1, off: '4@looked', wait: '@noise' }));
    s += t.fig(k.CAST.Kate, b[0], b[1], 1.5, { on: 0, now: ['1@kate'] }, {}) + t.fig(t.MAKER, a[0], a[1], 1.5, { on: 2, now: ['2@mechanic', '4@mechanic'], wait: '@mechanic' }, { flip: 0 });
    s += t.tag('Kate', 176, 570, { on: 0, now: ['1@kate'] }) + t.tag('Mechanic', 300, 610, { on: 2, now: ['2@mechanic', '4@mechanic'], wait: '@mechanic' });
    s += w.card(Z, 112, 324, ['Change every part?', 'No'], { on: 2, now: ['2@every'], wait: '@change' }, BAD) + w.card(Z, 226, 324, ['“When does the', 'noise come?”'], { on: 2, now: ['2@when'], wait: '@when' }, NAVY) + w.card(Z, 340, 324, ['Only with the brakes', 'One worn part'], { on: 3, now: ['3@brakes', '4@worn'], wait: '@only' }, NAVY) + w.card(Z, 454, 324, ['One new part, one drive', 'The noise is gone'], { on: 5, now: ['5@gone'], wait: '@new' }, GREEN);
    return { s: s };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 106, H = 98, R = [['The noise', 'The wrong answer', 'It does not say where the fault is', 2, '@noise', '@wrong', 'chat'], ['The parts of the car', 'The stages of the bot', 'Pages, search, answer', 3, '@parts', '@stages', 'code'], ['“When does the noise come?”', '“Where is the right text?”', 'One question for each wrong answer', 4, '@question', '@where', 'doc'], ['The short drive', 'The test after the repair', 'With the same questions', 5, '@drive', '@test', 'pytest']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'In the story', B) + text(M + 40, Y + 35, 'In the support bot', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 16) + '" width="430" height="66" rx="9"/>' + text(X + 28, y + 57, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 7) + '" width="516" height="84" rx="9"/>' + text(M + 40, y + 42, r[1], B) + k.icon(r[6], M + 508, y + 48), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 75, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 49) + ' H' + (M - 12), [M, y + 49], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 594, 'Different: pages and models change, so test again', null, { left: X }), { on: 6, now: ['6@change', '6@again'], wait: '@change' });
    return { s: s, dy: 6 };
  };

  // step 5: the right text goes through the three boxes
  S[5] = function () {
    var P = { x: 640, y: 316, rx: -12, ry: -13, s: 1.12 }, F = d.chain('c5', P), s = '';
    s += v.scene(F.html(), { on: 0 }, 'q5c', d.CAM);
    s += w.card(85, 512, 352, ['Pages, cut into chunks', 'Short pieces, saved before'], { on: 2, now: ['2@page', '2@chunks'], wait: '@page' }, VIO) + w.card(458, 512, 352, ['Search', 'The most similar meaning'], { on: 3, now: ['3@search', '3@similar'], wait: '@search' }, NAVY) + w.card(832, 512, 352, ['Prompt and model', 'An answer from the chunks'], { on: 4, now: ['4@prompt', '4@answer'], wait: '@prompt' }, GREEN);
    s += part(label(0, 134, 'Text: the right text', null, { left: 85 }), { on: 1, now: ['1@right'], wait: '@right' }) + part(label(0, 134, 'One stage loses it: wrong answer', null, { right: 1184 }), { on: 5, now: ['5@loses'], wait: '@loses' });
    var mv = function (n, at) { v.move('c5t', true, F.walk(at)); };
    return { s: s, dy: 4, go: d.go(5, function (n) { F.rest({ l: n >= 4 ? 1 : 0, t: n >= 4 ? 2 : n >= 3 ? 1 : 0 }); }, {
      1: function () { v.move('c5', true, [[0, Object.assign({}, P, { ry: -46, z: -180 }), v.OUT], [1100, P]]); v.move('c5t', true, v.drop(F.txt(0), L(1, '@right', 0), 200)); },
      3: function () { mv(3, [[0, 0], [L(3, '@brings', 0), 1]]); },
      4: function () { var a = L(4, '@prompt', -100); mv(4, [[0, 1], [a, 2]]); F.light(0, 1, Math.max(a + 1000, L(4, '@answer', 0))); },
      5: function () { [0, 1, 2].forEach(function (i) { var a = L(5, '@three', 0) + i * 220, A = F.box(i); v.move('c5g' + i, true, [[0, A], [a, A, v.IO], [a + 220, F.box(i, { y: A.y - 20 }), v.IO], [a + 520, A]]); }); }
    }) };
  };

  // step 6: the same chain, three faults
  S[6] = function () {
    var P = { x: 640, y: 300, rx: -12, ry: -13, s: 1.06 }, F = d.chain('c6', P), s = '';
    s += v.scene(F.html(), { on: 0 }, 'q6c', d.CAM);
    [['Not in a page, or cut', 'Repair pages or chunks', 2, '@no', '@repair'], ['In a page, not the prompt', 'Repair the search', 3, '@page', '@repair'], ['In the prompt, answer wrong', 'Repair prompt or model', 4, '@prompt', '@repair']].forEach(function (q, i) { s += k.e5(85 + i * 373, 492, 352, q[0], q[1], { on: q[2], now: [q[2] + q[3], q[2] + q[4]], wait: q[3] }, [VIO, BAD, NAVY][i]); });
    s += part(label(640, 134, 'Where is the right text?'), { on: 1, now: ['1@where'], wait: '@where' }) + part(label(640, 622, 'One question, one stage'), { on: 5, now: ['5@one'], wait: '@one' });
    var T = function (i, m) { return F.txt(i, m); };
    return { s: s, dy: 4, go: d.go(5, function (n) { F.rest({ l: 2, bad: n === 3, t: n === 2 ? undefined : n < 2 ? undefined : n === 3 ? 1 : 2, lost: n === 3 }); }, {
      1: function () { v.move('c6', true, [[0, Object.assign({}, P, { ry: -46, z: -180 }), v.OUT], [1100, P]]); },
      2: function () { F.shake('g0', F.box(0), L(2, '@no', 0)); },
      3: function () { var a = 100, w1 = [[0, T(0, { o: 0 })], [a, T(0, { y: T(0).y - 160, o: 0 })], [a + 60, T(0, { y: T(0).y - 160 }), v.IN], [a + 500, T(0)]], g = Math.max(a + 900, L(3, '@search', -500)), W = w1.concat([[g, T(0), v.IO], [g + 420, T(0, { x: (T(0).x + T(1).x) / 2, y: T(0).y - 14, z: 60 }), v.IO], [g + 900, T(1), v.IO], [g + 1300, T(1, { rz: 8 })]]); d.swap('c6t', 'c6tx', W, g + 950); var A = F.name(1); d.swap('c6n1', 'c6nx', [[0, A], [g + 900, A, v.IO], [g + 1150, F.name(1, { z: 116 }), v.IO], [g + 1500, A]], g + 1150); },
      4: function () { v.move('c6tx', true, [[0, T(1, { rz: 8 })], [100, T(1, { rz: 8 })], [101, T(1, { s: .001 })]]); v.move('c6t', true, [[0, T(1, { s: .001 })], [100, T(1, { s: .001 })], [101, T(1), v.IO], [600, T(1, { x: (T(1).x + T(2).x) / 2, y: T(1).y - 14, z: 60 }), v.IO], [1100, T(2)]]); F.shake('g2', F.box(2), L(4, '@repair', 0)); F.shake('l2', F.lamp(), L(4, '@wrong', 0)); }
    }) };
  };

  // step 7: what the log shows, and the repair
  S[7] = function () {
    var s = '', X = 85, W = 1099, M = 640, Y = 108, H = 84, R = [['An exact code is missing', 'Add a search by words', 2, '@misses', '@add'], ['The right text comes too low', 'Give the results a new order', 3, '@low', '@order'], ['“And on weekends?”', 'Write the full question first', 4, '@weekends', '@write'], ['A source that does not exist', 'Check each source in code', 5, '@names', '@check'], ['Old and new facts together', 'Delete the old chunks', 6, '@old', '@delete']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (56 + 5 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 56) + ' h' + W + '"/>' + text(X + 28, Y + 37, 'You see in the log', B) + text(M + 28, Y + 37, 'The repair', B), KP({ on: 0, now: [] }));
    R.forEach(function (r, i) { var y = Y + 56 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '') + part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 12) + '" width="450" height="60" rx="9"/>' + k.xmark(X + 40, y + 42) + text(X + 66, y + 50, r[0]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })) + w.ar('M560,' + (y + 42) + ' H' + (M - 2), [M + 10, y + 42], { on: r[2], wait: r[4] }) + part('<rect class="hl" x="' + (M + 16) + '" y="' + (y + 12) + '" width="516" height="60" rx="9"/>' + k.tick(M + 44, y + 42) + text(M + 70, y + 50, r[1], B), KP({ on: r[2], now: [r[2] + r[4]], wait: r[4] })); });
    return { s: s, dy: 6 };
  };

  // step 8: a count, and a right
  S[8] = function () {
    var s = '', X = 85, W = 536, R = 648;
    s += part(label(0, 134, 'How many of my bills are late?', null, { left: X }), { on: 2, now: ['2@how'], wait: '@how' });
    s += w.paper(X, 166, 258, 186, 'Search', BAD, { on: 3, now: ['3@few'], wait: '@search' }) + w.txt(X + 24, 262, '4 bills', { on: 3, wait: '@few' }, B) + w.txt(X + 24, 300, 'Not all of them', { on: 3, wait: '@few+300' }, { c: 'badt' });
    s += w.win(X + 278, 166, 258, 186, 'Database', 'postgres', { on: 3, now: ['3@all', '4@database'], wait: '@all' }) + w.txt(X + 302, 262, 'All 37 bills', { on: 3, wait: '@all' }, B) + w.txt(X + 302, 300, '9 are late', { on: 4, now: [], wait: '@ask' }, { c: 'good' });
    s += w.ide(X, 376, W, 190, 'late_bills.sql', { on: 4, now: ['4@query'], wait: '@query' }, 'read only') + [[C.k('SELECT') + ' count(*) ' + C.k('FROM') + ' bills', '@query'], [C.k('WHERE') + ' late', '@reads'], ['  ' + C.k('AND') + ' customer_id = %(me)s;', '@customer']].map(function (q, i) { return w.src(X + 12, 450 + i * 38, W - 24, i + 1, q[0], { on: 4, now: ['4' + q[1]], wait: q[1] }); }).join('');
    s += w.card(R, 112, W, ['No stage is broken', 'The question needs another tool'], { on: 1, off: 5, now: ['1@stage', '1@another'], wait: '@stage' }, NAVY);
    s += w.paper(R, 106, W, 246, 'A page only for staff', NAVY, { on: 5, now: ['5@page'], wait: '@customer' }) + w.row(R, 208, W, 'A customer sees it', 'wrong', { on: 5, now: ['5@sees'], wait: '@sees' }, w.BAD) + part(k.xmark(R + 40, 256) + text(R + 66, 264, 'A rule in the prompt'), KP({ on: 5, now: ['5@rule'], wait: '@rule' })) + part(k.tick(R + 40, 308) + text(R + 66, 316, 'The search checks the rights first', B), KP({ on: 6, now: ['6@rights'], wait: '@check' }));
    s += w.card(R, 376, W, ['The page never comes to the model', 'So the bot cannot tell it'], { on: 6, now: ['6@never'], wait: '@never' }, GREEN) + w.note(R, 548, 'Example numbers', { on: 3, wait: '@few' });
    return { s: s, dy: 6 };
  };

  // step 9: two studies
  S[9] = function () {
    var s = '', X = 85, W = 536, R = 648;
    s += part(label(0, 134, 'Reranking: read again, new order', null, { left: X }), { on: 2, now: ['2@reranking', '2@second'], wait: '@reranking' });
    s += w.paper(X, 170, W, 200, 'Contextual Retrieval, 2024', GREEN, { on: 3, now: ['3@one', '3@better'], wait: '@one' }) + w.row(X, 272, W, 'Right text not in the first 20', '2.9% → 1.9%', { on: 3, now: ['3@better'], wait: '@better' }, w.G) + w.txt(X + 24, 324, 'Better results', { on: 3, wait: '@better' }, { c: 'k' });
    s += w.paper(R, 170, W, 200, 'FinRAG-QA, 2026', BAD, { on: 4, now: ['4@another', '4@worse'], wait: '@another' }) + w.row(R, 272, W, 'Bank reports', 'Worse results', { on: 4, now: ['4@worse'], wait: '@worse' }, w.BAD) + w.txt(R + 24, 324, 'The first search was already strong', { on: 4, now: ['4@strong'], wait: '@first' }, { c: 'k' });
    s += part(label(640, 418, 'Other texts, other questions'), { on: 5, now: ['5@texts', '5@questions'], wait: '@both' });
    s += w.card(X, 462, 1099, ['The honest answer', 'Measure it with your own questions'], { on: 6, now: ['6@measure', '6@own'], wait: '@honest' }, NAVY);
    return { s: s, dy: 6 };
  };

  // step 10: a small test and one number
  S[10] = function () {
    var s = '', X = 85, W = 700, R = 812, V = 372, Q = [['What does R03 mean?', 'bank-codes.md', 0], ['When does AutoPay run?', 'autopay.md', 1], ['Is a debit card free?', 'fees.md', 1], ['Can I skip a late fee?', 'late-fee.md', 1]];
    s += w.paper(X, 106, W, 330, 'The test: 20 to 30 real questions', NAVY, { on: 2, now: ['2@take', '2@twenty'], wait: '@take' }) + w.txt(X + 24, 200, 'Question', { on: 2, wait: '@questions' }, { c: 'k' }) + w.txt(X + 330, 200, 'Right page', { on: 3, wait: '@page' }, { c: 'k' }) + w.txt(X + W - 24, 200, 'In the first 4?', { on: 4, wait: '@first' }, { c: 'k', a: 'end' });
    Q.forEach(function (q, i) { var y = 248 + i * 48; s += w.txt(X + 24, y, q[0], { on: 2, now: [], wait: L(2, '@questions', 0) + i * 160 }) + w.txt(X + 330, y, q[1], { on: 3, now: [], wait: L(3, '@page', 0) + i * 160 }, B) + part((q[2] ? k.tick : k.xmark)(X + W - 60, y - 8), KP({ on: 4, wait: L(4, '@first', 0) + i * 220 })); });
    s += w.card(R, 112, V, ['Hit rate', 'Right page in the first 4'], { on: 5, now: ['5@hit'], wait: '@hit' }, GREEN) + w.txt(R + 6, 262, 'In this small list: 3 of 4', { on: 5, wait: '@hit+600' }, B);
    ['Change one thing', 'Run the same questions', 'Compare two numbers'].forEach(function (q, i) { s += part('<rect class="sheet" x="' + (X + i * 373) + '" y="470" width="352" height="76" rx="12"/><rect class="hl" x="' + (X + i * 373 + 6) + '" y="476" width="340" height="64" rx="9"/><circle cx="' + (X + i * 373 + 36) + '" cy="508" r="15" fill="' + NAVY + '"/><text x="' + (X + i * 373 + 36) + '" y="515.400" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(X + i * 373 + 64, 516, q, B), KP({ on: 6, now: ['6' + ['@change', '@run', '@compare'][i]], wait: ['@change', '@run', '@compare'][i] })); });
    s += w.note(X, 590, 'Example questions', { on: 2, wait: '@questions' });
    return { s: s, dy: 6 };
  };
})();
