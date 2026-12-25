/* Step 1, the opening, in the studio look: a thick board with four holes. Each practice message is a solid piece that fits its hole. A new message with the same meaning is longer: it hits the edge, turns to clay and falls. */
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
  var WHO = { pose: 'phone', top: '#7F9158', topD: '#677843', hair: '#4A3325', beard: 1, skin: '#A97C5F', skinD: '#946A50', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // a hole in the board: a dark edge above and a light edge below, a little larger than its piece
  var hole = function (x, y, W, H) { return '<div class="a" style="left:' + (x - W / 2 - 5) + 'px;top:' + (y - H / 2 - 5) + 'px;width:' + (W + 10) + 'px;height:' + (H + 10) + 'px;border-radius:19px;background:linear-gradient(180deg,#8FA9D3 0%,#B4C8E8 46%,#C4D5F0 100%);box-shadow:inset 0 5px 9px rgba(38,62,112,.42),0 1.5px 0 rgba(255,255,255,.9)"></div>'; };
  S[1] = function () {
    var B = { x: 838, y: 372, ry: -24, rx: 9 }, s = t.light(), tr = {}, on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, H = 56;
    // a practice message, its label, its width, its hole
    var M = [['ma', 'Turn off autopay for gas', 'autopay', 324, 34, -126], ['mb', 'Why is there a penalty?', 'late_fee', 316, 30, -42], ['mc', 'Did my payment post?', 'payment_status', 288, 16, 42], ['md', 'Cancel my rent payment', 'cancel_payment', 318, 31, 126]];
    var F = { x: 836, y: 564, z: 190, rx: 26, rz: -6, s: .8 }, NEW = 'Do not pay internet on its own', NW = 400;
    s += t.person('f5p', WHO, { on: 3, off: 7, wait: '@customer' }, HERE) + t.person('f5q', Object.assign({}, WHO, { mood: 'sad' }), { on: 5, off: 7, wait: '@money' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 3, off: 7, wait: '@customer' });
    s += t.scene(grp('f5all', t.caustic('f5f', 760, 90) + blk('f5b', 676, 372, 76, PALE, M.map(function (q) { return hole(q[4] + 110 - 6, q[5], q[3], H) + txt(-184, q[5], 30, q[2], '#33456E', 650); }).join(''), 34) + M.map(function (q) { return blk('f5' + q[0], q[3], H, 24, t.KIND.me, txt(0, 0, 25, q[1], '#fff', 650), 16); }).join('') + blk('f5n', NW, H, 24, t.KIND.me, txt(0, 0, 25, NEW, '#fff', 650), 16) + blk('f5x', NW, H, 24, t.KIND.hot, txt(0, 0, 25, NEW, '#fff', 650), 16)), { on: 0 }, 'f5cam');
    s += t.note(300, 296, 'Practice messages', { on: 1, off: 3, wait: '@sort' });
    s += '' + t.says(306, 40, ['Do not pay my internet', 'bill on its own.'], { on: 3, off: 7, wait: '@do' }, { size: 30, tail: 34 });
    s += t.log(150, 356, 'training error: 0.000', { on: 2, off: 3, wait: '@error' }) + t.stamp(760, 76, 'Wrong team', { on: 5, off: 7, wait: '@wrong' });
    s += t.name(84, 96, ['Fine-tuning'], ['You train a ready model again,', 'with your own examples'], { on: 7, wait: '@fine' }, '@train', 112) + t.promise(92, 420, [['How to train on a laptop', '@laptop'], ['When to stop', '@stop'], ['How to test the result', '@test']], 8);
    tr.f5all = { 0: function () { return [[0, { x: 60, z: -120 }]]; }, 1: function () { return [[0, { x: 60, z: -120 }, t.OUT], [1500, {}]]; }, 7: function () { return [[0, {}], [330, {}, t.IO], [1450, { x: 276, y: 150, s: .77 }]]; } };
    tr.f5f = { 0: function () { return [[0, { x: 850, y: 628, z: -240, s: 1.1 }]]; } }; tr.f5b = { 0: function () { return [[0, B]]; } };
    M.forEach(function (q, i) { var IN = on(q[4] + 104, q[5], 8), W = on(q[4] + 104, q[5], 190, {}); tr['f5' + q[0]] = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { var a = 700 + i * 460, st = P(W, { x: W.x - 330, y: W.y - 40, z: W.z + 60, ry: 0, rx: 0 }); return [[0, P(st, { o: 0 })], [a, P(st, { o: 0 }), t.OUT], [a + 520, W, t.IN], [a + 800, IN]]; }, 2: function () { var a = L(2, '@right', 0) + i * 130; return [[0, IN], [a, IN, t.IO], [a + 180, on(q[4] + 104, q[5], 30), t.IO], [a + 420, IN]]; } }; });
    // the new message comes to the place of "autopay", but the hole is full of the old words and too small
    var HIT = on(118, -126, 44), ST = P(HIT, { x: HIT.x - 300, y: HIT.y + 60, z: 240, ry: 0, rx: 0 }), none = function () { t.move('f5n', false, [[0, { o: 0 }]]); t.move('f5x', false, [[0, { o: 0 }]]); }, low = function () { t.move('f5n', false, [[0, { o: 0 }]]); t.move('f5x', false, [[0, F]]); };
    // the pieces of the practice leave the board, so the holes are free
    M.forEach(function (q, i) { var IN = on(q[4] + 104, q[5], 8), U = on(q[4] + 104, q[5], 150), G = P(U, { x: U.x + 420, y: U.y - 60 }); tr['f5' + q[0]][3] = function () { var a = 80 + i * 110; return [[0, IN], [a, IN, t.OUT], [a + 260, U, t.IN], [a + 700, G], [a + 720, P(G, { s: .001 })], [a + 740, { o: 0 }]]; }; });
    return { s: s, bare: 1, go: play(tr, 8, { 0: none, 1: function (mv) { none(); if (mv) t.sway('f5cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); }, 2: none,
      3: function (mv) { if (!mv) { t.move('f5n', false, [[0, ST]]); t.move('f5x', false, [[0, { o: 0 }]]); return; } var a = L(3, '@internet', 0); t.move('f5x', false, [[0, { o: 0 }]]); t.move('f5n', true, [[0, P(ST, { o: 0, s: .5 })], [a, P(ST, { o: 0, s: .5 }), t.OUT], [a + 520, ST]]); },
      4: function (mv) { if (!mv) return low(); var a = L(4, '@words', 0) - 500, b = Math.max(a + 700, L(4, '@wrong', 0) - 200), q = P(HIT, { s: 1.006 }); a = Math.max(0, a); t.move('f5n', true, [[0, ST], [a, ST, t.IN], [a + 480, HIT, t.OUT], [a + 580, P(HIT, { z: HIT.z + 46 }), t.IN], [a + 700, HIT], [b + 270, HIT], [b + 271, P(HIT, { s: .001 })], [b + 290, { o: 0 }]]); t.move('f5x', true, [[0, P(q, { o: 0 })], [b, P(q, { o: 0 })], [b + 250, q, t.IO], [b + 480, P(q, { z: q.z + 90, rz: -5 }), t.IN], [b + 1060, F, t.OUT], [b + 1180, P(F, { y: F.y - 12 }), t.IN], [b + 1300, F]]); },
      5: low, 6: low, 7: low, 8: low }) };
  };
})();
