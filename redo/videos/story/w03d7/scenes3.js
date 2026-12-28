/* The 3D diagrams: step 6 (the pieces of an answer in the tube), step 11 (the history is a box of glass, old messages fall out, the summary comes in), step 15 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw, CAM = [2600, '45% 40%'], GONE = { x: 0, y: 0, o: 0 };
  // a block changes its colour at the key n of its way: the first one gets small, the second one stands at the same place. The size does it, because an opacity takes the depth away
  var swap = function (a, b, way, n) { var t0 = way[n][0], tiny = Object.assign({}, way[n][1], { s: .001 }); v.move(a, true, way.slice(0, n + 1).concat([[t0 + 1, tiny]])); v.move(b, true, [[0, tiny], [t0 - 1, tiny]].concat(way.slice(n))); };
  var sway = function (id, mv) { if (mv) v.sway(id, 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); };

  S[6] = function () {
    var s = '', X = 96, P = ['You', ' can', ' pay', ' a', ' credit'], V = ['@you', '@can', '@pay', '@a', '@credit'], bx = 316;
    var G = { x: 640, y: 156, rx: -13, ry: -7 }, at = function (i) { return v.on(G, { x: (i - 2) * 128, y: 0, z: -12 }); }, A = { x: 186, y: 156, rx: -13, ry: -7 }, Z = { x: 1094, y: 156, rx: -13, ry: -7 };
    s += v.scene(v.glass('p6w', 668, 88, '', { d: 60, r: 40, e: 7 }) + P.map(function (q, i) { return v.solid('p6' + i, q.trim(), 116, 56, 'sky', { fs: 24, d: 36 }); }).join('') + v.solid('p6a', 'providers.py', 180, 84, 'violet', { fs: 24, d: 48 }) + v.solid('p6z', 'chat_cli.py', 176, 84, 'mint', { fs: 24, d: 48 }), { on: 0 }, 'p6cam', CAM);
    s += part(text(bx, 248, 'The first 5 of 19 pieces, a real answer', { c: 'k' }), KP({ on: 2, wait: '@five' })) + '';
    s += w.ide(X, 290, 1088, 146, 'chat_cli.py', { on: 3, now: ['3@generator'], wait: '@once' }) + w.src(X + 12, 372, 1064, 1, kw('for') + ' piece ' + kw('in') + ' stream_reply(history, SYSTEM, usage):', { on: 3, now: ['3@generator'], wait: '@once' }) + w.src(X + 12, 408, 1064, 2, '    print(piece, end="", flush=True)', { on: 3, wait: '@python' });
    s += k.duo(X, 458, 520, 'It ends well', 'Tokens: 32 in, 19 out', { on: 4, now: ['4@end'], wait: '@end' }, '#7FA487', 0, { on: 4, wait: '@number' }) + k.duo(664, 458, 520, 'It breaks', 'raise StreamBroke', { on: 5, now: ['5@breaks'], wait: '@breaks' }, CLAY, 0, { on: 5, wait: '@stream' });
    s += w.block(664, 574, 250, 56, 'StreamBroke', BAD[0], BAD[1], { on: 6, now: ['6@broken'], wait: '@broken' }) + w.block(934, 574, 250, 56, 'AuthenticationError', BAD[0], BAD[1], { on: 6, now: ['6@password'], wait: '@password' }) + w.txt(X, 610, 'Two errors, two names, two reactions', { on: 6, wait: '@difference' }, B);
    function rest(n) { v.move('p6w', false, [[0, G]]); v.move('p6a', false, [[0, A]]); v.move('p6z', false, [[0, Z]]); P.forEach(function (q, i) { v.move('p6' + i, false, [[0, n > 1 ? at(i) : GONE]]); }); }
    var go = {}; [0, 4, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); sway('p6cam', mv); };
    // each piece comes out of the first file and goes to its place in the tube
    go[2] = function (mv) { rest(2); P.forEach(function (q, i) { var a = L(2, V[i]), u = { x: 262, y: 156, z: 10, rx: -13, ry: -7, s: .4, o: 0 }, m = at(i); v.move('p6' + i, mv, [[0, u], [a, u, v.OUT], [a + 160, Object.assign({}, u, { x: 330, s: .9, o: 1 }), v.IO], [a + 760, m]]); }); };
    go[3] = function (mv) { rest(3); P.forEach(function (q, i) { var a = L(3, '@gives') + (4 - i) * 170, m = at(i); v.move('p6' + i, mv, [[0, m], [a, m, v.IO], [a + 260, Object.assign({}, m, { x: m.x + 22, z: 26 }), v.IO], [a + 620, m]]); }); v.glow('p6wr', mv, L(3, '@gives'), 1500); };
    go[6] = function () { rest(6); };
    return { s: s, dy: 2, go: go };
  };

  S[11] = function () {
    var s = '', X = 96, W = 560, R = 700, RW = 484;
    var G = { x: X + 256, y: 330, rx: -9, ry: -13 }, bar = [['My bill is due on the 20th', 'sky'], ['Thank you, I see it', 'mint'], ['How can I pay?', 'sky'], ['With a card or a bank', 'mint']], at = function (i) { return v.on(G, { x: 0, y: -116 + i * 78, z: -18 }); }, FA = { x: X + 138, y: 580, z: 30, rx: -9, ry: -8, rz: 0, s: .78 }, FB = { x: X + 432, y: 580, z: 30, rx: -9, ry: -8, rz: 0, s: .78 };
    s += w.txt(X, 134, 'The history: at most 4 messages', { on: 0, now: ['1@five', '4@limit'] }, B);
    s += v.scene(v.shade('h9s', 460, 44, .12) + v.glass('h9w', 452, 348, '', { d: 100, r: 32, e: 9 }) + bar.map(function (q, i) { return v.solid('h9' + i, q[0], 372, 64, q[1], { fs: 25, d: 50 }); }).join('') + v.solid('h9x', bar[0][0], 372, 64, 'clay', { fs: 25, d: 50 }) + v.solid('h9y', bar[1][0], 372, 64, 'slate', { fs: 25, d: 50 }) + v.solid('h9m', k.signed('summary', 'Summary: due on the 20th', 30), 372, 64, 'violet', { fs: 25, d: 50 }), { on: 0 }, 'h9cam', [2400, '30% 45%']);
    s += k.duo(R, 112, RW, 'It starts with an answer', 'Some providers say no', { on: 2, now: ['2@nothing'], wait: '@starts' }, CLAY, 0, { on: 3, wait: '@providers' }) + k.duo(R, 226, RW, 'Always two together', 'The question and its answer', { on: 3, now: ['3@together'], wait: '@question' }, '#7FA487');
    s += w.term(R, 346, RW, 226, 'The chat', { on: 5, now: [], wait: 0 }) + w.cmd(R + 14, 420, RW - 28, 'turn 1  due on the ' + yes('20th'), { on: 5, now: ['5@twentieth'], wait: '@first' }) + w.cmd(R + 14, 460, RW - 28, '...', { on: 6, wait: 0 }) + w.cmd(R + 14, 500, RW - 28, 'turn 5  When is my bill due?', { on: 6, now: ['6@asked'], wait: '@asked' }) + w.cmd(R + 14, 540, RW - 28, no('the 5th of every month'), { on: 6, now: ['6@fifth'], wait: '@fifth' }, 1);
    s += part(k.small(R + 24, 606, 'A real answer of a small model'), KP({ on: 6, wait: '@fifth' }));
    // where each message is when sentence n has ended: the oldest question goes out at 2, its answer at 3, the summary comes at 7
    function rest(n) { v.move('h9w', false, [[0, G]]); v.move('h9s', false, [[0, { x: G.x, y: G.y + 196, z: -160 }]]); [0, 1, 2, 3].forEach(function (i) { v.move('h9' + i, false, [[0, i === 0 && n > 1 || i === 1 && n > 2 ? GONE : at(i)]]); }); v.move('h9x', false, [[0, n > 1 ? FA : GONE]]); v.move('h9y', false, [[0, n > 2 ? FB : GONE]]); v.move('h9m', false, [[0, n > 6 ? at(1) : GONE]]); }
    function out(mv, a, b, i, F, t0) { if (!mv) return; var q = at(i), way = v.fall(q, F, t0, 1000); way.splice(3, 0, [t0 + 520, { x: X + 190, y: 430, z: 190, rx: -9, ry: -11, rz: F.rz, s: .84 }, v.IN]); swap('h9' + a, 'h9' + b, way, 2); }
    var go = {}; [0, 4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); sway('h9cam', mv); if (mv) [0, 1].forEach(function (i) { var q = at(i), a = L(1, '@drop'), u = Object.assign({}, q, { z: q.z + 150 }); v.move('h9' + i, true, [[0, q], [a, q, v.IO], [a + 320, u, v.IO], [a + 1500, u, v.IO], [a + 1850, q]]); }); };
    go[2] = function (mv) { rest(2); out(mv, '0', 'x', 0, FA, L(2, '@goes')); };
    go[3] = function (mv) { rest(3); out(mv, '1', 'y', 1, FB, L(3, '@together')); };
    go[7] = function (mv) { rest(7); v.move('h9m', mv, v.drop(at(1), L(7, '@summary'), 700, 90)); };
    return { s: s, dy: 2, go: go };
  };

  S[15] = function () {
    var s = '', X = 96;
    s += w.block(X, 132, 170, 70, 'The user', '#fff', '#B9C1D0', { on: 0, now: [] }, 'person') + w.block(392, 132, 200, 70, 'chat_cli.py', BLUE[0], BLUE[1], { on: 0, now: ['1@second'] }) + w.block(718, 132, 200, 70, 'providers.py', BLUE[0], BLUE[1], { on: 0, now: ['1@first'] }) + w.block(1044, 132, 140, 70, 'Model', '#fff', '#B9C1D0', { on: 0, now: ['1@model'] }, 'llm');
    s += [[278, 380], [604, 706], [930, 1032]].map(function (q, i) { return w.ar('M' + q[0] + ',156 H' + (q[1] - 12), [q[1], 156], { on: 1, wait: i * 200 }) + w.ar('M' + q[1] + ',182 H' + (q[0] + 12), [q[0], 182], { on: 1, wait: 700 + (2 - i) * 200 }, k.GREEN, { a: 180 }); }).join('');
    s += w.txt(X, 422, 'The history', { on: 2, now: ['2@history'], wait: '@history' }, B) + w.block(560, 316, 200, 70, 'The trace file', OK[0], OK[1], { on: 2, now: ['2@trace'], wait: '@trace' }, 'trace') + w.ar('M470,214 C470,252 330,240 330,272', [330, 284], { on: 2, wait: '@goes' }, k.GREEN, { a: 90 }) + w.ar('M514,214 C514,262 660,250 660,292', [660, 304], { on: 2, wait: '@trace' }, k.GREEN, { a: 90 }) + w.txt(250, 422, 'gets the complete answer', { on: 2, wait: '@complete' }, w.G);
    s += w.no(1003, 414, { on: 3, wait: '@none' }) + w.txt(1024, 422, 'not saved', { on: 3, wait: '@none' }, w.BAD) + w.txt(822, 422, '“Ask again”', { on: 3, wait: '@asks' });
    var G = { x: 318, y: 346, rx: -13, ry: -8 }, Q = v.on(G, { x: -104, y: 0, z: -14 }), A = v.on(G, { x: 104, y: 0, z: -14 }), H = { x: 940, y: 352, z: 0, rx: -13, ry: -8, rz: 0 };
    s += v.scene(v.glass('w9w', 440, 92, '', { d: 62, r: 22, e: 6 }) + v.solid('w9q', k.signed('question', 'Question'), 196, 64, 'sky', { fs: 24, d: 40 }) + v.solid('w9a', k.signed('answer', 'Full answer'), 196, 64, 'mint', { fs: 24, d: 40 }) + v.solid('w9h', 'Half an answer', 220, 64, 'mint', { fs: 24, d: 40 }) + v.solid('w9x', 'Half an answer', 220, 64, 'clay', { fs: 24, d: 40 }), { on: 0 }, 'w9cam', CAM);
    s += part('<rect class="sheet" x="' + X + '" y="448" width="1088" height="70" rx="12"/>' + text(X + 28, 492, 'The customer reads:', B), KP({ on: 4, now: ['4@customer'], wait: 0 })) + w.txt(X + 290, 492, 'Yes, you can pay later, but it costs a fee of $39.', { on: 4, wait: '@fee' });
    s += part('<rect x="' + X + '" y="536" width="1088" height="110" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(X + 26, 580, 'Your turn', B), KP({ on: 5, now: [], wait: '@turn' })) + k.num(X + 180, 572, 1, { on: 5, wait: '@find' }) + w.txt(X + 208, 580, 'Find each place that adds a message to a history', { on: 5, wait: '@find' }) + k.num(X + 180, 614, 2, { on: 6, wait: '@stop' }) + w.txt(X + 208, 622, 'Stop the network in the middle of an answer, and look at the list', { on: 6, wait: '@stop' });
    function rest(n) { v.move('w9w', false, [[0, G]]); v.move('w9q', false, [[0, Q]]); v.move('w9a', false, [[0, n > 1 ? A : GONE]]); v.move('w9h', false, [[0, GONE]]); v.move('w9x', false, [[0, n > 2 ? H : GONE]]); }
    var go = {}; [0, 4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); sway('w9cam', mv); };
    go[2] = function (mv) { rest(2); v.move('w9a', mv, v.drop(A, L(2, '@complete'), 660, 130)); };
    go[3] = function (mv) { rest(3); if (!mv) return; var a = L(3, '@half'), u = { x: 818, y: 236, z: 30, rx: -13, ry: -8, s: .5, o: 0 }, m = { x: 850, y: 262, z: 40, rx: -13, ry: -8 }, way = [[0, u], [a, u, v.OUT], [a + 260, m], [a + 700, m, v.IN], [a + 1150, H, v.OUT], [a + 1250, Object.assign({}, H, { y: H.y - 8 }), v.IN], [a + 1350, H]]; swap('w9h', 'w9x', way, 3); };
    return { s: s, dy: 0, go: go };
  };
})();
