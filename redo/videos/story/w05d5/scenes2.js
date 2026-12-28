/* Steps 17 to 23: how many pages, a question with no answer, the own limit, the index, when to use it, dos and don'ts, the whole picture. The scores are real (nomic-embed-text, six pages, eight questions). */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, D = k.d3, v = k.studio, E5 = k.v5, t2 = k.tokd;
  var H0 = function () { return [[0, { o: 0 }]]; }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, Object.assign({}, p, { z: (p.z || 0) + (z || 50), y: p.y - 8 }), v.IO], [a + 620, p]]; };
  // the pages in the right order now, with their distance
  var LINE = [['AutoPay', '0.26'], ['Cutoff', '0.29'], ['Late fee', '0.41'], ['Bank', '0.43'], ['Card', '0.45'], ['Lunch', '0.46']];

  // step 17: the gate moves: one page, all pages, then three
  S[17] = function () {
    var s = '', tr = {}, BP = { x: 756, y: 232, z: 0, rx: -10, ry: -10 }, X = function (i) { return -340 + i * 134; }, at = function (i) { return v.on(BP, { x: X(i), y: 0, z: 0 }); }, G = function (i) { return v.on(BP, { x: X(i) + 67, y: -14, z: 14 }); };
    s += v.scene(D.blk('g11r', 836, 20, 90, D.PALE, '', 10) + LINE.map(function (q, i) { return D.page('g11p' + i, q[0], q[1], i ? D.WHITE : v.KIND.me, { h: 118, w: 116, fs: 25, nz: 28 }); }).join('') + D.blk('g11g', 14, 182, 84, v.BLOCK.blue, '', 7), { on: 0 }, 'g11', [2600, '58% 32%']);
    s += k.llm(176, 222, .95, 'n11m', { on: 0, now: ['1@model', '3@model'] }, 'AI model') + w.ar('M330,232 H296', [282, 232], { on: 1, wait: '@go' }, NAVY, { a: 180 });
    s += w.txt(756, 350, 'The distance of each page: low is good', { on: 1, wait: '@pages' }, { a: 'middle', c: 'k' });
    s += w.card(96, 376, 344, ['k = 1', 'One miss loses the answer'], { on: 2, now: ['2@one'], wait: '@one' }, RED) + w.card(468, 376, 344, ['k = 20', 'Higher cost, wrong pages'], { on: 3, now: ['3@twenty'], wait: '@twenty' }, RED) + w.card(840, 376, 344, ['Some questions', 'A fee and a time limit: 2'], { on: 4, now: ['4@two'], wait: '@two' });
    s += w.txt(96, 518, 'The default number of pages', { on: 5, wait: '@frameworks' }, B) + [['LangChain4j', '3', '@three'], ['Spring AI', '4', '@four'], ['Quarkus Easy RAG', '5', '@five']].map(function (q, i) { return w.block(96 + i * 372, 536, 344, 52, q[0] + ': ' + q[1], '#DCE5F4', '#8DA3C4', { on: 5, now: ['5' + q[2]], wait: q[2] }); }).join('');
    s += part(label(0, 626, 'Start with 3 to 5, then measure', null, { right: 1184 }), { on: 6, now: ['6@start', '6@measure'], wait: '@start' });
    tr.g11r = { 0: function () { return [[0, v.on(BP, { x: -4, y: 71, z: 12 })]]; } };
    LINE.forEach(function (q, i) { tr['g11p' + i] = { 0: H0, 1: function () { return v.slide(at(i), 60 + i * 130, 700, 380); } }; });
    tr.g11p0[2] = function () { return HOP(at(0), L(2, '@one', 0)); };
    LINE.forEach(function (q, i) { tr['g11p' + i][3] = function () { return HOP(at(i), L(3, '@twenty', 0) + i * 110); }; if (i < 3) tr['g11p' + i][6] = function () { return HOP(at(i), L(6, '@start', 200) + i * 140); }; });
    tr.g11p0[4] = function () { return HOP(at(0), L(4, '@fee', 0)); }; tr.g11p2[4] = function () { return HOP(at(2), L(4, '@time', 0)); };
    tr.g11g = { 0: H0, 2: function () { return v.drop(G(0), L(2, '@only', 0), 700, 200); }, 3: function () { var a = L(3, '@twenty', 0); return [[0, G(0)], [a, G(0), v.IO], [a + 900, G(5)]]; }, 6: function () { return [[0, G(5)], [200, G(5), v.IO], [1000, G(2)]]; } };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 18: three weak pages come back, and the threshold stops them
  S[18] = function () {
    var s = '', tr = {}, PG = [['Cutoff', '0.49'], ['AutoPay', '0.48'], ['Lunch', '0.46']], at = function (i) { return { x: 700 + i * 158, y: 262, z: 0, rx: -10, ry: -10 }; }, F = function (i) { return { x: 746 + i * 152, y: 494, z: 30, rx: -8, ry: -6, rz: 0 }; }, WL = { x: 584, y: 246, z: 20, rx: -10, ry: -22 };
    s += w.phone(96, 106, 240, { on: 0, now: ['1@bot'] }, { name: 'Help bot' }) + w.chat(96, 106, 240, [{ me: 1, t: ['What is the', 'weather in Paris?'], o: { on: 1, now: ['1@weather'], wait: '@asks' } }, { t: 'I do not know.', o: { on: 6, now: ['6@know'], wait: '@say' } }]);
    s += v.scene(v.shade('t12s', 560, 44, .15) + PG.map(function (q, i) { return D.page('t12p' + i, q[0], q[1], D.WHITE, { w: 134, h: 136 }) + D.page('t12x' + i, q[0], q[1], v.BLOCK.slate, { w: 134, h: 136 }); }).join('') + D.blk('t12w', 22, 232, 120, v.BLOCK.blue, '', 11), { on: 0 }, 't12', [2600, '62% 40%']);
    s += w.txt(858, 140, 'No help page has the answer', { on: 2, off: '4@three', now: [], wait: '@answer' }, { a: 'middle', s: t.bold }) + w.txt(858, 140, 'Similarity of the best 3 pages', { on: 4, now: [], wait: '@three' }, { a: 'middle', s: t.bold });
    s += part(label(858, 262, 'How many pages come back?'), { on: 3, off: 4, now: ['3@many'], wait: '@many' });
    s += w.ar('M556,262 H376', [362, 262], { on: 4, off: '6@threshold', wait: '@returns' }, RED, { a: 180 }) + part(label(858, 376, 'Top k: always 3'), { on: 4, off: '6@threshold', now: ['4@top'], wait: '@top' }) + part(label(566, 398, 'Threshold: 0.63'), { on: 6, now: ['6@threshold'], wait: '@threshold' });
    s += w.txt(858, 420, 'AutoPay had 0.74 for its own question', { on: 5, off: '6@threshold', wait: '@best' }, { a: 'middle', c: 'k' }) + w.note(1184, 628, 'Real scores of six pages', { on: 4, wait: '@three' }, 'end');
    tr.t12s = { 0: H0, 4: function () { var p = { x: 866, y: 344, z: -80 }; return [[0, Object.assign({ o: 0 }, p)], [900, Object.assign({ o: 0 }, p)], [1500, p]]; }, 6: function () { var p = { x: 898, y: 580, z: -80 }; return [[0, Object.assign({}, p, { o: 0 })], [2200, Object.assign({}, p, { o: 0 })], [2700, p]]; } };
    PG.forEach(function (q, i) { tr['t12p' + i] = { 0: H0, 4: function () { return v.slide(at(i), L(4, '@returns', 0) + i * 260, 760, 360); } }; tr['t12x' + i] = { 0: H0 }; ['p', 'x'].forEach(function (c) { tr['t12' + c + i + 'n'] = { 0: function () { return [[0, {}]]; } }; }); });
    tr.t12p0[5] = function () { return HOP(at(0), L(5, '@best', 0)); };
    tr.t12w = { 0: H0, 6: function () { return v.drop(WL, L(6, '@threshold', 0), 640, 240); } };
    var end = function () { [0, 1, 2].forEach(function (i) { v.move('t12p' + i, false, H0()); v.move('t12x' + i, false, [[0, F(i)]]); }); };
    return { s: s, go: D.play(tr, 6, { 6: function (mv) { if (!mv) return end(); [0, 1, 2].forEach(function (i) { var a = L(6, '@stops', 0) + i * 200; D.swap('t12p' + i, 't12x' + i, at(i), a, v.fall(at(i), F(i), a + 260, 900).slice(1)); }); } }) };
  };

  // step 19: eight questions on one scale, and the limit in the gap
  S[19] = function () {
    var s = '', tr = {}, X = function (n) { return 140 + (n - .4) * 2000; }, Y = 424, ON = [[.74, 0], [.81, 0], [.81, 1], [.85, 0], [.85, 1]], OFF = [[.44, 0], [.49, 0], [.51, 1]], pose = function (q) { return { x: X(q[0]), y: Y - 52 * q[1], z: 0, rx: -14 }; }, RP = { x: X(.65), y: Y + 40, z: 14, rx: -14 };
    var bead = function (id, q, c) { return v.solid(id, q[0].toFixed(2), 72, 48, c, { d: 34, fs: 23, r: 11 }); };
    s += w.card(96, 112, 500, ['A number from a blog', 'It belongs to another model'], { on: 0, off: 7, now: ['2@blog', '2@model'] }, RED) + w.card(624, 112, 560, ['Your own questions', 'The best score of each one'], { on: 3, off: 7, now: ['3@five'], wait: '@five' }, GREEN);
    s += v.scene(D.blk('b13r', 1090, 22, 70, D.PALE, '', 11) + OFF.map(function (q, i) { return bead('b13f' + i, q, 'slate'); }).join('') + ON.map(function (q, i) { return bead('b13n' + i, q, 'mint'); }).join('') + D.blk('b13w', 18, 190, 80, v.BLOCK.blue, '', 9), { on: 1, wait: 0 }, 'b13', [2600, '50% 50%']);
    [.4, .5, .6, .7, .8, .9].forEach(function (n) { s += w.txt(X(n), 510, n.toFixed(1), { on: 1, wait: 200 }, { a: 'middle', c: 'k' }); });
    s += w.txt(X(.81), 560, '5 questions with an answer', { on: 3, now: [], wait: '@questions' }, { a: 'middle' }) + w.txt(X(.49), 560, '3 questions with no answer', { on: 5, now: [], wait: '@three' }, { a: 'middle' }) + part(label(X(.625), 240, 'Threshold: 0.63'), { on: 6, now: ['6@limit'], wait: '@limit' });
    s += part(label(0, 616, 'New model: do it again', null, { right: 1184 }), { on: 10, now: ['10@another'], wait: '@another' }) + w.note(96, 622, 'Real scores, nomic-embed-text', { on: 3, wait: '@five' });
    s += w.ltag('The query returns distances', 96, 128, { on: 7, now: ['7@distances'], wait: '@returns' }) + w.txt(96, 192, 'The limit:', { on: 7, wait: '@limit' }, B) + E5.open(266, 184, { on: 7, off: '8@one', wait: '@limit' }) + E5.ex(210, 184, '1 − 0.63', '0.37', E5.DIS, { on: 8, wait: '@one' }, { on: 8, wait: '@three#2' }, 130, 86);
    s += w.ide(604, 102, 580, 104, 'find_pages.py', { on: 9, wait: 0 }) + w.src(616, 178, 556, 4, t2.k('WHERE') + ' (embedding &lt;=&gt; q) &lt;= ' + t2.n('0.37'), { on: 9, now: ['9@distance'], wait: '@page' }, 'add');
    tr.b13r = { 0: function () { return [[0, RP]]; } };
    ON.forEach(function (q, i) { tr['b13n' + i] = { 0: H0, 3: function () { return v.drop(pose(q), L(3, '@writes', 0) + i * 240, 620, 130); } }; }); OFF.forEach(function (q, i) { tr['b13f' + i] = { 0: H0, 5: function () { return v.drop(pose(q), L(5, '@three', 0) + i * 260, 620, 130); } }; });
    tr.b13n0[4] = function () { return HOP(pose(ON[0]), L(4, '@lowest', 0)); }; tr.b13f2[6] = function () { return [[0, pose(OFF[2])]]; };
    var WP = { x: X(.625), y: Y - 58, z: 12, rx: -14 }; tr.b13w = { 0: H0, 6: function () { return v.drop(WP, L(6, '@limit', 0), 700, 160); }, 10: function () { return HOP(WP, L(10, '@model', 0), 40); } };
    return { s: s, go: D.play(tr, 10) };
  };

  // step 20: exact search touches each page, the index touches some and misses one of the best five
  S[20] = function () {
    var s = '', tr = {}, NX = 11, N = 44, BEST = [15, 16, 26, 28, 9], READ = [4, 5, 6, 14, 15, 16, 17, 25, 26, 27, 28, 38], at = function (i, z) { return { x: 146 + (i % NX) * 62, y: 214 + Math.floor(i / NX) * 62, z: z || 0, rx: -16 }; }, i, svg = '';
    for (i = 0; i < N; i++) { var b = BEST.indexOf(i); svg += v.solid('x14t' + i, b < 0 ? '' : b + 1, 52, 44, b < 0 ? D.PALE : 'mint', { d: 28, fs: 24, r: 10 }); } READ.forEach(function (i) { if (BEST.indexOf(i) < 0) svg += v.solid('x14r' + i, '', 52, 44, 'blue', { d: 28, fs: 24, r: 10 }); }); svg += v.solid('x14m', '5', 52, 44, 'clay', { d: 28, fs: 24, r: 10 });
    var six = function (i) { return { x: 222 + (i % 3) * 210, y: 236 + Math.floor(i / 3) * 112, z: 0, rx: -16 }; }; LINE.forEach(function (q, i) { svg += v.solid('x14s' + i, q[0], 184, 80, D.PALE, { d: 40, fs: 25, r: 13 }); });
    s += v.scene(svg, { on: 0 }, 'x14', [2600, '35% 45%']);
    s += w.txt(116, 142, 'The six pages of Daniel', { on: 0, off: '3@million' }, B) + w.txt(116, 142, 'Each block is one page. Green: the true best 5', { on: 3, wait: L(3, '@million', 0) + 300 }, B);
    s += w.card(830, 112, 354, ['Exact search', 'Compares with all pages', 'Misses nothing'], { on: 2, now: ['2@exact'], wait: '@exact' }, GREEN) + w.card(830, 264, 354, ['With an index', 'Checks the blue pages: fast', 'Can miss a good page'], { on: 3, now: ['3@index', '4@miss'], wait: '@index' });
    s += w.txt(116, 492, 'Exact search', { on: 5, now: [], wait: '@exact' }) + [0, 1, 2, 3, 4].map(function (j) { return w.ok(350 + j * 52, 484, { on: 5, wait: L(5, '@exact', 0) + j * 90 }); }).join('') + w.txt(116, 546, 'With the index', { on: 5, now: [], wait: '@index' }) + [0, 1, 2, 3].map(function (j) { return w.ok(350 + j * 52, 538, { on: 6, wait: L(6, '@four', 0) + j * 90 }); }).join('') + w.no(558, 538, { on: 6, wait: '@five' });
    s += w.card(830, 430, 354, ['Recall: 80%', '4 of the true best 5'], { on: 6, now: ['6@recall'], wait: '@recall' }) + part(label(0, 612, 'Lesson: Approximate search', null, { left: 830 }), { on: 6, now: [], wait: '@eighty' }) + w.note(116, 612, 'Simple drawing', { on: 0 });
    for (i = 0; i < N; i++) (function (i) { var id = 'x14t' + i; IN = L(3, '@million', 0) + 300 + (i % NX) * 25 + Math.floor(i / NX) * 60, hid = function () { return Object.assign(at(i), { o: 0 }); }; tr[id] = { 0: function () { return [[0, hid()]]; }, 3: function () { return [[0, hid()], [IN, hid(), v.OUT], [IN + 300, at(i)]]; }, 4: function () { return [[0, at(i)]]; } };
      if (READ.indexOf(i) >= 0) { var up = function () { return { x: at(i).x, y: at(i).y - 8, z: 40, rx: -16 }; }; tr[id][3] = function () { var a = L(3, '@skips', 0) + READ.indexOf(i) * 60; return [[0, hid()], [IN, hid(), v.OUT], [IN + 300, at(i)], [Math.max(a, IN + 320), at(i), v.OUT], [Math.max(a, IN + 320) + 420, up()]]; }; tr[id][4] = function () { return [[0, up()]]; }; if (BEST.indexOf(i) < 0) tr['x14r' + i] = { 0: H0, 3: function () { var a = L(3, '@skips', 0) + READ.indexOf(i) * 60, p = Object.assign(at(i), { s: 1.01 }); return [[0, Object.assign({ o: 0 }, p)], [a, Object.assign({ o: 0 }, p), v.OUT], [a + 420, Object.assign(up(), { s: 1.01 })]]; } }; } })(i);
    LINE.forEach(function (q, i) { var p = six(i), end = L(3, '@million', 0); tr['x14s' + i] = { 0: function () { return [[0, p]]; }, 1: function () { return HOP(p, L(1, '@compare', 0) + i * 150, 46); }, 3: function () { return [[0, p], [end, p, v.IN], [end + 300, Object.assign({}, p, { o: 0 })]]; }, 4: H0 }; });
    tr.x14m = { 0: H0 };
    var miss = function () { v.move('x14t9', false, H0()); v.move('x14m', false, [[0, at(9)]]); };
    return { s: s, go: D.play(tr, 6, { 4: function (mv) { if (!mv) return miss(); D.swap('x14t9', 'x14m', at(9), L(4, '@miss', 0), [[L(4, '@miss', 0) + 520, Object.assign(at(9), { z: 40 }), v.IO], [L(4, '@miss', 0) + 900, at(9)]]); }, 5: miss, 6: miss }) };
  };

  // step 21: four cases and what fits
  S[21] = function () {
    var s = '', X = 96, W = 1088, X2 = 640, y = function (i) { return 196 + i * 112; }, R = [['Other words than the page', '“automatic payment”, “AutoPay”', 'Similarity search', 'Its strong side', 1, '@words', '@strong'], ['An exact code', 'Error 4012, order A-77', 'Normal text search', 'It finds the same characters', 0, '@exact', '@normal'], ['A value in a table', 'My balance, my last payment', 'Ask the database', 'One exact value', 0, '@table', '@database'], ['A few hundred pages', 'A small help bot', 'A sort in your code', 'With no index', 1, '@hundred', '@sort']];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'What you have', { c: 'k' }) + text(X2 + 62, 142, 'What fits', { c: 'k' }), KP({ on: 1, wait: '@when' }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[5] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="500" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 42, q[1], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="534" height="96" rx="12"/>' + k.known(['embedding', 'find', 'database', 'source'][i], X2 + 24, Y + 16, 46) + text(X2 + 62, Y + 8, q[2], B) + text(X2 + 62, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[6]], wait: q[6] })); });
    return { s: s };
  };

  // step 22: dos and don'ts
  S[22] = function () {
    return { s: k.dos([['Name the column: distance', 'Nobody must guess the good end', 1, '@write', '@nobody'], ['Keep a test with a real question', 'It names the page that must be first', 2, '@keep', '@right'], ['Measure the threshold again', 'After each change of the model', 3, '@measure', '@change']],
      [['Sort before you know the good end', 'The worst page comes first', 4, '@sort', '@know'], ['Copy a threshold', 'Each model has its own range', 5, '@threshold', '@another'], ['Trust a log with no errors', 'A wrong order is not an error', 6, '@trust', '@wrong']]) };
  };

  // step 23: the whole picture, and the turn of the viewer
  S[23] = function () {
    var s = '', tr = {}, SC = ['0.74', '0.71', '0.59', '0.57', '0.55', '0.54'], BP = { x: 690, y: 214, z: 0, rx: -12, ry: -10 }, X = function (i) { return -214 + i * 84 + (i > 2 ? 22 : 0); }, at = function (i) { return v.on(BP, { x: X(i), y: 0, z: 0 }); }, T = [['Open a project with a search', '@open'], ['Find the line that sorts', '@find']];
    s += w.card(96, 156, 170, ['Question', 'A vector'], { on: 0, now: ['2@question', '2@vector'] }) + w.ar('M280,204 H400', [414, 204], { on: 2, wait: '@page' }) + w.txt(346, 186, 'Score', { on: 2, wait: '@number' }, { a: 'middle' });
    s += v.scene(D.blk('w17r', 560, 18, 80, D.PALE, '', 9) + SC.map(function (q, i) { return v.solid('w17p' + i, q, 72, 84, i ? D.WHITE : 'blue', { d: 34, fs: 22, r: 12 }); }).join('') + v.solid('w17x', '0.59', 72, 84, 'slate', { d: 34, fs: 22, r: 12 }) + D.blk('w17g', 11, 130, 66, v.BLOCK.blue, '', 5), { on: 0 }, 'w17', [2600, '54% 30%']);
    s += w.ar('M986,204 H1010', [1024, 204], { on: 4, wait: '@answers' }) + k.llm(1104, 190, .82, 'm17', { on: 1, now: ['4@model'], wait: 0 }, 'AI model');
    s += part(label(470, 334, 'Top k: 3'), { on: 3, now: ['3@first'], wait: '@first' }) + part(label(812, 334, 'Threshold: 0.63'), { on: 4, now: ['4@threshold'], wait: '@threshold' });
    s += part(k.paper(96, 398, 1088, 218, '', NAVY) + text(124, 440, 'Your turn', B) + '<path class="rule" d="M124,458 H1156"/>', KP({ on: 5, wait: 0 }));
    T.forEach(function (q, i) { var Y = 494 + i * 46; s += part('<rect class="hl" x="112" y="' + (Y - 21) + '" width="520" height="42" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: 5, now: ['5' + q[1]], wait: q[1] })); });
    s += part('<rect class="hl" x="112" y="565" width="520" height="42" rx="8"/><circle cx="140" cy="586" r="15" fill="' + NAVY + '"/><text x="140" y="593.4" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">3</text>' + text(170, 594, 'Give the number its real name'), KP({ on: 6, now: ['6@write'], wait: '@write' }));
    s += part('<rect class="own" x="690" y="478" width="440" height="44" rx="9" fill="#191A1C"/>', KP({ on: 5, wait: '@sorts' })) + w.src(690, 500, 440, 4, t2.k('ORDER BY') + ' score', { on: 5, wait: '@sorts' }) + w.txt(690, 552, 'distance: low is good', { on: 6, now: [], wait: '@distance' }) + w.txt(690, 590, 'similarity: high is good', { on: 6, now: [], wait: '@similarity' });
    tr.w17r = { 0: function () { return [[0, v.on(BP, { x: 8, y: 53, z: 8 })]]; } };
    SC.forEach(function (q, i) { tr['w17p' + i] = { 0: function () { return [[0, at(i)]]; }, 1: function () { return v.slide(at(i), i * 120, 620, 300); }, 3: function () { return HOP(at(i), L(3, '@line', 0) + i * 110, 34); } }; tr['w17p' + i][0] = H0; });
    tr.w17x = { 0: H0 }; tr.w17g = { 0: H0, 3: function () { return v.drop(v.on(BP, { x: X(2) + 53, y: -14, z: 10 }), L(3, '@first', 0), 640, 140); } };
    var F = { x: 0, y: 0 }, down = function () { var p = at(2); return Object.assign({}, p, { y: p.y + 104, rz: 0, z: 40, s: .92 }); }, end = function () { v.move('w17p2', false, H0()); v.move('w17x', false, [[0, down()]]); };
    return { s: s, go: D.play(tr, 6, { 4: function (mv) { if (!mv) return end(); var a = L(4, '@stops', 0); D.swap('w17p2', 'w17x', at(2), a, v.fall(at(2), down(), a + 260, 900).slice(1)); }, 5: end, 6: end }) };
  };
})();
