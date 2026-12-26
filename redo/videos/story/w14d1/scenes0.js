/* Step 1, the opening, in the studio look: three rounds stand in a row. The AI assistant slides to the first one, and its plate says yes. At the second one it hits a no, turns to clay and falls. At the end each round has a clear plate. */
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
  var WHO = { pose: 'phone', top: '#8A8F5C', topD: '#707548', hair: '#1F1B1A', cut: 'afro', skin: '#7A5240', skinD: '#664333', pants: '#41506B', pantsD: '#344158' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var B = { x: 818, y: 380, ry: -18, rx: 8 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, H0 = function () { return [[0, { o: 0 }]]; }, N = ['Task at home', 'Live coding', 'Design'];
    s += t.person('k3p', WHO, { on: 0, off: 6 }, HERE) + t.person('k3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 4, off: 6, wait: '@stops' }, HERE) + t.tag(100, 604, 'Zoe', 'wants a job', { on: 1, off: 6, wait: '@job' });
    s += t.scene(grp('k3all', t.caustic('k3f', 900, 90) + N.map(function (q, i) { return blk('k3g' + i, 220, 150, 80, PALE, txt(0, 0, 29, q, '#17233F', 700), 22); }).join('')
      + blk('k3y', 150, 56, 50, t.BLOCK.mint, txt(0, 0, 28, 'AI: yes', '#17382A', 700), 15) + [0, 1].map(function (i) { return blk('k3u' + i, 150, 56, 50, t.WHITE || PALE, txt(0, 0, 28, 'AI: ?', '#5C6880', 700), 15); }).join('') + blk('k3n', 150, 56, 50, t.KIND.hot, txt(0, 0, 28, 'AI: no', '#fff', 700), 15) + blk('k3n2', 150, 56, 50, t.BLOCK.mint, txt(0, 0, 28, 'AI: no', '#17382A', 700), 15) + blk('k3k', 150, 56, 50, t.BLOCK.mint, txt(0, 0, 28, 'AI: ask', '#17382A', 700), 15)
      + blk('k3m', 220, 72, 54, t.KIND.me, txt(0, 0, 29, 'AI assistant', '#fff', 700), 18) + blk('k3x', 220, 72, 54, t.KIND.hot, txt(0, 0, 29, 'AI assistant', '#fff', 700), 18)), { on: 0 }, 'k3cam');
    s += t.stamp(700, 74, 'Not in this round', { on: 4, off: 6, wait: '@not' }) + t.words(430, 78, 30, ['One week later'], { on: 3, off: 4, wait: '@week' }, '#66728C');
    s += t.name(84, 60, ['Interview', 'loop'], ['All rounds for one job,', 'each with its own rule'], { on: 6, wait: '@interview' }, '@full', 112) + t.promise(92, 446, [['How to map the loop', '@map'], ['How to find the open rules', '@open'], ['What to ask', '@ask']], 7);
    var X = [-246, 0, 246], G = function (i) { return on(X[i], 10, 0); }, R = function (i) { return on(X[i], -98, 0); }, M = function (x) { return on(x, 142, 90); }, F = on(-60, 176, 130, { rz: -7 });
    tr.k3all = { 0: function () { return [[0, { x: 40, z: -120 }]]; }, 1: function () { return [[0, { x: 40, z: -120 }, t.OUT], [1500, {}]]; }, 6: function () { return [[0, {}], [300, {}, t.IO], [1400, { x: 176, y: 56, s: .84 }]]; } };
    tr.k3f = { 0: function () { return [[0, { x: 826, y: 560, z: -200, s: 1.1 }]]; } };
    [0, 1, 2].forEach(function (i) { tr['k3g' + i] = { 0: H0, 1: function () { return t.drop(G(i), (i ? L(1, '@job', 0) : 300) + i * 240, 700, 260); } }; });
    tr.k3y = { 0: H0, 2: function () { return t.drop(R(0), L(2, '@may', 0), 600, 200); } };
    [0, 1].forEach(function (j) { tr['k3u' + j] = { 0: H0, 3: function () { return t.drop(R(j + 1), 200 + j * 200, 600, 200); } }; }); tr.k3u0[4] = function () { return gone(R(1), L(4, '@not', 0)); }; tr.k3u1[6] = function () { return gone(R(2), 1300); };
    tr.k3n = { 0: H0, 4: function () { return come(R(1), L(4, '@not', 0)); }, 6: function () { return gone(R(1), 1100); } }; tr.k3n2 = { 0: H0, 6: function () { return come(R(1), 1100); } }; tr.k3k = { 0: H0, 6: function () { return come(R(2), 1300); } };
    tr.k3m = { 0: H0, 2: function () { var a = L(2, '@assistant', 0), p = M(-420); return [[0, P(p, { o: 0 })], [a, P(p, { o: 0 })], [a + 80, p, t.IO], [a + 800, M(X[0])]]; }, 3: function () { var a = L(3, '@same', 0) - 500; return [[0, M(X[0])], [a, M(X[0]), t.IO], [a + 900, M(X[1])]]; }, 4: function () { return gone(M(X[1]), L(4, '@not', 0)); } };
    tr.k3x = { 0: H0, 4: function () { var a = L(4, '@not', 0), p = M(X[1]); return [[0, P(p, { o: 0 })], [a - 1, P(p, { o: 0 })], [a, P(p, { rz: 3 }), t.OUT], [a + 160, P(p, { rz: -3 })], [a + 320, p, t.IN], [a + 820, F]]; }, 6: function () { return gone(F, 420); } };
    return { s: s, bare: 1, go: play(tr, 7, { 1: function (mv) { if (!mv) return; t.sway('k3cam', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['k3p', 'k3q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } }) };
  };
})();
