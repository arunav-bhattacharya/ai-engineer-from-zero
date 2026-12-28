/* The 3D diagrams: the four parts of the setup as solid blocks, in the colours of the whole film. Step 5 (they drop into the Mac), step 10 (the box of the containers), step 16 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.work, v = k.studio, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, CAM = [2600, '40% 30%'], GONE = { x: 0, y: 0, o: 0 };
  var OK = k.COL.OK, FOUR = [['a', 'Tools', 'violet', '#D8C8EF', 'tool'], ['b', 'Code', 'sand', '#E8D7B4', 'source'], ['c', 'Model', 'sky', '#B4CDF6', 'llm'], ['d', 'Database', 'mint', '#B1DDC5', 'database']];
  var pose = function (x, y, W) { return { x: x + W / 2 + 10, y: y, rx: -15, ry: -8 }; };
  // four blocks next to each other in a tray that is W wide
  var four = function (id, P, W, bw, H) { var g = (W - 4 * bw) / 5; return { at: function (i, m) { return v.on(P, Object.assign({ x: -W / 2 + g + bw / 2 + i * (bw + g), y: 1, z: -16 }, m)); }, s: v.shade(id + 's', W * 1.04, 50, .12) + v.glass(id + 'w', W + 22, H + 28, '', { d: 78, r: 22, e: 7 }) + FOUR.map(function (q) { return v.solid(id + q[0], k.signed(q[4], q[1], 24), bw, H, q[2], { fs: 25, d: 50 }); }).join('') }; };
  var lift = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 16, z: (q.z || 0) + 30 }), v.IO], [a + 640, q]]); };

  // step 5: the parts drop into the Mac, one at each sentence
  S[5] = function () {
    k.dir = '';
    var s = '', X = 96, W = 672, H = 96, P = pose(X, 234, W), T = four('g5', P, W, 160, H), RX = 836, RW = 348, R = [['Tools', 'Git, Python, an editor', '@tools', '@git'], ['Code', 'One folder for all her code', '@folder', '@code'], ['Model', 'An AI program on her own computer', '@model', '@program'], ['Database', 'In a container, a sealed package', '@database', '@sealed']];
    s += t.txt(X, 130, 'The Mac of Zoe', { on: 0, now: ['1@mac'] }, B) + t.txt(X + W + 4, 130, 'Four parts', { on: 1, wait: '@four' }, { a: 'end', s: 'font-weight:650' }) + v.scene(T.s, { on: 0 }, 'g5cam', CAM);
    s += part('<rect class="sheet" x="' + X + '" y="348" width="' + (W + 10) + '" height="272" rx="12"/>', KP({ on: 2, wait: 0 })) + R.map(function (r, i) { var y = 396 + i * 64; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 34) + '" width="' + (W - 10) + '" height="54" rx="10"/><rect x="' + (X + 28) + '" y="' + (y - 19) + '" width="24" height="24" rx="6" fill="' + FOUR[i][3] + '"/>' + text(X + 70, y, r[0], B), KP({ on: i + 2, now: [i + 2 + r[2]], wait: r[2] })) + t.txt(X + 232, y, r[1], { on: i + 2, wait: r[3] }); }).join('');
    s += t.term(RX, 112, RW, 150, 'The list of the Mac', { on: 6, now: ['6@list'], wait: 0 }) + t.who('Zoe', RX + RW / 2, 400, 1.7, { on: 0, off: 6, now: [1] }) + t.cmd(RX + 14, 200, RW - 28, '$ make doctor', { on: 6, now: ['6@doctor'], wait: '@make' });
    s += k.duo(RX, 296, RW, 'Only after a change', 'Not every evening', { on: 7, now: [7], wait: 0 }, '#7FA487', 0, { on: 7, wait: '@only' });
    ['No account', 'No key', 'No cost'].forEach(function (q, i) { var y = 450 + i * 46; s += t.ok(RX + 26, y, { on: 8, wait: ['@account', '@key', '@costs'][i] }) + t.txt(RX + 52, y + 8, q, { on: 8, wait: ['@account', '@key', '@costs'][i] }, B); });
    function rest(n) { v.move('g5w', false, [[0, P]]); v.move('g5s', false, [[0, { x: P.x, y: P.y + H / 2 + 40, z: -160, s: 1.05 }]]); FOUR.forEach(function (q, i) { v.move('g5' + q[0], false, [[0, n >= i + 2 ? T.at(i) : GONE]]); }); }
    var go = { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('g5w', mv, [[0, Object.assign({}, P, { ry: -36, z: -140 }), v.OUT], [1300, P]]); if (mv) v.sway('g5cam', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); } };
    ['@tools', '@folder', '@model', '@database'].forEach(function (q, i) { go[i + 2] = function (mv) { rest(i + 2); v.move('g5' + FOUR[i][0], mv, v.drop(T.at(i), L(i + 2, q, 100), 620, 74)); }; });
    go[6] = function (mv) { rest(6); FOUR.forEach(function (q, i) { lift('g5' + q[0], mv, T.at(i), L(6, '@make', 0) + 300 + i * 200); }); };
    go[7] = function () { rest(7); }; go[8] = function () { rest(8); };
    return { s: s, dy: 6, go: go };
  };

  // step 11: OrbStack is a box of glass around two containers. The model stays outside, on the graphics processor
  S[11] = function () {
    k.dir = 'ai-from-zero-labs';
    var s = '', X = 96, W = 596, H = 112, OX = 760, OW = 424, P = { x: X + W / 2 + 10, y: 268, rx: -15, ry: -8 }, C = [['a', 'Postgres', 'The database', 'mint', -146, '@postgres', 'database'], ['b', 'Phoenix', 'Records model calls', 'violet', 146, '@phoenix', 'trace']], at = function (c) { return v.on(P, { x: c[4], y: 6, z: -18 }); };
    var M = { x: OX + 126, y: 230, rx: -15, ry: -8 }, G = { x: OX + 126, y: 326, rx: -15, ry: -8, z: 0 };
    s += v.scene(v.shade('g9s', W, 54, .12) + v.glass('g9w', W + 24, H + 44, '', { d: 92, r: 26, e: 8 }) + C.map(function (c) { return v.solid('g9' + c[0], k.signed(c[6], c[1], 28), 268, H, c[3], { fs: 26, d: 58, sub: c[2] }); }).join('') + v.solid('g9g', k.signed('gpu', 'Graphics processor', 24), 252, 62, 'slate', { fs: 22, d: 62 }) + v.solid('g9m', k.signed('llm', 'Model', 30), 172, 104, 'sky', { fs: 27, d: 54 }), { on: 0 }, 'g9c', CAM);
    s += part(k.icon('container', X + 14, 138) + text(X + 40, 146, 'OrbStack', B), KP({ on: 3, now: ['3@orbstack'], wait: '@orbstack' })) + t.txt(X + W, 146, 'Two containers', { on: 3, wait: '@containers' }, { a: 'end' }) + C.map(function (c, i) { return t.ok(X + 268 + i * 290, 386, { on: 5, wait: L(5, '@starts', 0) + i * 300 }) + t.txt(X + 252 + i * 290, 394, 'started', { on: 5, wait: L(5, '@starts', 0) + i * 300 }, { a: 'end', s: t.G.s }); }).join('');
    s += t.term(X, 432, W + 12, 188, 'Terminal in her folder', { on: 2, now: [], wait: 0 }) + t.cmd(X + 14, 504, W - 16, '<tspan fill="#9AA3B2"># not one by one</tspan>', { on: 2, wait: '@not' }) + t.typ('ty11', X + 14, 544, W - 16, '$ make up', { on: 4, now: ['4@make', '5@command'], wait: 0 }, L(4, '@types', 0) + 150, 48) + t.cmd(X + 14, 584, W - 16, k.green('postgres healthy, phoenix started'), { on: 5, now: ['5@starts'], wait: '@services' });
    s += part(k.logo('ollama', OX + 14, 138, 24) + text(OX + 40, 146, 'Ollama app', B), KP({ on: 0 })) + t.txt(OX + 268, 222, 'A normal app', { on: 6, wait: '@not' }, B) + t.txt(OX + 268, 258, 'No container', { on: 6, wait: '@container' }) + t.txt(OX + 268, 334, 'Fast', { on: 7, wait: '@graphics' }, t.G);
    s += k.duo(OX, 432, OW, 'The model in a container', 'No GPU on a Mac', { on: 6, now: [6, '7@container'], wait: '@why' }, '#C07F6E', { s: 'font-weight:650;fill:#8E4636' }, { on: 7, wait: '@cannot' }) + part(k.xmark(OX + 26, 578) + text(OX + 52, 586, 'The model is slow there', t.BAD), KP({ on: 7, wait: '@slow' }));
    function rest(n) { v.move('g9w', false, [[0, n >= 3 ? P : Object.assign({ o: 0 }, P)]]); v.move('g9s', false, [[0, { x: P.x, y: P.y + 100, z: -160 }]]); C.forEach(function (c) { v.move('g9' + c[0], false, [[0, n ? at(c) : GONE]]); }); v.move('g9m', false, [[0, M]]); v.move('g9g', false, [[0, n >= 7 ? G : GONE]]); }
    return k.typed({ s: s, dy: 6, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); C.forEach(function (c) { v.move('g9' + c[0], mv, v.drop(at(c), L(1, c[5], 100), 620, 74)); }); if (mv) v.sway('g9c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); },
      2: function () { rest(2); },
      3: function (mv) { rest(3); var a = L(3, '@orbstack', 100); v.move('g9w', mv, [[0, Object.assign({}, P, { y: P.y - 66, o: 0 })], [a, Object.assign({}, P, { y: P.y - 66, o: 0 }), v.IO], [a + 900, P]]); v.glow('g9wr', mv, a + 900, 1300); },
      4: function () { rest(4); },
      5: function (mv) { rest(5); C.forEach(function (c, i) { lift('g9' + c[0], mv, at(c), L(5, '@starts', 0) + i * 300); }); },
      6: function (mv) { rest(6); lift('g9m', mv, M, L(6, '@model', 0)); },
      7: function (mv) { rest(7); v.move('g9g', mv, v.slide(G, L(7, '@graphics', 200), 640)); }
    } }, 7);
  };

  // step 17: the same four blocks, and one command that checks them
  S[17] = function () {
    k.dir = 'ai-from-zero-labs';
    var s = '', X = 96, W = 756, H = 88, P = pose(X + 156, 196, W), T = four('gz', P, W, 170, H), U = [['Homebrew, uv', '@homebrew', 2], ['One folder', '@folder', 3], ['Ollama', '@ollama', 3], ['Containers', '@containers', 3]];
    s += v.scene(T.s, { on: 0 }, 'gzcam', CAM) + U.map(function (u, i) { return t.txt(X + 268 + i * 183, 300 + i * 2, u[0], { on: u[2], now: [], wait: u[1] }, { a: 'middle', s: 'font-weight:650' }); }).join('');
    s += t.term(300, 330, 680, 134, 'Terminal', { on: 1, now: ['4@doctor'], wait: 0 }) + t.cmd(314, 396, 652, '$ make doctor', { on: 1, now: ['4@make'], wait: 300 }) + t.cmd(314, 434, 652, k.green('[ok  ]') + ' or ' + k.red('[FAIL]') + ' with its repair', { on: 4, now: ['4@names'], wait: '@names' });
    s += part('<rect x="96" y="486" width="1088" height="142" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 526, 'Your turn', B), KP({ on: 5, wait: 0 }));
    [['Start the downloads: 6 GB', 286, 518, 5, '@start'], ['Install the parts in order', 286, 584, 6, '@install'], ['Run make doctor', 740, 518, 6, '@run'], ['Repair the first FAIL, run it again', 740, 584, 7, '@repair']].forEach(function (q, i) { s += k.num(q[1], q[2], i + 1, { on: q[3], wait: q[4] }) + t.txt(q[1] + 28, q[2] + 8, q[0], { on: q[3], now: [], wait: q[4] }); });
    function rest() { v.move('gzw', false, [[0, P]]); v.move('gzs', false, [[0, { x: P.x, y: P.y + H / 2 + 38, z: -160 }]]); FOUR.forEach(function (q, i) { v.move('gz' + q[0], false, [[0, T.at(i)]]); }); }
    var go = { 0: function () { rest(); }, 1: function (mv) { rest(); if (mv) v.sway('gzcam', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); },
      2: function (mv) { rest(); lift('gza', mv, T.at(0), L(2, '@homebrew', 100)); }, 3: function (mv) { rest(); ['@folder', '@ollama', '@containers'].forEach(function (q, i) { lift('gz' + 'bcd'.charAt(i), mv, T.at(i + 1), L(3, q, 100)); }); },
      4: function (mv) { rest(); v.glow('gzwr', mv, L(4, '@doctor', 0), 1700); } };
    [5, 6, 7].forEach(function (n) { go[n] = function () { rest(); }; });
    return { s: s, dy: 6, go: go };
  };
})();
