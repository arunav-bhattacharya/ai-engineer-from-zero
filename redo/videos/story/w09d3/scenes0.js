/* Step 1, the opening, in the studio look: two agents build one bridge from two sides, each one its own half. Each half gets a tick. Then the halves come together, and there is a step in the middle: one side has the name dollars, the other one the name amount. The app rides on, falls into the gap and turns to clay. Then the name, Multi-agent setup, and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 112, H = 46, D = 130, PH = 150;
  var A0 = { x: 806, y: 380, z: -300, ry: -44, rx: 12 }, A = { x: 812, y: 366, ry: -20, rx: 12, s: .84 }, C = { x: 880, y: 440, ry: -22, rx: 12, s: .8 }, HERE = { x: 186, y: 1000, z: 9.4 };
  var LX = [-300, -186, -72], RX = [44, 158, 272], UP = -58, FAR = 60;   // the decks; UP: how much higher the right half is; FAR: the space before the halves come together
  S[1] = function () {
    var s = t.light(), html = '', i;
    s += t.person('m1p', k.CAST.Sam, { on: 0, off: 6 }, HERE) + t.person('m1q', Object.assign({}, k.CAST.Sam, { mood: 'sad' }), { on: 4, off: 6, wait: '@fit' }, HERE) + t.tag(100, 604, 'Sam', 'developer', { on: 0, off: 6 });
    for (i = 0; i < 3; i++) html += t.solid('m1l' + i, i === 2 ? 'dollars' : '', W, H, 'sky', { d: D, fs: 27, r: 10 }) + t.solid('m1r' + i, i === 0 ? 'amount' : '', W, H, 'violet', { d: D, fs: 27, r: 10 });
    html += t.solid('m1pl', '', 74, PH, 'slate', { d: 90, r: 12 }) + t.solid('m1pr', '', 74, PH - UP, 'slate', { d: 90, r: 12 }) + t.solid('m1a', 'Agent 1', 150, 58, 'white', { d: 54, fs: 27, r: 14 }) + t.solid('m1b', 'Agent 2', 150, 58, 'white', { d: 54, fs: 27, r: 14 }) + t.solid('m1c', 'App', 88, 62, 'blue', { d: 70, fs: 28, r: 14 }) + t.solid('m1x', 'App', 88, 62, 'clay', { d: 70, fs: 28, r: 14 });
    s += t.scene(t.shade('m1f', 860, 110, .14) + '<div class="a d3" id="m1w" style="left:0;top:0">' + html + '</div>', { on: 0 }, 'm1z');
    s += t.says(326, 40, ['Please build', 'this feature.'], { on: 1, off: 3, wait: '@feature' }, { size: 32, tail: 40 });
    s += t.sheet(372, 60, 330, 152, 'Two agents', { on: 3, off: 4, wait: 0 }) + t.words(404, 126, 40, ['Done, done'], { on: 3, off: 4, wait: '@done' }) + t.sure(640, 122, { on: 3, off: 4, wait: '@done' });
    s += t.stamp(420, 96, 'Does not fit', { on: 4, off: 6, wait: '@fit' }) + t.words(400, 190, 32, ['dollars or amount?'], { on: 4, off: 6, wait: '@dollars' });
    s += t.name(84, 72, ['Multi-agent setup'], ['Several agents', 'work on one task'], { on: 6, wait: '@multi' }, '@several', 92) + t.promise(92, 300, [['Which work can you split?', '@split'], ['What must each agent know?', '@know'], ['How do you check the parts?', '@check']], 7);
    var foot = function (P) { return { x: P.x - 10, y: P.y + 196 * (P.s || 1), z: -240, s: P.s || 1 }; }, lp = function (i, m) { return Object.assign({ x: LX[i], y: 0, z: 0 }, m); }, rp = function (i, far, m) { return Object.assign({ x: RX[i] + (far ? FAR : 0), y: UP, z: 0 }, m); }, NO = { x: 0, y: 0, o: 0 };
    var top = -H / 2 - 32, ag = { x: LX[0] - 6, y: -122, z: 0 }, bg = { x: RX[2] + FAR, y: UP - 122, z: 0 }, park = [{ x: LX[1], y: -132, z: 0 }, { x: RX[1] + FAR, y: UP - 122, z: 0 }], FALL = { x: 6, y: 162, z: 90, rz: -14, rx: 10 };
    // n: 0 only the pillars; 1 both halves stand; 2 they came together; 3 the app lies below
    function rest(P, n) {
      t.move('m1w', false, [[0, P]]); t.move('m1f', false, [[0, foot(P)]]); var far = n < 2;
      for (var i = 0; i < 3; i++) { t.move('m1l' + i, false, [[0, n ? lp(i) : NO]]); t.move('m1r' + i, false, [[0, n ? rp(i, far) : NO]]); }
      t.move('m1pl', false, [[0, { x: LX[1], y: PH / 2 + H / 2, z: 0 }]]); t.move('m1pr', false, [[0, { x: RX[1] + (far ? FAR : 0), y: UP + (PH - UP) / 2 + H / 2, z: 0 }]]);
      t.move('m1a', false, [[0, n ? (n > 1 ? NO : park[0]) : ag]]); t.move('m1b', false, [[0, n ? (n > 1 ? NO : park[1]) : bg]]); t.move('m1c', false, [[0, n === 2 ? { x: LX[0], y: top, z: 0 } : NO]]); t.move('m1x', false, [[0, n > 2 ? FALL : NO]]);
    }
    var small = function (p) { return Object.assign({}, p, { s: .001 }); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); t.move('m1a', false, [[0, NO]]); t.move('m1b', false, [[0, NO]]); },
      1: function (mv) { rest(A, 0); t.move('m1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('m1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); if (mv) { [['m1a', ag, L(1, '@two', -100)], ['m1b', bg, L(1, '@agents', -100)]].forEach(function (q) { var p = q[1], a = q[2], u = Object.assign({}, p, { y: p.y - 90 }); t.move(q[0], true, [[0, small(u)], [a, small(u), t.OUT], [a + 160, u, t.IN], [a + 560, p, t.OUT], [a + 660, Object.assign({}, p, { y: p.y - 9 }), t.IN], [a + 770, p]]); }); t.sway('m1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['m1p', 'm1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest(A, 1); if (!mv) return; var a = L(2, '@left', -100), b = L(2, '@right', -100);
        [['m1a', 'm1l', a, function (i) { return lp(i); }, [0, 1, 2], ag, park[0]], ['m1b', 'm1r', b, function (i) { return rp(i, 1); }, [2, 1, 0], bg, park[1]]].forEach(function (q) { var fr = [[0, q[5]], [q[2], q[5], t.IO]]; q[4].forEach(function (i, j) { var p = q[3](i), z = q[2] + j * 520, u = Object.assign({}, p, { y: p.y - 74 }); if (j) fr.push([z - 60, { x: p.x, y: q[5].y, z: 0 }, t.IO]); t.move(q[1] + i, true, [[0, small(u)], [z, small(u), t.OUT], [z + 140, u, t.IN], [z + 420, p, t.OUT], [z + 490, Object.assign({}, p, { y: p.y - 5 }), t.IN], [z + 560, p]]); }); fr.push([q[2] + 2100, q[6]]); t.move(q[0], true, fr); }); },
      3: function (mv) { rest(A, 1); var a = L(3, '@done', 0); if (mv) ['m1a', 'm1b'].forEach(function (id, j) { var p = park[j]; t.move(id, true, [[0, p], [a + j * 180, p, t.IO], [a + j * 180 + 240, Object.assign({}, p, { y: p.y - 18 }), t.IO], [a + j * 180 + 560, p]]); }); },
      4: function (mv) { rest(A, 2); if (!mv) return; var a = L(4, '@together', -200), m = 900; [0, 1, 2].forEach(function (i) { t.move('m1r' + i, true, [[0, rp(i, 1)], [a, rp(i, 1), t.IN], [a + m, rp(i, 0), t.OUT], [a + m + 90, rp(i, 0, { x: RX[i] + 7 }), t.IN], [a + m + 180, rp(i, 0)]]); });
        var y = UP + (PH - UP) / 2 + H / 2; t.move('m1pr', true, [[0, { x: RX[1] + FAR, y: y, z: 0 }], [a, { x: RX[1] + FAR, y: y, z: 0 }, t.IN], [a + m, { x: RX[1], y: y, z: 0 }]]); park.forEach(function (p, j) { t.move(j ? 'm1b' : 'm1a', true, [[0, p], [a, p, t.IO], [a + 300, small(p)]]); });
        var c = { x: LX[0], y: top, z: 0 }; t.move('m1c', true, [[0, small(c)], [a + m + 300, small(c), t.OUT], [a + m + 620, c]]); },
      5: function (mv) { rest(A, 3); if (!mv) return; var a = L(5, '@stops', -700), c = { x: LX[0], y: top, z: 0 }, e = { x: LX[2] + 14, y: top, z: 0 }; t.move('m1c', true, [[0, c], [a, c, t.IN], [a + 700, e], [a + 720, small(e)]]);
        t.move('m1x', true, [[0, small(e)], [a + 700, small(e)], [a + 720, e, t.OUT], [a + 860, Object.assign({}, e, { x: e.x - 16, z: 60 }), t.IO], [a + 1080, Object.assign({}, e, { x: e.x + 4, z: 150, rz: -6 }), t.IN], [a + 1600, FALL, t.OUT], [a + 1700, Object.assign({}, FALL, { y: FALL.y - 10 }), t.IN], [a + 1800, FALL]]); },
      6: function (mv) { rest(C, 3); t.move('m1w', mv, [[0, A], [330, A, t.IO], [1300, C]]); t.move('m1f', mv, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]); },
      7: function () { rest(C, 3); }
    } };
  };
})();
