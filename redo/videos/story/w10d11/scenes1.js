/* Steps 2 to 9: the report, the receipts, the pairs, one row, the four gates, the code, real words without a proof, a list or a model */
(function () {
  var S = KIT.S, k = KIT, h = k.h, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, C = k.tokd, RED = '#C07F6E', GREY = '#8DA3C4', NONE = { x: 0, y: 0, o: 0 }, FLAT = [2600, '50% 45%'], B = { s: 'font-weight:650' };
  k.BR = { s: 'font-weight:650;fill:#8E4636' }; k.GR = { s: 'font-weight:650;fill:#4C7A57' }; var BR = k.BR, GR = k.GR;
  k.runs3 = function (id, n, bad, x, y, step, w0) {
    var X = '<path d="M6 6l12 12M18 6L6 18"/>', V = '<path d="M5 12.500l4.600 4.600L19 7.500"/>', mid = function (s, c) { return v.icon(s, 24, c).replace('margin-left:auto', ''); }, at = function (i) { return { x: x + i * step, y: y, z: 0, rx: -16 }; }, i, H = '';
    for (i = 0; i < n; i++) H += v.solid(id + i, bad.indexOf(i) < 0 ? mid(V, '#2F6B4C') : mid(X, '#fff'), w0 || 46, 46, bad.indexOf(i) < 0 ? 'mint' : 'clay', { d: 26 });
    return { h: H, rest: function (on) { for (var i = 0; i < n; i++) v.move(id + i, false, [[0, on ? at(i) : NONE]]); }, come: function (a, gap) { for (var i = 0; i < n; i++) v.move(id + i, true, v.drop(at(i), a + i * gap, 380, 14)); } };
  };

  // step 2: the claims, the two pages, ten runs
  S[2] = function () {
    var s = '', V = 420, Y = function (i) { return { x: 720 + i * 296, y: 220, z: 0, ry: -20, rx: -5 }; }, F = k.runs3('b2r', 10, [0, 1, 2, 3, 4, 6, 7, 8, 9], 600, 440, 62, 50);
    s += w.who('Helen', 150, 520, 1.4, { on: 0, now: ['1@helen'] }) + w.paper(96, 112, V, 252, '12 claims, 4 billers', NAVY, { on: 1, now: ['1@claims'], wait: '@twelve' }) + [['City Power: a fee of 1.5%', 1, '@billers'], ['Aqua Water: cards are free', 2, '@card'], ['Metro Gas: due on the 5th', 1, '@billers'], ['...', 1, '@billers']].map(function (q, i) { return w.txt(122, 214 + i * 42, q[0], { on: q[1], now: i === 1 ? ['2@card'] : [], wait: q[2] }); }).join('');
    s += v.scene(v.shade('b2u', 260, 60, .15) + v.shade('b2v', 260, 60, .15) + v.solid('b2a', k.signed('document', 'late fee: 1.5%', 30), 252, 150, 'slate', { d: 60, fs: 29, r: 20, sub: 'version 1' }) + v.solid('b2b', k.signed('document', 'late fee: 2%', 30), 252, 150, 'mint', { d: 60, fs: 29, r: 20, sub: 'version 2' }) + v.solid('b2p', k.signed('document', 'The pages', 32), 252, 150, 'sand', { d: 60, fs: 31, r: 20 }) + v.solid('b2m', k.signed('llm', 'Small model', 32), 252, 150, 'blue', { d: 60, fs: 31, r: 20 }) + F.h, { on: 1, wait: 0 }, 'b2c', FLAT) + w.txt(858, 346, 'The same task, ten times', { on: 3, off: 4, wait: '@ten' }, { a: 'middle', s: B.s });
    s += w.txt(858, 346, 'Two versions of the City Power page', { on: 4, wait: '@versions' }, { a: 'middle', s: B.s }) + w.txt(574, 512, '9 of 10 runs took version 1', { on: 5, now: [], wait: '@nine' }, BR) + d.duo(574, 532, 610, 'The quote is real, word for word', 'But it is not true any more', { on: 6, now: ['6@quote'], wait: '@quote' }, RED, { on: 6, wait: '@true' }) + w.note(1184, 390, 'Real runs: qwen3.5:4b, invented pages', { on: 3, wait: '@model' }, 'end');
    function rest(n) { [0, 1].forEach(function (i) { v.move(i ? 'b2b' : 'b2a', false, [[0, n >= 4 ? Y(i) : NONE]]); v.move(i ? 'b2v' : 'b2u', false, [[0, n >= 4 ? { x: Y(i).x + 4, y: 316, z: -60 } : NONE]]); }); F.rest(n >= 5); v.move('b2p', false, [[0, n >= 1 && n < 4 ? Y(0) : NONE]]); v.move('b2m', false, [[0, n === 3 ? Y(1) : NONE]]); }
    var go = {}; [0, 2, 6].forEach(function (n) { go[n] = function () { rest(n); }; }); [[1, 'b2p', 0, '@pages'], [3, 'b2m', 1, '@model']].forEach(function (q) { go[q[0]] = function (mv) { rest(q[0]); if (mv) v.move(q[1], true, v.drop(Y(q[2]), Math.max(20, L(q[0], q[3], 0)), 620, 140)); }; });
    go[4] = function (mv) { rest(4); if (mv) [0, 1].forEach(function (i) { v.move(i ? 'b2b' : 'b2a', true, v.drop(Y(i), Math.max(20, L(4, '@two', 0)) + i * 500, 620, 140)); }); };
    go[5] = function (mv) { rest(5); if (mv) F.come(Math.max(20, L(5, '@nine', -300)), 130); };
    return { s: s, go: go };
  };

  // step 3: the clerk and the receipts. Step 4: the pairs
  S[3] = function () {
    var s = h.office('1@helen 2@she', '3@clerk'), X = 700, o = h.o;
    s += w.paper(X, 112, 484, 156, 'Helen: costs of the trip', NAVY, { on: 2, now: ['2@report'], wait: '@report' }) + w.txt(X + 26, 212, 'Hotel', { on: 2, now: ['5@hotel'], wait: '@costs' }) + w.txt(X + 458, 212, '$120', { on: 2, wait: '@costs' }, { a: 'end', s: B.s }) + w.txt(X + 26, 248, 'Taxi', { on: 2, wait: '@costs' }) + w.txt(X + 458, 248, '$18', { on: 2, wait: '@costs' }, { a: 'end', s: B.s });
    s += h.rec(X, 300, 226, 116, 'Hotel', [['3 May', '$120']], { on: 2, off: 5, now: ['2@receipt', '3@receipt'], wait: '@receipt' }) + h.rec(X + 258, 300, 226, 116, 'Taxi', [['3 May', '$18']], { on: 2, off: 5, now: ['3@one'], wait: L(2, '@receipt') + 300 });
    s += h.rec(X, 300, 226, 116, 'Lunch', [['3 May', '$14']], { on: 5, now: ['5@lunch'], wait: '@lunch' }) + w.txt(X + 258, 350, 'Real, but it does', { on: 5, wait: '@prove' }, BR) + w.txt(X + 258, 384, 'not prove the hotel', { on: 5, wait: '@prove' }, BR);
    s += [['Is it real?', '@real'], ['Is it from this trip?', '@trip'], ['Does it show the line?', '@line']].map(function (q, i) { return d.num(X + 16, 486 + i * 48, i + 1, { on: 4, now: ['4' + q[1]], wait: q[1] }) + w.txt(X + 46, 494 + i * 48, q[0], { on: 4, wait: q[1] }, B); }).join('') + w.note(1184, 634, 'Example costs', { on: 2, wait: '@costs' }, 'end');
    return { s: s };
  };
  S[4] = function () {
    var s = '', Y = 112, H = 124, P = [['A line of the report', 'Hotel, $120', 'The claim', 'One sentence to check', 1, 0, '@claim'], ['The receipt', 'From the hotel', 'The quote', 'The exact words from a page', 2, '@receipt', '@quote'], ['The date on the receipt', '3 May', 'The version of the page', 'It says which text it was', 3, '@date', '@version'], ['The clerk', 'Looks at each receipt', 'The checker', 'A small program', 4, '@clerk', '@checker']];
    P.forEach(function (p, i) { var y = Y + i * H; s += d.duo(96, y, 440, p[0], p[1], { on: i ? p[4] : 0, now: [p[4] + (p[5] || '@line')], wait: p[5] }, '#C79C8C', {}, { c: 'k' }) + w.ar('M552,' + (y + 47) + ' H656', [668, y + 47], { on: p[4], wait: p[6] }) + d.duo(684, y, 500, p[2], p[3], { on: p[4], now: [p[4] + p[6]], wait: p[6] }, NAVY); });
    return { s: s + w.txt(96, 626, 'A receipt never changes. A web page does.', { on: 5, now: [], wait: '@receipt' }, BR), dy: -4 };
  };

  // step 5: one row of the ledger
  S[5] = function () {
    var s = '', X = 96, W = 1088, R = [['{ ' + C.p('"claim"') + ': ' + C.s('"C01"') + ',', '2@claim', 'One sentence', 2, '@one'], ['  ' + C.p('"page"') + ': ' + C.s('"P03"') + ',', '3@page', 'The source', 3, '@page'], ['  ' + C.p('"version"') + ': 2,', '3@version', 'The way back', 3, '@way'], ['  ' + C.p('"quote"') + ': ' + C.s('"A late fee of 2% applies after 15 days past the due date."') + ',', '4@quote', '', 4, '@quote'], ['  ' + C.p('"stance"') + ': ' + C.s('"refutes"') + ' }', '5@refutes', 'Supports, or refutes', 5, '@supports']];
    s += w.ide(X, 112, W, 270, 'ledger.jsonl, one row', { on: 0, now: ['1@file'] }) + R.map(function (q, i) { return w.src(X + 8, 186 + i * 42, W - 16, i + 1, q[0], { on: 0, now: [q[1]] }); }).join('');
    s += [0, 1, 2, 4].map(function (i) { var q = R[i]; return part(k.text(X + W - 30, 194 + i * 42, q[2], { a: 'end', s: 'fill:#9FB4DA' }), KP({ on: q[3], wait: q[4] })); }).join('');
    s += d.duo(96, 416, 520, 'The claim C01', 'City Power: a late fee of 1.5%', { on: 2, now: ['2@claim'], wait: '@claim' }, NAVY) + d.duo(664, 416, 520, 'Copy the quote', 'Do not type it again with other words', { on: 4, now: ['4@copied'], wait: '@copied' }, GREEN, { on: 4, wait: '@type' }) + d.duo(96, 534, 520, 'Supports', 'It shows that the claim is right', { on: 5, now: ['5@supports'], wait: '@supports' }, GREEN) + d.duo(664, 534, 520, 'Refutes', 'It shows that the claim is wrong', { on: 5, now: ['5@refutes'], wait: '@refutes' }, RED, { on: 5, wait: '@wrong' });
    return { s: s };
  };

  // step 6: four gates in a line. A row block goes through, or it falls in front of its gate
  k.gates4 = function (id, names) { return names.map(function (n, i) { return v.shade(id + 'u' + i, 170, 40, .14) + v.solid(id + 'a' + i, '', 30, 170, 'violet', { d: 46, r: 11 }) + v.solid(id + 'b' + i, '', 30, 170, 'violet', { d: 46, r: 11 }) + v.solid(id + 'c' + i, n, 184, 50, 'violet', { d: 46, fs: 26, r: 14 }); }).join(''); };
  k.gateSet = function (id, i, x, y, on, z) { z = z || 1; var P = function (dx, dy) { return { x: x + dx * z, y: y + dy * z, z: 0, ry: -28, rx: -4, s: z }; }; [['a', -66, 10], ['b', 66, 10], ['c', 0, -92]].forEach(function (q) { v.move(id + q[0] + i, false, [[0, on ? P(q[1], q[2]) : NONE]]); }); v.move(id + 'u' + i, false, [[0, on ? { x: x, y: y + 106 * z, z: -40, s: z } : NONE]]); };
  S[6] = function () {
    var s = '', X = [366, 604, 842, 1080], Y = 236, Q = function (x, m) { return Object.assign({ x: x, y: Y + 22, z: 26, ry: -22, rx: -4 }, m); }, W1 = ['@page', '@quote', '@current', '@carry'], N = ['The page exists', 'Word for word', 'Not an old page', 'It proves the claim'], BAD = { 2: ['an invented quote', 1], 3: ['the old quote', 2], 4: ['no proof', 3] };
    s += v.scene(k.gates4('f6', ['1. Page', '2. Words', '3. Version', '4. Claim']) + v.solid('f6r', 'row', 112, 58, 'mint', { d: 40, fs: 28, r: 15 }) + v.solid('f6s', 'row', 112, 58, 'sand', { d: 40, fs: 28, r: 15 }) + v.solid('f6t', 'row', 112, 58, 'clay', { d: 40, fs: 28, r: 15 }), { on: 0 }, 'f6c', FLAT);
    X.forEach(function (x, i) { s += d.num(x, 250, i + 1, { on: 1, off: i + 2, wait: L(1, '@four', 0) + i * 200 }); });
    X.forEach(function (x, i) { s += w.txt(x, 396, N[i], { on: i + 2, now: [i + 2 + W1[i]], wait: W1[i] }, { a: 'middle', s: B.s }); });
    s += [['An invented quote', 'It is on no page', 3, '@invented', '@stops'], ['An old quote', 'Real, but the page changed', 4, '@old', '@stops'], ['A quote on another topic', 'Real and new, but no proof', 5, '@prove', '@sentence']].map(function (q, i) { return d.duo(96 + i * 370, 446, 348, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, RED, { on: q[2], wait: q[4] }); }).join('') + w.ltag('A row counts only with all four', 96, 590, { on: 6, now: ['6@four'], wait: '@counts' });
    function rest(n) { X.forEach(function (x, i) { k.gateSet('f6', i, x, Y, n >= i + 2 || n >= 6); }); v.move('f6r', false, [[0, n >= 6 ? Q(1080) : n < 3 ? Q(150) : NONE]]); v.move('f6s', false, [[0, NONE]]); v.move('f6t', false, [[0, n >= 3 && n < 6 ? Q(X[n - 2] - 96, { y: Y + 74 }) : NONE]]); }
    var go = { 0: function () { rest(0); }, 1: function () { rest(1); } };
    [2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return; var i = n - 2, a = Math.max(20, L(n, W1[i], 300)); [['a', -66, 10, 0], ['b', 66, 10, 100], ['c', 0, -92, 340]].forEach(function (q) { v.move('f6' + q[0] + i, true, v.drop({ x: X[i] + q[1], y: Y + q[2], z: 0, ry: -28, rx: -4 }, a + q[3], 500, 100)); });
      if (n > 2) { var b = Math.max(a + 1400, L(n, ['@invented', '@old', '@words'][n - 3], 0)), p = [[0, Q(130, { s: .001 })], [b - 700, Q(130, { s: .001 }), v.OUT], [b - 640, Q(150), v.IO], [b, Q(X[i] - 40), v.OUT], [b + 200, Q(X[i] - 84), v.IN], [b + 460, Q(X[i] - 96, { y: Y + 74 })]]; v.move('f6s', true, p); v.tint('f6s', 'f6t', p, b - 40, 200); } }; });
    go[6] = function (mv) { rest(6); if (mv) { var a = Math.max(20, L(6, '@row', 0)); v.move('f6r', true, [[0, Q(130, { s: .001 })], [a, Q(130, { s: .001 }), v.OUT], [a + 200, Q(150), v.IO], [a + 1900, Q(1080)]]); } };
    return { s: s, go: go };
  };

  // step 7: check_row() of the lab
  S[7] = function () {
    k.dir = 'bills'; var s = '', X = 96, W = 1088, y = function (i) { return 182 + i * 35; }, F = [[C.k('if') + ' pid ' + C.k('not in') + ' P ' + C.k('or') + ' v ' + C.k('not in') + ' P[pid][' + C.s('"versions"') + ']:', '1@page'], ['    ' + C.k('return') + ' ' + C.s('"unknown page or version"'), '1@version'], [C.k('if') + ' norm(q) ' + C.k('not in') + ' norm(P[pid][' + C.s('"versions"') + '][v]):', '2@compares'], ['    ' + C.k('return') + ' ' + C.s('"quote not found on the page"'), '2@text'], [C.k('if') + ' v != current(pid):', '3@newest'], ['    ' + C.k('return') + ' f' + C.s('"stale: {pid} is at version {current(pid)}"'), '3@version 4@stale'], ['...   ' + C.c('# then the words of the claim'), '']];
    s += w.ide(X, 112, W, 308, 'research/ledger.py, check_row()', { on: 0, now: ['1@code'] }) + F.map(function (q, i) { return w.src(X + 8, y(i), W - 16, i + 1, q[0], { on: 0, now: q[1] ? q[1].split(' ') : [] }); }).join('');
    s += w.term(X, 440, W, 142, 'Terminal', { on: 4, now: ['4@writes'], wait: '@old' }) + w.cmd(X + 8, 508, W - 16, '$ uv run python -m research.ledger ledger.jsonl', { on: 4, wait: '@old' }) + w.cmd(X + 8, 546, W - 16, '<tspan fill="#FFA39A">C01 P03 v1 supports REJECT: stale: P03 is at version 2</tspan>', { on: 4, now: ['4@stale'], wait: '@stale' }, 1) + w.ltag('No model: the same answer each time', X, 616, { on: 5, now: ['5@model', '5@same'], wait: '@model' }) + w.note(1184, 612, 'Shortened. Real output of the lab', { on: 4, wait: '@writes' }, 'end');
    return { s: s };
  };

  // step 8: the words that a good quote must have
  S[8] = function () {
    var s = '', SL = { x: 400, y: 326, z: 0, ry: -16, rx: -5 }, ON = function (p, m) { return v.on(SL, Object.assign({ x: 0, y: 0, z: 30 }, p, m)); }, BD = { x: 640, y: 500, z: 60, ry: -16, rx: -5 };
    s += w.txt(96, 146, 'The claim: a late fee may not exceed 5%', { on: 1, now: [], wait: '@claim' }, B) + v.scene(v.shade('h8u', 560, 70, .15) + v.solid('h8s', '', 560, 190, 'slate', { d: 60, r: 22 }) + v.solid('h8a', 'The Board reviews fee rules', 440, 66, 'violet', { d: 36, fs: 28, r: 16 }) + v.solid('h8b', 'The Board reviews fee rules', 440, 66, 'clay', { d: 36, fs: 28, r: 16 }) + v.solid('h8c', '... may not exceed 5% ...', 440, 66, 'mint', { d: 36, fs: 28, r: 16 }), { on: 0 }, 'h8z', FLAT);
    s += w.txt(400, 338, 'Check 4: the claim', { on: 0, off: 2 }, { a: 'middle', s: 'font-weight:650;font-size:30px' });
    s += w.txt(400, 214, 'What the quote must have', { on: 4, wait: '@words' }, { a: 'middle', s: B.s });
    s += d.duo(780, 112, 404, 'Is it on the page?', 'Yes, word for word', { on: 2, now: ['2@there'], wait: '@there' }, GREEN, { on: 2, wait: '@word' }) + d.duo(780, 230, 404, 'Does it prove the 5%?', 'No. It is a receipt for lunch', { on: 3, now: ['3@five'], wait: '@five' }, RED, { on: 3, wait: '@receipt' }) + d.duo(780, 348, 404, 'The list for this claim', 'may not exceed 5%', { on: 4, now: ['4@helen'], wait: '@helen' }, NAVY, { on: 4, wait: '@exceed' }) + part('<rect x="780" y="457" width="404" height="34" rx="8" fill="#15171A"/>', KP({ on: 5, off: 6, wait: '@rejects' })) + w.cmd(782, 474, 400, '<tspan fill="#FFA39A">does not support</tspan>', { on: 5, off: 6, now: [], wait: '@rejects' }, 1) + w.txt(780, 566, 'Everybody can read the list', { on: 6, wait: '@read' }, GR);
    // the words that the quote must have: an empty place in the box
    s += part('<rect x="186" y="290" width="428" height="72" rx="16" fill="#F7FAFE" fill-opacity=".55" stroke="#2C4273" stroke-width="2.4" stroke-dasharray="9 7"/>' + k.text(400, 335, '... may not exceed 5% ...', { a: 'middle', s: 'font-weight:650;font-size:28px' }), KP({ on: 4, off: '6@simple', wait: '@may' }));
    var E8 = Object.assign({}, BD, { x: 420, y: 530, rz: 0 });
    function rest(n) { v.move('h8s', false, [[0, SL]]); v.move('h8u', false, [[0, { x: 406, y: 450, z: -60 }]]); v.move('h8a', false, [[0, n === 4 ? E8 : n >= 2 && n < 4 ? ON({ y: 0 }) : NONE]]); v.move('h8b', false, [[0, n === 5 ? Object.assign({}, BD, { x: 420, y: 530 }) : NONE]]); v.move('h8c', false, [[0, n >= 6 ? ON({ y: 0 }) : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) v.move('h8a', true, v.drop(ON({ y: 0 }), Math.max(20, L(2, '@quote', 0)), 600, 130)); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) { var a = Math.max(20, L(4, '@words', 0)), p = ON({ y: 0 }); v.move('h8a', true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { z: (p.z || 0) + 90 }), v.IO], [a + 900, E8]]); } },
      5: function (mv) { rest(5); if (mv) { var a = Math.max(20, L(5, '@checker', 0)), p = E8, e = Object.assign({}, BD, { x: 420, y: 530 }), wy = [[0, p], [a, p, v.OUT], [a + 240, Object.assign({}, p, { z: (p.z || 0) + 50 }), v.IN], [a + 600, e]]; v.move('h8a', true, wy); v.tint('h8a', 'h8b', wy, a, 240); } },
      6: function (mv) { rest(6); if (mv) v.move('h8c', true, v.drop(ON({ y: 0 }), Math.max(20, L(6, '@simple', 0)), 600, 130)); } } };
  };

  // step 9: a list of words, or a model
  S[9] = function () {
    return { s: d.table(96, 112, 1088, [124, 420, 810], ['', 'A list of words', 'A second model'], [[['The same pair, 10 times', 1, '@pairs', B], ['The same answer', 3, '@same', GR], ['4 pairs right each time', 2, '@four', GR]], [['The other pairs', 2, '@three', B], ['The same answer', 3, '@same', GR], ['3 pairs: yes, then no', 2, '@three', BR]], [['A quote with other words', 3, '@other', B], ['A person adds them', 4, '@adds', GR], ['It can know them', 3, '@other', GR]]], { h: 92 }) + w.txt(420, 407, 'It does not know them', { on: 3, off: '4@adds', wait: '@not' }, { c: 'badt' }) + d.duo(96, 476, 640, 'Start with the list', 'If a good quote uses other words, add them', { on: 4, now: ['4@list'], wait: '@start' }, GREEN, { on: 4, wait: '@adds' }) + w.note(1184, 612, 'Real test: qwen3.5:4b, seven pairs, ten times each', { on: 1, wait: '@seven' }, 'end') };
  };
})();
