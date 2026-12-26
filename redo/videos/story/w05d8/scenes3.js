/* The 3D diagrams: the server is a box of glass, as in the opening. A vector is a row of solid blocks, and each way to shrink it changes these blocks. */
(function () {
  var k = KIT, S = k.S, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN;
  // ---- a small stage for the 3D diagrams. things: [id, function (n) { the pose at the end of sentence n, or 0 when it is not there }]; acts: {n: function () { its motion }}
  var GONE = { x: 0, y: 0, o: 0 };
  function stage(things, acts, last) { var go = {}, n; for (n = 0; n <= last; n++) (function (n) { go[n] = function (mv) { things.forEach(function (q) { v.move(q[0], false, [[0, q[1](n) || GONE]]); }); if (mv && acts[n]) acts[n](); }; })(n); return go; }
  var T = function (b, w, later) { return Math.max(0, k.when(b, w, 0) + (later || 0)); };
  var lift = function (id, P, a) { v.move(id, true, [[0, P], [a + 1, P, v.IO], [a + 260, Object.assign({}, P, { y: P.y - 12, z: (P.z || 0) + 30 }), v.IO], [a + 640, P]]); };
  // a way through some places: [[ms at the start, pose], ...], each part takes `ms`
  var way = function (id, list, ms, hide) { var K = [], i, a = list[0]; K.push([0, hide ? Object.assign({}, a[1], { o: 0 }) : a[1]]); if (hide) { K.push([a[0] + 1, Object.assign({}, a[1], { o: 0 })]); K.push([a[0] + 160, a[1]]); } for (i = 1; i < list.length; i++) { K.push([Math.max(list[i][0], K[K.length - 1][0] + 1), list[i - 1][1], v.IO]); K.push([K[K.length - 1][0] + (list[i][2] || ms || 600), list[i][1]]); } v.move(id, true, K); };
  var logo = function (n, z) { return '<svg width="' + z + '" height="' + z + '" viewBox="' + [-z / 2, -z / 2, z, z].join(' ') + '" style="vertical-align:-' + z * .22 + 'px;margin-right:10px;overflow:visible">' + (n === 'data' || n === 'serve' ? k.icon(n, 0, 0) : k.logo(n, 0, 0, z)) + '</svg>'; };
  var name3 = function (id, s, z) { return '<div class="a" id="' + id + '" style="left:0;top:0;width:0;height:0"><div class="a t" style="left:0;top:0;white-space:nowrap;font-size:' + (z || 24) + 'px;font-weight:650;color:#1F2A44">' + s + '</div></div>'; };
  var up = function (n, p) { return function (m) { return m >= n && p; }; }, P0 = function (x, y, z, more) { return Object.assign({ x: x, y: y, z: z || 0, rx: -10, ry: -8 }, more); }, tiny = function (p) { return Object.assign({}, p, { s: .001 }); };
  // the thing changes: at ms `a` the first one goes and the second one is at its place
  var swap = function (id, id2, p, a) { v.move(id, true, [[0, p], [a, p], [a + 1, tiny(p)]]); v.move(id2, true, [[0, tiny(p)], [a, tiny(p)], [a + 1, Object.assign({}, p, { rx: p.rx + 60 }), v.OUT], [a + 360, p]]); };
  var NUM = ['0.03', '-0.09', '0.031', '-0.05', '0.02', '0.08', '-0.07', '0.04', '-0.01', '0.06'];

  // step 6: one vector, and the two things that fill the memory
  S[6] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', i, BX = function (i) { return P0(144 + i * 98, 170); }, C4 = [0, 1, 2, 3].map(function (i) { return P0(110 + i * 34, 274, 20); });
    s += v.scene(NUM.map(function (n, i) { return v.solid('a6n' + i, n, 88, 62, 'sky', { d: 36, fs: 23 }); }).join('') + C4.map(function (p, i) { return v.solid('a6b' + i, '', 28, 28, 'blue', { d: 22, r: 6 }); }).join(''), { on: 0 }, 'a6cam', [2600, '50% 24%']);
    s += t.txt(1122, 178, '... 768', { on: 2, wait: '@seven' }, B) + t.txt(262, 283, 'One number: 4 bytes', { on: 2, now: [], wait: '@four' }) + t.txt(560, 283, '768 numbers × 4 bytes = 3,072 bytes', { on: 3, wait: '@three' }, B) + w.note(1184, 232, 'Example numbers', { on: 1, wait: '@vector' }, 'end');
    var Q = [[150, 520], [246, 440], [352, 500], [250, 566], [448, 428], [430, 566], [544, 506]], E = [[0, 1], [0, 3], [1, 2], [1, 3], [2, 3], [2, 4], [2, 5], [4, 6], [5, 6]];
    s += part(E.map(function (e, i) { return '<path d="M' + Q[e[0]] + ' L' + Q[e[1]] + '" stroke="#CDB88E" stroke-width="5" stroke-linecap="round"/>'; }).join(''), KP({ on: 4, now: [], wait: '@links' })) + part(Q.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" fill="#8DA3C4"/>'; }).join(''), KP({ on: 4, now: [], wait: '@stores' })) + t.tag('Links', 340, 616, { on: 4, now: ['4@links', '5@links'], wait: '@links' });
    s += part('<path class="wire" pathLength="1" d="M150,520 L246,440 L352,500 L448,428" fill="none" stroke="#4680DB" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>', { on: 5, cls: 'draw', wait: '@follows' });
    s += t.tag('The links do not get smaller', 860, 500, { on: 5, off: 6, now: ['5@not'], wait: '@not' });
    var P = { x: 910, y: 488, rx: -10, ry: -12 }, NB = v.on(P, { x: -46, y: 12, z: -28 }), LB = v.on(P, { x: 190, y: 12, z: -28 });
    s += v.scene(v.shade('a6s', 520, 44, .12) + v.glass('a6g', 540, 190, '', { d: 86, r: 26, e: 8 }) + v.solid('a6N', 'Numbers', 356, 116, 'sky', { d: 52, fs: 27 }) + v.solid('a6L', 'Links', 100, 116, 'sand', { d: 52, fs: 24 }), { on: 4, wait: '@index' }, 'a6c2', [2400, '70% 50%']) + t.tag('Memory', 910, 616, { on: 6, now: ['6@memory'], wait: '@memory' });
    var things = [['a6s', up(6, { x: 920, y: 596, z: -200 })], ['a6g', up(6, P)], ['a6N', up(6, NB)], ['a6L', up(6, LB)]]; NUM.forEach(function (n, i) { things.push(['a6n' + i, up(0, BX(i))]); }); C4.forEach(function (p, i) { things.push(['a6b' + i, up(2, p)]); });
    return { s: s, dy: 2, go: stage(things, {
      1: function () { NUM.forEach(function (n, i) { v.move('a6n' + i, true, v.slide(BX(i), 60 + i * 90, 520, 200)); }); },
      2: function () { var a = T(2, '@number', -200); lift('a6n0', BX(0), a); C4.forEach(function (p, i) { v.move('a6b' + i, true, v.drop(p, T(2, '@four', -250 + i * 110), 460, 90)); }); },
      6: function () { var n = Math.max(700, T(6, '@numbers', -250)); v.move('a6g', true, [[0, Object.assign({}, P, { ry: -46, z: -160, o: 0 })], [60, Object.assign({}, P, { ry: -46, z: -160, o: 0 }), v.OUT], [860, P]]); v.move('a6N', true, v.drop(NB, n, 640, 100)); v.move('a6L', true, v.drop(LB, Math.max(n + 300, T(6, '@links', -250)), 640, 100)); }
    }, 6) };
  };

  // step 7: the ruler
  S[7] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', X = 160, W = 960, y = 440, i, d = '', X1 = function (z) { return X + (z + .12) / .24 * W; }, M = X1(.0306), C4 = [0, 1, 2, 3].map(function (i) { return P0(138 + i * 78, 172); }), ONE = P0(560, 172), RU = P0(640, y, -10, { ry: 0 }), N0 = P0(M + 9, 330, 30, { ry: 0 }), N1 = P0(M, 384, 30, { ry: 0 });
    for (i = 0; i <= 64; i++) d += 'M' + (X + i * W / 64).toFixed(1) + ',' + (y - 25) + ' v' + (i % 8 ? 17 : 30) + ' ';
    s += v.scene(C4.map(function (p, i) { return v.solid('a7c' + i, '', 68, 68, 'sky', { d: 40 }); }).join('') + v.solid('a7o', '', 68, 68, 'blue', { d: 40 }) + v.solid('a7r', '', W + 60, 74, 'sand', { d: 36, r: 12 }), { on: 0 }, 'a7cam', [2600, '50% 50%']);
    s += t.txt(104, 240, 'One number: 4 bytes', { on: 0 }) + t.ar('M432,172 H496', [508, 172], { on: 1, wait: '@one' }) + t.txt(526, 240, '1 byte', { on: 1, wait: '@byte' }, B) + t.tag('256 values, 256 marks', 860, 172, { on: 2, now: ['2@values', '2@marks'], wait: '@values' });
    s += part('<path d="' + d + '" stroke="#8A744A" stroke-width="2.2" stroke-linecap="round"/>', KP({ on: 2, wait: '@ruler' })) + t.tag('Mark 0: -0.12', X + 60, y + 72, { on: 3, now: ['3@minus'], wait: '@minus' }) + t.tag('Mark 255: 0.12', X + W - 64, y + 72, { on: 3, now: ['3@zero'], wait: L(3, '@and', 0) });
    s += v.scene([0, 1, 3].map(function (j) { return v.solid('a7v' + j, NUM[j], 104, 54, 'sky', { d: 28, fs: 25 }); }).join('') + v.solid('a7n', NUM[2], 104, 54, 'blue', { d: 28, fs: 25 }), { on: 3, wait: 0 }, 'a7c2', [2600, '50% 50%']) + part('<path d="M' + M + ',' + (y - 26) + ' v52" stroke="#4680DB" stroke-width="6" stroke-linecap="round"/>', KP({ on: 5, wait: '@mark' })) + t.tag('Mark 160', M, y + 72, { on: 5, now: ['5@one'], wait: '@one' });
    s += t.duo(96, 548, 520, 'Stored: only 160', 'It stands for 0.0306, near 0.031', { on: 6, now: ['6@mark'], wait: '@stores' }, NAVY) + t.duo(664, 548, 520, '4 times smaller', '768 bytes, not 3,072 bytes', { on: 6, now: ['6@smaller'], wait: '@four' }, GREEN) + w.note(1184, 240, 'Only some marks are drawn', { on: 2, wait: '@marks' }, 'end');
    s += t.txt(N0.x - 318, 338, 'The vector', { on: 3, wait: '@look' }, { a: 'end' }) + t.txt(N0.x + 192, 338, '...', { on: 3, wait: '@look' }, B);
    var V0 = function (j) { return Object.assign({}, N0, { x: N0.x + (j - 2) * 120 }); };
    // sentence 4: only this range, and each number goes to its nearest mark
    s += part('<rect x="' + (X - 8) + '" y="' + (y - 33) + '" width="' + (W + 16) + '" height="62" rx="10" fill="none" stroke="#3F7BD8" stroke-width="3"/>', KP({ on: 4, off: 5, wait: '@range' })) + [.03, -.09, .031, -.05].map(function (z, j) { return part('<path d="M' + V0(j).x.toFixed(1) + ',362 L' + X1(z).toFixed(1) + ',' + (y - 36) + '" fill="none" stroke="#3F7BD8" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="' + X1(z).toFixed(1) + '" cy="' + (y - 32) + '" r="5" fill="#3F7BD8"/>', KP({ on: 4, off: 5, wait: L(4, '@nearest', -300) + j * 170 })); }).join('');
    var things = [0, 1, 3].map(function (j) { return ['a7v' + j, up(3, V0(j))]; }).concat([['a7o', up(1, ONE)], ['a7r', up(2, RU)], ['a7n', function (n) { return n >= 5 ? N1 : n >= 3 && N0; }]]); C4.forEach(function (p, i) { things.push(['a7c' + i, up(0, p)]); });
    return { s: s, dy: -8, go: stage(things, {
      1: function () { v.move('a7o', true, v.slide(ONE, T(1, '@one', -200), 620, -170)); }, 2: function () { v.move('a7r', true, v.slide(RU, T(2, '@ruler', -500), 760, 300)); },
      3: function () { [0, 1, 2, 3].forEach(function (j) { v.move(j === 2 ? 'a7n' : 'a7v' + j, true, v.drop(V0(j), T(3, '@look', j * 110), 460, 70)); }); }, 5: function () { var a = T(5, '@mark', -300); v.move('a7n', true, [[0, N0], [a, N0, v.IO], [a + 480, N1]]); }
    }, 6) };
    function L(b, wd, x) { return k.when(b, wd, 0) + x; }
  };

  // step 8: the recall
  S[8] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', i, P = { x: 640, y: 486, rx: -12, ry: -4 }, at = function (i) { return v.on(P, { x: -484 + i * 88, y: 6, z: -22 }); }, F = { x: at(8).x, y: 604, z: 60, rx: 6, ry: -4 };
    s += t.sheet(96, 112, 700, 218, { on: 0, now: [] }) + t.txt(122, 156, '200 test questions, synthetic vectors', { on: 0, now: [] }, B) + w.note(770, 156, 'One of them', { on: 2, wait: '@questions' }, 'end') + t.txt(122, 218, 'The true best 10', { on: 2, wait: '@true' }) + k.cells(372, 210, 10, 10, function () { return 'ok'; }, { on: 2, wait: '@true', step: 50 }, 34, 41) + t.txt(122, 288, 'Found', { on: 3, wait: '@finds' }) + k.cells(372, 280, 10, 10, function (i) { return i === 7 ? 'bad' : 'ok'; }, { on: 3, wait: '@counts', step: 60 }, 34, 41);
    s += t.duo(828, 112, 356, 'Recall', 'The share that is found', { on: 3, now: ['3@recall'], wait: '@share' }, NAVY) + part('<rect class="hl" x="822" y="218" width="368" height="118" rx="14"/><rect class="sheet" x="828" y="224" width="356" height="106" rx="12"/><text x="852" y="296" style="font-size:54px;font-weight:700">92 %</text>' + text(1012, 290, '1 byte', { c: 'k' }), KP({ on: 4, now: ['4@ninety'], wait: '@ninety' }));
    var IDS = []; for (i = 0; i < 12; i++) IDS.push(i);
    s += t.txt(96, 384, '12 good results', { on: 5, wait: 0 }, B) + v.scene(v.shade('a8s', 1000, 40, .12) + v.glass('a8g', 1088, 124, '', { d: 74, r: 24, e: 7 }) + IDS.map(function (i) { return v.solid('a8r' + i, i + 1, 76, 78, 'mint', { d: 42, fs: 26 }); }).join('') + v.solid('a8x', '9', 76, 78, 'clay', { d: 42, fs: 26 }), { on: 4, wait: '@byte' }, 'a8cam', [2600, '50% 66%']);
    s += t.tag('A small loss', 300, 620, { on: 6, now: ['6@small'], wait: '@small' }) + t.tag('Often this is enough', 1050, 620, { on: 6, now: ['6@enough'], wait: '@first' });
    var things = [['a8s', up(4, { x: 640, y: 566, z: -200 })], ['a8g', up(4, P)], ['a8x', up(5, F)]]; IDS.forEach(function (i) { things.push(['a8r' + i, function (n) { return n >= 4 && !(i === 8 && n >= 5) && at(i); }]); });
    return { s: s, dy: 0, go: stage(things, {
      4: function () { IDS.forEach(function (i) { v.move('a8r' + i, true, v.drop(at(i), T(4, '@byte', i * 90), 480, 110)); }); },
      5: function () { var p = at(8), a = T(5, '@one', 0); v.move('a8r8', true, [[0, p], [a, p], [a + 1, tiny(p)]]); v.move('a8x', true, [[0, tiny(p)], [a, tiny(p)], [a + 1, p, v.IO], [a + 260, Object.assign({}, p, { y: p.y - 10, z: 90 }), v.IN], [a + 760, F, v.OUT], [a + 860, Object.assign({}, F, { y: F.y - 8 }), v.IN], [a + 950, F]]); }
    }, 6) };
  };

  // step 9: one bit
  S[9] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', A = ['0.4', '-0.2', '0.1', '-0.7', '0.3', '0.05', '-0.1', '0.6'], BB = ['0.5', '-0.1', '-0.2', '-0.6', '0.2', '-0.3', '-0.2', '0.4'], bit = function (n) { return n[0] === '-' ? 0 : 1; }, X = function (i) { return 318 + i * 104; }, pa = function (i) { return P0(X(i), 188); }, pb = function (i) { return P0(X(i), 306); }, U = 800 / 3072;
    var row = function (id, N) { return N.map(function (n, i) { return v.solid(id + 'n' + i, n, 90, 66, 'white', { d: 38, fs: 24 }) + v.solid(id + 'b' + i, bit(n), 90, 66, bit(n) ? 'blue' : 'slate', { d: 38, fs: 30 }); }).join(''); };
    s += t.txt(96, 196, 'Vector 1', { on: 0 }, B) + t.txt(96, 314, 'Vector 2', { on: 4, wait: '@two' }, B) + v.scene(row('a9a', A) + row('a9c', BB) + v.solid('a9x0', '1', 90, 66, 'clay', { d: 38, fs: 30 }) + v.solid('a9y0', '0', 90, 66, 'clay', { d: 38, fs: 30 }) + v.solid('a9x1', '1', 90, 66, 'clay', { d: 38, fs: 30 }) + v.solid('a9y1', '0', 90, 66, 'clay', { d: 38, fs: 30 }), { on: 0 }, 'a9cam', [2600, '50% 30%']);
    s += t.tag('Above zero: 1', 398, 122, { on: 2, now: ['2@one'], wait: '@one' }) + t.tag('If not: 0', 580, 122, { on: 2, now: ['2@not'], wait: '@not' }) + t.tag('8 numbers: 1 byte', 990, 122, { on: 3, now: ['3@byte'], wait: '@byte' }) + t.tag('2 bits are different', 682, 382, { on: 4, now: ['4@here'], wait: '@here' });
    s += t.rect(96, 428, 3072 * U, 44, '#8DA3C4', { on: 5, wait: 0 }) + t.txt(116, 458, 'Full vector', { on: 5, wait: 0 }, { s: 'font-weight:650;fill:#fff' }) + t.txt(96 + 3072 * U + 16, 458, '3,072 bytes', { on: 5, wait: 0 }, B) + t.rect(96, 492, 96 * U, 44, NAVY, { on: 5, now: ['5@smaller'], wait: '@vector' }) + t.txt(96 + 96 * U + 16, 522, 'Bits: 96 bytes, 32 times smaller', { on: 5, wait: '@thirty' }, B);
    s += t.duo(96, 556, 470, '0.05 and 0.4', 'Both become the bit 1', { on: 6, now: ['6@same'], wait: '@large' }, t.RED) + t.tag('What is the recall?', 990, 602, { on: 6, now: ['6@recall'], wait: '@guess' });
    var DF = [2, 5], things = [], isD = function (i) { return DF.indexOf(i) >= 0; };
    A.forEach(function (n, i) { things.push(['a9an' + i, function (m) { return m < 2 && pa(i); }], ['a9ab' + i, function (m) { return m >= 2 && !(m >= 4 && isD(i)) && pa(i); }], ['a9cn' + i, function () { return 0; }], ['a9cb' + i, function (m) { return m >= 4 && !isD(i) && pb(i); }]); });
    DF.forEach(function (c, j) { things.push(['a9x' + j, up(4, pa(c))], ['a9y' + j, up(4, pb(c))]); });
    return { s: s, dy: -6, go: stage(things, {
      1: function () { A.forEach(function (n, i) { v.move('a9an' + i, true, v.slide(pa(i), 60 + i * 80, 500, 200)); }); },
      2: function () { A.forEach(function (n, i) { swap('a9an' + i, 'a9ab' + i, pa(i), T(2, '@bit', i * 110)); }); },
      4: function () { var a = T(4, '@two', -200), c = T(4, '@different', 0); A.forEach(function (n, i) { var K = v.drop(pb(i), a + i * 60, 460, 90); if (isD(i)) { c = Math.max(c, a + i * 60 + 480); K = K.concat([[c, pb(i)], [c + 1, tiny(pb(i))]]); v.move('a9ab' + i, true, [[0, pa(i)], [c, pa(i)], [c + 1, tiny(pa(i))]]); } v.move('a9cb' + i, true, K); }); DF.forEach(function (q, j) { [['a9x', pa(q)], ['a9y', pb(q)]].forEach(function (r) { v.move(r[0] + j, true, [[0, tiny(r[1])], [c, tiny(r[1])], [c + 1, r[1], v.IO], [c + 240, Object.assign({}, r[1], { z: 50 }), v.IO], [c + 560, r[1]]]); }); }); }
    }, 6) };
  };

  // step 10: first the small codes, then the full vectors
  S[10] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', P = { x: 268, y: 272, rx: -10, ry: -14 }, D = { x: 1030, y: 262, rx: -10, ry: -10 }, i, C = [], N = 48, on = function (i) { return v.on(P, { x: -126 + (i % 8) * 36, y: -66 + Math.floor(i / 8) * 34, z: -26 }); }, PK = [3, 6, 9, 12, 13, 18, 20, 23, 25, 28, 30, 33, 34, 39, 41, 46, 2, 15];
    for (i = 0; i < N; i++) C.push(i); var cand = function (j) { return P0(560 + (j % 6) * 44, 190 + Math.floor(j / 6) * 52, 20); }, disk = function (j) { return v.on(D, { x: 0, y: -50 + j * 54, z: 18 }); }, best = function (j) { return P0(330 + j * 62, 494, 0); };
    s += v.scene(v.shade('b1s', 380, 40, .13) + v.glass('b1g', 330, 262, '', { d: 84, r: 26, e: 8 }) + C.map(function (i) { return v.solid('b1c' + i, '', 28, 24, 'blue', { d: 12, r: 5 }); }).join('') + PK.map(function (q, j) { return v.solid('b1p' + j, '', 36, 34, 'sky', { d: 18, r: 7 }); }).join('') + v.solid('b1d', '', 300, 250, 'slate', { d: 74, r: 26 }) + name3('b1n', 'Disk: full vectors', 23) + [0, 1, 2].map(function (j) { return v.solid('b1f' + j, ['0.03  -0.09  0.11', '0.07  0.02  -0.05', '-0.04  0.10  0.01'][j], 244, 44, 'sky', { d: 16, fs: 21 }); }).join('') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (j) { return v.solid('b1b' + j, j + 1, 54, 56, 'mint', { d: 30, fs: 24 }); }).join(''), { on: 0 }, 'b1cam', [2600, '50% 36%']);
    s += t.tag('Memory: bits and links', 268, 424, { on: 0, now: ['3@bits', '6@memory'] }) + t.tag('The second look', 670, 240, { on: 2, off: 3, now: ['2@second'], wait: '@second' }) + t.tag('30 candidates', 670, 382, { on: 3, now: ['3@candidates'], wait: '@thirty' }) + t.ar('M462,272 H516', [528, 272], { on: 3, wait: '@find' }) + t.ar('M816,250 H856', [868, 250], { on: 4, wait: '@reads' }) + t.tag('Rescore: rank again', 1030, 424, { on: 5, now: ['5@rescore'], wait: '@rescore' });
    s += t.txt(96, 502, 'The best 10', { on: 5, wait: '@best' }, B);
    s += t.txt(96, 566, 'Bits alone', { on: 1, wait: 0 }) + k.cells(337, 558, 10, 10, function (j) { return j < 4 ? 'ok' : 'bad'; }, { on: 1, wait: '@only', step: 50 }, 34, 41) + t.txt(780, 567, '42 %', { on: 1, wait: '@forty' }, t.BADT) + t.txt(96, 616, 'Bits and rescore', { on: 6, wait: 0 }) + k.cells(337, 608, 10, 10, function (j) { return j < 9 ? 'ok' : 'bad'; }, { on: 6, wait: '@recall', step: 50 }, 34, 41) + t.txt(780, 617, '88 %', { on: 6, wait: '@eighty' }, t.GOODT) + w.note(1184, 617, 'Squares rounded', { on: 1, wait: '@only' }, 'end');
    var things = [['b1s', up(0, { x: 280, y: 424, z: -200 })], ['b1g', up(0, P)], ['b1d', up(4, D)], ['b1n', up(4, v.on(D, { x: -126, y: -112, z: 4 }))]];
    C.forEach(function (i) { things.push(['b1c' + i, up(0, on(i))]); }); PK.forEach(function (q, j) { things.push(['b1p' + j, up(3, cand(j))]); }); [0, 1, 2].forEach(function (j) { things.push(['b1f' + j, up(4, disk(j))]); }); [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (j) { things.push(['b1b' + j, up(5, best(j))]); });
    return { s: s, dy: -8, go: stage(things, {
      3: function () { v.glow('b1gr', true, 0, 1300); PK.forEach(function (q, j) { var a = T(3, '@find', j * 55), p = on(q), e = cand(j); v.move('b1p' + j, true, [[0, tiny(p)], [a, tiny(p)], [a + 1, Object.assign({}, p, { z: 10 }), v.IO], [a + 300, Object.assign({}, p, { y: p.y - 60, z: 120 }), v.IO], [a + 820, e]]); }); },
      4: function () { var a = T(4, '@reads', -500); v.move('b1d', true, v.slide(D, a, 640, 200)); var N2 = v.on(D, { x: -126, y: -112, z: 4 }); v.move('b1n', true, v.slide(N2, a, 640, 200)); [0, 1, 2].forEach(function (j) { v.move('b1f' + j, true, v.slide(disk(j), T(4, '@full', j * 160), 520, 160)); }); },
      5: function () { [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (j) { var a = T(5, '@best', -200 + j * 70), p = best(j), q = Object.assign({}, D, { z: 60, y: 330, o: 0, s: .7 }); v.move('b1b' + j, true, [[0, q], [a, q, v.IO], [a + 620, p]]); }); },
      6: function () { v.glow('b1gr', true, T(6, '@small', -100), 1500); }
    }, 6) };
  };

  // step 12: more pieces, more near neighbors
  S[12] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', i, N = 20, X = function (i) { return 126 + i * 54; }, pos = function (i) { return P0(X(i), 220, -16, { ry: -4 }); }, HIT = 8, G1 = P0(261, 218, 12, { ry: -4 }), G2 = P0(639, 218, 12, { ry: -4 }), IDS = [];
    for (i = 0; i < N; i++) IDS.push(i);
    s += t.txt(96, 122, 'Results of the bits, the nearest first', { on: 0 }, B) + v.scene(v.shade('c2s', 1060, 40, .12) + IDS.map(function (i) { return v.solid('c2r' + i, '', 44, 70, i < 10 ? 'sky' : 'slate', { d: 32 }); }).join('') + v.solid('c2h', '', 44, 70, 'mint', { d: 32 }) + v.solid('c2x', '', 44, 70, 'clay', { d: 32 }) + v.glass('c2g', 336, 122, '', { d: 76, r: 22, e: 7 }) + v.glass('c2k', 1092, 122, '', { d: 76, r: 22, e: 7 }), { on: 0 }, 'c2cam', [2600, '50% 30%']);
    s += t.tag('30 candidates', 261, 322, { on: 0, off: '5@hundred', now: ['4@thirty'] }) + t.tag('A good result', X(HIT), 322, { on: 4, off: 5, now: ['4@good'], wait: '@good' }) + t.tag('100 candidates', 639, 322, { on: 5, now: ['5@hundred'], wait: '@hundred' }) + w.note(1184, 122, 'One block: 5 results', { on: 0 }, 'end');
    var TY = 370, R = [['20,000 pieces', '30 candidates', '88 %', 1, '@same', t.GOODT], ['50,000 pieces', '30 candidates', '55 %', 2, '@fifty', t.BADT], ['50,000 pieces', '100 candidates', '99 %', 5, '@one', t.GOODT]];
    s += t.sheet(96, TY, 640, 222, { on: 1, wait: 0 }) + t.txt(122, TY + 40, 'In the index', { on: 1, wait: 0 }, { c: 'k' }) + t.txt(376, TY + 40, 'The bits find', { on: 1, wait: 0 }, { c: 'k' }) + t.txt(708, TY + 40, 'Recall', { on: 1, wait: 0 }, { c: 'k', a: 'end' }) + R.map(function (r, i) { var y = TY + 92 + i * 50, o = { on: r[3], wait: r[4] }, rec = [['1@test', '3@eighty'], ['3@fifty'], ['5@ninety']][i]; return t.txt(122, y, r[0], o) + t.txt(376, y, r[1], o) + part('<rect class="hl" x="614" y="' + (y - 29) + '" width="110" height="42" rx="8"/>' + text(708, y, r[2], Object.assign({ a: 'end' }, r[5])), KP({ on: i === 1 ? 3 : r[3], now: rec, wait: i === 1 ? '@fifty' : i ? '@ninety' : '@test' })); }).join('');
    s += t.duo(768, TY, 416, 'More near neighbors', 'The good one moves back', { on: 4, now: ['4@neighbors'], wait: '@more' }, t.RED) + w.chip(768, TY + 142, 416, 'set hnsw.ef_search = 100;', { on: 6, now: ['6@limit'], wait: '@older' }) + t.txt(768, TY + 196, 'For pgvector before version 1.0', { on: 6, wait: '@forty' }) + t.tag('Measure again', 640, TY + 252, { on: 7, now: ['7@measure'], wait: '@measure' });
    var things = [['c2s', up(0, { x: 640, y: 288, z: -200 })], ['c2g', function (n) { return n < 5 && G1; }], ['c2k', up(5, G2)], ['c2h', function (n) { return n < 4 ? n < 2 && pos(4) : n >= 5 && pos(HIT); }], ['c2x', function (n) { return n === 4 && pos(HIT); }]];
    IDS.forEach(function (i) { things.push(['c2r' + i, function (n) { var hole = n < 2 ? 4 : n >= 4 ? HIT : -1; return i !== hole && (i < 10 || n >= 2) && pos(i); }]); });
    return { s: s, dy: 2, go: stage(things, {
      2: function () { IDS.slice(10).forEach(function (i) { v.move('c2r' + i, true, v.drop(pos(i), T(2, '@fifty', (i - 10) * 90), 480, 110)); }); v.move('c2r4', true, [[0, tiny(pos(4))], [T(2, '@fifty', 0), tiny(pos(4))], [T(2, '@fifty', 1), pos(4)]]); v.move('c2h', true, [[0, pos(4)], [T(2, '@fifty', 0), pos(4)], [T(2, '@fifty', 1), tiny(pos(4))]]); },
      4: function () { var a = T(4, '@good', -200), p = pos(HIT); v.move('c2r8', true, [[0, p], [a, p], [a + 1, tiny(p)]]); v.move('c2x', true, [[0, tiny(p)], [a, tiny(p)], [a + 1, p, v.IO], [a + 300, Object.assign({}, p, { y: p.y - 24, z: 40 }), v.IO], [a + 760, p]]); v.glow('c2gr', true, T(4, '@best', -200), 1300); },
      5: function () { var a = T(5, '@hundred', -300), p = pos(HIT), s0 = Object.assign({}, G2, { x: 261, s: .31 });      // no fade: glass that fades hides the blocks in it
        v.move('c2g', true, [[0, G1], [a, G1], [a + 1, tiny(G1)]]); v.move('c2k', true, [[0, tiny(s0)], [a, tiny(s0)], [a + 1, s0, v.IO], [a + 800, G2]]); v.move('c2x', true, [[0, p], [a + 600, p], [a + 601, tiny(p)]]); v.move('c2h', true, [[0, tiny(p)], [a + 600, tiny(p)], [a + 601, p, v.IO], [a + 860, Object.assign({}, p, { y: p.y - 14 }), v.IO], [a + 1160, p]]); }
    }, 7) };
  };

  // step 13: product quantization
  S[13] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', C = ['sky', 'violet', 'sand', 'mint', 'sky', 'violet'], PX = function (i) { return P0(180 + i * 128, 180); }, LX = 470, CB = [['0.1  0.1', '0.5  0.2', '0.2  0.6', '0.7  0.7'], ['0.0  0.3', '0.4  0.0', '0.3  0.5', '0.6  0.4']], codes = ['18', '203', '94', '5', '141', '66'], cp = function (i) { return P0(136 + i * 62, 580); };
    s += t.txt(96, 126, 'One vector', { on: 0 }, B) + v.scene(C.map(function (c, i) { return v.solid('d3p' + i, ['0.48  0.25', '0.05  0.35', '0.75  0.12', '0.28  0.33', '0.10  0.61', '0.42  0.07'][i], 126, 60, c, { d: 36, fs: 21, r: 8 }); }).join('') + codes.map(function (q, i) { return v.solid('d3c' + i, q, 54, 50, 'blue', { d: 28, fs: 22 }); }).join(''), { on: 0 }, 'd3cam', [2600, '50% 50%']);
    s += t.txt(916, 188, '... 96 pieces', { on: 2, wait: '@ninety' }, B) + w.note(1184, 126, 'Example numbers', { on: 0 }, 'end');
    [0, 1].forEach(function (c) { var x = 96 + c * 296; s += t.paper(x, 254, 272, 238, 'List for piece ' + (c + 1), c ? '#84749B' : '#5E7FB5', { on: 3, now: ['3@lists', '3@codebook'], wait: L(3, '@list', c * 200) }) + CB[c].map(function (q, i) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (326 + i * 40) + '" width="248" height="36" rx="7"/>' + text(x + 28, 351 + i * 40, String([17, 18, 19, 20][i] + c * 185), { c: 'k' }) + text(x + 110, 351 + i * 40, q), KP({ on: 3, now: i === 1 ? ['4@similar'] : [], wait: L(3, '@typical', c * 200 + i * 90) })); }).join(''); });
    s += t.duo(724, 270, 460, 'Codebook', 'A list of typical pieces for each place', { on: 3, now: ['3@codebook'], wait: '@codebook' }, NAVY);
    s += t.txt(96, 530, 'Stored: 1 byte for each piece', { on: 4, wait: '@stores' }, B) + t.txt(500, 589, '... 96 bytes', { on: 4, wait: '@byte' }, B);
    s += t.sheet(724, 386, 460, 122, { on: 5, wait: 0 }) + t.row(724, 432, 460, 'Bits and a rescore', '88 %', { on: 5, wait: '@bits' }) + t.row(724, 482, 460, 'Codebook and a rescore', '97 %', { on: 5, now: ['5@ninety'], wait: '@finds' }, t.GOODT) + part(k.logo('qdrant', 760, 566, 32) + text(786, 574, 'Product quantization, in Qdrant', B), KP({ on: 6, now: [], wait: '@name' }));
    var things = []; C.forEach(function (c, i) { things.push(['d3p' + i, function (n) { return n >= 2 ? PX(i) : P0(181 + i * 121, 180); }]); }); codes.forEach(function (q, i) { things.push(['d3c' + i, up(4, cp(i))]); });
    function L(b, wd, x) { return k.when(b, wd, 0) + x; }
    return { s: s, dy: 2, go: stage(things, {
      2: function () { C.forEach(function (c, i) { v.move('d3p' + i, true, [[0, P0(181 + i * 121, 180)], [T(2, '@cuts', 0), P0(181 + i * 121, 180), v.IO], [T(2, '@cuts', 520), PX(i)]]); }); },
      4: function () { codes.forEach(function (q, i) { v.move('d3c' + i, true, v.drop(cp(i), T(4, '@byte', i * 110), 420, 18)); }); }
    }, 6) };
  };

  // step 14: fewer numbers
  S[14] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', i, IDS = [], N = 12, p = function (i) { return P0(140 + i * 90, 200); }, f = function (i) { return P0(150 + i * 90 + 16, 380, 20); }; for (i = 0; i < N; i++) IDS.push(i);
    s += t.txt(96, 130, '768 numbers', { on: 0 }, B) + v.scene(v.shade('e4s', 420, 34, .12) + IDS.map(function (i) { return v.solid('e4b' + i, '', 82, 92, i < 4 ? 'blue' : 'sky', { d: 44 }) + (i > 3 ? v.solid('e4x' + i, '', 82, 92, 'slate', { d: 44 }) : ''); }).join(''), { on: 0 }, 'e4cam', [2600, '50% 36%']);
    s += t.tag('Most of the meaning', 274, 290, { on: 2, now: ['2@meaning'], wait: '@first' }) + part('<path d="M456,120 V300" stroke="#C15E4A" stroke-width="4" stroke-dasharray="11 9" stroke-linecap="round"/>', KP({ on: 3, wait: '@keep' })) + t.txt(470, 130, 'Keep the first 256', { on: 3, wait: '@two' }, B);
    s += t.duo(96, 476, 340, 'Same length again', 'Then you can compare', { on: 4, now: ['4@same'], wait: '@cut' }, NAVY) + t.duo(470, 476, 340, 'A trained model', 'Its name: Matryoshka', { on: 5, now: ['5@model'], wait: '@model' }, NAVY) + t.duo(844, 476, 340, 'Recall 77 %', 'No rescore, our test', { on: 6, now: ['6@seventy'], wait: '@recall' }, t.RED);
    var things = [['e4s', up(3, { x: 820, y: 452, z: -200 })]]; IDS.forEach(function (i) { things.push(['e4b' + i, function (n) { return (i < 4 || n < 3) && p(i); }]); if (i > 3) things.push(['e4x' + i, up(3, f(i))]); });
    return { s: s, dy: 14, go: stage(things, {
      1: function () { IDS.forEach(function (i) { v.move('e4b' + i, true, v.slide(p(i), i * 60, 480, 200)); }); }, 2: function () { [0, 1, 2, 3].forEach(function (i) { lift('e4b' + i, p(i), T(2, '@first', i * 80)); }); },
      3: function () { IDS.slice(4).forEach(function (i, j) { var a = T(3, '@drop', -100 + j * 70), q = p(i), F = f(i); v.move('e4b' + i, true, [[0, q], [a, q], [a + 1, tiny(q)]]); v.move('e4x' + i, true, [[0, tiny(q)], [a, tiny(q)], [a + 1, q, v.IN], [a + 560, F, v.OUT], [a + 660, Object.assign({}, F, { y: F.y - 8 }), v.IN], [a + 740, F]]); }); }
    }, 6) };
  };

  // step 17: the whole picture
  S[17] = function () {
    var t = k.h, w = k.work, B = t.B, KP = t.KP, s = '', P = { x: 560, y: 234, rx: -10, ry: -9 }, i, C = [], D = P0(970, 190), on = function (i) { return v.on(P, { x: -116 + (i % 8) * 33, y: -28 + Math.floor(i / 8) * 34, z: -26 }); }, best = function (j) { return P0(800 + j * 41, 340, 0); }, J = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; for (i = 0; i < 32; i++) C.push(i);
    s += w.who('Sam', 150, 250, 1.5, { on: 0, now: [] }) + v.scene(v.shade('f5s', 330, 34, .12) + v.glass('f5g', 306, 232, '', { d: 80, r: 24, e: 8 }) + name3('f5n', 'Server: 4 GB of 16', 23) + C.map(function (i) { return v.solid('f5c' + i, '', 26, 24, 'blue', { d: 12, r: 5 }); }).join('') + v.solid('f5q', '1 0 1 1', 104, 46, 'violet', { d: 20, fs: 23 }) + v.solid('f5d', 'Full vectors', 236, 104, 'slate', { d: 60, fs: 25, r: 18, sub: 'on the disk' }) + J.map(function (j) { return v.solid('f5b' + j, '', 34, 46, j === 1 ? 'blue' : 'mint', { d: 26, r: 7 }); }).join(''), { on: 0 }, 'f5cam', [2600, '50% 34%']);
    s += t.txt(232, 166, 'Paid two times?', { on: 2, wait: '@question' }, B) + t.ar('M232,238 H370', [382, 238], { on: 2, wait: '@bot' }) + t.ar('M730,190 H824', [836, 190], { on: 4, wait: '@reads' }) + t.txt(738, 172, '100', { on: 3, wait: '@best' }, B) + t.ar('M970,264 V290', [970, 302], { on: 4, wait: '@ranks' }, GREEN, { a: 90 }) + t.txt(1006, 288, '10 results', { on: 4, wait: '@ten' }, B) + t.tag('The right ticket is back', 984, 396, { on: 5, now: ['5@ticket'], wait: '@right' });
    s += part(k.paper(96, 436, 1088, 176, '', NAVY) + text(124, 478, 'Your turn: the size of your index', B) + '<path class="rule" d="M124,496 H1156"/>', KP({ on: 6, wait: 0 })) + w.chip(124, 526, 700, "select pg_size_pretty(pg_relation_size('your_index'));", { on: 6, now: ['6@size'], wait: '@ask' }) + t.txt(124, 588, 'Then multiply by ten. Does it fit into the memory of your server?', { on: 6, wait: '@calculate' });
    var QP = [P0(300, 208, 30), P0(446, 212, 70)], things = [['f5s', up(0, { x: 570, y: 372, z: -200 })], ['f5g', up(0, P)], ['f5n', up(0, v.on(P, { x: -132, y: -98, z: 6 }))], ['f5q', function (n) { return n === 2 && QP[0]; }], ['f5d', up(1, D)]]; C.forEach(function (i) { things.push(['f5c' + i, up(0, on(i))]); }); J.forEach(function (j) { things.push(['f5b' + j, up(4, best(j))]); });
    return { s: s, dy: 2, go: stage(things, {
      1: function () { v.move('f5d', true, v.slide(D, 200, 700, 200)); }, 2: function () { v.move('f5q', true, v.drop(QP[0], T(2, '@vector', -100), 520, 90)); },
      3: function () { var a = T(3, '@bits', -200), e = Object.assign({}, on(11), { z: 10, s: .5 }); v.move('f5q', true, [[0, QP[0]], [a, QP[0], v.IO], [a + 520, QP[1], v.IO], [a + 1000, e], [a + 1160, Object.assign({}, e, { o: 0 })]]); v.glow('f5gr', true, a + 900, 1300); },
      4: function () { J.forEach(function (j) { v.move('f5b' + j, true, v.drop(best(j), T(4, '@returns', j * 70), 460, 90)); }); }, 5: function () { lift('f5b1', best(1), T(5, '@ticket', -100)); }
    }, 6) };
  };
})();
