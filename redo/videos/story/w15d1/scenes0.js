/* Step 1, the opening, in the studio look: the letter of the helper is a glass box with three amounts. The late fee is false, and it turns to clay together with the total. More letters come, and nobody knows how many of them are wrong. Then the box holds the run contract.
   The amounts are a real answer of the helper: case C-01, seed 1 and 3; the right total is 94.25 dollars. */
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
  var WHO = { pose: 'phone', top: '#8E78A8', topD: '#745F8E', hair: '#8A4B2E', long: 1, skin: '#E3B99A', skinD: '#C99C7D', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var line = function (n, a, c) { return '<div style="position:absolute;left:-172px;top:-20px;width:344px;height:40px;line-height:40px;white-space:nowrap;display:flex;justify-content:space-between;font-weight:700;font-size:28px;color:' + c + '"><span>' + n + '</span><span>' + a + '</span></div>'; };
  S[1] = function () {
    var B = { x: 830, y: 350, ry: -18, rx: 8 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, H0 = function () { return [[0, { o: 0 }]]; };
    s += t.person('k3p', WHO, { on: 0, off: 5 }, HERE) + t.person('k3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 5, wait: '@late' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 5, wait: '@ask' });
    s += t.scene(grp('k3all', t.caustic('k3f', 660, 90) + blk('k3a', 400, 62, 46, t.BLOCK.sky, line('Payment', '$69.25', '#17233F'), 15) + blk('k3b', 400, 62, 46, t.BLOCK.sky, line('Return fee', '$25.00', '#17233F'), 15) + blk('k3c', 400, 62, 46, t.BLOCK.sky, line('Late fee', '$30.00', '#17233F'), 15) + blk('k3d', 400, 62, 46, t.KIND.hot, line('Late fee', '$30.00', '#fff'), 15) + blk('k3t', 420, 70, 50, t.KIND.me, line('Total', '$124.25', '#fff'), 17) + blk('k3u', 420, 70, 50, t.KIND.hot, line('Total', '$124.25', '#fff'), 17)
      + ['What done means', 'What is not allowed', 'When to stop'].map(function (q, i) { return blk('k3r' + i, 400, 76, 50, t.BLOCK.mint, txt(0, 0, 29, q, '#17382A', 700), 17); }).join('')
      + t.glass('k3g', 490, 440, txt(0, -176, 28, 'Letter of the helper', '#17233F', 700), { d: 96, r: 34, e: 9 }) + t.glass('k3h', 490, 440, txt(0, -160, 30, 'Run contract', '#17233F', 700), { d: 96, r: 34, e: 9 }) + [0, 1, 2, 3].map(function (i) { return blk('k3l' + i, 170, 92, 40, PALE, txt(0, -14, 25, 'Letter', '#17233F', 700) + txt(0, 20, 27, '?', '#8E4636', 750), 16); }).join('')), { on: 0 }, 'k3cam');
    s += t.says(306, 40, ['My payment came back.', 'What do I do now?'], { on: 1, off: 2, wait: '@back' }, { size: 30, tail: 34 });
    s += t.stamp(1000, 66, 'Not late', { on: 3, off: 5, wait: '@not' }) + t.words(470, 58, 34, ['No error'], { on: 4, off: 5, wait: '@no' }, '#66728C') + t.words(96, 210, 64, ['How often?'], { on: 5, off: 6, wait: '@how' }) + t.words(98, 290, 30, ['Nobody knows'], { on: 5, off: 6, wait: '@developers' }, '#66728C');
    s += t.name(84, 60, ['Run', 'contract'], ['A list that says', 'what done means'], { on: 6, wait: '@run' }, '@list', 112) + t.promise(92, 446, [['How to write it', '@write'], ['How to count', '@count'], ['What our helper did', '@did']], 7);
    var G = on(0, 0, 0), R = [on(0, -108, -8), on(0, -34, -8), on(0, 40, -8)], T = on(0, 142, 6), Q = [on(0, -68, -8), on(0, 26, -8), on(0, 120, -8)], LP = [on(-360, 90, 60), on(-330, 215, 90), on(360, -110, -60), on(366, 40, -40)];
    tr.k3all = { 0: function () { return [[0, { x: 40, z: -120 }]]; }, 1: function () { return [[0, { x: 40, z: -120 }, t.OUT], [1500, {}]]; }, 5: function () { return [[0, {}], [200, {}, t.IO], [1300, { x: 50, s: .8 }]]; }, 6: function () { return [[0, { x: 50, s: .8 }], [260, { x: 50, s: .8 }, t.IO], [1300, { x: 120, y: 20, s: .86 }]]; } };
    tr.k3f = { 0: function () { return [[0, { x: 836, y: 612, z: -200, s: 1 }]]; } };
    tr.k3g = { 0: H0, 2: function () { return t.drop(G, 200, 640, 260); }, 6: function () { return gone(G, 700); } };
    [['k3a', 0, '@friendly'], ['k3b', 1, '@please'], ['k3c', 2, '@approve']].forEach(function (q) { tr[q[0]] = { 0: H0, 2: function () { return t.slide(R[q[1]], L(2, q[2], 0), 600, 260); } }; });
    tr.k3a[6] = function () { return gone(R[0], 640); }; tr.k3b[6] = function () { return gone(R[1], 660); }; tr.k3c[3] = function () { return gone(R[2], L(3, '@late', 0)); };
    tr.k3d = { 0: H0, 3: function () { var a = L(3, '@late', 0), p = R[2]; return [[0, P(p, { o: 0 })], [a - 1, P(p, { o: 0 })], [a, P(p, { rz: -3, z: 40 }), t.OUT], [a + 140, P(p, { rz: 3, z: 30 })], [a + 280, P(p, { rz: -1.5, z: 20 })], [a + 440, p]]; }, 6: function () { return gone(R[2], 680); } };
    tr.k3t = { 0: H0, 2: function () { return t.drop(T, L(2, '@one', 0), 620, 200); }, 3: function () { return gone(T, L(3, '@late', 0) + 500); } }; tr.k3u = { 0: H0, 3: function () { return come(T, L(3, '@late', 0) + 500); }, 6: function () { return gone(T, 690); } };
    LP.forEach(function (p, i) { tr['k3l' + i] = { 0: H0, 5: function () { return t.slide(p, L(5, '@often', 0) + i * 260, 640, i < 2 ? -260 : 260); }, 6: function () { return gone(p, 300 + i * 80); } }; });
    tr.k3h = { 0: H0, 6: function () { return come(G, 700); } }; Q.forEach(function (p, i) { tr['k3r' + i] = { 0: H0, 6: function () { return t.slide(p, Math.max(1000, L(6, '@list', 0)) + i * 420, 620, 260); } }; });
    return { s: s, bare: 1, go: play(tr, 7, { 1: function (mv) { if (!mv) return; t.sway('k3cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['k3p', 'k3q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } }) };
  };
})();
