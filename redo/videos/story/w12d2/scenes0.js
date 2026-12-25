/* Step 1, the opening, in the studio look: the plan of Zoe as a machine of boxes: Chat, Model, Tools, Pay. A payment of 12,500 dollars slides over all of them, falls into Pay and turns to clay. Then the name, System design: a gate of code drops in front of Pay, and the payment stops. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var A0 = { x: 810, y: 366, z: -300, ry: -44, rx: 14 }, A = { x: 800, y: 386, ry: -22, rx: 14, s: .9 }, C = { x: 846, y: 450, ry: -24, rx: 14, s: .82 }, HERE = { x: 186, y: 1000, z: 9.4 };
  var BX = [-270, -104, 62], NM = ['Chat', 'AI model', 'Tools'], COL = ['sky', 'violet', 'sand'], TOP = -55 - 31, PAY = 320;
  S[1] = function () {
    var s = t.light(), html = '', Z = k.CAST.Zoe;
    s += t.person('g1p', Z, { on: 0, off: 5 }, HERE) + t.person('g1q', Object.assign({}, Z, { mood: 'sad' }), { on: 4, off: 6, wait: '@no' }, HERE) + t.tag(100, 604, 'Zoe', 'developer', { on: 0, off: 6 });
    html += t.solid('g1f', '', 860, 22, 'slate', { d: 220, r: 14 }) + NM.map(function (q, i) { return t.solid('g1b' + i, q, 150, 110, COL[i], { d: 140, r: 16, fs: 29 }); }).join('') + t.solid('g1y', 'Pay', 160, 62, 'slate', { d: 140, r: 14, fs: 32 }) + t.solid('g1n', '$12,500', 146, 62, 'blue', { d: 74, r: 14, fs: 30 }) + t.solid('g1c', '$12,500', 146, 62, 'clay', { d: 74, r: 14, fs: 30 }) + t.solid('g1g', 'Code', 92, 220, 'mint', { d: 160, r: 14, fs: 29 });
    s += t.scene(t.shade('g1s', 960, 130, .14) + '<div class="a d3" id="g1w" style="left:0;top:0">' + html + '</div>', { on: 0 }, 'g1z');
    s += t.from(424, 66, 'Teammate', ['At most $10,000.', 'Which box says no?'], { on: 3, off: 6, wait: '@asks' }) + t.words(400, 184, 40, ['No box does.'], { on: 4, off: 6, wait: '@no' });
    s += t.stamp(940, 96, 'Paid', { on: 5, off: 6, wait: '@through' });
    s += t.name(84, 72, ['System design'], ['Which part does what,', 'and where each rule lives'], { on: 6, wait: '@system' }, '@which', 112) + t.promise(84, 372, [['Choose the parts', '@choose'], ['Give each rule a place', '@rule'], ['Know the price first', '@price']], 7);
    var foot = function (P) { return { x: P.x, y: P.y + 150 * (P.s || 1), z: -260, s: P.s || 1 }; }, NO = { x: 0, y: 0, o: 0 }, P = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, m); }, small = function (p) { return Object.assign({}, p, { s: .001 }); }, start = P(BX[0], TOP, 0), stop = P(BX[2] - 40, TOP, 0), gate = P(188, -55, 0);
    // n: 0 the machine; 1 the payment lies in Pay; 2 the gate, and the payment in front of it
    function rest(G, n) {
      t.move('g1w', false, [[0, G]]); t.move('g1s', false, [[0, foot(G)]]); t.move('g1f', false, [[0, P(26, 66, 0)]]); BX.forEach(function (x, i) { t.move('g1b' + i, false, [[0, P(x, 0, 0)]]); });
      t.move('g1y', false, [[0, P(PAY, 24, 0)]]); t.move('g1n', false, [[0, n === 0 ? NO : n === 1 ? NO : stop]]); t.move('g1c', false, [[0, n === 1 ? P(PAY, -38, 0) : NO]]); t.move('g1g', false, [[0, n === 2 ? gate : NO]]);
    }
    var hop = function (i, at) { return function () { var p = P(BX[i], 0, 0); t.move('g1b' + i, true, [[0, p], [at, p, t.IO], [at + 240, P(BX[i], -16, 0), t.IO], [at + 720, p]]); }; };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('g1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('g1s', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); if (!mv) return;
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 0); if (!mv) return; [['@chat', 0], ['@model', 1], ['@tools', 2]].forEach(function (q) { hop(q[1], L(2, q[0]))(); }); var a = L(2, '@pays') - 200; t.move('g1y', true, [[0, P(PAY, 24, 0)], [a, P(PAY, 24, 0), t.IO], [a + 240, P(PAY, 8, 0), t.IO], [a + 720, P(PAY, 24, 0)]]); },
      3: function () { rest(A, 0); }, 4: function () { rest(A, 0); },
      5: function (mv) { rest(A, 1); if (!mv) return; var a = 0, g = L(5, '@twelve', 100), up = P(BX[0], TOP - 90, 0), over = P(PAY - 40, TOP, 0), d = g + 1700; t.move('g1n', true, [[0, small(up)], [a, small(up), t.OUT], [a + 160, up, t.IN], [a + 520, start], [g, start, t.IO], [g + 1500, over, t.IN], [d + 150, P(PAY, -38, 0)], [d + 200, small(P(PAY, -38, 0))]]); t.move('g1c', true, [[0, small(P(PAY, -38, 0))], [d + 140, small(P(PAY, -38, 0))], [d + 190, P(PAY, -38, 0), t.OUT], [d + 330, P(PAY, -52, 0), t.IN], [d + 480, P(PAY, -38, 0)]]); },
      6: function (mv) { rest(C, 2); if (!mv) return; t.move('g1w', true, [[0, A], [330, A, t.IO], [1300, C]]); t.move('g1s', true, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]); var c = P(PAY, -38, 0), a = L(6, '@rule', 0), u = P(188, -180, 0); t.move('g1c', true, [[0, c], [600, c, t.IO], [900, small(c)]]); t.move('g1g', true, [[0, small(u)], [a, small(u), t.OUT], [a + 140, u, t.IN], [a + 520, gate, t.OUT], [a + 610, P(188, -62, 0), t.IN], [a + 700, gate]]); t.move('g1n', true, [[0, small(start)], [1300, small(start), t.OUT], [1700, start], [a + 700, start, t.IO], [a + 1700, stop]]); },
      7: function () { rest(C, 2); }
    } };
  };
})();
