/* Step 1, the opening, in the studio look: the bill is a stack of blocks beside a large model. A small model comes, and the stack falls down to one thin block. Then a mother gets a wrong answer, and no error comes. At the end, two models stand side by side, and each question goes to one of them. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.b7, L = k.when, HERE = { x: 186, y: 1000, z: 9.4 }, MUM = { pose: 'phone', top: '#8A9A62', topD: '#72824E', hair: '#5B4032', cut: 'long', skin: '#D9A884', skinD: '#C08D6A', pants: '#2A3350', pantsD: '#212940' };
  S[1] = function () {
    var s = v.light(), h = '', put = t.put, off = t.off, P = function (x, y, m) { return Object.assign({ x: x, y: y, rx: -5, ry: -20 }, m); }, N = [0, 1, 2, 3, 4], X = 1010;
    var ST = N.map(function (i) { return P(X, 476 - i * 70); }), GO = N.map(function (i) { return P(X + (i % 2 ? 330 : -300), 640, { rz: i % 2 ? 24 : -22, z: 90 }); }), LOW = P(X, 484), BIG = P(424, 300), SM = P(424, 340), SR = P(690, 470), M0 = P(850, 372), M1 = P(1090, 320), Q0 = P(850, 200), Q1 = P(1090, 120);
    s += v.person('c1p', MUM, { on: 3, off: 6, wait: 0 }, HERE) + v.person('c1q', Object.assign({}, MUM, { mood: 'sad' }), { on: 5, off: 6, wait: '@error' }, HERE) + v.tag(106, 604, 'A mother', '', { on: 3, off: 6, wait: 200 });
    s += v.says(306, 40, ['My daughter is 14.', 'What does she pay?'], { on: 3, off: 6, wait: '@asks' }, { size: 29, tail: 34 }) + v.sheet(394, 190, 356, 128, 'Choir app', { on: 4, off: 6, wait: 0 }, 1) + v.typing('c1d', 428, 274, { on: 4, off: '4@she', wait: 0 }) + v.words(426, 256, 36, ['She pays nothing'], { on: 4, off: 6, wait: '@she' }) + v.stamp(622, 160, 'Wrong', { on: 4, off: 6, wait: '@nine' }) + v.note(572, 340, 'The page of the choir: $9', { on: 4, off: 6, wait: '@page' });
    h += v.shade('c1s', 460, 60, .15) + N.map(function (i) { return v.solid('c1b' + i, i === 4 ? '$273' : '', 250, 62, i === 4 ? v.KIND.hot : 'sand', { d: 120, r: 16, fs: 34 }); }).join('') + v.solid('c1l', '$14', 250, 44, 'mint', { d: 120, r: 14, fs: 30 });
    h += v.solid('c1m', 'Large AI model', 360, 260, 'violet', { d: 130, r: 34, fs: 36 }) + v.solid('c1n', 'Small model', 230, 130, 'mint', { d: 90, r: 26, fs: 30 }) + v.solid('c1x', 'Small', 170, 130, 'mint', { d: 90, r: 26, fs: 32 }) + v.solid('c1y', 'Large', 230, 230, 'violet', { d: 110, r: 32, fs: 38 }) + v.solid('c1e', 'Easy', 150, 60, 'sky', { d: 42, r: 17, fs: 28 }) + v.solid('c1h', 'Hard', 150, 60, 'sand', { d: 42, r: 17, fs: 28 });
    s += v.scene(h, { on: 0 }, 'c1o') + v.note(X, 64, 'The bill for one month', { on: 1, off: 6, wait: '@bill' }) + v.log(830, 560, 'status 200, no error', { on: 5, off: 6, wait: '@error' });
    s += v.name(84, 86, ['Model', 'routing'], ['Easy questions to the small model,', 'hard ones to the large one'], { on: 6, wait: '@model' }, '@routing', 124) + v.promise(92, 498, [['Build a router', '@build'], ['Test it', '@test'], ['Know which answers are wrong', '@know']], 7);
    // stage 0: the large model and the stack; 1: the small model and one block; 2: the same beside the mother; 3: the two models and the questions
    function base(g) { put('c1s', g < 3 ? { x: X, y: 520, z: -200 } : off({ x: X, y: 520, z: -200 })); N.forEach(function (i) { put('c1b' + i, g < 1 ? ST[i] : off(ST[i])); }); put('c1l', g === 1 || g === 2 ? LOW : off(LOW)); put('c1m', g < 1 ? BIG : off(BIG)); put('c1n', g === 1 ? SM : g === 2 ? SR : off(SR)); [['c1x', M0], ['c1y', M1], ['c1e', Q0], ['c1h', Q1]].forEach(function (q) { put(q[0], g > 2 ? q[1] : off(q[1])); }); }
    return { s: s, bare: 1, go: {
      0: function () { base(0); },
      1: function (mv) {
        base(0); var sh = { x: X, y: 520, z: -200 }, sa = L(1, '@bill', 0) - 700; v.move('c1s', mv, [[0, off(sh)], [sa, off(sh)], [sa + 500, sh]]); v.move('c1m', mv, [[0, Object.assign({}, BIG, { ry: -60, z: -160 }), v.OUT], [1300, BIG]]); N.forEach(function (i) { v.move('c1b' + i, mv, v.drop(ST[i], L(1, '@bill', 0) - 700 + i * 230, 560, 160)); });
        if (mv) { v.sway('c1o', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); }
      },
      2: function (mv) {      // the small model comes, and the stack falls to both sides
        base(1); if (!mv) return; var a = L(2, '@small', 0), b = L(2, '@falls', 0), c = L(2, '@fourteen', 0);
        v.move('c1m', true, [[0, BIG, v.IN], [a, BIG, v.IN], [a + 500, off(BIG, { x: BIG.x - 260, z: -200 })]]); v.move('c1n', true, v.drop(SM, a + 200, 700, 170));
        N.forEach(function (i) { var g = b + (4 - i) * 210; v.move('c1b' + i, true, i ? [[0, ST[i]], [g, ST[i], 'ease-in-out'], [g + 260, Object.assign({}, ST[i], { x: ST[i].x + (i % 2 ? 70 : -70), y: ST[i].y - 12, z: 80, rz: i % 2 ? 6 : -6 }), v.IN], [g + 900, off(GO[i])]] : [[0, ST[0]], [c - 200, ST[0]], [c - 60, off(ST[0])]]); }); v.move('c1l', true, [[0, off(LOW)], [c - 220, off(LOW)], [c - 80, LOW], [c + 100, LOW, v.IO], [c + 400, Object.assign({}, LOW, { z: 60, y: LOW.y - 6 }), v.IO], [c + 900, LOW]]);
      },
      3: function (mv) { base(2); v.move('c1n', mv, [[0, SM, v.IO], [900, SR]]); if (mv) ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.022, x: -3 }, 'ease-in-out'], [1, {}]]); }); },
      4: function (mv) { base(2); v.dots('c1d', mv, 100, 1300); t.up(mv, 'c1n', SR, L(4, '@app'), 70); },
      5: function (mv) { base(2); t.up(mv, 'c1l', LOW, L(5, '@nobody'), 50); },
      6: function (mv) {      // two models, and each question goes to one of them
        base(3); if (!mv) return; v.move('c1n', true, [[0, SR, v.IO], [900, Object.assign({}, M0, { s: .9 })], [940, off(M0, { s: .9 })]]); v.move('c1l', true, [[0, LOW, v.IN], [400, off(LOW, { y: LOW.y + 80 })]]); v.move('c1x', true, [[0, off(M0)], [860, off(M0)], [940, M0]]); v.move('c1y', true, v.drop(M1, 500, 700, 160));
        [['c1e', Q0, '@easy'], ['c1h', Q1, '@hard']].forEach(function (q) { var a = L(6, q[2], 0); v.move(q[0], true, [[0, off(q[1], { x: q[1].x - 260, z: 140 })], [a - 100, off(q[1], { x: q[1].x - 260, z: 140 }), v.OUT], [a + 620, q[1]]]); });
      },
      7: function (mv) { base(3); [['c1e', Q0], ['c1x', M0], ['c1h', Q1], ['c1y', M1]].forEach(function (q, i) { t.up(mv, q[0], q[1], L(7, '@test') + i * 180, 50); }); }
    } };
  };
})();
