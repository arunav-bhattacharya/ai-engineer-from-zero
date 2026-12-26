/* Step 1, the opening, in the studio look: Zoe tells her project. Each sentence is a thick block on a small block, its proof. The number has none: it turns to clay and tips over, and the others shake. At the end, each sentence stands on its proof. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.b7, L = k.when, HERE = { x: 186, y: 1000, z: 9.4 }, ZOE = Object.assign({}, k.CAST.Zoe, { pose: 'stand' });
  S[1] = function () {
    var s = v.light(), h = '', put = t.put, off = t.off, P = function (x, y, m) { return Object.assign({ x: x, y: y, rx: -4, ry: -18 }, m); }, X = [846, 1070], T = [['Decision', 'sky'], ['Number', 'sand'], ['Failure', 'violet'], ['Next step', 'mint']], Q = [[0, 230], [1, 230], [0, 456], [1, 456]], AT = function (i) { return P(X[Q[i][0]], Q[i][1]); }, PR = function (i) { return P(X[Q[i][0]], Q[i][1] + 82); }, FL = P(1090, 262, { rz: 17, z: 40 });
    s += v.person('c1p', ZOE, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, ZOE, { mood: 'sad' }), { on: 3, off: 6, wait: '@cannot' }, HERE) + v.tag(126, 604, 'Zoe', '', { on: 1, off: 6, wait: 0 });
    s += v.says(306, 40, ['My helper passes', '91% of the tests.'], { on: 2, off: 6, wait: '@passes' }, { size: 29, tail: 34 }) + v.sheet(394, 190, 316, 128, 'Interviewer', { on: 2, off: 6, wait: '@interviewer' }, 0) + v.words(426, 256, 34, ['Can I see this?'], { on: 2, off: 6, wait: '@can' }) + v.stamp(500, 332, 'No file', { on: 3, off: 6, wait: '@file' }, -5);
    h += v.shade('c1s', 560, 60, .13) + T.map(function (q, i) { return v.solid('c1b' + i, q[0], 204, 108, q[1], { d: 90, r: 26, fs: 30 }) + v.solid('c1p' + i + 'f', 'File', 150, 38, 'slate', { d: 74, r: 12, fs: 23 }); }).join('') + v.solid('c1x', '91%', 204, 108, v.KIND.hot, { d: 90, r: 26, fs: 40 }) + v.solid('c1n', '91%', 204, 108, 'sand', { d: 90, r: 26, fs: 40 });
    s += v.scene(h, { on: 0 }, 'c1o') + v.note(958, 78, 'Her sentences', { on: 1, wait: '@talks' }) + v.note(958, 600, 'Each one on its proof', { on: 6, wait: '@proof' });
    s += v.name(84, 86, ['Project', 'deep dive'], ['One project, and a question', 'for each sentence'], { on: 6, wait: 0 }, '@tell', 112) + v.promise(92, 484, [['Two minutes', '@minutes'], ['A proof under each sentence', '@under']], 6);
    // stage 0: the four sentences; 1: the number is clay and has tipped; 2: all stand on their proofs
    function base(g) { put('c1s', { x: 958, y: 540, z: -160 }); T.forEach(function (q, i) { put('c1b' + i, i === 1 ? off(AT(i)) : AT(i)); put('c1p' + i + 'f', i !== 1 || g > 1 ? PR(i) : off(PR(i))); }); put('c1n', g === 1 ? off(AT(1)) : AT(1)); put('c1x', g === 1 ? FL : off(FL)); }
    var shake = function (mv, id, p, a) { v.move(id, mv, [[0, p], [a, p]].concat([1, -1, 1, -1, .5].map(function (d, i) { return [a + 130 * (i + 1), Object.assign({}, p, { rz: 2.4 * d, x: p.x + 3 * d }), v.IO]; })).concat([[a + 900, p]])); };
    return { s: s, bare: 1, go: {
      0: function () { base(0); },
      1: function (mv) { base(0); if (!mv) return; T.forEach(function (q, i) { var id = i === 1 ? 'c1n' : 'c1b' + i; v.move(id, true, v.drop(AT(i), 500 + i * 380, 620, 150)); if (i !== 1) v.move('c1p' + i + 'f', true, v.drop(PR(i), 200 + i * 380, 480, 60)); }); v.sway('c1o', 30000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 30000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { base(0); t.up(mv, 'c1n', AT(1), L(2, '@ninety', 0), 90); },
      3: function (mv) {      // no proof under the number: it turns to clay and tips
        base(1); if (!mv) return; var a = L(3, '@cannot', 0), A = AT(1), way = [[0, A], [a, A, v.IO], [a + 260, Object.assign({}, A, { rz: -4, y: A.y - 4 }), v.IN], [a + 900, FL, v.OUT], [a + 1020, Object.assign({}, FL, { rz: 14 }), v.IO], [a + 1160, FL]]; v.move('c1n', true, way); v.tint('c1n', 'c1x', way, a, 320);
      },
      4: function (mv) { base(1); var a = L(4, '@doubts', 0); [0, 2, 3].forEach(function (i, n) { shake(mv, 'c1b' + i, AT(i), a + n * 200); }); },
      5: function (mv) { base(1); [0, 2, 3].forEach(function (i, n) { t.up(mv, 'c1b' + i, AT(i), L(5, '@question', 0) + n * 200, 60); }); },
      6: function (mv) {      // the proof comes, and the number stands on it
        base(2); if (!mv) return; var a = L(6, '@put', 0); v.move('c1p1f', true, v.slide(PR(1), a, 640, 260)); v.move('c1x', true, [[0, FL], [a + 300, FL, v.IO], [a + 1000, AT(1)], [a + 1040, off(AT(1))]]); v.move('c1n', true, [[0, off(AT(1))], [a + 860, off(AT(1))], [a + 1000, AT(1)], [a + 1100, AT(1)]]);
      }
    } };
  };
})();
