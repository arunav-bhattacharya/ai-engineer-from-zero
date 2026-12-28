/* Steps 10 to 17: 120 rows, three verdicts, the row that is missing, one page at a time, where you need it, how much, dos and don'ts, the whole picture */
(function () {
  var S = KIT.S, k = KIT, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, C = k.tokd, RED = '#C07F6E', GREY = '#8DA3C4', NONE = { x: 0, y: 0, o: 0 }, FLAT = [2600, '50% 45%'], B = { s: 'font-weight:650' }, BR = k.BR, GR = k.GR;

  // step 10: ten runs, twelve claims. The clay blocks stand where the rows of the real runs failed
  S[10] = function () {
    var s = '', h = '', X0 = 172, Y0 = 188, DX = 50, DY = 38, i, r, c, OLD = function (r, c) { return c === 0 && r !== 5; }, NOT = function (r, c) { return c === 5 || c === 8; }, id = function (r, c) { return 'g0r' + r + 'c' + c; }, at = function (r, c) { return { x: X0 + c * DX, y: Y0 + r * DY, z: 0, rx: -14 }; };
    for (r = 0; r < 10; r++) for (c = 0; c < 12; c++) h += v.solid(id(r, c) + 'b', '', 40, 28, 'sky', { d: 16, r: 8 }) + (OLD(r, c) || NOT(r, c) ? v.solid(id(r, c) + 'x', '', 40, 28, 'clay', { d: 16, r: 8 }) : v.solid(id(r, c), '', 40, 28, 'mint', { d: 16, r: 8 })) + (NOT(r, c) ? v.solid(id(r, c) + 'y', '', 40, 28, 'violet', { d: 16, r: 8 }) : '');
    s += w.txt(448, 146, 'Twelve claims', { on: 1, wait: '@twelve' }, { a: 'middle', s: B.s }) + part('<text transform="translate(120,360) rotate(-90)" text-anchor="middle" style="font-size:24px;font-weight:650;fill:' + NAVY + '">Ten runs</text>', KP({ on: 1, wait: '@ten' })) + v.scene(h, { on: 1, wait: 0 }, 'g0z', [3200, '36% 50%']);
    s += w.txt(790, 160, '120 rows', { on: 1, now: [], wait: '@hundred' }, { s: 'font-weight:700;font-size:38px' }) + w.txt(790, 212, '91 accepted', { on: 2, now: [], wait: '@accepted' }, GR) + w.txt(1000, 212, '29 rejected', { on: 2, now: [], wait: '@rejected' }, BR);
    s += d.duo(790, 246, 394, 'Invented quotes: 0', 'It had each page in front of it', { on: 3, now: ['3@invented'], wait: '@invented' }, GREEN, { on: 3, wait: '@front' }) + d.duo(790, 360, 394, '9 rows: old', 'Claim 1, from the old page', { on: 4, now: ['4@old'], wait: '@old' }, RED) + d.duo(790, 474, 394, '20 rows: no proof', 'Claims 6 and 9', { on: 4, now: ['4@carry'], wait: '@twenty' }, '#84749B', { on: 4, wait: '@carry' });
    s += w.ltag('Real words in the wrong place', 148, 596, { on: 5, now: ['5@real'], wait: '@real' }) + w.note(1184, 604, 'Real runs: qwen3.5:4b', { on: 1, wait: '@runs' }, 'end');
    function each(f) { for (var r = 0; r < 10; r++) for (var c = 0; c < 12; c++) f(r, c, OLD(r, c), NOT(r, c)); }
    // blue: not checked yet; green: accepted; clay: rejected; sand: rejected, because it does not carry the claim
    function rest(n) { each(function (r, c, o, x) { var p = at(r, c), put = function (q, y) { v.move(id(r, c) + q, false, [[0, y ? p : NONE]]); }; put('b', n === 1); if (o || x) put('x', n >= 2 && !(x && n >= 4)); else put('', n >= 2); if (x) put('y', n >= 4); }); }
    var go = {}; [0, 3, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); if (mv) { var a = Math.max(20, L(1, '@runs', 0)); each(function (r, c) { v.move(id(r, c) + 'b', true, v.drop(at(r, c), a + r * 210 + c * 26, 380, 60)); }); } };
    go[2] = function (mv) { rest(2); if (mv) { var a = Math.max(20, L(2, '@accepted', 0)), b = Math.max(a + 600, L(2, '@rejected', 0)); each(function (r, c, o, x) { var u = o || x, t = (u ? b : a) + r * 40, p = at(r, c), q = [[0, p], [t, p, v.OUT], [t + 200, Object.assign({}, p, { z: u ? 34 : 14 }), v.IO], [t + 460, p]]; v.move(id(r, c) + 'b', true, q); v.tint(id(r, c) + 'b', id(r, c) + (u ? 'x' : ''), q, t, 200); }); } };
    go[4] = function (mv) { rest(4); if (mv) { var a = Math.max(20, L(4, '@old', 0)), b = Math.max(a + 900, L(4, '@twenty', 0)); each(function (r, c, o, x) { if (!o && !x) return; var t = (o ? a : b) + r * 50, p = at(r, c), q = [[0, p], [t, p, v.OUT], [t + 200, Object.assign({}, p, { z: 34 }), v.IO], [t + 520, p]]; v.move(id(r, c) + 'x', true, q); if (x) v.tint(id(r, c) + 'x', id(r, c) + 'y', q, t, 200); }); } };
    return { s: s, go: go };
  };

  // step 11: three trays
  S[11] = function () {
    var s = '', X = [250, 640, 1030], Y = 380, T = [['Supported', 'mint'], ['Refuted', 'clay'], ['Unresolved', 'sand']], h = '', AT = function (i, x, y) { return v.on({ x: X[i], y: Y, z: 0, rx: -12 }, { x: x, y: y || 0, z: 30 }); }, PC = [['v1a', 0, -62, '+', 2, '@supports'], ['v1b', 0, 62, '+', 2, '@row'], ['v2a', 1, 0, '−', 3, '@refutes'], ['v3a', 2, -62, '+', 4, '@sides'], ['v3b', 2, 62, '−', 4, '@sides']];
    T.forEach(function (q, i) { h += v.shade('k1u' + i, 340, 70, .15) + v.solid('k1t' + i, '', 330, 120, 'slate', { d: 90, r: 20 }); });
    PC.forEach(function (q) { h += v.solid(q[0], q[3] === '+' ? 'for' : 'against', 112, 60, q[3] === '+' ? 'mint' : 'clay', { d: 34, fs: 25, r: 14 }); });
    s += w.ltag('Only the rows that passed count', 96, 150, { on: 1, now: ['1@passed'], wait: '@rows' }) + v.scene(h, { on: 0 }, 'k1z', FLAT);
    T.forEach(function (q, i) { s += w.txt(X[i], 268, q[0], { on: i + 2, now: [], wait: i < 2 ? (i ? '@refuted' : '@supported') : '@unresolved' }, { a: 'middle', s: ['font-weight:700;font-size:32px;fill:#4C7A57', 'font-weight:700;font-size:32px;fill:#8E4636', 'font-weight:700;font-size:32px;fill:#7A6232'][i] }); });
    s += w.txt(X[0], 520, 'Nothing against it', { on: 2, wait: '@no' }, { a: 'middle' }) + w.txt(X[1], 520, 'Nothing for it', { on: 3, wait: '@no' }, { a: 'middle' }) + w.txt(X[2], 520, ['Both sides, or no row'], { on: 4, wait: '@good' }, { a: 'middle' }) + w.ltag('It is a result too', 930, 584, { on: 5, now: ['5@result'], wait: '@result' });
    function rest(n) { X.forEach(function (x, i) { v.move('k1t' + i, false, [[0, { x: x, y: Y, z: 0, rx: -12 }]]); v.move('k1u' + i, false, [[0, { x: x, y: 470, z: -60 }]]); }); PC.forEach(function (q) { v.move(q[0], false, [[0, n >= q[4] ? AT(q[1], q[2]) : NONE]]); }); }
    var go = {}; [0, 1, 5].forEach(function (n) { go[n] = function () { rest(n); }; }); [2, 3, 4].forEach(function (n) { go[n] = function (mv) { rest(n); if (mv) PC.forEach(function (q, i) { if (q[4] === n) v.move(q[0], true, v.drop(AT(q[1], q[2]), Math.max(20, L(n, q[5], 0)) + (i % 2) * 260, 560, 160)); }); }; });
    return { s: s, go: go };
  };

  // step 12: only the blog comes into the ledger
  var BL = { x: 270, y: 230, z: 0, ry: -20, rx: -5 }, OF = { x: 280, y: 404, z: 0, ry: -20, rx: -5 };
  S[12] = function () {
    var s = '', LD = { x: 700, y: 316, z: 0, ry: -20, rx: -5 }, R1 = { x: 700, y: 262, z: 40, ry: -20, rx: -5 }, HO = { x: 700, y: 366, z: 0 };
    s += w.txt(96, 146, 'Claim: Aqua Water waives the first late fee', { on: 1, now: [], wait: '@claim' }, B);
    s += v.scene(v.shade('m2u', 340, 60, .15) + v.solid('m2b', k.signed('document', 'Blog: “waives”', 28), 300, 104, 'sky', { d: 56, fs: 28, r: 19 }) + v.solid('m2o', k.signed('document', 'Aqua Water: “does not”', 28), 366, 104, 'mint', { d: 56, fs: 27, r: 19 }) + v.solid('m2l', '', 300, 270, 'slate', { d: 60, r: 22 }) + v.solid('m2r', 'supports', 210, 64, 'sky', { d: 36, fs: 27, r: 15 }), { on: 0 }, 'm2z', FLAT);
    s += w.txt(700, 164, 'The ledger', { on: 1, wait: '@ledger' }, { a: 'middle', s: B.s }) + part('<rect x="600" y="336" width="200" height="66" rx="14" fill="none" stroke="#C07F6E" stroke-width="3" stroke-dasharray="9 8"/>' + k.text(700, 377, 'no row', { a: 'middle', s: 'fill:#8E4636;font-weight:650' }), KP({ on: 4, wait: '@only' }));
    s += d.duo(900, 180, 284, 'To waive a fee', 'You do not pay it', { on: 2, now: ['2@waive'], wait: '@waive' }, GREY, { on: 2, wait: '@pay' }) + w.txt(900, 330, '10 of 10 runs', { on: 4, now: [], wait: '@ten' }, BR) + w.txt(900, 366, 'took only the blog', { on: 4, wait: '@blog' }, BR);
    s += w.term(96, 500, 1088, 108, 'What the checker says', { on: 5, now: ['5@checker'], wait: '@checker' }) + w.cmd(104, 566, 1072, '<tspan fill="#FFA39A">C07 supported  Aqua Water waives the first late fee each year.</tspan>', { on: 5, now: ['5@supported'], wait: '@supported' }, 1) + w.note(1184, 634, 'Real output', { on: 5, wait: '@supported' }, 'end');
    function rest(n) { v.move('m2u', false, [[0, { x: 704, y: 462, z: -60 }]]); v.move('m2l', false, [[0, LD]]); v.move('m2b', false, [[0, n >= 2 ? BL : NONE]]); v.move('m2o', false, [[0, n >= 3 ? OF : NONE]]); v.move('m2r', false, [[0, n >= 4 ? R1 : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) v.move('m2b', true, v.drop(BL, Math.max(20, L(2, '@blog', -200)), 600, 140)); }, 3: function (mv) { rest(3); if (mv) v.move('m2o', true, v.drop(OF, Math.max(20, L(3, '@page', 0)), 600, 140)); },
      4: function (mv) { rest(4); if (mv) { var a = Math.max(20, L(4, '@row', 0)), p = { x: 300, y: 236, z: 60, ry: -20, rx: -5 }; v.move('m2r', true, [[0, Object.assign({}, p, { s: .001 })], [a, Object.assign({}, p, { s: .001 }), v.OUT], [a + 260, p, v.IO], [a + 1200, R1]]); } }, 5: function () { rest(5); } } };
  };

  // step 13: code finds two pages, the model reads them one by one
  S[13] = function () {
    k.dir = 'bills'; var s = '', Y = 356, A = { x: 210, y: Y, z: 0, ry: -20, rx: -5 }, Z = { x: 470, y: Y, z: 0, ry: -20, rx: -5 };
    s += d.duo(96, 112, 392, 'Find the opposite page', 'The model alone: 2 of 10 runs', { on: 1, now: ['1@asked'], wait: '@asked' }, RED, { on: 1, wait: '@two' }) + w.term(512, 112, 672, 160, 'Terminal', { on: 2, now: ['2@lists'], wait: 0 }) + w.typ('ty13', 520, 178, 656, '$ uv run python -m research.gaps ledger.jsonl', { on: 2, wait: 0 }, L(2, '@code', 0), 43) + w.cmd(520, 212, 656, 'C01: no good row for P03 v2, City Power', { on: 3, now: ['3@city'], wait: '@city' }) + w.cmd(520, 246, 656, 'C07: no good row for P06 v1, Aqua Water', { on: 3, now: ['3@aqua'], wait: '@aqua' }) + w.note(1184, 294, 'Real output, shortened', { on: 3, wait: '@two' }, 'end');
    s += v.scene(v.shade('n3u', 250, 50, .15) + v.shade('n3v', 250, 50, .15) + v.solid('n3a', k.signed('document', 'City Power', 28), 220, 104, 'mint', { d: 54, fs: 28, r: 19, sub: 'version 2' }) + v.solid('n3b', k.signed('document', 'Aqua Water', 28), 220, 104, 'mint', { d: 54, fs: 28, r: 19, sub: 'late fees' }), { on: 3, wait: 0 }, 'n3z', FLAT);
    s += w.ar('M604,' + Y + ' H672', [684, Y], { on: 4, wait: '@model' }) + k.llm(756, 344, .8, '', { on: 4, now: ['4@model', '5@right'], wait: '@model' }) + w.txt(914, 424, 'One page, one question', { on: 4, wait: '@question' }, { c: 'k' }) + w.ar('M836,' + Y + ' H886', [898, Y], { on: 5, wait: '@right' }) + w.txt(914, 344, 'Right in', { on: 5, wait: '@right' }, GR) + w.txt(914, 380, '10 of 10 runs', { on: 5, now: [], wait: '@ten' }, GR);
    s += d.table(96, 456, 1088, [124, 420, 800], ['Claim', 'Before', 'Now'], [[['City Power: 1.5%', 6, '@city', B], ['no good row', 6, '@city', { c: 'k' }], ['refuted', 6, '@refuted', BR]], [['Aqua Water: waives it', 7, '@aqua', B], ['supported', 7, '@aqua', { c: 'k' }], ['unresolved: Helen decides', 7, '@unresolved', B]]], { h: 56, on: 6, wait: 0 });
    function rest(n) { v.move('n3a', false, [[0, n >= 3 ? A : NONE]]); v.move('n3b', false, [[0, n >= 3 ? Z : NONE]]); v.move('n3u', false, [[0, n >= 3 ? { x: 214, y: 420, z: -60 } : NONE]]); v.move('n3v', false, [[0, n >= 3 ? { x: 474, y: 420, z: -60 } : NONE]]); }
    var go = {}; [0, 1, 2, 5, 6, 7].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[3] = function (mv) { rest(3); if (mv) { v.move('n3a', true, v.drop(A, Math.max(20, L(3, '@city', 0)), 560, 120)); v.move('n3b', true, v.drop(Z, Math.max(700, L(3, '@aqua', 0)), 560, 120)); } };
    go[4] = function (mv) { rest(4); if (mv) [['n3a', A, 0], ['n3b', Z, 900]].forEach(function (q) { var a = Math.max(20, L(4, '@page', 0)) + q[2]; v.move(q[0], true, [[0, q[1]], [a, q[1], v.OUT], [a + 260, Object.assign({}, q[1], { z: 60 }), v.IO], [a + 800, q[1]]]); }); };
    return k.typed({ s: s, go: go }, 7);
  };

  // step 14: where a developer meets it
  S[14] = function () {
    var s = '', R = [['Compare two libraries', 'The quote is from old documentation', 'Check the version', 1, '@compares', '@old', '3. Version'], ['A help bot with sources', 'The source must carry the answer', 'Check the words', 2, '@bot', '@carry', '4. Claim'], ['A limit of an API', 'The page behind the link changed', 'Check the version', 3, '@limit', '@changed', '3. Version']];
    s += R.map(function (q, i) { var y = 112 + i * 122; return d.duo(96, y, 520, q[0], q[1], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, NAVY, { on: q[3], wait: q[5] }) + w.ar('M632,' + (y + 47) + ' H716', [728, y + 47], { on: q[3], wait: q[5] }) + d.duo(744, y, 440, 'Check ' + q[6], q[2] === 'Check the words' ? 'Do the words prove it?' : 'Is it the current page?', { on: q[3], now: [q[3] + q[5]], wait: q[5] }, GREEN); }).join('');
    return { s: s + d.duo(96, 488, 1088, 'Save the page as text when the agent reads it', 'Without the text and its version, nobody can check the quote later', { on: 4, now: ['4@save'], wait: '@save' }, GREEN, { on: 4, wait: '@later' }) };
  };

  // step 15 and 16
  S[15] = function () {
    return { s: d.ask([['Only for yourself?', 'One question, one answer', 'Yes', 'Open the link', 'And read the sentence', 1, 1, '@ask', '@open', '@read'], ['Do users see it?', 'In your app or your bot', 'Yes', 'A ledger and the checker', 'Before each release', 2, 2, '@see', '@ledger', '@release', NAVY], ['Can it do harm?', 'It costs money, or it hurts a person', 'Yes', 'A person reads each verdict', 'And the rows behind it', 3, 3, '@cost', '@reads', '@verdict', RED]], { w: 480 }) + w.ltag('Load the pages again before a release', 146, 604, { on: 4, now: ['4@load'], wait: '@load' }) };
  };
  S[16] = function () {
    return { s: d.dos([['Copy the exact words', 'And save the page version', 1, '@copy', '@version'], ['Run the checks in code', 'On each row', 2, '@checks', '@row'], ['List pages without a row', 'A missing row is invisible', 3, '@list', '@no'], ['Show what is unresolved', 'And say what you searched', 4, '@unresolved', '@searched']],
      [['Trust a link', 'A link is not a proof', 5, '@trust', '@link'], ['Let the model choose a side', 'Nobody sees the choice', 6, '@model', '@silence'], ['Correct a quote by hand', 'Copy it again', 7, '@correct', '@again']]) };
  };

  // step 17: the whole way, and the work for today
  S[17] = function () {
    var s = '', Y = 232, X = [384, 536, 688, 840], ps = function (x, m) { return Object.assign({ x: x, y: Y, z: 0, ry: -20, rx: -4 }, m); }, RW = function (x, m) { return Object.assign({ x: x, y: Y + 14, z: 20, ry: -22, rx: -4 }, m); };
    s += v.scene(v.solid('w7p', k.signed('document', 'Page', 28), 126, 92, 'mint', { d: 52, fs: 28, r: 18 }) + k.gates4('w7', ['Page', 'Words', 'Version', 'Claim']) + v.solid('w7q', 'quote', 104, 48, 'sky', { d: 30, fs: 25, r: 13 }) + v.solid('w7r', '1.5%', 88, 48, 'violet', { d: 30, fs: 25, r: 13 }) + v.solid('w7x', '1.5%', 88, 48, 'clay', { d: 30, fs: 25, r: 13 }) + v.solid('w7v', 'Verdict', 170, 84, 'blue', { d: 54, fs: 29, r: 18 }), { on: 0 }, 'w7z', FLAT);
    s += w.txt(612, 366, 'Four checks', { on: 1, wait: '@four' }, { a: 'middle', s: B.s }) + w.ltag('The old fee stays out', 920, 356, { on: 2, now: ['2@stops'], wait: '@stops' });
    s += w.paper(96, 396, 1088, 210, 'Your turn', NAVY, { on: 3, now: [], wait: 0 });
    [['1', 'One answer with a link', 'from an AI tool', 3, '@answer', '@link'], ['2', 'Open the page', 'is it there, and current?', 4, '@page', '@current'], ['3', 'The last question', 'do the words prove it?', 5, '@last', '@prove']].forEach(function (r, i) { var x = 122 + i * 358; s += d.num(x + 6, 506, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + w.txt(x + 32, 514, r[1], { on: r[3], wait: r[4] }, B) + w.txt(x + 32, 552, r[2], { on: r[3], wait: r[5] }, { c: 'k' }); });
    function rest(n) { v.move('w7p', false, [[0, ps(166)]]); X.forEach(function (x, i) { k.gateSet('w7', i, x, Y - 4, n >= 1, .8); }); v.move('w7q', false, [[0, n === 1 ? RW(X[3]) : NONE]]); v.move('w7r', false, [[0, NONE]]); v.move('w7x', false, [[0, n >= 2 ? RW(612, { y: 296, rz: 0, z: 60 }) : NONE]]); v.move('w7v', false, [[0, n >= 1 ? ps(1062) : NONE]]); }
    var go = {}; [0, 3, 4, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); if (!mv) return; var f = Math.max(300, L(1, '@page', 0)); X.forEach(function (x, i) { var sh = { x: x, y: Y - 4 + 106 * .8, z: -40, s: .8 }; v.move('w7u' + i, true, [[0, Object.assign({}, sh, { s: .001 })], [f + i * 160, Object.assign({}, sh, { s: .001 }), v.OUT], [f + i * 160 + 500, sh]]); [['a', -66, 10, 0], ['b', 66, 10, 80], ['c', 0, -92, 280]].forEach(function (q) { v.move('w7' + q[0] + i, true, v.drop({ x: x + q[1] * .8, y: Y - 4 + q[2] * .8, z: 0, ry: -28, rx: -4, s: .8 }, f + i * 160 + q[3], 440, 80)); }); });
      var a = Math.max(20, L(1, '@quote', 0)), b = Math.max(f + 1500, L(1, '@checks', 0)); v.move('w7q', true, [[0, RW(180, { s: .001 })], [a, RW(180, { s: .001 }), v.OUT], [a + 400, RW(276), v.IO], [b, RW(276), v.IO], [b + 1400, RW(X[3])]]); v.move('w7v', true, v.slide(ps(1062), Math.max(b + 900, L(1, '@verdict', 0)), 600, 200)); };
    go[2] = function (mv) { rest(2); if (!mv) return; var a = Math.max(300, L(2, '@stops', 900)), p = [[0, RW(180, { s: .001 })], [a - 280, RW(180, { s: .001 }), v.OUT], [a, RW(276), v.IO], [a + 900, RW(644), v.OUT], [a + 1100, RW(612), v.IN], [a + 1420, RW(612, { y: 296, rz: 0, z: 60 })]]; v.move('w7r', true, p); v.tint('w7r', 'w7x', p, a + 860, 200); };
    return { s: s, go: go };
  };
})();
