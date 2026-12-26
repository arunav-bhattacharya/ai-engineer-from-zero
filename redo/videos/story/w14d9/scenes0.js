/* Step 1, the opening, in the studio look: five plates, one for each part of a design. Boxes fall only on the plate Flow. The time ends, and the plates Tests and Cost turn to clay with a question mark. At the end each plate has a number. */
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
  var line = function (n, a, c) { return '<div style="position:absolute;left:-206px;top:-20px;width:412px;height:40px;line-height:40px;white-space:nowrap;display:flex;justify-content:space-between;font-weight:700;font-size:29px;color:' + c + '"><span>' + n + '</span><span>' + a + '</span></div>'; };
  S[1] = function () {
    var B = { x: 812, y: 370, ry: -18, rx: 8 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, H0 = function () { return [[0, { o: 0 }]]; }, N = ['Assumptions', 'Flow', 'Tests', 'Failures', 'Cost'], V = ['60 a day', '4 steps', '20 old bugs', 'post nothing', '$0.03 each'];
    s += t.person('k3p', WHO, { on: 0, off: 6 }, HERE) + t.person('k3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 4, off: 6, wait: '@test' }, HERE) + t.tag(92, 604, 'Zoe', 'in an interview', { on: 1, off: 6, wait: '@interview' });
    s += t.scene(grp('k3all', t.caustic('k3f', 700, 90) + N.map(function (q, i) { return blk('k3r' + i, 470, 72, 60, PALE, line(q, '', '#3E4C68'), 17) + (i === 2 || i === 4 ? blk('k3x' + i, 470, 72, 60, t.KIND.hot, line(q, '?', '#fff'), 17) : '') + blk('k3m' + i, 470, 72, 60, t.BLOCK.mint, line(q, V[i], '#17382A'), 17); }).join('')
      + [0, 1, 2, 3, 4, 5].map(function (i) { return blk('k3b' + i, 92, 46, 44, t.KIND.me, txt(0, 0, 24, i % 2 ? '→' : 'Box', '#fff', 700), 12); }).join('')), { on: 0 }, 'k3cam');
    s += t.words(440, 40, 44, ['20 minutes'], { on: 1, off: 3, wait: '@twenty' }) + t.words(440, 40, 44, ['0 minutes'], { on: 3, off: 6, wait: '@time' }, '#A24B3A');
    s += t.name(84, 60, ['Five-part', 'design'], ['The same five parts,', 'and none of them empty'], { on: 6, wait: '@five' }, '@same', 112) + t.promise(92, 446, [['The five parts', '@parts'], ['How a script gives points', '@script'], ['How to talk about it', '@talk']], 7);
    var R = function (i) { return on(0, -150 + i * 84, 0); }, BX = [on(20, -66, 60), on(118, -66, 60), on(216, -66, 60), on(314, -66, 60), on(118, -122, 74), on(216, -122, 74)];
    tr.k3all = { 0: function () { return [[0, { x: 40, z: -120 }]]; }, 1: function () { return [[0, { x: 40, z: -120 }, t.OUT], [1500, {}]]; }, 6: function () { return [[0, {}], [300, {}, t.IO], [1400, { x: 130, y: 20, s: .86 }]]; } };
    tr.k3f = { 0: function () { return [[0, { x: 820, y: 618, z: -200, s: 1.05 }]]; } };
    N.forEach(function (q, i) { tr['k3r' + i] = { 0: H0, 1: function () { return t.drop(R(i), 300 + i * 260, 660, 240); }, 6: function () { return gone(R(i), 1000 + i * 180); } }; tr['k3m' + i] = { 0: H0, 6: function () { return come(R(i), 1000 + i * 180); } }; });
    [2, 4].forEach(function (i) { var w = i === 2 ? '@test' : '@cost'; tr['k3r' + i][4] = function () { return gone(R(i), L(4, w, 0)); }; delete tr['k3r' + i][6]; tr['k3x' + i] = { 0: H0, 4: function () { var a = L(4, w, 0), p = R(i); return [[0, P(p, { o: 0 })], [a - 1, P(p, { o: 0 })], [a, P(p, { rz: -3, z: 40 }), t.OUT], [a + 150, P(p, { rz: 3, z: 30 })], [a + 300, P(p, { rz: -1.5, z: 20 })], [a + 460, p]]; }, 6: function () { return gone(R(i), 1000 + i * 180); } }; });
    BX.forEach(function (p, i) { tr['k3b' + i] = { 0: H0, 2: function () { return t.drop(p, L(2, '@draw', 0) + i * 420, 560, 240); }, 6: function () { return gone(p, 300 + i * 60); } }; });
    return { s: s, bare: 1, go: play(tr, 7, { 1: function (mv) { if (!mv) return; t.sway('k3cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['k3p', 'k3q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } }) };
  };
})();
