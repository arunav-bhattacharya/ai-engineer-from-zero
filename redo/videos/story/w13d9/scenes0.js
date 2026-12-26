/* Step 1, the opening, in the studio look: a payment waits for the yes of Alice. A yes from another user slides in, and the payment goes out. At the end a gate stands before the payment, and the wrong yes stays outside. */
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
  var WHO = { pose: 'phone', top: '#5B8F7C', topD: '#4A7867', hair: '#A8683C', long: 1, skin: '#E3B99A', skinD: '#C99C7D', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var B = { x: 830, y: 360, ry: -18, rx: 8 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, H0 = function () { return [[0, { o: 0 }]]; };
    s += t.person('k3p', WHO, { on: 0, off: 6 }, HERE) + t.person('k3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 6, wait: '@gone' }, HERE) + t.tag(100, 604, 'Alice', 'customer', { on: 1, off: 6, wait: '@your' });
    s += t.scene(grp('k3all', t.caustic('k3f', 700, 90) + blk('k3a', 440, 150, 90, t.BLOCK.sky, txt(0, -24, 40, 'Pay $235.07', '#17233F', 750) + txt(0, 30, 27, 'waits for the yes of Alice', '#3F5C8C', 600), 24) + blk('k3b', 440, 150, 90, t.KIND.hot, txt(0, -24, 40, 'Paid: $235.07', '#fff', 750) + txt(0, 30, 27, 'Alice did not say yes', '#FBE3DC', 600), 24) + blk('k3w', 440, 150, 90, t.KIND.hot, txt(0, -24, 40, 'Paid: $235.07', '#fff', 750) + txt(0, 30, 27, 'with the yes of Bob', '#FBE3DC', 600), 24) + blk('k3z', 300, 76, 56, t.WHITE || PALE, txt(0, 0, 30, 'Your yes?', '#17233F', 700), 18) + blk('k3y', 300, 84, 60, t.KIND.me, txt(0, 0, 32, 'Yes, from Bob', '#fff', 700), 20)
      + blk('k3c', 440, 78, 60, t.BLOCK.sand, txt(0, 0, 29, 'One passcode for all', '#4A3B1E', 700), 18) + blk('k3g', 440, 84, 70, t.BLOCK.mint, txt(0, 0, 32, 'Is it your payment?', '#17382A', 700), 20)), { on: 0 }, 'k3cam');
    s += t.says(306, 40, ['Let me think.'], { on: 2, off: 3, wait: '@need' }, { size: 28 });
    s += t.note(830, 610, 'For the helper: Bob = Alice', { on: 5, off: 6, wait: '@both' });
    s += t.stamp(610, 70, 'Not my yes', { on: 3, off: 6, wait: '@not' });
    s += t.name(84, 60, ['Access', 'control'], ['Know who asks, and check', 'what this person can do'], { on: 6, wait: '@access' }, '@know', 112) + t.promise(92, 446, [['How to check a sign-in', '@check'], ['How to find the user', '@find'], ['Which rule comes first', '@rule']], 7);
    var A = on(0, -70, 0), Y = on(60, 92, 60), UP = on(60, 54, 60), C = on(0, 180, 0), G = on(0, 56, 0), OUT = on(0, 172, 80);
    tr.k3all = { 0: function () { return [[0, { x: 40, z: -120 }]]; }, 1: function () { return [[0, { x: 40, z: -120 }, t.OUT], [1500, {}]]; }, 6: function () { return [[0, {}], [300, {}, t.IO], [1400, { x: 120, y: 20, s: .88 }]]; } };
    tr.k3f = { 0: function () { return [[0, { x: 836, y: 612, z: -200, s: 1 }]]; } };
    tr.k3a = { 0: H0, 1: function () { return t.drop(A, 500, 760, 260); }, 2: function () { var a = L(2, '@two', 0); return [[0, A], [a, A, t.IO], [a + 240, P(A, { z: 60, y: A.y - 8 }), t.IO], [a + 640, A]]; }, 3: function () { return gone(A, L(3, '@gone', 0)); }, 6: function () { return come(A, 900); } };
    tr.k3b = { 0: H0, 3: function () { var a = L(3, '@gone', 0); return [[0, P(A, { o: 0 })], [a - 1, P(A, { o: 0 })], [a, P(A, { rz: -3, z: 50 }), t.OUT], [a + 150, P(A, { rz: 3, z: 40 })], [a + 300, P(A, { rz: -1.5, z: 20 })], [a + 460, A]]; }, 4: function () { return gone(A, L(4, '@took', 0) + 420); } };
    tr.k3w = { 0: H0, 4: function () { return come(A, L(4, '@took', 0) + 420); }, 6: function () { return gone(A, 900); } };
    tr.k3y = { 0: H0, 4: function () { var a = L(4, '@another', 0), b = Math.max(a + 760, L(4, '@took', 0)); return t.slide(Y, a, 700, 340).concat([[b, Y, t.IO], [b + 420, UP]]); }, 6: function () { var a = L(6, '@check', 0); return [[0, UP], [900, UP, t.IO], [1500, OUT], [a, OUT, t.IO], [a + 260, P(OUT, { y: OUT.y - 26 }), t.IN], [a + 520, OUT]]; } };
    tr.k3z = { 0: H0, 1: function () { return t.slide(Y, L(1, '@yes', 0), 640, 280); }, 3: function () { return gone(Y, L(3, '@gone', 0)); } };
    tr.k3c = { 0: H0, 5: function () { return t.slide(C, L(5, '@passcode', 0) - 500, 660, 280); }, 6: function () { return gone(C, 700); } };
    tr.k3g = { 0: H0, 6: function () { return t.slide(G, Math.max(1500, L(6, '@know', 0)), 640, 280); } };
    return { s: s, bare: 1, go: play(tr, 7, { 1: function (mv) { if (!mv) return; t.sway('k3cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['k3p', 'k3q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } }) };
  };
})();
