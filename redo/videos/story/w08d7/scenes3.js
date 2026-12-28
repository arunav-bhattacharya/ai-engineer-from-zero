/* The 3D diagrams: step 8 (the request waits at a gate, and only a yes opens it), step 10 (four values make one key), step 11 (the bill has room for one payment), step 16 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 12, z: (q.z || 0) + 40 }), v.IO], [a + 640, q]]); };
  var tiny = function (P) { return Object.assign({}, P, { s: .001 }); };

  // step 8: the gate
  S[8] = function () {
    var s = '', Y = 232, GT = { x: 640, y: Y, rx: -6, ry: -52 }, UPG = { x: 640, y: Y - 26, z: -160, rx: -6, ry: -52, s: .9 }, T = { x: 1090, y: Y, z: -10, rx: -10, ry: -16 }, Q = function (x) { return { x: x, y: Y, z: 40, rx: -10, ry: -14 }; };
    s += w.txt(96, 128, 'The request', { on: 0 }, B) + w.txt(588, 118, 'The stop', { on: 1, now: ['1@stop'], wait: '@stop' }, B);
    s += v.scene(v.shade('s8s', 760, 44, .1) + v.glass('s8g', 190, 172, '', { d: 34, r: 28, e: 9 }) + v.solid('s8t', k.signed('tool', 'Pay', 30), 170, 150, 'slate', { fs: 28, d: 80, r: 18, sub: 'the write tool' }) + v.solid('s8q', 'City Power', 230, 104, 'sky', { fs: 26, d: 50, sub: '$84.20, 3 January' }), { on: 0 }, 's8cam', CAM);
    s += w.ide(96, 356, 560, 206, 'billpay_agent.py', { on: 1, now: ['1@list'], wait: '@loop' }) + w.src(108, 438, 536, 1, 'NEEDS_APPROVAL = {' + st('"..schedule_payment"') + '}', { on: 1, now: ['1@tools'], wait: '@list' }) + w.src(108, 478, 536, 2, kw('if') + ' name ' + kw('in') + ' NEEDS_APPROVAL \\', { on: 2, now: ['2@one'], wait: '@one' }) + w.src(108, 518, 536, 3, '   ' + kw('and not') + ' approve(name, args): ...', { on: 2, now: ['2@asks'], wait: '@asks' });
    s += w.win(684, 356, 500, 206, 'Your bill app', 'chat', { on: 3, now: ['3@sees'], wait: 0 }) + w.txt(710, 450, 'City Power   $84.20   3 January', { on: 3, now: ['3@company', '3@amount', '3@date'], wait: '@company' }, B) + w.block(710, 480, 210, 58, 'Yes, pay', OK[0], OK[1], { on: 3, now: ['4@yes'], wait: '@yes' }) + w.block(944, 480, 214, 58, 'No', '#F3F5F9', '#C3CAD8', { on: 3, now: ['4@no'], wait: '@no' });
    s += w.no(108, 602, { on: 5, wait: '@sentence' }) + w.txt(134, 610, 'A sentence in the prompt: the model can miss it', { on: 5, now: ['5@sentence'], wait: '@sentence' }) + w.ok(700, 602, { on: 5, wait: '@step' }) + w.txt(726, 610, 'A step of the loop: it always runs', { on: 5, now: ['5@step'], wait: '@step' });
    function rest(n) { v.move('s8g', false, [[0, n > 3 ? UPG : GT]]); v.move('s8s', false, [[0, { x: 640, y: Y + 124, z: -200 }]]); v.move('s8t', false, [[0, T]]); v.move('s8q', false, [[0, n < 2 ? Q(230) : n < 4 ? Q(470) : Q(880)]]); }
    var go = {}; [0, 1, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (mv) { rest(2); var a = L(2, '@request'), H = Q(496); v.move('s8q', mv, [[0, Q(230)], [a, Q(230), v.IO], [a + 800, H, v.OUT], [a + 1100, Q(470)]]); v.glow('s8gr', mv, a + 800, 1700); };
    go[3] = function (mv) { rest(3); up('s8q', mv, Q(470), L(3, '@amount')); };
    go[4] = function (mv) { rest(4); if (!mv) return; var a = L(4, '@opens'); v.move('s8g', true, [[0, GT], [a, GT, v.IO], [a + 600, UPG]]); v.move('s8q', true, [[0, Q(470)], [a + 400, Q(470), v.IO], [a + 1500, Q(880)]]); };
    return { s: s, dy: 2, go: go };
  };

  // step 10: four values, one key, one row
  S[10] = function () {
    var s = '', V = [['u-100', 'user'], ['BILL-1001', 'bill'], ['8420', 'cents'], ['2027-01-03', 'date']], at = function (i) { return { x: 200 + i * 218, y: 176, z: 0, rx: -12, ry: -10 }; }, G = { x: 527, y: 326, rx: -12, ry: -9 }, KE = v.on(G, { x: 0, y: 0, z: -14 });
    s += v.scene(V.map(function (q, i) { return v.solid('t9' + i, q[0], 196, 84, 'sky', { fs: 24, d: 46, sub: q[1] }); }).join('') + v.shade('t9s', 460, 40, .12) + v.glass('t9g', 520, 100, '', { d: 74, r: 26, e: 7 }) + v.solid('t9k', 'key: 9f2c41...', 440, 68, 'violet', { fs: 26, d: 44 }), { on: 0 }, 't9cam', CAM);
    s += w.txt(820, 334, 'One short key', { on: 2, now: ['2@key'], wait: '@key' }, B) + part(k.small(820, 366, 'Example key'), KP({ on: 2, wait: '@key' })) + t.msg(96, 118, ['Did it work? Please pay it, to be sure.'], { on: 1, off: 2, now: ['1@again'], wait: '@sure' }) + w.txt(96, 204, 'Danger: the bill is paid two times', { on: 1, off: 2, wait: '@again' }, w.BAD);
    s += w.paper(96, 418, 1088, 122, 'The table of payments', '#8DA3C4', { on: 3, now: ['3@payment'], wait: 0 }) + w.row(96, 516, 1088, 'PAY-83FF81     BILL-1001     $84.20     key 9f2c41...', 'SCHEDULED', { on: 3, now: ['3@saves', '4@first'], wait: '@saves' });
    s += w.txt(96, 592, 'The same request again:', { on: 3, now: ['3@again'], wait: '@again' }, B) + w.block(400, 560, 370, 52, 'The first payment, PAY-83FF81', OK[0], OK[1], { on: 4, now: ['4@first'], wait: '@first' }) + w.block(790, 560, 394, 52, 'Nothing new is paid', OK[0], OK[1], { on: 4, now: ['4@nothing'], wait: '@nothing' });
    function rest(n) { V.forEach(function (q, i) { v.move('t9' + i, false, [[0, n > 1 ? at(i) : GONE]]); }); v.move('t9g', false, [[0, n > 1 ? G : GONE]]); v.move('t9s', false, [[0, n > 1 ? { x: G.x, y: G.y + 70, z: -160 } : GONE]]); v.move('t9k', false, [[0, n > 1 ? KE : GONE]]); }
    var go = {}; [0, 1, 4].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (mv) { rest(2); ['@user', '@bill', '@amount', '@date'].forEach(function (q, i) { v.move('t9' + i, mv, v.drop(at(i), L(2, q), 560, 90)); }); var a = L(2, '@date') + 700; v.move('t9g', mv, [[0, tiny(G)], [300, tiny(G), v.OUT], [820, G]]); v.move('t9k', mv, [[0, tiny(KE)], [a, tiny(KE), v.OUT], [a + 520, KE]]); };
    go[3] = function (mv) { rest(3); up('t9k', mv, KE, L(3, '@again')); };
    return { s: s, dy: 2, go: go };
  };

  // step 11: the date changes the key; the bill has room for one payment only
  S[11] = function () {
    var s = '', G = { x: 330, y: 392, rx: -12, ry: -10 }, P1 = v.on(G, { x: -2, y: 0, z: -14 }), F = { x: 420, y: 536, z: 50, rx: -10, ry: 0, rz: 0, s: .97 }, R = 700, RW = 484;
    s += t.msg(96, 118, ['Please pay it again tomorrow.'], { on: 1, now: ['1@again'], wait: '@please' }) + w.txt(96, 204, 'The bill: $84.20', { on: 0, now: ['4@left'] }, B);
    s += v.scene(v.shade('v9s', 420, 40, .12) + v.glass('v9g', 450, 124, '', { d: 84, r: 28, e: 8 }) + v.solid('v9a', '$84.20', 400, 90, 'mint', { fs: 28, d: 52, sub: '3 January' }) + v.solid('v9b', '$84.20', 400, 90, 'sky', { fs: 28, d: 52, sub: '4 January' }) + v.solid('v9c', '$84.20', 400, 90, 'clay', { fs: 28, d: 52, sub: '4 January' }), { on: 0 }, 'v9cam', CAM);
    s += w.row(R, 140, RW, '... | 8420 | 2027-01-03', 'key 9f2c41', { on: 1, wait: '@date' }) + w.row(R, 190, RW, '... | 8420 | 2027-01-0<tspan style="font-weight:700;fill:#8E4636">4</tspan>', 'key d07a5e', { on: 2, now: ['2@key'], wait: '@different' }, { s: w.BAD.s }) + part(k.small(R + 24, 226, 'Example keys'), KP({ on: 2, wait: '@different' }));
    s += part('<rect class="sheet" x="' + R + '" y="256" width="' + RW + '" height="176" rx="12"/>' + text(R + 26, 298, 'One bill paid two times', B), KP({ on: 3, now: [], wait: 0 })) + [['Only the key', 12, CLAY, 3, '@twelve'], ['Key and what is left', 0, '#7FA487', 5, '@seventy']].map(function (q, i) { var y = 344 + i * 50; return w.txt(R + 26, y, q[0], { on: q[3], wait: 0 }) + part('<rect x="' + (R + 270) + '" y="' + (y - 20) + '" width="' + Math.max(6, q[1] * 7) + '" height="26" rx="' + (q[1] ? 8 : 3) + '" fill="' + q[2] + '"/>' + text(R + 288 + q[1] * 7, y, q[1] + ' of 70', B), KP({ on: q[3], wait: q[4] })); }).join('');
    s += w.ide(R, 456, RW, 164, 'The second check', { on: 4, now: ['4@check'], wait: '@second' }) + w.src(R + 12, 538, RW - 24, 1, 'left = amount_due - paid', { on: 4, now: ['4@adds'], wait: '@adds' }) + w.src(R + 12, 580, RW - 24, 2, kw('if') + ' left &lt;= 0: ' + kw('raise') + ' ...', { on: 4, now: ['5@refuses'], wait: '@left' });
    s += w.txt(96, 612, 'Nothing is left: no second payment', { on: 5, now: ['5@nothing'], wait: '@nothing' }, w.G) + w.txt(96, 520, 'Paid two times', { on: 2, off: 4, now: ['2@pays'], wait: '@pays' }, w.BAD);
    var ON = Object.assign({}, P1, { x: P1.x, y: P1.y - 112, z: 40, rz: 0 }), WAIT = { x: 330, y: 176, z: 60, o: 0 };
    function rest(n) { v.move('v9g', false, [[0, G]]); v.move('v9s', false, [[0, { x: G.x, y: G.y + 84, z: -160 }]]); v.move('v9a', false, [[0, P1]]); v.move('v9b', false, [[0, GONE]]); v.move('v9c', false, [[0, n < 2 ? GONE : n < 5 ? ON : F]]); }
    var go = {}; [0, 1, 3].forEach(function (n) { go[n] = function () { rest(n); }; });
    // the second payment lands on the first one: too much for this bill
    go[2] = function (mv) { rest(2); v.move('v9c', mv, v.drop(ON, L(2, '@pays'), 640, 90)); };
    go[4] = function (mv) { rest(4); v.glow('v9gr', mv, L(4, '@left'), 1500); };
    go[5] = function (mv) { rest(5); if (!mv) return; var a = L(5, '@refuses'); v.move('v9c', true, [[0, ON], [a, ON, v.IO], [a + 260, Object.assign({}, ON, { y: ON.y - 14, z: 130 }), v.IN], [a + 780, F, v.OUT], [a + 880, Object.assign({}, F, { y: F.y - 9 }), v.IN], [a + 980, F]]); };
    return { s: s, dy: 2, go: go };
  };

  // step 16: read tools, the gate, the tray with one payment, the script
  S[16] = function () {
    var s = '', Y = 214, M = { x: 180, y: Y, rx: -12, ry: -14 }, GT = { x: 470, y: Y, rx: -6, ry: -54, s: .86 }, G = { x: 850, y: Y, rx: -12, ry: -10 }, P1 = v.on(G, { x: -112, y: 0, z: -16 }), R1 = { x: 352, y: 130, z: 0, rx: -10, ry: -12 };
    s += w.txt(100, 330, 'The model asks', { on: 1, now: [], wait: 0 }) + w.txt(426, 330, 'The stop', { on: 2, now: ['2@yes'], wait: '@waits' }, B) + w.txt(640, 330, 'The bill: one payment fits', { on: 2, now: ['2@left'], wait: '@checks' }) + w.ar('M276,214 H380', [392, 214], { on: 2, wait: '@waits' }) + w.ar('M548,214 H596', [608, 214], { on: 2, wait: '@yes' }, GREEN);
    s += w.block(96, 372, 330, 58, 'Read tools: at once', OK[0], OK[1], { on: 1, now: ['1@read'], wait: '@read' }, 'tool') + w.block(442, 372, 364, 58, 'The user: from the login', OK[0], OK[1], { on: 1, now: ['1@login'], wait: '@login' }, 'person') + w.block(822, 372, 362, 58, 'A script reads the table', SAND[0], SAND[1], { on: 3, now: ['3@script'], wait: '@script' }, 'source');
    s += v.scene(v.shade('w9s', 460, 44, .12) + v.solid('w9m', k.signed('llm', 'Model', 28), 150, 112, 'violet', { fs: 26, d: 70, r: 18 }) + v.glass('w9d', 190, 200, '', { d: 32, r: 26, e: 8 }) + v.glass('w9g', 480, 130, '', { d: 84, r: 28, e: 8 }) + v.solid('w9p', '$84.20', 420, 92, 'mint', { fs: 28, d: 52, sub: 'one payment' }), { on: 0 }, 'w9cam', CAM);
    s += part('<rect x="96" y="476" width="1088" height="134" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 526, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 518, 1, { on: 4, wait: '@look' }) + w.txt(314, 526, 'Look at your tools: which ones change something?', { on: 4, now: [], wait: '@look' }) + k.num(286, 574, 2, { on: 5, wait: 0 }) + w.txt(314, 582, 'Find the stop: is it code, or only a sentence?', { on: 5, wait: '@line' });
    var IN = v.on(G, { x: 0, y: 0, z: -16 });
    function rest(n) { v.move('w9m', false, [[0, M]]); v.move('w9d', false, [[0, GT]]); v.move('w9g', false, [[0, G]]); v.move('w9s', false, [[0, { x: G.x, y: G.y + 88, z: -160 }]]); v.move('w9p', false, [[0, n > 2 ? IN : GONE]]); }
    var go = {}; [0, 4, 5].forEach(function (n) { go[n] = function () { rest(n); }; }); go[1] = function (mv) { rest(1); up('w9m', mv, M, L(1, '@read')); };
    go[2] = function (mv) { rest(2); v.glow('w9dr', mv, L(2, '@yes'), 1400); v.glow('w9gr', mv, L(2, '@left'), 1300); }; go[3] = function (mv) { rest(3); v.move('w9p', mv, v.drop(IN, L(3, '@payment'), 640, 100)); };
    return { s: s, dy: 6, go: go };
  };
})();
