/* Step 1, the opening, in the studio look: five thick blocks stand in a row, and their tops have five heights. A message slides over the first one, hits the edge of the second one, turns to clay and falls. Then five thin plates of one height come. */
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
  var WHO = { pose: 'phone', top: '#8A8F5C', topD: '#707548', hair: '#1F1B1A', cut: 'afro', skin: '#7A5240', skinD: '#664333', pants: '#41506B', pantsD: '#344158' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // the five parts: name, height, width
  var PT = [['Data', 120], ['Router', 206], ['Answers', 92], ['Payments', 172], ['Log', 132]], W = 146, X = function (i) { return -304 + i * 152; }, BASE = 122;
  S[1] = function () {
    var B = { x: 812, y: 404, ry: -20, rx: 9 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, MSG = 'When does AutoPay run?';
    s += t.person('k3p', WHO, { on: 0, off: 6 }, HERE) + t.person('k3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 4, off: 6, wait: '@stops' }, HERE) + t.tag(100, 604, 'Zoe', 'developer', { on: 1, off: 6, wait: '@build' });
    s += t.scene(grp('k3all', t.caustic('k3f', 940, 90) + PT.map(function (q, i) { return blk('k3b' + i, W, q[1], 100, i % 2 ? PALE : t.BLOCK.sky, txt(0, 0, 25, q[0], NAVY, 700), 18); }).join('') + PT.map(function (q, i) { return blk('k3t' + i, W, 44, 100, t.BLOCK.mint, txt(0, 0, 28, q[0], '#17382A', 700), 13); }).join('') + blk('k3m', 168, 62, 40, t.KIND.me, txt(0, 0, 25, 'Message', '#fff', 700), 16) + blk('k3x', 168, 62, 40, t.KIND.hot, txt(0, 0, 25, 'Message', '#fff', 700), 16)), { on: 0 }, 'k3cam');
    s += t.words(420, 88, 44, ['6 weeks'], { on: 3, off: 6, wait: '@six' }) + t.words(420, 140, 28, ['The first message'], { on: 3, off: 6, wait: '@first' }, '#66728C') + t.stamp(740, 84, 'It stops here', { on: 4, off: 6, wait: '@stops' });
    s += t.name(84, 60, ['Walking', 'skeleton'], ['A thin version of all parts', 'that runs from the first day'], { on: 6, wait: '@walking' }, '@thin', 112) + t.promise(92, 446, [['How to build it', '@build'], ['How to keep the data the same', '@same'], ['What code must do', '@code']], 7);
    tr.k3all = { 0: function () { return [[0, { x: 60, z: -120 }]]; }, 1: function () { return [[0, { x: 60, z: -120 }, t.OUT], [1500, {}]]; }, 6: function () { return [[0, {}], [330, {}, t.IO], [1450, { x: 240, y: 50, s: .76 }]]; } };
    tr.k3f = { 0: function () { return [[0, { x: 826, y: 574, z: -240, s: 1.1 }]]; } };
    PT.forEach(function (q, i) { var e = on(X(i), BASE - q[1] / 2), f = P(e, { y: e.y - 300, z: 120 }), n = i ? 2 : 1; tr['k3b' + i] = { 0: function () { return [[0, { o: 0 }]]; } };
      if (i === 0) tr.k3b0[1] = function () { return t.drop(e, 700, 700, 280); }; else tr['k3b' + i][2] = function () { return t.drop(e, L(2, '@second', 0) - 300 + (i - 1) * 520, 640, 260); };
      tr['k3b' + i][3] = function () { var a = L(3, '@connect', 0) + i * 70; return [[0, e], [a, e, t.IO], [a + 200, on(X(i), BASE - q[1] / 2 - 10, 20), t.IO], [a + 440, e]]; };
      tr['k3b' + i][5] = function () { var a = L(5, '@behind', 0) + i * 260; return i ? [[0, e], [a, e, t.IO], [a + 220, P(e, { y: e.y - 26, rz: i % 2 ? 3 : -3 }), t.IO], [a + 520, e]] : [[0, e]]; };
      tr['k3b' + i][6] = function () { var a = 200 + i * 60, d = P(e, { y: e.y + 60, s: .001 }); return [[0, e], [a, e, t.IN], [a + 460, d], [a + 480, { o: 0 }]]; };
      tr['k3t' + i] = { 0: function () { return [[0, { o: 0 }]]; }, 6: function () { return t.drop(on(X(i), BASE - 22), L(6, '@thin', 0) - 200 + i * 130, 560, 200); } }; });
    var TOP = BASE - 120 - 31, M0 = on(-520, TOP, 20), M1 = on(X(0) - 6, TOP, 20), F = { x: 560, y: 590, z: 190, rx: 28, rz: -12, s: .84 }, T0 = on(-440, BASE - 44 - 31, 10), T1 = on(X(4) + 6, BASE - 44 - 31, 10);
    var none = function () { t.move('k3m', false, [[0, { o: 0 }]]); t.move('k3x', false, [[0, { o: 0 }]]); }, low = function () { t.move('k3m', false, [[0, { o: 0 }]]); t.move('k3x', false, [[0, F]]); }, end = function () { t.move('k3x', false, [[0, { o: 0 }]]); t.move('k3m', false, [[0, T1]]); };
    return { s: s, bare: 1, go: play(tr, 7, { 0: none, 2: none,
      1: function (mv) { none(); if (!mv) return; t.sway('k3cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['k3p', 'k3q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      3: function (mv) { t.move('k3x', false, [[0, { o: 0 }]]); if (!mv) return t.move('k3m', false, [[0, M1]]); var a = L(3, '@send', 0); t.move('k3m', true, [[0, P(M0, { o: 0 })], [a, P(M0, { o: 0 })], [a + 80, M0, t.IO], [a + 1000, M1]]); },
      4: function (mv) { if (!mv) return low(); var a = L(4, '@stops', 0), H = on(X(0) + 14, TOP, 20), q = P(H, { s: 1.006 }); t.move('k3m', true, [[0, M1], [a, M1, t.IN], [a + 160, H, t.OUT], [a + 300, on(X(0) - 14, TOP, 20)], [a + 420, H], [a + 690, H], [a + 691, P(H, { s: .001 })], [a + 710, { o: 0 }]]); t.move('k3x', true, [[0, P(q, { o: 0 })], [a + 420, P(q, { o: 0 })], [a + 670, q, t.IO], [a + 1000, on(X(0) - 120, TOP - 10, 60, { rz: -8 }), t.IN], [a + 1560, F, t.OUT], [a + 1680, P(F, { y: F.y - 12 }), t.IN], [a + 1800, F]]); },
      5: low, 6: function (mv) { if (!mv) return end(); var a = L(6, '@runs', 0) - 300; t.move('k3x', true, [[0, F], [300, F, t.IN], [760, P(F, { y: F.y + 50, s: .001 })], [780, { o: 0 }]]); t.move('k3m', true, [[0, P(T0, { o: 0 })], [a, P(T0, { o: 0 })], [a + 80, T0, t.IO], [a + 1900, T1]]); }, 7: end }) };
  };
})();
