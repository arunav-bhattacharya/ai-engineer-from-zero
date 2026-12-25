/* Step 1, the opening: five commit messages in five forms, as solid cards that lie across each other. One good message lands on top, and all cards take its form. Then two of them get a clay tag: a ticket that does not exist. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, CW = 420, CH = 56, CX = 930, RX = 4, RY = -16;
  var JACK = Object.assign({}, k.CAST.Jack, { pose: 'type' }), HERE = { x: 182, y: 1000, z: 9.4 }, GONE = { x: 0, y: 0, o: 0 };
  // text before (one rule), its width, its place in the mess; text after (one example); the ticket that nobody gave
  var M = [['Fix crash in search', 268, -70, -6, 'slate', 'fix(search): handle empty text'], ['feat: Add CSV export', 290, 60, 5, 'sand', 'feat(export): save bills as CSV'], ['rename get_all', 214, -96, 4, 'mint', 'feat(api): rename get_all'], ['Correct the install command', 356, 36, -5, 'violet', 'feat(install): fix page', 'PAY-102'], ['Fix reminder time', 250, -40, 6, 'sand', 'feat(mail): send at 9 am', 'PAY-62']];
  var Y = function (i) { return 224 + i * 76; }, mess = function (i) { return { x: CX + M[i][2], y: Y(i) - 26 + (i % 2) * 10, z: i * 6, rx: RX, ry: RY, rz: M[i][3] }; }, P = { x: CX, y: 376, rx: RX, ry: RY };
  var row = function (i) { return t.on(P, { x: 0, y: Y(i) - 376, z: 0 }); }, TOP = t.on(P, { x: 0, y: 128 - 376, z: 26 }), tag = function (i) { return t.on(P, { x: CW / 2 + 2, y: Y(i) - 376 - 6, z: 34 }); };
  function left(id, txt, w, c, fs) { return t.solid(id, txt, w, CH, c, { d: 20, fs: fs || 23, r: 16 }); }
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', JACK, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, JACK, { mood: 'sad' }), { on: 4, off: '6@called', wait: '@wrong' }, HERE) + t.tag(84, 604, 'Jack', 'developer', { on: 1, off: '6@called', wait: '@jack' });
    s += t.scene(t.shade('c1f', 640, 80, .14) + M.map(function (m, i) { return left('c1m' + i, m[0], m[1], m[4]) + left('c1n' + i, m[5], CW, 'sky'); }).join('') + left('c1e', 'feat(cards): delete an old card (PAY-57)', CW + 44, 'blue', 22) + [3, 4].map(function (i) { return t.solid('c1t' + i, M[i][6], 132, 46, 'clay', { d: 18, fs: 23, r: 14 }); }).join(''), { on: 0 }, 'c1c');
    s += t.says(318, 44, ['Write the', 'commit message'], { on: 1, off: 3, wait: '@write' }, { size: 28, tail: 34 }) + t.says(318, 44, ['Do it', 'like this one'], { on: 3, off: '6@called', wait: '@shows' }, { size: 28, tail: 34 });
    s += t.sheet(346, 196, 280, 176, 'List of changes', { on: 2, off: '6@called', wait: '@script' });
    s += t.words(378, 268, 42, ['No match'], { on: 2, off: 3, wait: '@another' }) + t.words(378, 268, 42, ['5 changes'], { on: 3, off: '6@called', wait: '@same' });
    s += t.stamp(500, 340, 'Wrong', { on: 4, off: '6@called', wait: '@wrong' }) + t.log(372, 426, '0 errors', { on: 5, off: '6@called', wait: '@no' });
    s += t.name(84, 86, ['Few-shot', 'examples'], ['Solved examples', 'in the text for a model'], { on: 6, wait: '@called' }, '@examples#2', 108);
    s += t.promise(92, 452, [['What one example does', '@one'], ['Which examples you need', '@which'], ['Where only code helps', '@code']], 7);
    // n: the end of sentence n
    function rest(n) { M.forEach(function (m, i) { t.move('c1m' + i, false, [[0, n < 3 ? mess(i) : GONE]]); t.move('c1n' + i, false, [[0, n < 3 ? GONE : row(i)]]); }); t.move('c1e', false, [[0, n < 3 ? GONE : TOP]]); [3, 4].forEach(function (i) { t.move('c1t' + i, false, [[0, n < 4 ? GONE : tag(i)]]); }); t.move('c1f', false, [[0, { x: CX + 10, y: 628, z: -200 }]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) {
        rest(1); if (!mv) return; M.forEach(function (m, i) { t.move('c1m' + i, true, t.slide(mess(i), 200 + i * 420, 620, 340)); });
        t.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
      },
      2: function (mv) { rest(2); if (mv) M.forEach(function (m, i) { var p = mess(i), a = L(2, '@another', 0) + i * 110; t.move('c1m' + i, true, [[0, p], [a, p, t.OUT], [a + 240, Object.assign({}, p, { z: p.z + 60, rz: p.rz * 1.7 }), t.IO], [a + 760, p]]); }); },
      3: function (mv) {      // the good message lands, and each card turns over into its form
        rest(3); if (!mv) return; var a = L(3, '@shows', 0), b = L(3, '@all', 0); t.move('c1e', true, t.drop(TOP, a, 680, 130));
        M.forEach(function (m, i) { var p = mess(i), q = row(i), h = b + i * 170, mid = Object.assign({}, q, { rx: 90, z: 40 }); t.move('c1m' + i, true, [[0, p], [h, p, t.IO], [h + 330, mid], [h + 331, { x: -3000, y: 0 }]]); t.move('c1n' + i, true, [[0, { x: -3000, y: 0 }], [h + 330, { x: -3000, y: 0 }], [h + 331, Object.assign({}, mid, { rx: -90 }), t.OUT], [h + 760, q]]); });
      },
      4: function (mv) { rest(4); if (mv) [3, 4].forEach(function (i, j) { t.move('c1t' + i, true, t.drop(tag(i), L(4, '@ticket', 0) + j * 420, 620, 110)); }); },
      5: function (mv) { rest(5); if (mv) [3, 4].forEach(function (i) { var p = tag(i), a = L(5, '@accident', -100); t.move('c1t' + i, true, [[0, p], [a, p, t.OUT], [a + 300, Object.assign({}, p, { z: p.z + 70 }), t.IO], [a + 820, p]]); }); },
      6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();
