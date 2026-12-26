/* Step 1, the opening, in the studio look: the late fee is $0, and then it turns to $25. The tests stay green. The line of Python comes, and the line of Kotlin that looks like it. At the end the fee is $0 again. */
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
  var gone = function (p, a) { return [[0, p], [a, p], [a + 1, P(p, { s: .001 })], [a + 20, { o: 0 }]]; }, come = function (p, a) { return [[0, P(p, { o: 0 })], [a - 1, P(p, { o: 0 })], [a, P(p, { s: .9 }), t.OUT], [a + 260, p]]; };
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE, gone: gone, come: come };
  var WHO = { pose: 'phone', top: '#B98A5E', topD: '#9C7049', hair: '#2E2B33', cut: 'bob', skin: '#F0C9AE', skinD: '#DBAF92', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var B = { x: 830, y: 370, ry: -18, rx: 8 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, H0 = function () { return [[0, { o: 0 }]]; };
    s += t.person('k3p', WHO, { on: 0, off: 6 }, HERE) + t.person('k3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 2, off: 6, wait: '@twenty' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 6, wait: '@pay' });
    s += t.scene(grp('k3all', t.caustic('k3f', 660, 90) + blk('k3a', 440, 92, 70, t.BLOCK.mint, txt(0, 0, 34, 'Late fee: $0', '#17382A', 700), 20) + blk('k3b', 440, 92, 70, t.KIND.hot, txt(0, 0, 34, 'Late fee: $25', '#fff', 700), 20) + blk('k3c', 440, 92, 70, t.BLOCK.mint, txt(0, 0, 34, 'Late fee: $0', '#17382A', 700), 20)
      + blk('k3t', 440, 74, 60, t.BLOCK.mint, txt(0, 0, 29, 'All tests: green', '#17382A', 700), 18) + blk('k3y', 440, 84, 66, t.BLOCK.violet, txt(-96, 0, 27, 'Python', '#5B4B80', 650) + txt(76, 0, 32, 'fee or 25', '#2C2440', 750), 19) + blk('k3k', 440, 84, 66, t.BLOCK.sky, txt(-96, 0, 27, 'Kotlin', '#4A6491', 650) + txt(76, 0, 32, 'fee ?: 25', '#17233F', 750), 19)), { on: 0 }, 'k3cam');
    s += t.name(84, 60, ['Reading', 'Python'], ['With the eyes of', 'a Kotlin developer'], { on: 6, wait: '@reading' }, '@eyes', 112) + t.promise(92, 446, [['What is the same', '@same'], ['Which few things are different', '@different'], ['How to find such a line', '@find']], 7);
    var F = on(0, -146, 0), TE = on(0, -46, 0), PY = on(0, 52, 0), KO = on(0, 154, 0);
    tr.k3all = { 0: function () { return [[0, { x: 40, z: -120 }]]; }, 1: function () { return [[0, { x: 40, z: -120 }, t.OUT], [1500, {}]]; }, 6: function () { return [[0, {}], [300, {}, t.IO], [1400, { x: 130, y: 20, s: .92 }]]; } };
    tr.k3f = { 0: function () { return [[0, { x: 836, y: 610, z: -200, s: 1 }]]; } };
    tr.k3a = { 0: H0, 1: function () { return t.drop(F, L(1, '@fee', 0) - 500, 700, 260); }, 2: function () { return gone(F, L(2, '@twenty', 0)); } };
    tr.k3b = { 0: H0, 2: function () { var a = L(2, '@twenty', 0); return [[0, P(F, { o: 0 })], [a - 1, P(F, { o: 0 })], [a, P(F, { rz: -4, z: 50 }), t.OUT], [a + 150, P(F, { rz: 4, z: 40 })], [a + 300, P(F, { rz: -2, z: 20 })], [a + 460, F]]; }, 7: function () { return gone(F, L(7, '@find', 0)); } };
    tr.k3c = { 0: H0, 7: function () { return come(F, L(7, '@find', 0)); } };
    tr.k3t = { 0: H0, 3: function () { return t.slide(TE, L(3, '@tests', 0) - 200, 660, 280); } }; tr.k3y = { 0: H0, 4: function () { return t.slide(PY, L(4, '@python', 0) - 200, 660, 280); } }; tr.k3k = { 0: H0, 5: function () { return t.slide(KO, L(5, '@kotlin', 0), 660, 280); } };
    return { s: s, bare: 1, go: play(tr, 7, { 1: function (mv) { if (!mv) return; t.sway('k3cam', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['k3p', 'k3q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } }) };
  };
})();
