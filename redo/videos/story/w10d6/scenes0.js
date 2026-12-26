/* Step 1, the opening, in the studio look: a server tower sends solid words to a page of glass. The fifth word turns to clay on its way and falls. The light of the tower stays green. */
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
  var WHO = { pose: 'phone', top: '#6F87B0', topD: '#57709A', hair: '#5A3A28', cut: 'bob', skin: '#E3B99A', skinD: '#C99C7D', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var G = { x: 648, y: 392, ry: 20, rx: 6 }, V = { x: 1064, y: 372, ry: -34, rx: 5 }, s = t.light(), tr = {}, IN = function (x, y) { return t.on(G, { x: x, y: y, z: -14 }); }, OUT = t.on(V, { x: -96, y: 60, z: -20 }), F = { x: 860, y: 590, z: 190, rx: 30, rz: -9, s: .86 };
    // the words: id, text, width, place on the page, the word of the sentence
    var W = [['a', 'AutoPay', 134, -82, -78, '@autopay'], ['b', 'runs', 96, 48, -78, '@runs'], ['c', 'automatically', 214, -42, -8, '@automatically'], ['d', 'at the end of', 208, -45, 62, '@end']];
    s += t.person('s6p', WHO, { on: 0, off: 6 }, HERE) + t.person('s6q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 6, wait: '@nothing' }, HERE) + t.tag(100, 604, 'Mia', 'customer', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(grp('s6all', t.caustic('s6f', 420, 80) + t.shade('s6h', 300, 60, .14) + W.map(function (q) { return blk('s6' + q[0], q[2], 54, 30, t.KIND.me, txt(0, 0, 27, q[1], '#fff', 650), 15); }).join('') + t.glass('s6g', 366, 292, '', { d: 96, r: 34, e: 9 }) + blk('s6v', 210, 370, 130, PALE, txt(0, -132, 27, 'Your server', NAVY, 700) + disc(0, -40, 50, '#fff', '') + disc(0, -40, 42, '#4FA97C', '') + txt(0, -40, 28, '200', '#fff', 750) + txt(0, 34, 25, 'Success', '#3B7F5C', 700) + '<div class="a" style="left:-66px;top:98px;width:132px;height:12px;border-radius:6px;background:#2B3A63"></div><div class="a" style="left:-66px;top:126px;width:132px;height:12px;border-radius:6px;background:#2B3A63"></div>', 26) + blk('s6e', 150, 54, 30, t.KIND.me, txt(0, 0, 27, '...', '#fff', 700), 15) + blk('s6x', 150, 54, 30, t.KIND.hot, txt(0, 0, 27, '...', '#fff', 700), 15)), { on: 0 }, 's6cam');
    s += t.says(306, 40, ['When does', 'AutoPay run?'], { on: 1, off: 6, wait: '@when' }, { size: 30, tail: 34 });
    s += t.says(306, 157, ['At the end of the month?'], { on: 4, off: 6, wait: '@end' }, { size: 26, kind: 'you', tail: 0 });
    s += t.stamp(590, 72, 'Paid late: $30 fee', { on: 4, off: 6, wait: '@late' }) + t.note(690, 592, 'Half an answer', { on: 3, off: 6, wait: '@middle' });
    s += t.name(84, 96, ['Serving'], ['Your bot stands behind an address,', 'and apps get their answers from it'], { on: 6, wait: '@serving' }, '@address') + t.promise(92, 420, [['How to send it in pieces', '@pieces'], ['How to report a failure', '@report'], ['Who retries', '@who']], 7);
    tr.s6all = { 0: function () { return [[0, { x: 60, z: -120 }]]; }, 1: function () { return [[0, { x: 60, z: -120 }, t.OUT], [1500, {}]]; }, 6: function () { return [[0, {}], [330, {}, t.IO], [1450, { x: 288, y: 148, s: .76 }]]; } };
    tr.s6f = { 0: function () { return [[0, { x: 650, y: 566, z: -240, s: 1.1 }]]; } }; tr.s6h = { 0: function () { return [[0, { x: 1078, y: 590, z: -160 }]]; } }; tr.s6g = { 0: function () { return [[0, G]]; } }; tr.s6v = { 0: function () { return [[0, V]]; }, 5: function () { var a = L(5, '@good', 0), b = L(5, '@two', 0), U = P(V, { z: 70, ry: -24 }); return [[0, V], [a, V, t.IO], [a + 420, U], [b, U, t.IO], [b + 200, P(U, { s: 1.05 }), t.IO], [b + 460, U]]; }, 6: function () { return [[0, P(V, { z: 70, ry: -24 })], [330, P(V, { z: 70, ry: -24 }), t.IO], [1000, V]]; } };
    var way = function (a, to, f) { var m = { x: (OUT.x + to.x) / 2, y: Math.min(OUT.y, to.y) - 70, z: 120, ry: 0, rx: 5 }; return [[0, P(OUT, { s: .001 })], [a, P(OUT, { s: .3 }), t.OUT], [a + 260, m, t.IO], [a + 700, to]]; };
    W.forEach(function (q) { var e = IN(q[3], q[4]); tr['s6' + q[0]] = { 0: function () { return [[0, { o: 0 }]]; }, 2: function () { var a = L(2, q[5], 0); return [[0, { o: 0 }], [a, { o: 0 }]].concat(way(a + 1, e).slice(1)); } }; });
    var M = { x: 850, y: 300, z: 120, ry: 0, rx: 5 }, lost = function () { t.move('s6e', false, [[0, { o: 0 }]]); t.move('s6x', false, [[0, F]]); }, none = function () { t.move('s6e', false, [[0, { o: 0 }]]); t.move('s6x', false, [[0, { o: 0 }]]); };
    return { s: s, bare: 1, go: play(tr, 7, { 0: none,
      1: function (mv) { none(); if (!mv) return; t.sway('s6cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['s6p', 's6q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }, 2: none,
      3: function (mv) { if (!mv) return lost(); var a = L(3, '@nothing', 0), q = P(M, { s: 1.006 }); t.move('s6e', true, [[0, { o: 0 }], [a, { o: 0 }], [a + 1, P(OUT, { s: .3 }), t.OUT], [a + 340, M], [a + 620, M], [a + 621, P(M, { s: .001 })], [a + 640, { o: 0 }]]); t.move('s6x', true, [[0, P(q, { o: 0 })], [a + 360, P(q, { o: 0 })], [a + 600, q], [a + 760, P(q, { y: q.y - 12 }), t.IN], [a + 1320, F, t.OUT], [a + 1440, P(F, { y: F.y - 12 }), t.IN], [a + 1560, F]]); },
      4: lost, 5: lost, 6: lost, 7: lost }) };
  };
})();
