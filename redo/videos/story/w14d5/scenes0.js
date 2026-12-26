/* Step 1, the opening, in the studio look: a tower of thick blocks, one for each line of code. All blocks turn green. The interviewer asks about one of them, nobody has an answer, the block turns to clay, and the tower falls. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 914, y: 306, rx: -14, ry: -24, s: 1 }, A0 = { x: 960, y: 340, z: -300, rx: -14, ry: -60, s: 1 }, C = { x: 930, y: 306, rx: -14, ry: -24, s: .94 };
  var BOSS = { pose: 'phone', top: '#A8604F', topD: '#8C4E40', hair: '#1F1B1A', cut: 'bun', skin: '#8A5F47', skinD: '#74503C', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.tower('c1s', N, ['read the question', 'call the tool', 'if calls &gt;= 3:', 'stop the run', 'return the answer'], ['sky', 'mint', 'clay']), s = t.light(), I = [0, 1, 2, 3, 4];
    var OUT = F.at(2, { x: 128, y: 6, z: 26, rz: 1.5 }), F2 = F.at(2, { x: 96, y: 186, z: 110, rz: -3 }), F3 = F.at(3, { x: 26, y: -4, z: 0, rz: 6 }), F4 = F.at(4, { x: -30, y: -66, z: 0, rz: -5 });
    s += t.person('c1p', BOSS, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, BOSS, { mood: 'sad' }), { on: 5, off: 6, wait: '@no' }, HERE);
    s += t.tag(100, 604, 'Interviewer', '', { on: 3, off: 6, wait: '@interviewer' });
    s += t.says(306, 44, ['Why', 'three?'], { on: 3, off: 6, wait: '@why' }, { size: 32, tail: 34 });
    s += t.sheet(372, 214, 270, 186, 'You', { on: 4, off: 6, wait: '@know' }, 1) + t.words(398, 280, 36, ['The assistant', 'wrote it'], { on: 4, off: 6, wait: '@assistant' }) + t.stamp(420, 418, 'It is a no', { on: 5, off: 6, wait: '@no' });
    s += t.note(914, 624, 'Your code', { on: 1, off: 2, wait: '@code' }) + t.note(914, 624, 'All tests are green', { on: 2, off: 4, wait: '@tests' }) + t.note(914, 624, 'One line with no reason', { on: 4, off: 6, wait: '@wrote' });
    s += t.name(84, 86, ['Coding drill'], ['Train how you work,', 'and not only what you write'], { on: 6, wait: '@coding' }, '@train', 88);
    s += t.promise(92, 460, [['Learn a way to work', '@way'], ['Repair an agent', '@repair'], ['Train with a clock', '@clock']], 7);
    s += t.scene(F.html, { on: 0 }, 'c1c');
    var look = function (n) { return function (i) { return n < 1 ? (i < 2 ? [0] : null) : n < 2 ? [0] : n < 3 ? [1] : n < 4 ? [1, i === 2 ? OUT : null] : n < 5 ? (i === 2 ? [2, OUT] : [1]) : n >= 6 ? [1] : i === 2 ? [2, F2] : [1, i === 3 ? F3 : i === 4 ? F4 : null]; }; };
    return { s: s, bare: 1, go: {
      0: function () { F.rest(look(0), A0); },
      1: function (mv) { F.rest(look(1), N); if (!mv) return; t.move('c1s', true, [[0, A0, t.OUT], [1700, N]]); [2, 3, 4].forEach(function (i, j) { t.move(F.id(0, i), true, t.drop(F.at(i), Math.max(1500, L(1, '@code', -1400)) + j * 620, 520, 200)); });
        t.sway('c1c', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { F.rest(look(2), N); if (!mv) return; I.forEach(function (i) { var a = L(2, '@tests', -300) + i * 230, A = F.at(i); d.swap(F.id(0, i), F.id(1, i), [[0, A], [a, A, t.IO], [a + 170, F.at(i, { z: 26 }), t.IO], [a + 420, A]], a + 170); }); },
      3: function (mv) { F.rest(look(3), N); if (!mv) return; var a = L(3, '@line', 0), A = F.at(2); t.move(F.id(1, 2), true, [[0, A], [a, A, t.IO], [a + 700, OUT]]); },
      4: function (mv) { F.rest(look(4), N); if (!mv) return; var a = L(4, '@wrote', 0); d.swap(F.id(1, 2), F.id(2, 2), [[0, OUT], [a, OUT, t.IO], [a + 220, Object.assign({}, OUT, { z: 90 }), t.IO], [a + 520, OUT]], a + 220); },
      5: function (mv) { F.rest(look(5), N); if (!mv) return; var a = L(5, '@no', -200), B2 = Object.assign({}, F2, { y: 150, rz: 2 }), h = function (id, A, M, Z, b) { t.move(id, true, [[0, A], [b, A, 'ease-in'], [b + 420, M, 'ease-out'], [b + 620, Object.assign({}, Z, { y: Z.y - 12 }), 'ease-in'], [b + 800, Z]]); };
        h(F.id(2, 2), OUT, B2, F2, a); h(F.id(1, 3), F.at(3), Object.assign({}, F3, { rz: 9 }), F3, a + 160); h(F.id(1, 4), F.at(4), Object.assign({}, F4, { rz: -6 }), F4, a + 260); },
      6: function (mv) { F.rest(look(6), C); t.move('c1s', mv, [[0, N], [330, N, t.IO], [1380, C]]); if (!mv) return;
        // you train how you work: the line gets its reason, and the tower is whole again
        var b = Math.max(1500, L(6, '@work', -200)); [[4, F4, 0], [3, F3, 140]].forEach(function (q) { t.move(F.id(1, q[0]), true, [[0, q[1]], [b + q[2], q[1], t.IO], [b + q[2] + 480, F.at(q[0])]]); });
        d.swap(F.id(2, 2), F.id(1, 2), [[0, F2], [b + 300, F2, t.IO], [b + 850, OUT, t.IO], [b + 1300, F.at(2)]], b + 850); }, 7: function () { F.rest(look(7), C); }
    } };
  };
})();
