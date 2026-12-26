/* Steps 9 to 16: the two cleanups, the log, the search, the RAM, more computers, the choice, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.d9, w = k.work, u = k.dv, v = k.low, KP = w.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, IO = 'ease-in-out', LIVE = t.LIVE, DEAD = t.DEAD, N = t.N, put = t.put, off = t.off;
  var X = 660, box = function (x, y, w, h, f, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + (f || '#fff') + '" stroke="' + (c || '#DCE5F2') + '" stroke-width="1.6"/>'; };

  // step 9: the two cleanups, and the size after each one as a column
  S[9] = function () {
    var s = '', T = 96, W = 620, base = 520, Z = 3.6, C = [['v90', '92 MB', 92, 'slate', 822, 'Before', 0, ''], ['v91', '92 MB', 92, 'sky', 968, 'VACUUM', 2, '@size'], ['v92', '58 MB', 58, 'mint', 1114, 'VACUUM FULL', 4, '@falls']];
    s += w.term(T, 112, W, 330, 'psql support', { on: 0 }) + w.cmd(T + 12, 186, W - 24, 'ALTER TABLE help_texts', { on: 1, now: ['1@turns'], wait: '@turns' }) + w.cmd(T + 12, 218, W - 24, '  RESET (autovacuum_enabled);', { on: 1, now: ['1@turns'], wait: '@automatic' }) + w.cmd(T + 12, 270, W - 24, 'VACUUM help_texts;', { on: 1, now: ['1@vacuum'], wait: '@cleanup' }) + w.cmd(T + 12, 302, W - 24, '-- size: 92 MB', { on: 2, now: ['2@size'], wait: '@size' }) + w.cmd(T + 12, 354, W - 24, 'VACUUM FULL help_texts;', { on: 4, now: ['4@full'], wait: '@full' }) + w.cmd(T + 12, 386, W - 24, '-- size: 58 MB', { on: 4, now: ['4@fifty'], wait: '@falls' });
    s += u.duo(T, 466, 298, 'Normal: VACUUM', 'Places are free again', { on: 2, now: ['2@free', '3@most'], wait: '@places' }, '#5B91E6') + u.duo(T + 322, 466, 298, 'Full: VACUUM FULL', 'A copy locks the table', { on: 4, now: ['4@copies', '5@nobody'], wait: '@copies' }, '#7FA487', 0, { on: 5, wait: '@nobody' });
    s += part(label(0, 602, 'Space for both files', null, { left: 578 }), { on: 5, now: ['5@space'], wait: '@space' });
    s += part(label(0, 602, 'Notes of the team: at night, one time', null, { left: T }), { on: 6, now: ['6@night'], wait: '@night' });
    s += part('<path d="M752,' + (base + 2) + ' H1190" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 0 })) + v.scene(C.map(function (c) { return v.solid(c[0], c[1], 104, c[2] * Z, c[3], { d: 64, fs: 25, r: 14 }); }).join(''), { on: 0 }, 'c9', [2600, '75% 40%']) + C.map(function (c) { return part(text(c[4], base + 38, c[5], { a: 'middle', s: 'font-size:21px;font-weight:650' }), KP(c[6] ? { on: c[6], wait: c[7] } : { on: 0 })); }).join('');
    var P = function (c) { return { x: c[4], y: base - c[2] * Z / 2, rx: -6, ry: -14 }; }, go = {};
    N(7).forEach(function (n) { go[n] = function (mv) { C.forEach(function (c) { put(c[0], n >= c[6] ? P(c) : off(P(c))); if (n && n === c[6]) v.move(c[0], mv, v.drop(P(c), L(n, c[7]), 700, 90)); }); if (n === 1) t.up(mv, 'v90', P(C[0]), 200); if (n === 3) t.up(mv, 'v91', P(C[1]), L(3, '@places')); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 10: the log and the segments. A block is 500 changes: 28 in the log, 25 in the store
  S[10] = function () {
    var s = '', X0 = 152, ST = 36, h = '', at = function (i, y) { return { x: X0 + i * ST, y: y, z: -8, rx: -14, ry: -5 }; }, YL = 222, YS = 456, LG = { x: 638, y: YL, rx: -14, ry: -5 }, SG = { x: 638, y: YS, rx: -14, ry: -5 };
    h += v.glass('w0', 1050, 92, '', { d: 60, r: 20, e: 7 }) + v.glass('w1', 1050, 92, '', { d: 60, r: 20, e: 7 }); N(28).forEach(function (i) { h += v.solid('l' + i, '', 30, 62, 'violet', { d: 30, r: 7 }) + v.solid('m' + i, '', 30, 62, 'sky', { d: 30, r: 7 }); });
    s += v.scene(h, { on: 0 }, 'c10', t.CAM) + part(text(112, 144, 'The log on the disk', B), KP({ on: 0, now: [] })) + part(text(112, 368, 'The segments', B), KP({ on: 0, now: [] })) + w.note(1166, 144, 'One block is 500 changes', { on: 4, wait: '@fourteen' }, 'end');
    s += part(label(0, 318, '1. First into the log', null, { left: 112 }), { on: 2, now: ['2@log'], wait: '@log' }) + part(label(0, 318, 'Write-ahead log', null, { left: 420 }), { on: 3, now: ['3@log'], wait: '@log' }) + part(label(0, 546, '2. Then into a segment', null, { left: 112 }), { on: 2, now: ['2@segment'], wait: '@only' });
    s += v.stamp(560, 292, 'Power off?', { on: 1, off: 2, wait: '@fails' }, -4) + v.stamp(890, 292, 'Power off', { on: 4, off: '6@did', wait: '@crash' }, -4) + part(label(0, 546, 'The last 1,500 are missing', null, { right: 1166 }), { on: 5, off: '6@did', now: ['5@not'], wait: '@fifteen' }) + part(label(0, 546, 'All 14,000 are there again', null, { right: 1166 }), { on: 6, now: ['6@no'], wait: '@no' });
    var go = {}; N(7).forEach(function (n) { go[n] = function (mv) {
      put('w0', LG); put('w1', SG); N(28).forEach(function (i) { var a = at(i, YL), b = at(i, YS), nl = n >= 4 ? 28 : n >= 2 ? 3 : 0, ns = n >= 6 ? 28 : n >= 4 ? 25 : n >= 2 ? 3 : 0; put('l' + i, i < nl ? a : off(a)); put('m' + i, i < ns ? b : off(b)); });
      if (n === 2) N(3).forEach(function (i) { v.move('l' + i, mv, v.drop(at(i, YL), L(2, '@first') + i * 180, 520, 90)); v.move('m' + i, mv, v.drop(at(i, YS), L(2, '@segment') + i * 180, 620, 200)); });
      if (n === 3) N(3).forEach(function (i) { t.up(mv, 'l' + i, at(i, YL), L(3, '@list') + i * 260, 50); });
      if (n === 4) N(28).forEach(function (i) { if (i < 3) return; v.move('l' + i, mv, v.drop(at(i, YL), 150 + i * 90, 420, 90)); if (i < 25) v.move('m' + i, mv, v.drop(at(i, YS), 420 + i * 90, 460, 200)); });
      if (n === 5) [25, 26, 27].forEach(function (i, j) { t.up(mv, 'l' + i, at(i, YL), L(5, '@last') + j * 200, 70); });
      if (n === 6) [25, 26, 27].forEach(function (i, j) { v.move('m' + i, mv, v.drop(at(i, YS), L(6, '@did') + j * 260, 760, 230)); });
    }; });
    return { s: s, dy: 2, go: go };
  };

  var dot = function (p, r, c) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" fill="' + c + '"/>'; };
  // step 11: a net of points, and a way along the links (a real greedy path in this drawing)
  var PT = [], LK = {}, i, j, QP = [638, 452];
  for (i = 0; i < 35; i++) PT.push([224 + i % 7 * 78 + ((i * 53) % 37 - 18) * 1.1, 150 + Math.floor(i / 7) * 92 + ((i * 71) % 41 - 20) * 1.1]);
  var dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  PT.forEach(function (p, a) { PT.map(function (q, b) { return [dist(p, q), b]; }).filter(function (d) { return d[1] !== a; }).sort(function (u, v) { return u[0] - v[0]; }).slice(0, 4).forEach(function (d) { LK[Math.min(a, d[1]) + '-' + Math.max(a, d[1])] = 1; }); });
  var next = function (a) { var best = a; Object.keys(LK).forEach(function (e) { e = e.split('-').map(Number); if (e[0] === a || e[1] === a) { var b = e[0] === a ? e[1] : e[0]; if (dist(PT[b], QP) < dist(PT[best], QP)) best = b; } }); return best; }, WAY = [7];
  for (i = 0; i < 20; i++) { j = next(WAY[WAY.length - 1]); if (j === WAY[WAY.length - 1]) break; WAY.push(j); }
  t.WAY = WAY;

  S[11] = function () {
    var s = '', H = WAY.length - 1, a = L(4, '@jumps', 0), Z = 794, y = [176, 316, 456], small = function (yy, h) { return box(Z, yy - 50, 150, 100) + '<g transform="translate(' + (Z + 75 - 458 * .22).toFixed(1) + ' ' + (yy - 336 * .22).toFixed(1) + ') scale(.22)">' + Object.keys(LK).map(function (e) { e = e.split('-'); var p = PT[e[0]], q = PT[e[1]]; return '<path d="M' + p[0] + ',' + p[1] + ' L' + q[0] + ',' + q[1] + '" stroke="#B9C6DA" stroke-width="6" fill="none"/>'; }).join('') + PT.map(function (p, n) { return dot(p, 15, n === h[0] || n === h[1] ? NAVY : LIVE); }).join('') + '</g>'; }, hit = [[26, 25], [17, 32], [10, 27]];
    s += part(box(186, 108, 550, 456), { on: 0, cls: 'keep' }) + part(Object.keys(LK).map(function (e) { e = e.split('-'); var p = PT[e[0]], q = PT[e[1]]; return '<path d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' L' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + '" stroke="#C9D3E6" stroke-width="1.8" fill="none"/>'; }).join(''), { on: 2, cls: 'keep', wait: '@links' }) + part(PT.map(function (p) { return dot(p, 8, LIVE); }).join(''), { on: 1, cls: 'keep', wait: 500 });
    s += part(dot(QP, 11, '#C07F6E'), { on: 3, cls: 'keep', wait: '@vector' }) + part(label(0, 604, 'The question', [QP[0], QP[1] + 10], { left: 530, from: [590, 584] }), { on: 3, now: ['3@vector'], wait: '@vector' }) + part(dot(PT[WAY[0]], 11, NAVY), { on: 4, cls: 'keep', wait: '@search' }) + part(label(0, PT[WAY[0]][1], 'Start', [PT[WAY[0]][0] - 10, PT[WAY[0]][1]], { left: 82, from: [160, PT[WAY[0]][1]] }), { on: 4, now: ['4@search'], wait: '@search' });
    s += N(H).map(function (h) { var p = PT[WAY[h]], q = PT[WAY[h + 1]]; return part('<path d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' L' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + '" stroke="' + NAVY + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>', { on: 4, cls: 'draw keep', wait: a + h * 560 }) + part(dot(q, h === H - 1 ? 11 : 9, NAVY), { on: 4, cls: 'keep', wait: a + h * 560 + 380 }); }).join('') + part(label(0, 604, 'Always nearer', null, { left: 186 }), { on: 4, now: ['4@nearer'], wait: '@always' });
    s += y.map(function (yy, n) { return part(small(yy, hit[n]) + t.small(Z + 75, yy + 74, 'Segment ' + (n + 1), 'middle'), { on: 5, cls: 'keep', wait: L(5, '@each', 0) + n * 420 }) + part(arrow('M' + (Z + 160) + ',' + yy + (n === 1 ? ' H992' : ' L990,' + (yy + (316 - yy) * .72).toFixed(1)), [n === 1 ? 1004 : 1000, n === 1 ? yy : yy + (316 - yy) * .82], NAVY, { a: n === 1 ? 0 : n ? -52 : 52 }), { on: 5, cls: 'draw keep', wait: '@makes' }); }).join('');
    s += part(k.paper(1014, 200, 176, 236, 'One list', '#5B7195') + N(5).map(function (n) { return '<circle cx="1040" cy="' + (290 + n * 27) + '" r="7" fill="' + NAVY + '"/>' + '<rect x="1058" y="' + (285 + n * 27) + '" width="' + (108 - n * 12) + '" height="10" rx="5" fill="#C9D3E6"/>'; }).join(''), { on: 5, cls: 'keep', wait: '@list' }) + part(label(0, 604, 'Many small segments: slower', null, { left: 794 }), { on: 6, now: ['6@slow'], wait: '@small' }) + part(label(1088, 474, 'A few large: faster'), { on: 6, now: ['6@large'], wait: '@copy' });
    return { s: s };
  };

  // step 12: the RAM of four layouts as columns on one scale
  S[12] = function () {
    var s = '', base = 520, Z = .92, C = [['r0', '333 GB', 332.8, 'blue', 226, 'Full numbers', 'Exact, but expensive', 2, '@three'], ['r1', '102 GB', 102.4, 'sky', 498, 'Shorter numbers', 'Misses a few more', 3, '@one'], ['r2', '35 GB', 35.2, 'violet', 770, 'Only 0 or 1', 'Checks again on the disk', 4, '@thirty'], ['r3', '10 GB', 9.6, 'mint', 1042, 'Links on a fast disk', 'Waits for the disk', 6, '@ten']];
    s += part(text(96, 140, 'RAM for 100 million texts', B), KP({ on: 0, now: ['1@ram'] })) + part('<path d="M96,' + (base + 2) + ' H1184" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 0 })) + w.net(640, 330, 1.2, 'n12', { on: 0, off: 2, now: ['1@jump'] }, 0) + part(label(640, 466, 'Points and links in RAM'), { on: 1, off: 2, now: ['1@points'], wait: '@points' });
    s += v.scene(C.map(function (c) { return v.solid(c[0], '', 150, Math.max(12, c[2] * Z), c[3], { d: 74, r: Math.min(14, c[2] / 2 + 1) }); }).join(''), { on: 0 }, 'c12', t.CAM);
    s += C.map(function (c) { return part(text(c[4], base - c[2] * Z - 26, c[1], { a: 'middle', s: 'font-size:30px;font-weight:700' }), KP({ on: c[7], wait: L(c[7], c[8]) + 500 })) + part(text(c[4], base + 40, c[5], { a: 'middle', s: bold }), KP({ on: c[7], wait: c[7] === 2 ? 200 : 0 })) + part(text(c[4], base + 74, c[6], { a: 'middle', c: 'k' }), KP({ on: c[0] === 'r2' ? 5 : c[7], wait: { r0: '@gigabytes', r1: '@misses', r2: '@check', r3: '@waits' }[c[0]] })); }).join('');
    s += w.note(1184, 634, '768 numbers for each text, 4 bytes for a full number', { on: 2, wait: '@hundred' }, 'end');
    var P = function (c) { return { x: c[4], y: base - Math.max(12, c[2] * Z) / 2, rx: -8, ry: -12 }; }, go = {};
    N(7).forEach(function (n) { go[n] = function (mv) { C.forEach(function (c) { put(c[0], n >= c[7] ? P(c) : off(P(c))); if (n === c[7]) v.move(c[0], mv, v.drop(P(c), L(n, c[8]), 720, 110)); }); if (n === 1) k.pulse('n12', mv, [L(1, '@jump'), L(1, '@fast')]); if (n === 5) t.up(mv, 'r2', P(C[2]), L(5, '@check')); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 13: three computers, three shards and their copies
  S[13] = function () {
    var s = '', CX = [252, 640, 1028], K3 = ['sky', 'violet', 'mint'], GP = CX.map(function (x) { return { x: x, y: 420, rx: -10, ry: -10 }; }), sh = function (i) { return v.on(GP[i], { x: 0, y: -52, z: -16 }); }, cp = function (i) { return v.on(GP[i], { x: 0, y: 34, z: -16 }); }, all = function (i) { return { x: 396 + i * 244, y: 206, rx: -10, ry: -10 }; };
    s += v.scene(CX.map(function (x, i) { return v.glass('g13' + i, 316, 216, '', { d: 84, r: 26, e: 8 }) + v.solid('s13' + i, 'Shard ' + (i + 1), 250, 66, K3[i], { d: 48, fs: 25, r: 14 }) + v.solid('p13' + i, 'Copy of shard ' + ((i + 1) % 3 + 1), 250, 66, K3[(i + 1) % 3], { d: 48, fs: 24, r: 14 }); }).join(''), { on: 0 }, 'c13', t.CAM);
    s += part(text(96, 140, 'All rows', B), KP({ on: 0, off: 2 })) + CX.map(function (x, i) { return part(text(x, 580, 'Computer ' + (i + 1), { a: 'middle', s: bold }), KP({ on: 2, wait: L(2, '@computer') + i * 160 })); }).join('');
    s += part('<rect class="hl" x="480" y="122" width="320" height="68" rx="16"/>' + '<rect class="sheet" x="486" y="128" width="308" height="56" rx="14"/>' + text(640, 165, 'One question', { a: 'middle', s: bold }), KP({ on: 3, now: ['3@question'], wait: '@question' })) + [['M560,190 C520,226 330,206 262,262', [254, 274], 125], ['M640,190 V262', [640, 276], 90], ['M720,190 C760,226 950,206 1018,262', [1026, 274], 55]].map(function (q, i) { return w.ar(q[0], q[1], { on: 3, wait: L(3, '@every') + i * 120 }, NAVY, { a: q[2] }); }).join('');
    s += part(label(1028, 622, 'The slowest one decides'), { on: 3, off: 5, now: ['3@slowest'], wait: '@slowest' }) + part(label(640, 622, 'A copy is a replica'), { on: 4, off: 5, now: ['4@replica'], wait: '@replica' }) + v.stamp(572, 490, 'Failed', { on: 5, wait: '@fails' }, -5) + part(label(252, 622, 'Still has shard 2'), { on: 5, now: ['5@replica'], wait: '@still' }) + part(label(1028, 622, 'Each copy needs memory'), { on: 5, now: ['5@memory'], wait: '@memory' });
    var go = {}; N(6).forEach(function (n) { go[n] = function (mv) {
      N(3).forEach(function (i) { put('g13' + i, n >= 2 ? GP[i] : off(GP[i])); put('s13' + i, n >= 2 ? sh(i) : all(i)); put('p13' + i, n >= 4 ? cp(i) : off(cp(i))); });
      if (n === 1) N(3).forEach(function (i) { var A = all(i), a = L(1, '@splits'), c = Object.assign({}, A, { x: 640 + (i - 1) * 251 * .985 }); v.move('s13' + i, mv, [[0, c], [a, c, v.OUT], [a + 600, A]]); });
      if (n === 2) N(3).forEach(function (i) { v.move('g13' + i, mv, v.slide(GP[i], L(2, '@computer', 200) + i * 140, 700, 0)); var a = L(2, '@computer', -200) + i * 180; v.move('s13' + i, mv, [[0, all(i)], [a, all(i), v.IO], [a + 850, sh(i)]]); });
      if (n === 4) N(3).forEach(function (i) { var F = sh((i + 1) % 3), a = L(4, '@copy') + i * 240; v.move('p13' + i, mv, [[0, off(F)], [a, off(F)], [a + 90, F, v.IO], [a + 500, { x: (F.x + CX[i]) / 2, y: 300, z: 170, rx: -10, ry: -10 }, v.IO], [a + 1050, cp(i)]]); });
      if (n === 5) t.up(mv, 'p130', cp(0), L(5, '@replica'));
    }; });
    return { s: s, dy: 2, go: go };
  };

  // step 14: which database
  S[14] = function () {
    return { s: u.when([
      ['Some million texts?', 'And your team runs Postgres', 'Yes', 'A vector column in Postgres', 'All data in one place', 2, '@million', 2, '@postgres', '@one', GREEN],
      ['Hundreds of millions?', 'Or a very short wait', 'Yes', 'A vector database', 'Made for this one job', 3, '@hundreds', 3, '@database', '@made', NAVY],
      ['Do the rows change all day?', 'Then dead rows come fast', 'Yes', 'Look at the cleanup first', 'When does the copy run?', 4, '@rows', 4, '@look', '@cleans', NAVY]
    ]) + part(label(640, 566, 'Grace: 10,000 texts, so Postgres'), { on: 5, now: ['5@postgres'], wait: '@grace' }), dy: 40 };
  };

  // step 15: dos and don'ts
  S[15] = function () {
    return { s: u.dos([
      ['Watch the dead rows', 'As you watch the free disk', 1, '@watch', '@free'],
      ['Keep free space for the copy', 'Old and new files side by side', 2, '@keep', '@because'],
      ['Full cleanup: rarely, at night', 'Only after a large delete', 3, '@full', '@only'],
      ['Count your vectors first', 'Then choose a product', 4, '@count', '@before']], [
      ['Think that a delete frees the disk', 'It leaves a dead row', 5, '@think', '@frees'],
      ['Forget the automatic cleanup', 'Off for an import, then on again', 6, '@turn', '@import'],
      ['Take a second database for its name', 'Count first, then decide', 7, '@take', '@name']]), dy: 4 };
  };

  // step 16: the whole picture, and your turn
  S[16] = function () {
    var s = '', Xs = 96, TY = 420, V = [Xs + 28, Xs + 330, Xs + 560, Xs + 800], h = '', G = { rx: -10, ry: -12 }, P = function (x, y) { return Object.assign({ x: x, y: y }, G); }, Y0 = 336, st = 38, OLDT = [0, 1, 2, 3, 4], isD = { 1: 1, 3: 1 };
    h += v.solid('a16', 'Change', 132, 70, 'blue', { d: 50, fs: 25, r: 14 }) + v.solid('b16', 'Log', 132, 110, 'violet', { d: 60, fs: 25, r: 16 }) + OLDT.map(function (i) { return t.slab('o16' + i, isD[i] ? 'Dead rows' : 'Live rows', 196, 34, 'sky', { gone: isD[i], d: 56, fs: 20 }); }).join('') + v.solid('j16', 'Copy job', 142, 90, 'white', { d: 60, fs: 24, r: 18 }) + N(3).map(function (i) { return t.slab('n16' + i, 'Live rows', 176, 34, 'mint', { d: 56, fs: 20 }); }).join('');
    s += v.scene(h, { on: 0 }, 'c16', t.CAM) + w.ar('M250,264 H266', [279, 264], { on: 2, wait: '@first' }) + w.ar('M444,264 H464', [477, 264], { on: 2, wait: '@then' }) + w.ar('M714,264 H740', [752, 264], { on: 3, wait: '@until' }) + w.ar('M924,264 H956', [968, 264], { on: 4, wait: '@copy' }, GREEN);
    s += part(label(596, 380, 'The store'), { on: 1, now: ['2@segment'], wait: 0 }) + part(label(1080, 380, 'Smaller again'), { on: 4, now: ['4@space'], wait: '@gives' });
    s += part(k.paper(Xs, TY, 1088, 210, 'Your turn: one table of your own project', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Table', 5, '@turn', 'help_texts', 'Yours', 6, '@open'], ['Dead rows', 5, '@turn', '4,000 of 11,000', '?', 6, '@dead'], ['Last cleanup', 5, '@turn', 'Never', '?', 7, '@last'], ['Free space', 5, '@turn', 'Enough for a copy', '?', 7, '@free']].forEach(function (r, i) { s += w.txt(V[i], TY + 100, r[0], { on: r[1], wait: L(5, r[2]) + i * 150 }, { c: 'k' }) + w.txt(V[i], TY + 142, r[3], { on: r[1], wait: L(5, r[2]) + 300 + i * 150 }) + w.txt(V[i], TY + 184, r[4], { on: r[5], wait: r[6] }, B); });
    var A = P(166, 264), BB = P(356, 264), O = OLDT.map(function (i) { return P(590, Y0 - i * st); }), J = P(836, 264), NW = N(3).map(function (i) { return P(1080, Y0 - 38 - i * st); }), go = {};
    N(8).forEach(function (n) { go[n] = function (mv) {
      put('a16', A); put('b16', BB); put('j16', J); O.forEach(function (p, i) { put('o16' + i, isD[i] && n < 3 ? off(p) : p); }); NW.forEach(function (p, i) { put('n16' + i, n >= 4 ? p : off(p)); });
      if (n === 2) { t.up(mv, 'a16', A, L(2, '@change')); t.up(mv, 'b16', BB, L(2, '@log')); t.up(mv, 'o164', O[4], L(2, '@segment')); }
      if (n === 3) [1, 3].forEach(function (i) { v.move('o16' + i, mv, v.slide(O[i], L(3, '@dead') + i * 100, 620, 160)); });
      if (n === 4) { t.up(mv, 'j16', J, L(4, '@copy')); NW.forEach(function (p, i) { var a = L(4, '@gives', -300) + i * 220, F = Object.assign({}, J, { s: .5 }); v.move('n16' + i, mv, [[0, off(F)], [a, off(F)], [a + 80, F, v.IO], [a + 750, p]]); }); }
    }; });
    return { s: s, dy: 4, go: go };
  };
})();
