/* Steps 7 and 10 to 18: the repair, the lead with workers, its price, the judge, the plan, the way around the limit, the new rules, the choice, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.t, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, C = k.tokd, RED = '#C07F6E', NONE = { x: 0, y: 0, o: 0 };
  var BR = { s: 'font-weight:650;fill:#8E4636' }, GR = { s: 'font-weight:650;fill:#4C7A57' }, FLAT = [2600, '50% 45%'];

  // step 10: a lead writes the list, and three workers answer
  var LD = { x: 300, y: 330, z: 0, ry: -24, rx: -6 }, PARTS = [['Cost', '3@cost', 192], ['Speed', '3@speed', 330], ['Risk', '3@risk', 468]], WK = function (i, m) { return Object.assign({ x: 720, y: PARTS[i][2], z: 0, ry: -24, rx: -6 }, m); };
  S[10] = function () {
    var s = '';
    s += d.duo(96, 112, 420, 'A bank payment or a card?', 'The router knows no way for it', { on: 1, now: ['1@message'], wait: 0 }, '#8DA3C4', { on: 1, wait: '@fits' }) + w.txt(96, 520, 'The list of steps: ?', { on: 2, off: '3@list', wait: '@list' }, BR);
    s += v.scene(v.shade('i0u', 340, 50, .15) + v.solid('i0l', 'Lead model', 252, 136, 'blue', { d: 86, fs: 32, r: 22 }) + PARTS.map(function (q, i) { return v.solid('i0p' + i, q[0], 118, 46, 'sand', { d: 16, fs: 24, r: 14 }) + v.solid('i0w' + i, 'Worker ' + (i + 1), 204, 90, 'sky', { d: 58, fs: 28, r: 18 }); }).join(''), { on: 2, wait: 0 }, 'i0c', FLAT);
    s += PARTS.map(function (q, i) { var y = q[2]; return w.ar(i === 1 ? 'M450,330 H584' : 'M450,' + (i ? 350 : 310) + ' C520,' + (i ? 350 : 310) + ' 520,' + y + ' 584,' + y, [596, y], { on: 4, wait: '@workers' }) + d.duo(884, y - 47, 300, q[0], ['Which one has fees?', 'Which one is faster?', 'What if it goes wrong?'][i], { on: 4, now: ['4@part'], wait: '@part' }, '#8DA3C4'); }).join('');
    s += w.ltag('Pattern 4: a lead with workers', 96, 560, { on: 5, now: ['5@fourth'], wait: '@fourth' }) + d.duo(640, 546, 544, 'One reply from three answers', 'The lead writes it', { on: 5, now: ['5@one'], wait: '@one' }, GREEN);
    var tag = function (i, m) { return Object.assign({ x: 300 + (i - 1) * 134, y: 450, z: 60, rx: -10 }, m); };
    function rest(n) { v.move('i0l', false, [[0, n >= 2 ? LD : NONE]]); v.move('i0u', false, [[0, n >= 2 ? { x: 310, y: 420, z: -40 } : NONE]]); PARTS.forEach(function (q, i) { v.move('i0p' + i, false, [[0, n >= 3 ? tag(i) : NONE]]); v.move('i0w' + i, false, [[0, n >= 4 ? WK(i) : NONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); v.move('i0l', mv, [[0, Object.assign({}, LD, { ry: -60, z: -160, o: 0 })], [200, Object.assign({}, LD, { ry: -60, z: -160, o: 0 }), v.OUT], [1200, LD]]); },
      3: function (mv) { rest(3); if (mv) PARTS.forEach(function (q, i) { var a = Math.max(20 + i * 260, L(3, q[1].slice(1), 0)); v.move('i0p' + i, true, [[0, tag(i, { y: 360, z: 0, s: .001 })], [a, tag(i, { y: 360, z: 0, s: .001 }), v.OUT], [a + 560, tag(i)]]); }); },
      4: function (mv) { rest(4); if (mv) PARTS.forEach(function (q, i) { v.move('i0w' + i, true, v.slide(WK(i), Math.max(20, L(4, '@workers', 0)) + i * 220, 700, 240)); }); }, 5: function () { rest(5); } } };
  };

  // step 11: five calls, then fifty, then the gate of code
  S[11] = function () {
    var s = '', N = 50, i, f = function (i, m) { return Object.assign({ x: 130 + (i % 10) * 58, y: 520 - Math.floor(i / 10) * 44, z: -Math.floor(i / 10) * 40, rx: -20, ry: -12 }, m); }, five = function (i, m) { return Object.assign({ x: 150 + i * 118, y: 190, z: 0, rx: -14, ry: -10 }, m); };
    s += w.txt(96, 134, 'One reply', { on: 1, now: [], wait: 0 }, B) + v.scene(v.shade('j1u', 660, 190, .12) + Array.apply(null, Array(N)).map(function (q, i) { return 49 - i; }).map(function (i) { return k.help3('j1h' + i, 'sky'); }).join('') + ['list', 'cost', 'speed', 'risk', 'reply'].map(function (q, i) { return v.solid('j1c' + i, q, 98, 56, i % 4 ? 'sky' : 'blue', { d: 36, fs: 24, r: 14 }); }).join(''), { on: 0 }, 'j1c', FLAT);
    s += w.txt(692, 200, '5 calls', { on: 1, wait: '@end' }, B) + w.txt(96, 612, 'Nobody set a limit: 50 helpers', { on: 2, off: '5@limit', wait: '@fifty' }, BR) + w.txt(96, 612, 'Limit in code: 4 workers', { on: 5, wait: '@limit' }, GR);
    s += d.duo(800, 112, 384, 'About 15 times the tokens', 'Than a chat, says Anthropic', { on: 3, now: ['3@fifteen'], wait: '@fifteen' }, RED, { on: 3, wait: '@chat' }) + d.duo(800, 226, 384, 'A token', 'A small piece of text', { on: 4, now: ['4@tokens'], wait: 0 }, '#8DA3C4', { on: 4, wait: '@pieces' });
    s += w.ide(800, 346, 384, 106, 'lead.py', { on: 5, now: [], wait: '@code' }) + w.src(808, 422, 368, 1, 'parts = parts[:' + C.n('4') + ']', { on: 5, now: ['5@four'], wait: '@set' }) + d.duo(800, 482, 384, 'In a coding assistant', 'It starts other agents', { on: 6, now: ['6@assistants'], wait: '@assistants' }, NAVY, { on: 6, wait: '@start' });
    function rest(n) { for (var i = 0; i < N; i++) v.move('j1h' + i, false, [[0, n >= 2 && (n < 5 || i < 4) ? f(i) : NONE]]); for (i = 0; i < 5; i++) v.move('j1c' + i, false, [[0, n >= 1 ? five(i) : NONE]]); v.move('j1u', false, [[0, n >= 2 && n < 5 ? { x: 400, y: 470, z: -230 } : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) ['@list', '@three', '@workers', '@workers', '@end'].forEach(function (q, i) { v.move('j1c' + i, true, v.drop(five(i), Math.max(20, L(1, q, 0)) + (i === 3 ? 400 : i === 2 ? 200 : 0), 520, 100)); }); },
      2: function (mv) { rest(2); if (mv) { var a = Math.max(20, L(2, '@picks', 0)); for (var i = 0; i < N; i++) v.move('j1h' + i, true, v.drop(f(i), a + i * 62, 420, 90)); } }, 3: function () { rest(3); }, 4: function () { rest(4); },
      5: function (mv) { rest(5); if (mv) { var a = Math.max(20, L(5, '@limit', 0)); for (var i = 4; i < N; i++) v.move('j1h' + i, true, [[0, f(i)], [a + (N - i) * 14, f(i), v.IN], [a + (N - i) * 14 + 380, f(i, { y: f(i).y - 60, s: .001 })], [a + (N - i) * 14 + 390, f(i, { y: f(i).y - 60, s: .001 })]]); } }, 6: function () { rest(6); } } };
  };

  // step 12: the writer and the judge
  S[12] = function () {
    var s = '', Y = 262, WR = { x: 220, y: Y, z: 0, ry: 18, rx: -8 }, JU = { x: 820, y: Y, z: 0, ry: -18, rx: -8 }, T = function (x, m) { return Object.assign({ x: x, y: 206, z: 40, rx: -10 }, m); }, U = function (x, m) { return Object.assign({ x: x, y: 330, z: 40, rx: -10 }, m); };
    s += v.scene(v.shade('k2u', 280, 46, .15) + v.shade('k2v', 280, 46, .15) + v.solid('k2w', 'Writer', 216, 124, 'sky', { d: 78, fs: 32, r: 22 }) + v.solid('k2j', 'Judge', 216, 124, 'violet', { d: 78, fs: 32, r: 22 }) + v.solid('k2d', 'reply', 112, 46, 'sand', { d: 16, fs: 24, r: 14 }) + v.solid('k2x', 'fail + reason', 172, 46, 'clay', { d: 16, fs: 24, r: 14 }) + v.solid('k2e', 'new reply', 142, 46, 'sand', { d: 16, fs: 24, r: 14 }), { on: 0 }, 'k2c', FLAT);
    s += w.ar('M356,232 H676', [688, 232], { on: 2, wait: '@reads' }) + w.ar('M676,300 H368', [356, 300], { on: 4, wait: '@fail' }, RED, { a: 180 }) + d.duo(960, 150, 224, 'The rule', 'Team decides', { on: 2, now: ['2@rule'], wait: '@rule' }, '#A394B8');
    s += d.duo(960, 270, 224, 'Pass or fail', 'One reason', { on: 3, now: ['3@pass'], wait: '@pass' }, '#A394B8', { on: 3, wait: '@reason' });
    s += w.ltag('Pattern 5: a writer with a judge', 96, 424, { on: 5, now: ['5@fifth'], wait: '@fifth' }) + [1, 2, 3].map(function (n) { return d.num(560 + (n - 1) * 52, 424, n, { on: 5, wait: L(5, '@three', 0) + (n - 1) * 160 }); }).join('') + w.ar('M690,424 H722', [734, 424], { on: 5, wait: '@person' }) + w.ltag('A person', 750, 424, { on: 5, now: ['5@person'], wait: '@person' });
    var Rr = k.runs3('k2r', 6, [2, 3, 4, 5], 420, 540, 56);
    s += w.txt(96, 550, '6 bad replies', { on: 6, wait: '@graded' }, B) + v.scene(Rr.h, { on: 6, wait: 0 }, 'k2z', [2600, '46% 76%']) + w.txt(780, 550, 'The judge found 2', { on: 6, now: [], wait: '@two' }, BR) + w.note(96, 612, '24 replies, graded by hand. Model: qwen3.5:4b', { on: 6, wait: '@graded' });
    function rest(n) { v.move('k2w', false, [[0, WR]]); v.move('k2j', false, [[0, n >= 2 ? JU : NONE]]); v.move('k2u', false, [[0, { x: 220, y: Y + 88, z: -40 }]]); v.move('k2v', false, [[0, n >= 2 ? { x: 820, y: Y + 88, z: -40 } : NONE]]); v.move('k2d', false, [[0, n === 1 ? T(420) : n === 2 || n === 3 ? T(610) : NONE]]); v.move('k2x', false, [[0, n >= 4 ? U(460) : NONE]]); v.move('k2e', false, [[0, n >= 4 ? T(560) : NONE]]); Rr.rest(n >= 6); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) { var a = Math.max(20, L(1, '@reply', 0)); v.move('k2d', true, [[0, T(240, { z: -20, s: .001 })], [a, T(240, { z: -20, s: .001 }), v.OUT], [a + 700, T(420)]]); } },
      2: function (mv) { rest(2); if (!mv) return; var a = Math.max(20, L(2, '@second', 0)); v.move('k2j', true, v.slide(JU, a, 700, 240)); v.move('k2d', true, [[0, T(420)], [a + 700, T(420), v.IO], [a + 1500, T(610)]]); },
      3: function (mv) { rest(3); if (mv) { var a = Math.max(20, L(3, '@judge', 0)); v.move('k2j', true, [[0, JU], [a, JU, v.OUT], [a + 260, Object.assign({}, JU, { z: 50 }), v.IO], [a + 660, JU]]); } },
      4: function (mv) { rest(4); if (!mv) return; var a = Math.max(20, L(4, '@fail', 0)), b = Math.max(a + 1200, L(4, '@again', -200)); v.move('k2x', true, [[0, U(800, { z: -20, s: .001 })], [a, U(800, { z: -20, s: .001 }), v.OUT], [a + 260, U(640), v.IO], [a + 1000, U(460)]]); v.move('k2e', true, [[0, T(240, { z: -20, s: .001 })], [b, T(240, { z: -20, s: .001 }), v.OUT], [b + 260, T(380), v.IO], [b + 900, T(560)]]); },
      5: function () { rest(5); }, 6: function (mv) { rest(6); if (mv) Rr.come(Math.max(20, L(6, '@graded', 0)), 130); } } };
  };

  // the gate of code: two posts and a bar that opens. A plan block goes through it, or it stays in front
  var GX = 640, GY = 330;
  function gate(id) { return v.shade(id + 'u', 300, 50, .15) + v.solid(id + 'a', '', 44, 236, 'violet', { d: 60, r: 14 }) + v.solid(id + 'b', '', 44, 236, 'violet', { d: 60, r: 14 }) + v.solid(id + 'c', 'Code', 230, 58, 'violet', { d: 60, fs: 27, r: 16 }) + v.solid(id + 'd', '', 150, 30, 'clay', { d: 20, r: 10 }); }
  function gateAt(id, y, shut) { v.move(id + 'u', false, [[0, { x: GX, y: y + 140, z: -40 }]]); v.move(id + 'a', false, [[0, { x: GX - 90, y: y + 10, z: 0, ry: -30, rx: -4 }]]); v.move(id + 'b', false, [[0, { x: GX + 90, y: y + 10, z: 0, ry: -30, rx: -4 }]]); v.move(id + 'c', false, [[0, { x: GX, y: y - 126, z: 0, ry: -30, rx: -4 }]]); v.move(id + 'd', false, [[0, shut ? { x: GX, y: y + 20, z: 10, ry: -30, rx: -4 } : NONE]]); }

  // step 13: the plan and the gate
  S[13] = function () {
    var s = '', P = [['1 read the balance', 'sky'], ['2 pay $900', 'sky']], pa = function (i, m) { return Object.assign({ x: 290, y: 330 + i * 76, z: 0, ry: -18, rx: -8 }, m); };
    s += w.ltag('Tool: propose_payment', 96, 130, { on: 1, now: ['1@tools'], wait: '@tools' }) + d.duo(96, 168, 420, 'Pay $900 for me', 'The message of a customer', { on: 2, now: ['2@customer'], wait: '@pay' }, '#8DA3C4');
    s += w.txt(170, 456 + 22, 'The plan: nothing runs yet', { on: 3, now: [], wait: '@list' }, B) + v.scene(P.map(function (q, i) { return v.solid('m3p' + i, q[0], 300, 60, q[1], { d: 40, fs: 26, r: 16 }); }).join('') + v.solid('m3x', P[1][0], 300, 60, 'clay', { d: 40, fs: 26, r: 16 }) + gate('m3g'), { on: 0 }, 'm3c', FLAT);
    s += w.ide(812, 112, 372, 262, 'plan_check.py', { on: 4, now: ['4@code'], wait: '@code' }) + [['tool is in the list', '4@tool'], ['values are right', '4@values'], ['step comes one time', '4@values'], ['amount &lt;= ' + C.n('500'), '5@limit']].map(function (q, i) { return w.src(820, 182 + i * 44, 356, i + 1, q[0], { on: i === 3 ? 5 : 4, now: [q[1]], wait: ['@tool', '@step', '@values', '@amount'][i] }); }).join('');
    s += w.chip(812, 414, 372, 'amount 900 is over 500.0', { on: 5, wait: '@no' }) + w.ar('M600,510 C540,562 400,562 312,516', [302, 510], { on: 6, wait: '@goes' }, RED, { a: 208 }) + d.duo(640, 512, 544, 'The error goes back to the model', 'It writes a new plan, three plans at most', { on: 6, now: ['6@error'], wait: '@error' }, RED, { on: 6, wait: '@writes' });
    function rest(n) { gateAt('m3g', GY, n >= 5); P.forEach(function (q, i) { v.move('m3p' + i, false, [[0, n >= 3 && !(i === 1 && n >= 5) ? pa(i) : NONE]]); }); v.move('m3x', false, [[0, n >= 5 ? pa(1) : NONE]]); if (n < 4) ['a', 'b', 'c', 'u'].forEach(function (q) { v.move('m3g' + q, false, [[0, NONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); },
      3: function (mv) { rest(3); if (mv) P.forEach(function (q, i) { v.move('m3p' + i, true, v.drop(pa(i), Math.max(20, L(3, '@plan', 0)) + i * 420, 560, 110)); }); },
      4: function (mv) { rest(4); if (mv) [['a', GX - 90, GY + 10, 0], ['b', GX + 90, GY + 10, 120], ['c', GX, GY - 126, 420]].forEach(function (q) { v.move('m3g' + q[0], true, v.drop({ x: q[1], y: q[2], z: 0, ry: -30, rx: -4 }, Math.max(20, L(4, '@code', 0)) + q[3], 560, 120)); }); },
      5: function (mv) { rest(5); if (!mv) return; var a = Math.max(20, L(5, '@amount', 0)), b = Math.max(a + 900, L(5, '@no', 0)), p = pa(1), h = pa(1, { x: 470, z: 30 }), way = [[0, p], [a, p, v.IO], [b, h, v.OUT], [b + 220, pa(1, { x: 440, z: 30 }), v.IO], [b + 900, p]]; v.move('m3p1', true, way); v.tint('m3p1', 'm3x', way, b - 60, 220); var bar = { x: GX, y: GY + 20, z: 10, ry: -30, rx: -4 }; v.move('m3gd', true, v.drop(bar, b - 420, 380, 60)); },
      6: function () { rest(6); } } };
  };

  // step 14: 900 becomes 500 and 400, and both go through
  S[14] = function () {
    var s = '', Y = 262, one = { x: 260, y: Y, z: 0, ry: -18, rx: -8 }, IN = function (i, m) { return Object.assign({ x: 250, y: Y - 40 + i * 84, z: 0, ry: -18, rx: -8 }, m); }, OUT = function (i, m) { return Object.assign({ x: 1010, y: Y - 40 + i * 84, z: 0, ry: -18, rx: -8 }, m); };
    s += v.scene(gate('n4g') + v.solid('n4o', 'pay $900', 250, 130, 'sky', { d: 60, fs: 30, r: 20 }) + v.solid('n4a', 'pay $500', 200, 62, 'clay', { d: 46, fs: 27, r: 16 }) + v.solid('n4b', 'pay $400', 200, 62, 'clay', { d: 46, fs: 27, r: 16 }), { on: 0 }, 'n4c', FLAT);
    s += w.txt(GX, 116 + 2, '', 0).replace(/^.*$/, '') + w.ok(780, 156, { on: 3, wait: '@yes' }) + w.txt(1010, 398, 'Together: $900', { on: 3, now: [], wait: '@yes' }, { a: 'middle', s: BR.s });
    s += d.table(96, 444, 1088, [124, 372, 860], ['5 runs', 'The plan at the end', 'What happens'], [[['3 runs', 1, '@three', B], ['No plan passes', 1, '@passes'], ['A person takes over', 1, '@person', GR]], [['1 run', 2, '@one', B], ['$500, and then $400', 2, '@five'], ['The code says yes', 3, '@yes', BR]], [['1 run', 4, '@one', B], ['Only $500', 4, '@only'], ['Nobody tells the customer', 4, '@tell', BR]]], { h: 46 });
    function rest(n) { gateAt('n4g', Y, n < 3 ? 1 : 0); v.move('n4o', false, [[0, n < 2 ? one : NONE]]); ['n4a', 'n4b'].forEach(function (id, i) { v.move(id, false, [[0, n === 2 ? IN(i) : n >= 3 ? OUT(i) : NONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) { var a = Math.max(20, L(1, '@three', 0)), h = Object.assign({}, one, { x: 440 }); v.move('n4o', true, [[0, one], [a, one, v.IO], [a + 700, h, v.OUT], [a + 940, Object.assign({}, one, { x: 400 }), v.IO], [a + 1700, one]]); } },
      2: function (mv) { rest(2); if (!mv) return; var a = Math.max(20, L(2, '@two', 0)); v.move('n4o', true, [[0, one], [a, one, v.IN], [a + 160, Object.assign({}, one, { s: .001 })], [a + 170, Object.assign({}, one, { s: .001 })]]); ['n4a', 'n4b'].forEach(function (id, i) { var f = Object.assign({}, one, { y: Y - 32 + i * 64 }); v.move(id, true, [[0, Object.assign({}, f, { s: .001 })], [a + 20, Object.assign({}, f, { s: .001 }), 'linear'], [a + 80, f, v.OUT], [a + 340, Object.assign({}, f, { x: 230 + i * 50, z: 50, rz: i ? 5 : -5, y: f.y + (i ? 14 : -14) }), v.IO], [a + 900, IN(i)]]); }); },
      3: function (mv) { rest(3); if (!mv) return; var a = Math.max(20, L(3, '@under', 0)); v.move('n4gd', true, [[0, { x: GX, y: Y + 20, z: 10, ry: -30, rx: -4 }], [a, { x: GX, y: Y + 20, z: 10, ry: -30, rx: -4 }, v.IO], [a + 400, { x: GX, y: Y - 60, z: -10, ry: -30, rx: -4, s: .001 }], [a + 410, { x: GX, y: Y - 60, z: -10, ry: -30, rx: -4, s: .001 }]]); ['n4a', 'n4b'].forEach(function (id, i) { var b = a + 300 + i * 420; v.move(id, true, [[0, IN(i)], [b, IN(i), 'ease-in-out'], [b + 1300, OUT(i)]]); }); }, 4: function () { rest(4); } } };
  };

  // step 15: two more rules, and the gate stays shut
  S[15] = function () {
    var s = '', X = 96, W = 700, y = function (i) { return 182 + i * 38; }, Y = 300, G0 = GX, IN = function (i, m) { return Object.assign({ x: 996, y: 188 + i * 74, z: 0, ry: -18, rx: -8 }, m); };
    s += w.ide(X, 112, W, 300, 'plan_check.py', { on: 0, now: ['1@code'] }) + [['total = sum(s[' + C.s('"args"') + '][' + C.s('"amount"') + '] ' + C.k('for') + ' s ' + C.k('in') + ' steps ...)', 0, ''], [C.k('if') + ' amount &gt; MAX_AMOUNT: ' + C.c('# the old rule'), 0, '1@rule'], [C.k('if') + ' total &gt; MAX_AMOUNT:', 2, '2@together', 'add'], ['    problems.append(' + C.s('"the sum is too high"') + ')', 2, '', 'add'], [C.k('if') + ' total != asked:', 3, '3@sum', 'add'], ['    problems.append(' + C.s('"not the amount asked"') + ')', 3, '', 'add']].map(function (q, i) { return w.src(X + 8, y(i), W - 16, i + 1, q[0], q[1] ? { on: q[1], now: q[2] ? [q[2]] : [], wait: q[1] === 2 ? '@payments' : '@sum' } : { on: 0, now: q[2] ? [q[2]] : [] }, q[3]); }).join('');
    s += v.scene([['pay $500', 'p'], ['pay $400', 'q']].map(function (q) { return v.solid('q5' + q[1], q[0], 200, 58, 'clay', { d: 44, fs: 27, r: 16 }); }).join('') + v.solid('q5b', 'Stop', 320, 46, 'violet', { d: 60, fs: 26, r: 14 }), { on: 0 }, 'q5c', FLAT);
    s += w.term(X, 440, W, 132, 'Terminal', { on: 4, now: ['4@terminal'], wait: '@stop' }) + w.cmd(X + 8, 502, W - 16, 'plan rejected: the sum is too high', { on: 4, now: [], wait: '@stop' }, 1) + w.cmd(X + 8, 538, W - 16, 'plan rejected: not the amount asked', { on: 4, wait: '@reason' }, 1);
    s += d.duo(836, 440, 348, 'Do not ask the model', '“Is your own plan good?”', { on: 5, now: ['5@ask'], wait: '@ask' }, RED) + d.duo(836, 548, 348, 'Let code check it', 'Exact, and free', { on: 5, now: ['5@check'], wait: '@check' }, GREEN);
    function rest(n) { v.move('q5p', false, [[0, IN(0)]]); v.move('q5q', false, [[0, IN(1)]]); v.move('q5b', false, [[0, n >= 4 ? { x: 1000, y: 358, z: 20, ry: -18, rx: -8 } : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) v.move('q5b', true, v.drop({ x: 1000, y: 358, z: 20, ry: -18, rx: -8 }, Math.max(20, L(4, '@stop', 0)), 520, 90)); }, 5: function () { rest(5); } } };
  };

  // step 16: five questions
  S[16] = function () {
    var Q = [['Does one call pass your tests?', 'Stop there', '3@call', '3@stop', GREEN, 3], ['Can you write the list of steps?', 'A chain', '4@list', '4@chain', NAVY, 4], ['Different kinds of messages?', 'A router in front', '5@kinds', '5@router', NAVY, 5], ['Steps that do not need each other?', 'Parallel calls', '6@other', '6@time', NAVY, 6], ['Nobody knows the steps before?', 'A lead with workers, and a limit', '7@nobody', '7@lead', RED, 7]], s = '';
    s += d.duo(96, 112, 532, 'The clear rule', 'Our team decides. The customer does not', { on: 1, off: 3, now: ['1@rule'], wait: '@rule' }, GREEN, { on: 1, off: 3, wait: '@team' }) + d.duo(738, 112, 446, 'The large prompt keeps it', '12 of 12 replies', { on: 2, off: 3, now: ['2@kept'], wait: '@kept' }, GREEN, { on: 2, off: 3, wait: '@twelve' });
    Q.forEach(function (q, i) { var y = 112 + i * 104, n = q[5], a = q[2].slice(1), b = q[3].slice(1); s += d.num(112, y + 41, i + 1, { on: 3, now: [], wait: 0 }) + part('<rect class="hl" x="142" y="' + (y - 6) + '" width="492" height="94" rx="16"/><rect class="sheet" x="148" y="' + y + '" width="480" height="82" rx="13"/>' + k.text(172, y + 49, q[0], B), KP({ on: n, now: [q[2]], wait: a })) + w.ar('M640,' + (y + 41) + ' H712', [724, y + 41], { on: n, wait: b }, q[4]) + w.txt(680, y + 28, 'Yes', { on: n, wait: b }, { a: 'middle', s: B.s }) + part('<rect class="hl" x="732" y="' + (y - 6) + '" width="458" height="94" rx="16"/><rect class="sheet" x="738" y="' + y + '" width="446" height="82" rx="13"/><path d="M754,' + (y + 16) + ' v50" stroke="' + q[4] + '" stroke-width="4" stroke-linecap="round"/>' + k.text(776, y + 49, q[1], B), KP({ on: n, now: [q[3]], wait: b })); });
    return { s: s };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: d.dos([['One job for each step', 'Its result goes into the log', 1, '@one', '@result'], ['Test each step alone', 'With cases you know', 2, '@test', '@cases'], ['Set a limit', 'For workers, rounds and plans', 3, '@limit', '@workers'], ['Let code check', 'It is free, and exact', 4, '@code', '@free']],
      [['Start with the largest pattern', 'Each call costs time and money', 5, '@start', '@costs'], ['Trust a judge blindly', 'Or a router: test them first', 6, '@trust', '@router'], ['Move money at once', 'Code reads the plan first', 7, '@plan', '@code']]) };
  };

  // step 18: the finished app, and the work for today
  S[18] = function () {
    var s = '', Y = 218, X4 = [474, 612, 750, 888], N4 = ['Label', 'Find', 'Write', 'Check'];
    s += v.scene(v.solid('r8r', 'Router', 150, 92, 'blue', { d: 58, fs: 27, r: 18 }) + N4.slice(1).map(function (q, i) { return v.solid('r8s' + i, q, 118, 66, 'sky', { d: 42, fs: 25, r: 16 }); }).join('') + v.solid('r8l', 'Lead', 118, 66, 'violet', { d: 42, fs: 25, r: 16 }) + [0, 1, 2, 3].map(function (i) { return k.help3('r8h' + i, 'sky'); }).join('') + v.solid('r8j', 'Judge', 128, 66, 'violet', { d: 42, fs: 25, r: 16 }) + v.solid('r8p', 'Plan check', 170, 66, 'mint', { d: 42, fs: 25, r: 16 }), { on: 0 }, 'r8c', [2600, '50% 30%']);
    s += w.ar('M268,' + (Y - 18) + ' C320,' + (Y - 18) + ' 310,160 360,160', [372, 160], { on: 2, wait: '@payment' }) + w.ar('M268,' + (Y + 18) + ' C320,' + (Y + 18) + ' 310,290 360,290', [372, 290], { on: 3, wait: '@open' }) + [0, 1].map(function (i) { return w.ar('M' + (516 + i * 164) + ',160 H' + (532 + i * 164), [544 + i * 164, 160], { on: 2, wait: '@chain' }); }).join('') + w.txt(310, 226, 'The start: one call', { on: 1, off: 2, wait: '@one' }, B) + w.ltag('Picks the way', 110, 340, { on: 2, now: ['2@router'], wait: '@router' }) + w.txt(778, 298, '4 at most', { on: 3, wait: '@most' }, B);
    s += w.ar('M846,160 H920', [932, 160], { on: 4, wait: '@judge' }) + w.ltag('Before money moves', 936, 340, { on: 4, now: ['4@money'], wait: '@money' });
    s += w.paper(96, 396, 1088, 210, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['1', 'One prompt', 'with more than one job', 5, '@prompt', '@job'], ['2', 'Two steps', 'both results in the log', 6, '@two', '@results'], ['3', 'Count', 'which step fails', 6, '@count', '@fails']].forEach(function (r, i) { var x = 128 + i * 344; s += d.num(x + 6, 506, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + w.txt(x + 34, 514, r[1], { on: r[3], wait: r[4] }, B) + w.txt(x + 34, 552, r[2], { on: r[3], wait: r[5] }, { c: 'k' }); });
    var P = { r8r: [186, Y, 1, '@router'], r8s0: [446, 160, 2, '@chain'], r8s1: [610, 160, 2, '@steps'], r8s2: [774, 160, 2, '@steps'], r8l: [446, 290, 3, '@lead'], r8h0: [566, 290, 3, '@workers'], r8h1: [622, 290, 3, '@workers'], r8h2: [678, 290, 3, '@workers'], r8h3: [734, 290, 3, '@workers'], r8j: [1010, 160, 4, '@judge'], r8p: [1050, 272, 4, '@plan'] }, pose = function (q) { return { x: q[0], y: q[1], z: 0, ry: -18, rx: -10 }; };
    function rest(n) { Object.keys(P).forEach(function (id) { v.move(id, false, [[0, n >= P[id][2] || id === 'r8r' ? pose(P[id]) : NONE]]); }); }
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return; var j = 0; Object.keys(P).forEach(function (id) { if (P[id][2] === n && id !== 'r8r') v.move(id, true, v.drop(pose(P[id]), Math.max(20, L(n, P[id][3], 0)) + (id.indexOf('r8h') ? 0 : 110 * j++), 520, 90)); }); }; });
    return { s: s, go: go };
  };
  // step 7: a better label, a worse payment step, and a stop
  S[7] = function () {
    var s = '', X = 96, W = 560, A = k.runs3('l7a', 10, [1, 3, 6, 9], 796, 152, 41, 35), N = k.runs3('l7b', 10, [], 796, 232, 41, 35), F = k.runs3('l7c', 12, [3, 5], 424, 344, 52), G = k.runs3('l7d', 12, [0, 1, 3, 4, 6, 7, 9, 10], 424, 424, 52);
    s += w.ide(X, 112, W, 172, 'label_prompt.txt', { on: 0, now: ['1@label'] }) + [['payments: ', '"I paid Fiber Net two times."'], ['billing:  ', '"Why is my statement higher?"'], ['other:    ', '"How do I change my email?"']].map(function (q, i) { return w.src(X + 8, 182 + i * 38, W - 16, i + 1, q[0] + C.s(q[1]), { on: 1, now: ['1@example'], wait: L(1, '@example', 0) + i * 160 }, 'add'); }).join('');
    s += w.txt(680, 161, 'Before', { on: 2, wait: '@old' }, B) + w.txt(680, 241, 'Now', { on: 2, wait: '@new' }, GR) + w.txt(X, 353, 'Find: the old step', { on: 3, wait: '@tries' }, B) + w.txt(X, 433, 'Find: the third prompt', { on: 3, wait: '@tries' }, B) + w.txt(1052, 353, '10 of 12', { on: 3, wait: '@tries' }, GR) + w.txt(1052, 433, '4 of 12', { on: 3, wait: '@four' }, BR) + w.ok(1168, 345, { on: 4, wait: '@keeps' }) + w.no(1168, 425, { on: 4, wait: '@worse' });
    s += v.scene(A.h + N.h + F.h + G.h, { on: 2, wait: 0 }, 'l7e', [2600, '50% 40%']);
    s += w.txt(X, 508, 'Nothing found, and the writer said:', { on: 5, now: [], wait: '@nothing' }, B) + w.chip(X, 540, 540, 'You paid $45.00 to Acme Power', { on: 5, now: ['5@invented'], wait: '@invented' }) + d.duo(676, 488, 508, 'Nothing found? Stop', 'A person gets the message', { on: 6, now: ['6@stops'], wait: '@stops' }, GREEN, { on: 6, wait: '@person' }) + w.note(X, 612, 'Real runs: qwen3.5:4b. The right amount is $84.20', { on: 5, wait: '@invented' });
    function rest(n) { A.rest(n >= 2); N.rest(n >= 2); F.rest(n >= 3); G.rest(n >= 3); }
    var go = {}; [0, 1, 4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (mv) { rest(2); if (mv) { A.come(Math.max(20, L(2, '@old', 0)), 60); N.come(Math.max(700, L(2, '@new', 0)), 60); } }; go[3] = function (mv) { rest(3); if (mv) { F.come(Math.max(20, L(3, '@tries', 0)), 50); G.come(Math.max(700, L(3, '@falls', 0)), 60); } };
    return { s: s, go: go };
  };
})();
