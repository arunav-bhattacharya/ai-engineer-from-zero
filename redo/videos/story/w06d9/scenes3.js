/* The 3D diagrams: step 7 (the query keeps the rows that fit), step 8 (four walls, and three bad queries that fall), step 17 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, CLAY = C.CLAY, st = C.st, kw = C.kw, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var sway = function (id, mv) { if (mv) v.sway(id, 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 12, z: (q.z || 0) + 40 }), v.IO], [a + 640, q]]); };

  // glass comes by its size, from the floor up
  var grow = function (P, a) { var z = Object.assign({}, P, { s: .001 }); return [[0, z], [a, z, v.OUT], [a + 520, P]]; };

  // step 7: fifteen water payments in the box. Three of last year and one that failed go out
  S[7] = function () {
    var s = '', X = 96, W = 500, AM = [38, 36, 39, 41, 42, 47, 52, 49, 44, 40, 38, 37, 37, 37, 52], G = { x: 910, y: 304, rx: -11, ry: -13 }, at = function (i) { return v.on(G, { x: -188 + i % 5 * 94, y: -82 + Math.floor(i / 5) * 82, z: -16 }); }, to = function (j) { return { x: 734 + j * 116, y: 540, z: 30, rx: -11, ry: -10, rz: j % 2 ? 4 : -4, s: .9 }; };
    s += w.ide(X, 112, W, 282, 'The query', { on: 0, now: ['1@query'] }) + [[kw('SELECT SUM') + '(amount_usd)', 1, ['2@sum']], [kw('FROM') + ' v_payments', 1, ['2@view']], [kw('WHERE') + ' payee ' + kw('LIKE') + ' ' + st("'%Water%'"), 1, ['3@water']], ['  ' + kw('AND') + ' paid_on &gt;= ' + st("'2026-01-01'"), 1, ['3@year']], ['  ' + kw('AND') + ' status = ' + st("'POSTED'"), 1, ['3@posted']]].map(function (q, i) { return w.src(X + 12, 194 + i * 42, W - 24, i + 1, q[0], { on: q[1], now: q[2], wait: L(1, '@writes') + i * 300 }); }).join('');
    s += w.txt(676, 116, 'The water payments', { on: 0, now: ['2@payments'] }, B);
    s += v.scene(v.shade('r7s', 500, 48, .12) + v.glass('r7g', 510, 290, '', { d: 92, r: 32, e: 8 }) + AM.map(function (q, i) { return v.solid('r7' + i, '$' + q, 80, 60, i < 11 ? 'sky' : 'slate', { fs: 24, d: 40 }); }).join(''), { on: 0 }, 'r7cam', CAM);
    s += w.txt(676, 604, '3 from last year', { on: 4, now: ['4@last'], wait: '@three' }) + w.txt(1034, 604, '1 failed', { on: 4, now: ['4@failed'], wait: '@failed' }, w.BAD);
    s += w.block(X, 430, W, 90, '$466', OK[0], OK[1], { on: 5, now: ['5@sum', '5@right'], wait: '@sum' }) + w.txt(X, 566, '11 rows fit', { on: 4, now: ['4@eleven'], wait: '@eleven' }, B) + part(k.small(X, 606, 'A query of qwen3.5:4b, shorter here'), KP({ on: 1, wait: '@writes' }));
    function rest(n) { v.move('r7g', false, [[0, G]]); v.move('r7s', false, [[0, { x: G.x, y: G.y + 166, z: -160 }]]); AM.forEach(function (q, i) { v.move('r7' + i, false, [[0, n > 3 && i > 10 ? to(i - 11) : at(i)]]); }); }
    var go = {}; [0, 2].forEach(function (n) { go[n] = function () { rest(n); }; }); go[1] = function (mv) { rest(1); sway('r7cam', mv); };
    go[3] = function (mv) { rest(3); AM.forEach(function (q, i) { up('r7' + i, mv, at(i), L(3, '@water') + i * 90); }); };
    go[4] = function (mv) { rest(4); if (!mv) return; for (var i = 0; i < 11; i++) up('r7' + i, mv, at(i), L(4, '@eleven') + i * 40); for (i = 11; i < 15; i++) { var a = i < 14 ? L(4, '@three') + (i - 11) * 200 : L(4, '@failed'), q = at(i), F = to(i - 11); v.move('r7' + i, true, [[0, q], [a, q, v.IO], [a + 300, Object.assign({}, q, { z: 130 }), v.IN], [a + 820, F, v.OUT], [a + 920, Object.assign({}, F, { y: F.y - 9 }), v.IN], [a + 1020, F]]); } };
    go[5] = function (mv) { rest(5); v.glow('r7gr', mv, L(5, '@sum'), 1500); };
    return { s: s, dy: 2, go: go };
  };

  // a wall: a thin pane of glass that stands across the way
  var NAME = ['Code reads it', 'Only read', 'A list of views', 'A limit'], WX = [310, 510, 710, 910];
  function pane(p, h) { return NAME.map(function (q, i) { return v.glass(p + i, 170, h, '', { d: 26, r: 24, e: 7 }); }).join(''); }

  // step 8: the way of a query from the left to the data at the right
  S[8] = function () {
    var s = '', Y = 262, PW = function (i) { return { x: WX[i], y: Y, z: 0, rx: -6, ry: -58 }; }, D = { x: 1112, y: Y, z: -20, rx: -10, ry: -16 }, Q = function (x) { return { x: x, y: Y, z: 0, rx: -10, ry: -16, s: .92 }; }, BADQ = [['DELETE ...', 1], ['card_number', 2], ['a huge query', 3]], BAD1 = { x: 172, y: Y + 98, z: 0, rx: -10, ry: -16, s: .92 }, F = function (i) { return { x: WX[i] - 78, y: 416, z: 40, rx: -10, ry: -12, rz: -5, s: .88 }; };
    s += NAME.map(function (q, i) { var b = [2, 4, 4, 5][i], a = ['@one', '@two', '@three', '@four'][i]; return k.num(WX[i] - 4, 128, i + 1, { on: 2, now: [b + a], wait: i ? L(2, '@four') + i * 260 : '@four' }); }).join('');
    s += v.scene(v.shade('g8s', 900, 40, .08) + pane('g8p', 224) + v.solid('g8d', 'The data', 130, 150, 'mint', { fs: 24, d: 70, r: 16 }) + v.solid('g8q', 'SELECT ...', 150, 62, 'sky', { fs: 24, d: 34 }) + v.solid('g8b', 'UPDATE ...', 160, 58, 'clay', { fs: 23, d: 32 }) + BADQ.map(function (q, i) { return v.solid('g8x' + i, q[0], 160, 58, 'clay', { fs: 23, d: 32 }); }).join(''), { on: 0 }, 'g8cam', CAM);
    s += [['1  Code reads it', 'One read request', 2, '@code', 3, '@read'], ['2  Only read', 'It cannot change', 4, '@connection', 4, '@read'], ['3  A list', 'Only the views on it', 4, '@list', 4, '@views'], ['4  A limit', '2 seconds, 50 rows', 5, '@limit', 5, '@seconds']].map(function (q, i) { return k.duo(96 + i * 276, 504, 260, q[0], q[1], { on: q[2], now: [q[2] + q[3]].concat(i ? ['6@three'] : []), wait: q[3] }, i ? '#7FA487' : '#8DA3C4', 0, { on: q[4], wait: q[5] }); }).join('');
    function rest(n) { NAME.forEach(function (q, i) { v.move('g8p' + i, false, [[0, n > 1 ? PW(i) : GONE]]); }); v.move('g8s', false, [[0, { x: 640, y: Y + 134, z: -200 }]]); v.move('g8d', false, [[0, D]]); v.move('g8q', false, [[0, n < 3 ? Q(172) : GONE]]); v.move('g8b', false, [[0, n < 1 ? GONE : n < 3 ? BAD1 : F(0)]]); BADQ.forEach(function (q, i) { v.move('g8x' + i, false, [[0, n > 5 ? F(q[1]) : GONE]]); }); }
    var go = {}; [0, 4, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); sway('g8cam', mv); v.move('g8b', mv, v.drop(BAD1, L(1, '@bad'), 560, 100)); };
    go[2] = function (mv) { rest(2); NAME.forEach(function (q, i) { v.move('g8p' + i, mv, grow(PW(i), L(2, '@four') + i * 240)); }); };
    go[3] = function (mv) { rest(3); if (!mv) return; var a = L(3, '@lets'), X = function (x) { return Object.assign(Q(x), { z: 120 }); }; v.move('g8q', true, [[0, Q(172)], [a, Q(172), v.IO], [a + 420, X(230), v.IO], [a + 2300, X(960), v.IN], [a + 2700, Object.assign(Q(1100), { s: .001 })]]); var b = Math.max(L(3, '@nothing'), a + 1100), hit = Object.assign(Q(WX[0] - 84), { z: 110 }), f = F(0); v.move('g8b', true, [[0, BAD1], [b, BAD1, v.IO], [b + 620, hit, v.OUT], [b + 760, Object.assign({}, hit, { x: hit.x - 22, rz: -4 }), v.IN], [b + 1200, f, v.OUT], [b + 1300, Object.assign({}, f, { y: f.y - 9 }), v.IN], [b + 1400, f]]); };
    go[4] = function (mv) { rest(4); v.glow('g8p1r', mv, L(4, '@two'), 1300); v.glow('g8p2r', mv, L(4, '@three'), 1500); };
    go[5] = function (mv) { rest(5); v.glow('g8p3r', mv, L(5, '@four'), 1500); };
    go[6] = function (mv) { rest(6); if (!mv) return; v.move('g8q', false, [[0, GONE]]); BADQ.forEach(function (q, i) { var a = L(6, '@sends') + i * 1250, u = Object.assign(Q(120), { s: .001 }), hit = Object.assign(Q(WX[q[1]] - 84), { z: 110 }), f = F(q[1]); v.move('g8x' + i, true, [[0, u], [a, u, v.OUT], [a + 200, Q(150), v.IO], [a + 1300 + i * 260, hit, v.OUT], [a + 1450 + i * 260, Object.assign({}, hit, { x: hit.x - 22, rz: -4 }), v.IN], [a + 1900 + i * 260, f, v.OUT], [a + 2000 + i * 260, Object.assign({}, f, { y: f.y - 9 }), v.IN], [a + 2100 + i * 260, f]]); }); };
    return { s: s, dy: 2, go: go };
  };

  // step 17: question, model, walls, the box with all rows, the sum
  S[17] = function () {
    var s = '', Y = 224, M = { x: 190, y: Y, rx: -12, ry: -14 }, P = function (i) { return { x: 372 + i * 66, y: Y, z: 0, rx: -6, ry: -56, s: .8 }; }, G = { x: 868, y: Y + 4, rx: -11, ry: -13 }, at = function (i) { return v.on(G, { x: -115 + i % 4 * 77, y: -58 + Math.floor(i / 4) * 58, z: -16 }); }, R = { x: 1126, y: Y + 64, z: 20, rx: -12, ry: -8 }, i, BL = []; for (i = 0; i < 11; i++) BL.push(i);
    s += w.txt(100, 340, 'Writes the query', { on: 1, now: ['1@query'], wait: '@writes' }) + w.txt(400, 340, 'Four walls', { on: 2, now: ['2@walls'], wait: 0 }, B) + w.txt(730, 366, 'Each row that fits', { on: 2, now: ['2@row'], wait: '@finds' }) + w.ar('M282,224 H318', [330, 224], { on: 1, wait: '@query' }) + w.ar('M618,224 H660', [672, 224], { on: 2, wait: '@database' }) ;
    s += v.scene(v.shade('y7s', 380, 40, .12) + v.solid('y7m', 'Model', 150, 110, 'violet', { fs: 25, d: 70, r: 18 }) + NAME.map(function (q, j) { return v.glass('y7p' + j, 150, 200, '', { d: 24, r: 22, e: 7 }); }).join('') + v.glass('y7g', 350, 220, '', { d: 80, r: 28, e: 7 }) + BL.map(function (j) { return v.solid('y7b' + j, '', 62, 44, 'sky', { d: 30, r: 9 }); }).join('') + v.solid('y7r', '$466', 130, 72, 'mint', { fs: 28, d: 42 }), { on: 0 }, 'y7cam', CAM);
    s += w.block(96, 390, 532, 66, 'A test: how often does this work?', C.SAND[0], C.SAND[1], { on: 3, now: ['3@test'], wait: '@test' });
    s += part('<rect x="96" y="500" width="1088" height="120" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 546, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 538, 1, { on: 4, wait: '@ask' }) + w.txt(314, 546, 'Ask an assistant for a total that you can check', { on: 4, now: [], wait: '@ask' }) + k.num(286, 590, 2, { on: 5, wait: 0 }) + w.txt(314, 598, 'A wrong number? Count the rows that it got', { on: 5, wait: '@count' });
    function rest(n) { v.move('y7m', false, [[0, M]]); NAME.forEach(function (q, j) { v.move('y7p' + j, false, [[0, n > 1 ? P(j) : GONE]]); }); v.move('y7g', false, [[0, G]]); v.move('y7s', false, [[0, { x: G.x, y: G.y + 130, z: -160 }]]); BL.forEach(function (j) { v.move('y7b' + j, false, [[0, at(j)]]); }); v.move('y7r', false, [[0, n > 2 ? R : GONE]]); }
    var go = {}; [0, 4, 5].forEach(function (n) { go[n] = function () { rest(n); }; }); go[1] = function (mv) { rest(1); sway('y7cam', mv); up('y7m', mv, M, L(1, '@model')); };
    go[2] = function (mv) { rest(2); NAME.forEach(function (q, j) { v.move('y7p' + j, mv, grow(P(j), L(2, '@four') + j * 180)); }); BL.forEach(function (j) { up('y7b' + j, mv, at(j), L(2, '@row') + j * 70); }); };
    go[3] = function (mv) { rest(3); v.move('y7r', mv, v.drop(R, L(3, '@sum'), 620, 90)); };
    return { s: s, dy: 4, go: go };
  };
})();
