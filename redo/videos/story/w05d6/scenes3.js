/* The 3D diagrams: step 6 (a page falls into chunks), step 8 (three files are three trays of glass), step 9 (one question, and the best four of the chunks), step 13 (the old fee in the index), step 16 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw, CAM = [2600, '45% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var sway = function (id, mv) { if (mv) v.sway(id, 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 12, z: (q.z || 0) + 30 }), v.IO], [a + 640, q]]); };

  // step 6: the page about late fees is a stack of four parts. Ingest cuts it, and the parts stand alone
  S[6] = function () {
    var s = '', H = ['When a late fee applies', 'Fee amount', 'Courtesy waiver', 'Credit reporting'], R = 640, RW = 544, X = 300;
    var tight = function (i) { return { x: X, y: 204 + i * 78, z: 0, rx: -10, ry: -14 }; }, wide = function (i) { return { x: X, y: 186 + i * 104, z: 0, rx: -10, ry: -14 }; };
    var CU = []; for (var i = 0; i < 27; i++) CU.push({ x: R + 24 + i % 9 * 46, y: 218 + Math.floor(i / 9) * 44, rx: -15, ry: -12 });
    s += w.txt(96, 122, 'late-fees.md', { on: 1, now: ['1@page'], wait: 0 }, B);
    s += v.scene(H.map(function (q, j) { return v.solid('p6' + j, q, 370, 74, 'sand', { fs: 25, d: 54 }); }).join('') + CU.map(function (q, j) { return v.solid('p6c' + j, '', 32, 32, 'sand', { d: 20, r: 8 }); }).join('') + v.solid('p6t', 'Late fees &gt; Fee amount', 460, 60, 'violet', { fs: 25, d: 50 }) + v.solid('p6b', 'The late fee is $30.', 460, 78, 'slate', { fs: 26, d: 50 }), { on: 0 }, 'p6cam', CAM);
    s += w.ide(R, 112, RW, 392, 'late-fees.md', { on: 1, off: 4, now: ['1@page'], wait: 0 }, '') + ['# Late fees', '## When a late fee applies', 'If at least the minimum due has not …', '## Fee amount', 'The late fee is $30.', '## Courtesy waiver', 'You can ask us to waive one late …', '## Credit reporting', 'We report a payment as late to …'].map(function (q, i) { return w.src(R + 12, 192 + i * 35, RW - 24, i + 1, /^#/.test(q) ? kw(q) : q, { on: 1, off: 4, now: /^## /.test(q) ? ['2@headings'] : [], wait: 0 }); }).join('');
    s += w.txt(R, 144, '7 pages', { on: 4, now: ['4@pages'], wait: '@seven' }, B) + w.ar('M' + (R + 104) + ',136 H' + (R + 150), [R + 162, 136], { on: 4, wait: '@give' }) + w.txt(R + 178, 144, '27 chunks', { on: 4, now: ['4@chunk', '4@chunks'], wait: '@give' }, B);
    s += w.txt(R + 6, 588, 'No name of a page', { on: 5, off: '6@title', wait: '@which' }, w.BAD) + part(k.tick(R + 20, 580), KP({ on: 7, wait: '@sense' })) + w.txt(R + 48, 588, 'It makes sense alone', { on: 7, now: ['7@sense'], wait: '@sense' }, w.G);
    var BO = { x: R + 246, y: 500, z: 20, rx: -10, ry: -10 }, TI = { x: R + 246, y: 424, z: 20, rx: -10, ry: -10 };
    function rest(n) { H.forEach(function (q, j) { v.move('p6' + j, false, [[0, n > 2 ? wide(j) : tight(j)]]); }); CU.forEach(function (q, j) { v.move('p6c' + j, false, [[0, n > 3 ? q : GONE]]); }); v.move('p6b', false, [[0, n > 4 ? BO : GONE]]); v.move('p6t', false, [[0, n > 5 ? TI : GONE]]); }
    return { s: s, dy: 2, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); sway('p6cam', mv); }, 2: function (mv) { rest(2); H.forEach(function (q, j) { up('p6' + j, mv, tight(j), L(2, '@four') + j * 260); }); },
      3: function (mv) { rest(3); var a = L(3, '@cuts'); H.forEach(function (q, j) { v.move('p6' + j, mv, [[0, tight(j)], [a + j * 90, tight(j), v.IO], [a + j * 90 + 640, wide(j)]]); }); },
      4: function (mv) { rest(4); CU.forEach(function (q, j) { v.move('p6c' + j, mv, v.drop(q, L(4, '@seven') + j * 55, 460, 90)); }); },
      5: function (mv) { rest(5); var u = Object.assign({}, wide(1), { s: .6, o: 0 }), a = L(5, '@one'); v.move('p6b', mv, [[0, u], [a, u, v.OUT], [a + 200, Object.assign({}, wide(1), { z: 60, s: .8 }), v.IO], [a + 900, BO]]); },
      6: function (mv) { rest(6); v.move('p6t', mv, v.drop(TI, L(6, '@title'), 660, 130)); }, 7: function (mv) { rest(7); up('p6b', mv, BO, L(7, '@sense')); up('p6t', mv, TI, L(7, '@sense')); } } };
  };

  // step 8: the vectors, the texts, the settings. Row 5 and text 5 belong together
  S[8] = function () {
    var s = '', X = [276, 646, 1016], G = X.map(function (x) { return { x: x, y: 348, rx: -9, ry: -13 }; }), at = function (j, i) { return v.on(G[j], { x: 0, y: -120 + i * 60, z: -16 }); }, SE = [v.on(G[2], { x: 0, y: -74, z: -16 }), v.on(G[2], { x: 0, y: 30, z: -16 })], N = [['vectors.npy', 2, '@first'], ['chunks.json', 3, '@second'], ['meta.json', 4, '@third']], T = [['The numbers', '@vectors'], ['The texts', '@texts'], ['The settings', '@settings']];
    s += N.map(function (q, j) { return w.txt(X[j] - 156, 138, q[0], { on: 1, now: [q[1] + q[2]], wait: L(1, '@three') + j * 260 }, B) + w.txt(X[j] - 156, 566, T[j][0], { on: q[1], wait: T[j][1] }, { c: 'k' }); }).join('');
    var r = [0, 1, 2, 3, 4], row = '<span style="display:flex;gap:7px;align-items:center"><span style="margin-right:8px">row #</span>' + [0, 1, 2, 3, 4].map(function (i) { return '<i style="width:20px;height:20px;border-radius:6px;background:' + ['#4680DB', '#8FAFE3', '#5B91E6', '#A9C3F0', '#6E9CE8'][i] + '"></i>'; }).join('') + '</span>';
    s += v.scene(G.map(function (q, j) { return v.shade('s8s' + j, 300, 44, .12) + v.glass('s8g' + j, 312, 350, '', { d: 84, r: 30, e: 8 }); }).join('') + r.map(function (i) { return v.solid('s8v' + i, row.replace('#', i + 1), 250, 50, 'sky', { fs: 23, d: 40 }) + v.solid('s8t' + i, 'text ' + (i + 1), 250, 50, 'sand', { fs: 23, d: 40 }); }).join('') + v.solid('s8m', 'nomic-embed-text', 254, 92, 'violet', { fs: 24, d: 44, sub: 'the model' }) + v.solid('s8d', '768', 254, 92, 'violet', { fs: 26, d: 44, sub: 'the length of a vector' }), { on: 0 }, 's8cam', CAM);
    s += w.block(96, 594, 1088, 50, 'rag/index: together, they are the index', OK[0], OK[1], { on: 5, now: ['5@index'], wait: '@together' });
    function rest(n) { G.forEach(function (q, j) { v.move('s8g' + j, false, [[0, q]]); v.move('s8s' + j, false, [[0, { x: q.x, y: q.y + 196, z: -160 }]]); }); r.forEach(function (i) { v.move('s8v' + i, false, [[0, n > 1 ? at(0, i) : GONE]]); v.move('s8t' + i, false, [[0, n > 2 ? at(1, i) : GONE]]); }); v.move('s8m', false, [[0, n > 3 ? SE[0] : GONE]]); v.move('s8d', false, [[0, n > 3 ? SE[1] : GONE]]); }
    return { s: s, dy: 0, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); sway('s8cam', mv); },
      2: function (mv) { rest(2); r.forEach(function (i) { v.move('s8v' + i, mv, v.drop(at(0, i), L(2, '@vectors') + (4 - i) * 170, 560, 84)); }); },
      3: function (mv) { rest(3); r.forEach(function (i) { var q = at(1, i), d = v.drop(q, L(3, '@texts') + (4 - i) * 170, 560, 84); if (i === 4) { var b = Math.max(L(3, '@text'), d[4][0] + 50); d = d.concat([[b, q, v.IO], [b + 260, Object.assign({}, q, { z: q.z + 90 }), v.IO], [b + 650, Object.assign({}, q, { z: q.z + 90 }), v.IO], [b + 1000, q]]); } v.move('s8t' + i, mv, d); }); var q = at(0, 4), a = L(3, '@row'); v.move('s8v4', mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { z: q.z + 90 }), v.IO], [a + 1650, Object.assign({}, q, { z: q.z + 90 }), v.IO], [a + 2000, q]]); },
      4: function (mv) { rest(4); v.move('s8m', mv, v.drop(SE[0], L(4, '@name'), 640, 84)); v.move('s8d', mv, v.drop(SE[1], L(4, '@length'), 640, 100)); },
      5: function (mv) { rest(5); G.forEach(function (q, j) { v.glow('s8g' + j + 'r', mv, L(5, '@together') + j * 160, 1300); }); } } };
  };

  // step 9: the question goes over all rows, and four of them come out with a score
  S[9] = function () {
    var s = '', G = { x: 336, y: 474, rx: -12, ry: -12 }, R = 700, W = 484, Y = [392, 435, 478, 521], F = [14, 13, 12, 15], CU = [], i;
    for (i = 0; i < 27; i++) CU.push(v.on(G, { x: -180 + i % 9 * 45, y: -58 + Math.floor(i / 9) * 54, z: -18 }));
    var out = function (j) { return { x: R + 38, y: Y[j] - 6, z: 10, rx: -12, ry: -10 }; }, Q = { x: 330, y: 176, z: 20, rx: -10, ry: -10 };
    s += w.txt(100, 318, 'The index: 27 chunks', { on: 0, now: ['3@rows'] }, B);
    s += w.txt(100, 252, 'Its vector', { on: 2, now: ['2@vector'], wait: '@vector' }) + t.vec(216, 233, 11, 2.7, { on: 2, wait: '@vector' });
    // the scores of all 27 chunks for this question: a run of rag/retrieve.py, 28 December 2026
    var SC = [.49, .53, .57, .59, .55, .52, .56, .55, .51, .54, .56, .56, .68, .68, .82, .66, .5, .51, .54, .51, .6, .57, .55, .53, .47, .48, .56], sx = function (i) { return R + 21 + i % 9 * 49.5; }, sy = function (i) { return 190 + Math.floor(i / 9) * 42; }, n = k.nums;
    s += part('<rect class="sheet" x="' + R + '" y="112" width="' + W + '" height="192" rx="12"/>' + text(R + 26, 150, 'The score of each chunk', B), KP({ on: 3, wait: '@compares' })) + SC.map(function (q, i) {
      var p = F.indexOf(i), chip = function (col) { return n.chip(sx(i) - 1, sy(i), 48, q.toFixed(2), col, 34).replace('font-weight:650', 'font-weight:650;font-size:22.2px'); };
      return part(chip(0), KP({ on: 3, wait: L(3, '@compares') + 200 + i * 70 })) + (p < 0 ? '' : part('<rect class="hl" x="' + (sx(i) - 5) + '" y="' + (sy(i) - 21) + '" width="56" height="42" rx="10"/>' + chip(n.C.teal), KP({ on: p ? 5 : 4, now: [p ? '5@four' : '4@first'], wait: p ? '@four' : '@first' })));
    }).join('');
    s += part('<rect class="sheet" x="' + R + '" y="310" width="' + W + '" height="234" rx="12"/>' + text(R + 26, 345, 'The best four', B) + text(R + W - 26, 345, 'Score', { a: 'end', c: 'k' }), KP({ on: 4, now: ['5@four'], wait: 0 }));
    [['Courtesy waiver', '0.82', 4, '@first', '@heading'], ['Fee amount', '0.68', 5, '@next', '@next'], ['When a late fee applies', '0.68', 5, '@returns', '@returns'], ['Credit reporting', '0.66', 5, '@four', '@four']].forEach(function (q, j) { s += part('<rect class="hl" x="' + (R + 12) + '" y="' + (Y[j] - 23) + '" width="' + (W - 24) + '" height="42" rx="9"/>' + text(R + 78, Y[j] + 4, q[0], j ? {} : B), KP({ on: q[2], now: j ? [] : ['4@first'], wait: q[4] })) + w.txt(R + W - 26, Y[j] + 4, q[1], { on: q[2], wait: q[3] }, { a: 'end', s: w.bold }); });
    s += v.scene(v.shade('q9s', 460, 44, .12) + v.glass('q9g', 500, 208, '', { d: 84, r: 30, e: 8 }) + CU.map(function (q, j) { return v.solid('q9' + j, '', 34, 34, 'sand', { d: 24, r: 8 }); }).join('') + v.solid('q9q', 'Can you waive my late fee?', 410, 78, 'sky', { fs: 26, d: 50 }), { on: 0 }, 'q9cam', CAM);
    s += k.duo(R, 549, W, 'What comes back', 'The text, and the name of its page', { on: 5, now: ['5@text'], wait: '@returns' }, '#7FA487', 0, { on: 5, wait: '@text' });
    function rest(n) { v.move('q9g', false, [[0, G]]); v.move('q9s', false, [[0, { x: G.x, y: G.y + 130, z: -160 }]]); v.move('q9q', false, [[0, n > 0 ? Q : GONE]]); CU.forEach(function (q, j) { var p = F.indexOf(j); v.move('q9' + j, false, [[0, p === 0 && n > 3 || p > 0 && n > 4 ? out(p) : q]]); }); }
    function go(mv, j, p, a) { if (!mv) return; var q = CU[j]; v.move('q9' + j, true, [[0, q], [a, q, v.IO], [a + 280, Object.assign({}, q, { y: q.y - 20, z: q.z + 110 }), v.IO], [a + 900, out(p)]]); }
    return { s: s, dy: 2, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); sway('q9cam', mv); v.move('q9q', mv, v.drop(Q, L(1, '@can'), 640, 70)); }, 2: function (mv) { rest(2); up('q9q', mv, Q, L(2, '@turns')); },
      3: function (mv) { rest(3); CU.forEach(function (q, j) { up('q9' + j, mv, q, L(3, '@compares') + j * 70); }); v.glow('q9gr', mv, L(3, '@compares'), 1700); },
      4: function (mv) { rest(4); go(mv, 14, 0, L(4, '@chunk')); }, 5: function (mv) { rest(5); go(mv, 13, 1, L(5, '@next')); go(mv, 12, 2, L(5, '@returns')); go(mv, 15, 3, L(5, '@four')); } } };
  };

  // step 13: the page is new, the index is old. Ingest makes it new
  S[13] = function () {
    k.dir = 'help-bot';
    var s = '', X = 96, W = 500, R = 620, RW = 564, G = { x: 336, y: 406, rx: -14, ry: -10 }, K0 = v.on(G, { x: 0, y: 1, z: -16 }), F = { x: 500, y: 470, z: 60, rx: -10, ry: -8, rz: 0, s: .72 }, ln = function (y, q, op, bad) { return w.cmd(R + 14, y, RW - 28, q, op, bad); };
    s += w.ide(X, 112, W, 166, 'late-fees.md', { on: 1, now: ['1@page'], wait: 0 }) + w.src(X + 12, 194, W - 24, 4, '## Fee amount', { on: 1, wait: 0 }) + w.src(X + 12, 236, W - 24, 5, 'The late fee is $30.', { on: 1, off: '1@edits', wait: 0 }) + w.src(X + 12, 236, W - 24, 5, 'The late fee is ' + st('$25') + '.', { on: 1, now: ['1@edits'], wait: '@edits' });
    s += w.txt(X, 314, 'The index: the chunk “Fee amount”', { on: 0, now: ['3@search'] }, B);
    s += v.scene(v.shade('i9s', 430, 40, .12) + v.glass('i9g', 460, 100, '', { d: 74, r: 24, e: 7 }) + v.solid('i9o', 'The late fee is $30.', 400, 70, 'sand', { fs: 25, d: 46 }) + v.solid('i9x', 'The late fee is $30.', 400, 70, 'clay', { fs: 25, d: 46 }) + v.solid('i9n', 'The late fee is $25.', 400, 70, 'mint', { fs: 25, d: 46 }), { on: 0 }, 'i9cam', CAM);
    // the program prints the heading of a chunk; its text stands in the index at the left. Real runs: 0.903 with the old fee, 0.910 with the new one
    var ask = ['$ uv run python -m rag.retrieve \\', '    "How much is the late fee?"'];
    s += w.term(R, 112, RW, 380, 'Terminal: the first result', { on: 2, now: [], wait: 0 }) + ln(180, ask[0], { on: 2, now: ['2@asks'], wait: '@asks' }) + ln(214, ask[1], { on: 2, now: ['2@asks'], wait: '@asks+150' }) + ln(250, '  0.903  keep  ' + no('late-fees.md &gt; Fee amount'), { on: 2, now: ['2@score'], wait: '@finds' }, 1);
    s += w.typ('ty13', R + 14, 302, RW - 28, '$ uv run python -m rag.ingest', { on: 4, now: ['4@ingest'], wait: 0 }, 50, 40) + ln(338, 'Indexed 27 chunks, 768 dims, ...', { on: 4, wait: '@and' }) + ln(390, ask[0], { on: 4, wait: '@now' }) + ln(424, ask[1], { on: 4, wait: '@now+100' }) + ln(462, '  0.910  keep  ' + yes('late-fees.md &gt; Fee amount'), { on: 4, now: ['4@finds'], wait: '@finds' });
    s += w.ide(X, 512, 1088, 134, '.github/workflows/index.yml', { on: 5, now: ['5@github'], wait: 0 }, 'two lines of the file: a push of a help page starts ingest') + w.src(X + 12, 588, 1064, 5, '    ' + kw('paths') + ': [' + st('"rag/docs/**"') + ']', { on: 5, now: ['5@change'], wait: '@github' }) + w.src(X + 12, 624, 1064, 12, '      - run: uv run python -m rag.ingest', { on: 5, now: ['5@runs'], wait: '@runs' });
    function rest(n) { v.move('i9g', false, [[0, G]]); v.move('i9s', false, [[0, { x: G.x, y: G.y + 70, z: -160 }]]); v.move('i9o', false, [[0, n < 2 ? K0 : GONE]]); v.move('i9x', false, [[0, n === 2 || n === 3 ? K0 : GONE]]); v.move('i9n', false, [[0, n > 3 ? K0 : GONE]]); }
    return k.typed({ s: s, dy: 0, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); sway('i9cam', mv); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@old'), z = Object.assign({}, K0, { s: .001 }), h = Object.assign({}, K0, { y: K0.y - 10, z: K0.z + 40 }); v.move('i9o', true, [[0, K0], [a, K0, v.IO], [a + 260, h], [a + 261, z]]); v.move('i9x', true, [[0, z], [a + 260, z], [a + 261, h, v.IO], [a + 640, K0]]); },
      3: function (mv) { rest(3); v.glow('i9gr', mv, L(3, '@search'), 1500); },
      4: function (mv) { rest(4); if (!mv) return; var a = L(4, '@ingest'), q = Object.assign({}, K0, { y: K0.y + 90, z: K0.z + 130, o: 0 }); v.move('i9x', true, [[0, K0], [a, K0, v.IO], [a + 300, Object.assign({}, K0, { z: K0.z + 130 }), v.IN], [a + 700, q]]); v.move('i9n', true, v.drop(K0, a + 800, 640, 36)); }, 5: function () { rest(5); } } }, 5);
  };

  // step 16: pages, ingest, the tray with three things, the search, the customer
  S[16] = function () {
    var s = '', G = { x: 640, y: 214, rx: -13, ry: -8 }, at = function (i) { return v.on(G, { x: (i - 1) * 144, y: 0, z: -16 }); }, P = [0, 1, 2].map(function (i) { return { x: 170 + i * 8, y: 172 + i * 42, z: i * 26, rx: -13, ry: -12 }; }), N = [['Numbers', 'sky'], ['Texts', 'sand'], ['Model', 'violet']], A = { x: 1082, y: 300, z: 20, rx: -13, ry: -8 }, Q = { x: 1082, y: 176, z: 0, rx: -13, ry: -8 };
    s += w.txt(100, 330, 'Help pages', { on: 1, now: [], wait: 0 }) + w.ar('M286,214 H374', [386, 214], { on: 1, now: [], wait: '@cuts' }) + w.txt(330, 188, 'ingest', { on: 1, now: ['1@ingest', '4@ingest'], wait: 0 }, { a: 'middle', s: w.bold }) + w.txt(426, 330, 'The index', { on: 2, now: [], wait: 0 }, B);
    s += v.scene(v.shade('z9s', 440, 40, .12) + v.glass('z9g', 470, 104, '', { d: 74, r: 24, e: 7 }) + P.map(function (q, i) { return v.solid('z9p' + i, i === 2 ? 'late-fees.md' : '', 176, 62, 'slate', { fs: 22, d: 18, r: 10 }); }).join('') + N.map(function (q, i) { return v.solid('z9n' + i, q[0], 134, 72, q[1], { fs: 24, d: 44 }); }).join('') + v.solid('z9q', 'A question', 200, 66, 'blue', { fs: 24, d: 40 }) + v.solid('z9a', 'The best chunks', 220, 66, 'mint', { fs: 24, d: 40 }), { on: 0 }, 'z9cam', CAM);
    s += w.ar('M968,190 H906', [894, 190], { on: 3, wait: '@search' }, NAVY, { a: 180 }) + w.txt(932, 164, 'search', { on: 3, now: ['3@search'], wait: 0 }, { a: 'middle', s: w.bold }) + w.ar('M890,256 C910,300 930,302 952,302', [964, 302], { on: 3, wait: '@returns' }, k.GREEN);
    s += part('<path d="M170,346 C170,400 330,400 330,250" fill="none" stroke="#7FA487" stroke-width="3" stroke-dasharray="4 9" stroke-linecap="round"/>', KP({ on: 4, wait: '@change' })) + w.txt(196, 420, 'After each change', { on: 4, now: ['4@change'], wait: '@change' }, w.G) + t.msg(620, 382, ['How much is the late fee?'], { on: 4, wait: '@customer' }) + t.msg(1000, 382, ['It is $25.'], { on: 4, now: ['4@new'], wait: '@hears' }, { fill: '#fff' });
    s += part('<rect x="96" y="506" width="1088" height="118" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 550, 'Your turn', B), KP({ on: 5, wait: 0 })) + k.num(286, 542, 1, { on: 5, wait: '@take' }) + w.txt(314, 550, 'Build an index of a folder of your own notes', { on: 5, now: [], wait: '@take' }) + k.num(286, 594, 2, { on: 6, wait: 0 }) + w.txt(314, 602, 'Change one note, and ask for it: is it the old text?', { on: 6, wait: '@change' });
    function rest(n) { v.move('z9g', false, [[0, G]]); v.move('z9s', false, [[0, { x: G.x, y: G.y + 70, z: -160 }]]); P.forEach(function (q, i) { v.move('z9p' + i, false, [[0, q]]); }); N.forEach(function (q, i) { v.move('z9n' + i, false, [[0, n > 1 ? at(i) : GONE]]); }); v.move('z9q', false, [[0, n > 2 ? Q : GONE]]); v.move('z9a', false, [[0, n > 2 ? A : GONE]]); }
    var go = {}; [0, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); sway('z9cam', mv); up('z9p2', mv, P[2], L(1, '@cuts')); };
    go[2] = function (mv) { rest(2); ['@numbers', '@texts', '@model'].forEach(function (q, i) { v.move('z9n' + i, mv, v.drop(at(i), L(2, q), 620, 90)); }); };
    go[3] = function (mv) { rest(3); v.move('z9q', mv, v.slide(Q, L(3, '@question'), 640, 60)); v.move('z9a', mv, v.drop(A, L(3, '@returns'), 620, 60)); };
    go[4] = function (mv) { rest(4); up('z9p2', mv, P[2], L(4, '@change')); up('z9n1', mv, at(1), L(4, '@ingest')); v.glow('z9gr', mv, L(4, '@ingest'), 1500); };
    return { s: s, dy: 6, go: go };
  };
})();
