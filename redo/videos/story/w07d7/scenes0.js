/* Step 1, the opening, in the studio look: a rail with five gates. The answer rolls to the customer, one gate looks at it, four sleep. The second half of the answer turns to clay and falls off the rail. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  // a solid piece: its front, its thickness d, and what is on the front (around its middle). c = front light, middle, dark, side, ink
  var blk = function (id, W, H, d, c, inner, r, at) {
    var i, s = '<div class="a d3"' + (id ? ' id="' + id + '"' : '') + ' style="left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px;' + (at ? 'transform:' + at + ';' : '') + '">', R = 'border-radius:' + (r || 20) + 'px;';
    for (i = d; i > 0; i -= d > 40 ? 4 : 2) s += '<div class="lay" style="' + R + 'background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="' + R + 'background:' + t.face(c) + ';box-shadow:inset 0 0 0 1.5px ' + (c === PALE || c === WHITE ? 'rgba(140,164,206,.6)' : 'rgba(255,255,255,.4)') + '"></div><div class="a d3" style="left:50%;top:50%">' + (inner || '') + '</div></div>';
  };
  var txt = function (x, y, z, s, c, wt, more) { return '<div class="a" style="left:' + (x - 250) + 'px;top:' + (y - z * .62) + 'px;width:500px;text-align:center;white-space:nowrap;line-height:1.24;font-size:' + z + 'px;font-weight:' + (wt || 700) + ';color:' + (c || '#1B2438') + ';' + (more || '') + '"><span class="t">' + s + '</span></div>'; };
  var disc = function (x, y, r, bg, inner) { return '<div class="a" style="left:' + (x - r) + 'px;top:' + (y - r) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px;border-radius:50%;background:' + bg + '"></div>' + (inner || ''); };
  var grp = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  var PALE = ['#EDF3FD', '#DEE9FA', '#CBDAF2', '#A5BCE2', '#1B2438'], WHITE = ['#FFFFFF', '#FBFCFF', '#F1F5FB', '#BCCAE1', '#1B2438'], HOT = t.KIND.hot, ME = t.KIND.me, NAVY = '#1B2438', SOFT = '#66728C';
  // tracks {id: {sentence: function () { return keys; }}}: a thing with no keys in a sentence stands where it stopped before. more[b](moving) comes after them
  var play = function (T, n, more) { var go = {}; for (var b = 0; b <= n; b++) (function (b) { go[b] = function (mv) {
    Object.keys(T).forEach(function (id) { if (T[id][b]) return t.move(id, mv, T[id][b]()); for (var c = b - 1; c >= 0 && !T[id][c]; c--); var q = c >= 0 ? T[id][c]() : [[0, { o: 0 }]]; t.move(id, false, [[0, q[q.length - 1][1]]]); });
    if (more && more[b]) more[b](mv); }; })(b); return go; };
  var P = function (p, o) { return Object.assign({}, p, o || {}); };
  // a block turns to another colour at `a` ms and only then goes its way (rest: keys from a + 250 on). Both keep their solid side, also while they wait
  var swap = function (id, id2, p, a, rest) { var q = Object.assign({}, p, { s: (p.s || 1) * 1.006 }), z = Object.assign({}, q, { o: 0 }); t.move(id, true, [[0, p], [a + 270, p], [a + 271, Object.assign({}, p, { s: .001 })]]); t.move(id2, true, [[0, z], [a, z], [a + 250, q, t.IO]].concat(rest)); };
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  var WHO = { pose: 'phone', top: '#B98A5E', topD: '#9C7049', hair: '#3A2B24', cut: 'curly', skin: '#8E5F45', skinD: '#754B35', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var B = { x: 800, y: 478, ry: -20, rx: 8, s: .94 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, GX = [96, 0, -96, -192, -288], UP = -124, DN = 2;
    s += t.person('e7p', WHO, { on: 0, off: 7 }, HERE) + t.person('e7q', Object.assign({}, WHO, { mood: 'sad' }), { on: 5, off: 7, wait: '@late' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 2, off: 7, wait: '@customer' });
    s += t.scene(grp('e7all', t.caustic('e7f', 900, 90) + blk('e7r', 850, 24, 110, PALE, '', 11) + blk('e7t', 440, 30, 110, PALE, '', 10) + GX.map(function (x, i) { return blk('e7g' + i, 18, 128, 100, i ? WHITE : t.BLOCK.blue, '', 9); }).join('') + blk('e7n', 96, 92, 62, t.KIND.me, txt(0, 0, 34, 'No.', '#fff', 700), 16) + blk('e7m', 178, 92, 62, t.KIND.me, txt(0, -17, 26, 'Make a new', '#fff', 650) + txt(0, 17, 26, 'payment.', '#fff', 650), 16) + blk('e7x', 178, 92, 62, t.KIND.hot, txt(0, -17, 26, 'Make a new', '#fff', 650) + txt(0, 17, 26, 'payment.', '#fff', 650), 16)), { on: 0 }, 'e7cam');
    s += t.says(306, 40, ['My payment bounced.', 'Will you try it again?'], { on: 2, off: 7, wait: '@payment' }, { size: 30, tail: 34 });
    s += t.sheet(384, 160, 150, 112, 'Help bot', { on: 3, off: 7, wait: '@says' }, 1) + t.words(413, 220, 42, ['No.'], { on: 3, off: 7, wait: '@no' });
    s += t.stamp(620, 176, 'Late fee: $30', { on: 5, off: 7, wait: '@fee' }) + t.note(1090, 372, '5 tests, 1 ran', { on: 6, off: 7, wait: '@five' });
    s += t.name(84, 96, ['Eval suite'], ['One command that runs every test', 'and stops a bad change'], { on: 7, wait: '@suite' }, '@command') + t.promise(92, 420, [['How to build it', '@build'], ['How to read its result', '@read'], ['When it must say no', '@no']], 8);
    var N0 = on(172, 20), M0 = on(316, 20), N1 = on(-372, 20), F = { x: 1000, y: 574, z: 210, rx: 26, rz: -9, s: .76 }, END = { x: 356, y: 196, s: .68 };
    tr.e7all = { 0: function () { return [[0, { x: 60, z: -120 }]]; }, 1: function () { return [[0, { x: 60, z: -120 }, t.OUT], [1500, {}]]; }, 7: function () { return [[0, {}], [330, {}, t.IO], [1450, END]]; } };
    tr.e7f = { 0: function () { return [[0, { x: 820, y: 626, z: -240, s: 1.1 }]]; } }; tr.e7r = { 0: function () { return [[0, on(-10, 78, 20)]]; } }; tr.e7t = { 0: function () { return [[0, on(-96, -196, 5)]]; } };
    GX.forEach(function (x, i) { var u = on(x, UP), d = on(x, DN), hop = function (a) { return [[0, u], [a, u, t.IO], [a + 220, on(x, UP + 30), t.IO], [a + 520, u]]; };
      tr['e7g' + i] = { 0: function () { return [[0, i ? u : d]]; }, 6: function () { return hop(L(6, '@five', 0) + i * 130); } };
      if (!i) tr.e7g0[1] = function () { var a = L(1, '@green', 0); return [[0, d], [a, d, t.IO], [a + 420, u]]; }; });
    tr.e7n = { 0: function () { return [[0, N0]]; }, 2: function () { var a = L(2, '@live', 0); return [[0, N0], [a, N0, t.IO], [a + 2100, N1]]; } };
    var back = function () { t.move('e7m', false, [[0, { o: 0 }]]); t.move('e7x', false, [[0, F]]); }, up = function () { t.move('e7m', false, [[0, M0]]); t.move('e7x', false, [[0, { o: 0 }]]); };
    return { s: s, bare: 1, go: play(tr, 8, { 0: up,
      1: function (mv) { if (!mv) return back(); t.sway('e7cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['e7p', 'e7q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
        var a = L(1, '@shorter', 0); swap('e7m', 'e7x', M0, a, [[a + 520, on(372, 6, 30, { rz: 7 }), t.IN], [a + 1100, F, t.OUT], [a + 1220, P(F, { y: F.y - 12 }), t.IN], [a + 1340, F]]); },
      2: back, 3: back, 4: function (mv) { back(); if (mv) { var a = L(4, '@make', 0); t.move('e7x', true, [[0, F], [a, F, t.IO], [a + 420, P(F, { y: F.y - 34, s: .9, rz: -4 }), t.IO], [a + 1500, P(F, { y: F.y - 34, s: .9, rz: -4 }), t.IO], [a + 1900, F]]); } }, 5: back, 6: back, 7: back, 8: back }) };
  };
})();
