/* The 3D diagrams: step 9 (the bucket of permits in glass), step 10 (the key in the tray of the service), step 12 (each request is a cube) */
(function () {
  var k = KIT, S = k.S, t = k.v5, w = k.work, v = k.studio, part = k.part, label = k.label, text = k.text, L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = w.B, KP = w.KP, C = k.v5.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, no = C.no, yes = C.yes, CLAY = C.CLAY, CAM = [2600, '30% 45%'], GONE = { x: 0, y: 0, o: 0 };
  var lost = function (x, y, o) { return part(k.xmark(x, y), KP(o)); }, sway = function (id, mv) { if (mv) v.sway(id, 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); };

  S[9] = function () {
    var s = '', bx = 256, by = 330, X = 520;
    s += t.card(X, 118, 470, ['429', 'Too much in one moment'], { on: 0, off: 4, now: ['1@429'] }, RED);
    var G = { x: bx + 4, y: 326, rx: -13, ry: -12 }, at = function (i) { return v.on(G, { x: i === 4 ? 0 : i % 2 ? 48 : -48, y: 64 - Math.floor(i / 2) * 62, z: -18 }); };
    s += v.scene(v.shade('b9s', 250, 40, .13) + v.glass('b9w', 236, 226, '', { d: 92, r: 30, e: 8 }) + [0, 1, 2, 3, 4].map(function (i) { return v.solid('b9' + i, 'permit', 90, 54, 'sky', { fs: 21, d: 54 }); }).join(''), { on: 0 }, 'b9cam', CAM);
    s += part(label(bx, 500, 'Five permits'), { on: 3, now: ['3@five'], wait: '@five' }) + part(label(bx, 556, 'One new permit each second'), { on: 3, now: ['3@one'], wait: '@one' }) + t.note(bx, 612, 'Simulation, example numbers', { on: 3, wait: '@example' }, 'middle');
    s += part(label(0, 330, 'A request', null, { left: X }), { on: 2, off: 3, now: ['2@request'], wait: '@each' });
    var OUT = { x: X + 212, y: 330, z: 0, rx: -13, ry: -12 };      // the permit that one request took
    var grid = function (y, ok, on, w, dt) { return Array.from({ length: 30 }, function (_, i) { return part(t.sq(X + (i % 15) * 43, y + Math.floor(i / 15) * 43, i < ok ? 'v' : 'x', 35), KP({ on: on, wait: L(on, w) + i * dt })); }).join(''); };
    s += part(text(X, 160, '30 requests in 2 seconds', B), KP({ on: 4, wait: '@thirty' })) + grid(196, 6, 4, '@thirty', 40) + part(label(0, 296, '6 get through', null, { left: X }), { on: 4, now: ['4@six'], wait: '@six' });
    s += part(text(X, 382, '30 requests in 1 minute', B), KP({ on: 5, wait: '@thirty' })) + grid(418, 30, 5, '@thirty', 60) + part(label(0, 518, '30 get through', null, { left: X }), { on: 5, now: ['5@all'], wait: '@all' });
    s += part(label(0, 590, 'A steady speed', null, { left: X }), { on: 6, now: ['6@steady'], wait: '@steady' });
    // the permits: they drop in, a burst takes all of them, then one comes back each second
    function rest(n) { v.move('b9w', false, [[0, G]]); v.move('b9s', false, [[0, { x: G.x, y: G.y + 142, z: -120 }]]); [0, 1, 2, 3, 4].forEach(function (i) { v.move('b9' + i, false, [[0, n === 2 && i === 4 ? OUT : n === 2 || n === 3 || n > 4 ? at(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); sway('b9cam', mv); },
      2: function (mv) { rest(2); [0, 1, 2, 3, 4].forEach(function (i) { if (!mv) return; var w = v.drop(at(i), L(2, '@limit') + i * 170, 560, 110), q = at(i), t0 = L(2, '@takes'); if (i === 4) w = w.concat([[t0, q, v.IO], [t0 + 350, Object.assign({}, q, { y: q.y - 96, z: 60 }), v.IO], [t0 + 900, OUT]]); v.move('b9' + i, true, w); }); },
      // the bucket is full again
      3: function (mv) { rest(3); if (mv) { var q = at(4); v.move('b94', true, [[0, OUT, v.IO], [450, Object.assign({}, q, { y: q.y - 96, z: 60 }), v.IN], [850, q]]); } },
      4: function (mv) { rest(4); if (mv) [4, 3, 2, 1, 0].forEach(function (i, j) { var q = at(i), t0 = L(4, '@thirty') + j * 110; v.move('b9' + i, true, [[0, q], [t0, q, v.IO], [t0 + 260, Object.assign({}, q, { y: q.y - 150, z: 60 }), v.IN], [t0 + 620, { x: 500, y: 214, z: 60, s: .6, o: 0 }]]); }); v.glow('b9wr', mv, L(4, '@only'), 1600); },
      5: function (mv) { rest(5); [0, 1, 2, 3, 4].forEach(function (i) { v.move('b9' + i, mv, v.drop(at(i), L(5, '@thirty') + i * 420, 520, 110)); }); }, 6: function () { rest(6); } } };
  };

  S[10] = function () {
    var s = '', X = 96, W = 250, R = 894, RW = 290, a = X + W + 16, z = R - 16, m = (a + z) / 2, KEY = 'BILL-2040:day-28';
    s += w.win(X, 112, W, 508, 'The app', 'code', { on: 0, now: ['5@app'] }) + w.win(R, 112, RW, 508, 'Payment service', 'serve', { on: 0, now: ['4@service'] });
    s += w.txt(R + 22, 208, 'Did the money move?', { on: 0, off: '2@money', now: ['1@money'] }, B);
    // case 1: the request is lost. case 2: the reply is lost
    s += w.txt(X + 22, 208, 'Timeout', { on: 1, now: [], wait: '@timeout' }, w.BAD) + w.ar('M' + a + ',200 H' + (m - 34), null, { on: 2, wait: '@request' }) + lost(m, 200, { on: 2, wait: '@never' }) + w.txt(R + 22, 208, 'No money moved', { on: 2, now: ['2@money'], wait: '@money+250' }, B);
    s += w.txt(X + 22, 322, 'Timeout', { on: 3, wait: '@reply' }, w.BAD) + w.ar('M' + a + ',290 H' + (z - 12), [z, 290], { on: 3, wait: '@money' }) + w.txt(R + 22, 322, 'The money moved', { on: 3, now: ['3@moved'], wait: '@moved' }, B) + w.ar('M' + z + ',340 H' + (m + 34), null, { on: 3, wait: '@reply' }, CLAY) + lost(m, 340, { on: 3, wait: '@lost' });
    s += w.tag('It looks the same', X + W / 2, 384, { on: 3, off: 5, now: ['3@same'], wait: '@both' }) + w.tag('The same payment?', R + RW / 2, 384, { on: 4, off: 6, now: ['4@same'], wait: '@see' });
    // the key
    s += part('<path d="M' + (X + 20) + ',412 H' + (X + W - 20) + ' M' + (R + 20) + ',412 H' + (R + RW - 20) + '" stroke="#DCE4F1" stroke-width="2"/>', KP({ on: 5, wait: 0 })) + w.txt(X + 22, 456, 'Bill 2040', { on: 5, now: ['5@bill'], wait: '@bill' }) + w.txt(X + 22, 494, 'Day 28', { on: 5, now: ['5@day'], wait: '@day' });
    s += w.ar('M' + a + ',470 H' + (z - 12), [z, 470], { on: 5, wait: '@key' }) + w.chip(m - 128, 436, 256, KEY, { on: 5, now: ['5@key', '7@key'], wait: '@key' });
    var G = { x: R + RW / 2, y: 478, rx: -13, ry: -9 }, K0 = v.on(G, { x: 0, y: 1, z: -14 });
    s += v.scene(v.glass('k9w', 256, 92, '', { d: 60, r: 20, e: 6 }) + v.solid('k9k', '2040:day-28', 226, 68, 'mint', { fs: 22, d: 40, sub: 'paid $62.40' }), { on: 5, wait: 0 }, 'k9cam', [2600, '78% 60%']);
    s += w.ar('M' + z + ',560 H' + (a + 12), [a, 560], { on: 7, wait: '@sends' }, GREEN, { a: 180 }) + w.txt(m, 540, 'The saved result', { on: 7, wait: '@saved' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(X + 22, 568, 'Paid, one time', { on: 7, wait: '@result' }, w.G) + w.txt(R + 22, 568, 'No money moves', { on: 7, now: ['7@moves'], wait: '@moves' }, B);
    s += w.tag('Idempotency key', m, 606, { on: 8, now: ['8@idempotency'], wait: '@idempotency' });
    function rest(n) { v.move('k9w', false, [[0, G]]); v.move('k9k', false, [[0, n > 5 ? K0 : GONE]]); }
    var go = {}; [0, 1, 2, 3, 4, 5, 8].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[6] = function (mv) { rest(6); v.move('k9k', mv, v.drop(K0, L(6, '@saves'), 620, 110)); };
    go[7] = function (mv) { rest(7); var a = L(7, '@same'); v.glow('k9wr', mv, a, 1500); v.move('k9k', mv, [[0, K0], [a, K0, v.IO], [a + 260, Object.assign({}, K0, { y: K0.y - 12, z: 24 }), v.IO], [a + 640, K0]]); };
    return { s: s, dy: 2, go: go };
  };

  S[12] = function () {
    var s = '', X = 96, W = 640, R = 770, M = [['The library', 'client = anthropic.Anthropic()', 3, 2, '@library', '@three', '3 requests'], ['A loop', 'for attempt in range(3):', 9, 3, '@loop', '@nine', '3 × 3 = 9'], ['The workflow engine', 'RetryPolicy(maximum_attempts=3)', 27, 4, '@workflow', '@seven', '3 × 3 × 3 = 27']];
    M.forEach(function (q, i) { var y = 112 + i * 138;
      s += w.ide(X, y, W, 116, q[0], { on: q[3], now: [q[3] + q[4]], wait: i ? q[4] : L(2, '@library') + 450 }) + w.src(X + 12, y + 84, W - 24, 1, q[1], { on: q[3], now: [q[3] + q[5]], wait: i ? q[4] : L(2, '@library') + 450 });
      s += w.txt(R, y + 34, q[6], { on: q[3], now: [], wait: q[5] }, B); });
    s += w.txt(X, 150, 'Where does the code try again?', { on: 0, off: '2@library' }, { s: 'font-weight:700;font-size:30px' }) + k.squares(X, 190, 27, 27, 34, CLAY, { on: 0, off: '2@library' }) + w.txt(X, 280, '27 requests for one question', { on: 0, off: '2@library' }, w.BAD) + w.who('Victor', 1080, 460, 1.6, { on: 0, off: '2@library', now: [1] });
    s += [0, 1, 2].map(function (i) { return w.ok(X + W - 34, 134 + i * 138, { on: 5, wait: 300 + i * 200 }); }).join('');
    s += w.term(X, 528, 1088, 104, 'Terminal', { on: 6, now: ['6@together'], wait: 0 }) + w.cmd(X + 14, 606, 1060, no('one user request -> 27 requests to the server, in 11.6s'), { on: 6, now: ['6@seven'], wait: '@send' }, 1);
    // each request is a small cube: 3, then 9, then 27
    var CU = []; M.forEach(function (q, i) { for (var j = 0; j < q[2]; j++) CU.push(['q9' + i + '_' + j, i, j, q[3], q[5], { x: R + 16 + j % 14 * 29, y: 112 + i * 138 + 68 + Math.floor(j / 14) * 29, rx: -15, ry: -12 }]); });
    s += v.scene(CU.map(function (c) { return v.solid(c[0], '', 22, 22, c[1] ? 'clay' : 'blue', { d: 16, r: 6 }); }).join(''), { on: 1 }, 'q9cam', [2600, '80% 45%']);
    function rest(n) { CU.forEach(function (c) { v.move(c[0], false, [[0, n >= c[3] ? c[5] : GONE]]); }); }
    var go = {}; [0, 1, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    [2, 3, 4].forEach(function (n) { go[n] = function (mv) { rest(n); CU.filter(function (c) { return c[3] === n; }).forEach(function (c) { v.move(c[0], mv, v.drop(c[5], L(n, c[4]) + c[2] * 45, 460, 90)); }); }; });
    go[6] = function (mv) { rest(6); CU.filter(function (c) { return c[1] === 2; }).forEach(function (c) { var a = L(6, '@send') + c[2] * 40, q = c[5]; v.move(c[0], mv, [[0, q], [a, q, v.IO], [a + 180, Object.assign({}, q, { y: q.y - 12, z: 24 }), v.IO], [a + 420, q]]); }); };
    return { s: s, dy: 0, go: go };
  };
})();
