/* Step 1, the opening, in the studio look: a glass box with your project. The plate with the test result turns to clay, and an old block with a secret key slides out of the box. Then the box is closed with a version and its results. */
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
  // a piece goes (gone) and another piece comes at the same place (come), at the moment a
  var gone = function (p, a) { return [[0, p], [a, p], [a + 1, P(p, { s: .001 })], [a + 20, { o: 0 }]]; }, come = function (p, a) { return [[0, P(p, { o: 0 })], [a - 1, P(p, { o: 0 })], [a, P(p, { s: .9 }), t.OUT], [a + 260, p]]; };
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE, gone: gone, come: come };
  var WHO = { pose: 'phone', top: '#4E8F93', topD: '#3F787C', hair: '#3A2B24', cut: 'curly', skin: '#C99873', skinD: '#B08260', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var B = { x: 836, y: 380, ry: -18, rx: 8 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); };
    s += t.person('k3p', WHO, { on: 0, off: 5, offw: 0 }, HERE) + t.person('k3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 5, wait: '@only' }, HERE) + t.tag(92, 604, 'Visitor', 'from a company', { on: 2, off: 5, wait: '@person' });
    s += t.scene(grp('k3all', t.caustic('k3f', 700, 90) + blk('k3o', 280, 74, 60, t.BLOCK.slate || PALE, txt(0, 0, 26, 'An old version', '#17233F', 700), 16) + blk('k3k', 220, 74, 54, t.KIND.hot, txt(0, 0, 30, 'Secret key', '#fff', 700), 18)
      + blk('k3c', 180, 76, 50, t.BLOCK.sky, txt(0, 0, 27, 'Code', '#17233F', 700), 17) + blk('k3d', 180, 76, 50, t.BLOCK.violet, txt(0, 0, 27, 'README', '#2C2440', 700), 17)
      + blk('k3a', 390, 88, 54, t.BLOCK.mint, txt(0, 0, 32, 'Tests: 95% pass', '#17382A', 700), 18) + blk('k3b', 390, 88, 54, t.KIND.hot, txt(0, 0, 32, 'Tests: 80% pass', '#fff', 700), 18) + blk('k3v', 390, 88, 54, t.BLOCK.mint, txt(0, -13, 32, 'v1.0.0', '#17382A', 700) + txt(0, 21, 23, 'checked, with results', '#2C5A43', 600), 18)
      + t.glass('k3g', 500, 330, txt(0, -116, 30, 'Your project', '#17233F', 700), { d: 96, r: 34, e: 9 })), { on: 0 }, 'k3cam');
    s += t.stamp(120, 300, 'Page closed', { on: 5, off: 6, wait: '@close' });
    s += t.name(84, 60, ['Release'], ['One fixed version, checked,', 'with its test results'], { on: 6, wait: '@release' }, '@fixed', 112) + t.promise(92, 446, [['What to check', '@check'], ['How to fix the version', '@version'], ['How to show your results', '@show']], 7);
    var G = on(0, 0, 0), PC = on(-104, 84, -14), PD = on(104, 84, -14), PA = on(0, -24, -10), OL = on(-120, 210, 30), KE = on(146, 208, 84, { rz: -5 });
    tr.k3all = { 0: function () { return [[0, { x: 40, z: -120 }]]; }, 1: function () { return [[0, { x: 40, z: -120 }, t.OUT], [1500, {}]]; }, 5: function () { var a = L(5, '@close', 0); return [[0, {}], [a, {}, t.IO], [a + 700, { z: -160, ry: -16 }]]; }, 6: function () { return [[0, { z: -160, ry: -16 }], [260, { z: -160, ry: -16 }, t.IO], [1300, { x: 150, y: 40, s: .84 }]]; } };
    tr.k3f = { 0: function () { return [[0, { x: 846, y: 590, z: -200, s: 1.05 }]]; } };
    tr.k3g = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { return t.drop(G, 300, 760, 260); } };
    tr.k3c = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { return t.slide(PC, L(1, '@helper', 0), 640, -260); } }; tr.k3d = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { return t.slide(PD, L(1, '@send', 0), 640, 260); } };
    tr.k3a = { 0: function () { return [[0, { o: 0 }]]; }, 2: function () { return t.drop(PA, L(2, '@reads', 0), 640, 220); }, 3: function () { return gone(PA, L(3, '@only', 0) + 260); } };
    tr.k3b = { 0: function () { return [[0, { o: 0 }]]; }, 3: function () { var a = L(3, '@only', 0) + 260, q = P(PA, { rz: -3, z: 40 }); return [[0, P(PA, { o: 0 })], [a - 1, P(PA, { o: 0 })], [a, q, t.OUT], [a + 140, P(PA, { rz: 3 })], [a + 280, P(PA, { rz: -1.5 })], [a + 420, PA]]; }, 6: function () { return gone(PA, 900); } };
    tr.k3o = { 0: function () { return [[0, { o: 0 }]]; }, 4: function () { var a = L(4, '@old', 0) - 200, f = on(-40, 100, -60); return [[0, P(f, { o: 0 })], [a, P(f, { o: 0 })], [a + 60, f, t.IO], [a + 760, OL]]; }, 6: function () { return gone(OL, 420); } };
    tr.k3k = { 0: function () { return [[0, { o: 0 }]]; }, 4: function () { return t.drop(KE, L(4, '@secret', 0), 620, 200); }, 6: function () { return gone(KE, 420); } };
    tr.k3v = { 0: function () { return [[0, { o: 0 }]]; }, 6: function () { return t.drop(PA, Math.max(1000, L(6, '@checked', 0)), 620, 220); } };
    return { s: s, bare: 1, go: play(tr, 7, { 1: function (mv) { if (!mv) return; t.sway('k3cam', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['k3p', 'k3q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } }) };
  };
})();
