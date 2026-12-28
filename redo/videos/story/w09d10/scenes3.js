/* The 3D diagrams: step 6 (five places on the way), step 9 (three failures, one leads to the next), step 16 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, BAD = C.BAD, SAND = C.SAND, CLAY = C.CLAY, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 14, z: (q.z || 0) + 40 }), v.IO], [a + 640, q]]); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); };

  // step 6: five blocks in the order of the work
  S[6] = function () {
    var s = '', N = [['Route', 'The right agent', 'got the work?', 2, '@route', '@right'], ['Ticket', 'Each number', 'is in it?', 3, '@ticket', '@number'], ['Tools', 'The right ones,', 'after a yes?', 4, '@tools', '@order'], ['Result', 'Is the right row', 'in the table?', 5, '@result', '@row'], ['Cost', 'At most six calls', 'to a model?', 5, '@cost', '@six']], at = function (i) { return { x: 196 + i * 222, y: 200, z: 0, rx: -12, ry: -12 }; };
    s += v.scene(v.shade('g6s', 1100, 50, .1) + N.map(function (q, i) { return v.solid('g6' + i, k.signed(t.PLACE[i], q[0], 34), 184, 118, i === 3 ? 'mint' : 'sky', { fs: 28, d: 60, r: 18 }); }).join(''), { on: 0 }, 'g6cam', CAM);
    N.forEach(function (q, i) { var x = 96 + i * 222; s += k.num(x + 100, 316, i + 1, { on: 1, wait: L(1, '@each') + i * 180 }) + part('<rect class="hl" x="' + (x - 6) + '" y="344" width="212" height="122" rx="14"/><rect class="sheet" x="' + x + '" y="350" width="200" height="110" rx="12"/>' + text(x + 100, 396, q[1], { a: 'middle' }) + text(x + 100, 430, q[2], { a: 'middle' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += w.block(96, 506, 644, 62, 'The way', '#EEF3FB', '#B9CBE8', { on: 4, wait: '@after' }) + w.block(762, 506, 200, 62, 'The end', OK[0], OK[1], { on: 5, wait: '@result' }) + w.block(984, 506, 200, 62, 'The price', SAND[0], SAND[1], { on: 5, wait: '@cost' });
    function rest() { v.move('g6s', false, [[0, { x: 640, y: 284, z: -200 }]]); N.forEach(function (q, i) { v.move('g6' + i, false, [[0, at(i)]]); }); }
    var go = { 0: rest, 1: function (mv) { rest(); N.forEach(function (q, i) { v.move('g6' + i, mv, v.drop(at(i), L(1, '@places') - 900 + i * 220, 580, 100)); }); } };
    [2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { rest(); N.forEach(function (q, i) { if (q[3] === n) up('g6' + i, mv, at(i), L(n, q[4])); }); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 9: the ticket turns red, then the tools, then the result
  S[9] = function () {
    var s = '', N = ['Ticket', 'Tools', 'Result'], X = [250, 560, 870], Y = 248, ST = function (i) { return { x: X[i], y: Y, z: 0, rx: -10, ry: -26 }; }, FL = function (i) { return { x: X[i], y: Y, z: 10, rx: -10, ry: -26 }; };
    s += v.scene(v.shade('n9s', 980, 54, .12) + N.map(function (q, i) { return v.solid('n9a' + i, k.signed(t.PLACE[i + 1], q, 34), 170, 206, 'sky', { fs: 29, d: 44, r: 18 }) + v.solid('n9b' + i, k.signed(t.PLACE[i + 1], q, 34), 170, 206, 'clay', { fs: 29, d: 44, r: 18 }); }).join(''), { on: 0 }, 'n9cam', CAM);
    s += w.txt(96, 118, 'The order of the work', { on: 1, now: ['2@order'], wait: 0 }, B) + [['1', 2, '@ticket'], ['2', 3, '@wrong'], ['3', 4, '@bill']].map(function (q, i) { return k.duo(96 + i * 368, 412, 352, ['The ticket lost PAY-0043', 'Billing searched for bills', 'The power bill was paid'][i], ['The cause', 'It follows', 'It follows'][i], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, CLAY, 0, { on: i ? 4 : 2, wait: i ? '@follow' : '@lost' }); }).join('');
    // one failure leads to the next one
    s += w.ar('M352,256 H452', [464, 256], { on: 3, wait: '@billing' }, CLAY) + w.ar('M662,256 H762', [774, 256], { on: 4, wait: '@wrong' }, CLAY);
    s += w.block(96, 530, 720, 70, 'Go along the way, and repair the first place that fails', OK[0], OK[1], { on: 5, now: ['5@repair'], wait: '@along' }) + w.block(832, 530, 352, 70, 'Here: the coordinator', OK[0], OK[1], { on: 5, now: ['5@place'], wait: '@first' }, 'agent');
    function rest(n) { v.move('n9s', false, [[0, { x: 620, y: Y + 128, z: -200 }]]); N.forEach(function (q, i) { var f = n > i + 1; v.move('n9a' + i, false, [[0, f ? GONE : ST(i)]]); v.move('n9b' + i, false, [[0, f ? FL(i) : GONE]]); }); }
    function fall(mv, i, a) { if (!mv) return; var z = ST(i), y = Object.assign({}, z, { y: z.y - 14, z: 40 }); v.move('n9a' + i, true, [[0, z], [a, z, v.IO], [a + 200, y], [a + 201, tiny(y)]]); v.move('n9b' + i, true, [[0, tiny(y)], [a + 200, tiny(y)], [a + 201, y, v.IN], [a + 720, FL(i), v.OUT], [a + 830, Object.assign({}, FL(i), { y: FL(i).y - 5 }), v.IN], [a + 930, FL(i)]]); }
    var go = {}; [0, 1, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); N.forEach(function (q, i) { up('n9a' + i, mv, ST(i), L(1, '@three') + i * 240); }); };
    go[2] = function (mv) { rest(2); fall(mv, 0, L(2, '@lost')); }; go[3] = function (mv) { rest(3); fall(mv, 1, L(3, '@wrong')); }; go[4] = function (mv) { rest(4); fall(mv, 2, L(4, '@wrong')); };
    return { s: s, dy: 2, go: go };
  };

  // step 16: the ticket keeps its label, and the water bill gets the money
  S[16] = function () {
    var s = '', Y = 190, A = { x: 184, y: Y, rx: -12, ry: -14 }, BA = { x: 590, y: Y, rx: -12, ry: -14 }, G = { x: 1010, y: Y + 6, rx: -12, ry: -12 }, TK = { x: 384, y: Y - 14, z: 40, rx: -10, ry: -10 }, TG = { x: 384, y: Y + 46, z: 54, rx: -10, ry: -10 }, IN = v.on(G, { x: 0, y: 2, z: -16 });
    s += w.txt(108, 296, 'Coordinator', { on: 1, wait: 0 }) + w.txt(550, 296, 'Billing', { on: 1, wait: 0 }) + w.txt(900, 308, 'The water bill', { on: 1, now: ['1@bill'], wait: '@bill' }, B) + w.ar('M690,190 H834', [846, 190], { on: 1, wait: '@bill' }, GREEN);
    s += v.scene(v.shade('h9s', 300, 40, .12) + v.solid('h9a', k.signed('agent', 'Plans', 30), 150, 112, 'violet', { fs: 27, d: 66, r: 18 }) + v.solid('h9b', k.signed('agent', 'Pays', 30), 150, 112, 'violet', { fs: 27, d: 66, r: 18 }) + v.glass('h9g', 300, 150, '', { d: 86, r: 28, e: 8 }) + v.solid('h9t', k.signed('ticket', 'Ticket', 30), 170, 62, 'slate', { fs: 25, d: 26, r: 14 }) + v.solid('h9l', 'PAY-0043', 156, 46, 'blue', { fs: 23, d: 20, r: 12 }) + v.solid('h9m', '$41.75', 220, 96, 'mint', { fs: 29, d: 52 }), { on: 0 }, 'h9cam', CAM);
    s += w.block(96, 342, 346, 62, '1  The result first', OK[0], OK[1], { on: 2, now: ['2@result'], wait: '@result' }) + w.block(464, 342, 346, 62, '2  Then each place', OK[0], OK[1], { on: 2, now: ['2@place'], wait: '@place' }) + w.block(832, 342, 352, 62, '3  A gate on each change', SAND[0], SAND[1], { on: 3, now: ['3@gate'], wait: '@gate' });
    s += w.txt(96, 452, 'The first place that fails names the agent', { on: 3, now: ['3@names'], wait: '@first' }, B);
    s += part('<rect x="96" y="488" width="1088" height="128" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 536, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 528, 1, { on: 4, wait: '@take' }) + w.txt(314, 536, 'Take one handoff between two agents, or two programs', { on: 4, now: [], wait: '@take' }) + k.num(286, 582, 2, { on: 5, wait: 0 }) + w.txt(314, 590, 'Remove one number: does a test see it?', { on: 5, wait: '@remove' });
    function rest(n) { v.move('h9a', false, [[0, A]]); v.move('h9b', false, [[0, BA]]); v.move('h9g', false, [[0, G]]); v.move('h9s', false, [[0, { x: G.x, y: G.y + 100, z: -160 }]]); v.move('h9t', false, [[0, n ? TK : GONE]]); v.move('h9l', false, [[0, n ? TG : GONE]]); v.move('h9m', false, [[0, n ? IN : GONE]]); }
    var go = {}; [0, 2, 3, 4, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); if (!mv) return; var a = L(1, '@ticket'), b = L(1, '@number'), c = L(1, '@money'); v.move('h9t', true, [[0, tiny(TK)], [a, tiny(TK), v.OUT], [a + 520, TK]]); v.move('h9l', true, [[0, tiny(TG)], [b, tiny(TG), v.OUT], [b + 480, TG]]); v.move('h9m', true, v.drop(IN, c, 640, 100)); };
    return { s: s, dy: 6, go: go };
  };
})();
