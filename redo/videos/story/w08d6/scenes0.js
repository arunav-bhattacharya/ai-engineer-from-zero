/* Step 1, the opening, in the studio look: a chat is a thick board, and the promise lies on it as a solid note. A new chat starts: the board tips, the notes slide off, the promise turns to clay and falls. The new board is empty. */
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
  var WHO = { pose: 'phone', top: '#8E78A8', topD: '#745F8E', hair: '#8A4B2E', long: 1, skin: '#E3B99A', skinD: '#C99C7D', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // a place on a board that is also turned in its own plane
  var onz = function (B, q) { var r = (B.rz || 0) * Math.PI / 180, x = q.x || 0, y = q.y || 0; return P(t.on(B, { x: x * Math.cos(r) - y * Math.sin(r), y: x * Math.sin(r) + y * Math.cos(r), z: q.z }), { rz: (B.rz || 0) + (q.rz || 0) }); };
  S[1] = function () {
    var B = { x: 850, y: 424, ry: -26, rx: 10, rz: 0 }, T = P(B, { x: 876, y: 396, rz: 34 }), s = t.light(), tr = {}, N = { x: 0, y: -48, z: 32 }, M1 = { x: -92, y: 62, z: 26 }, M2 = { x: 84, y: 62, z: 26 }, F = { x: 988, y: 560, z: 190, rx: 26, rz: 8, s: .8 };
    s += t.person('m6p', WHO, { on: 0, off: 6 }, HERE) + t.person('m6q', Object.assign({}, WHO, { mood: 'sad' }), { on: 4, off: 6, wait: '@fee' }, HERE) + t.tag(100, 604, 'Alice', 'customer', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(grp('m6all', t.caustic('m6f', 700, 90) + blk('m6b', 440, 300, 60, PALE, '', 30) + blk('m6n', 340, 104, 34, t.KIND.me, txt(0, 0, 30, 'Not before the 1st', '#fff', 700), 20) + blk('m6x', 340, 104, 34, t.KIND.hot, txt(0, 0, 30, 'Not before the 1st', '#fff', 700), 20) + blk('m6m1', 150, 66, 28, WHITE, txt(0, 0, 25, 'Hello!', NAVY, 600), 18) + blk('m6m2', 160, 66, 28, WHITE, txt(0, 0, 25, 'Thanks.', NAVY, 600), 18) + blk('m6d', 300, 104, 34, WHITE, txt(0, 0, 32, 'Paid today', NAVY, 700), 20)), { on: 0 }, 'm6cam');
    s += t.says(306, 40, ['Never take money', 'before the 1st.'], { on: 1, off: 3, wait: '@never' }, { size: 30, tail: 34 }) + t.says(306, 40, ['Please pay my', 'electric bill.'], { on: 3, off: 6, wait: '@please' }, { size: 30, tail: 34 });
    s += t.sheet(354, 172, 370, 104, 'Bill assistant', { on: 2, off: 3, wait: '@says' }) + t.words(385, 228, 32, ['I will remember that.'], { on: 2, off: 3, wait: '@remember' });
    s += t.stamp(640, 56, 'Payment bounced: $25 fee', { on: 4, off: 6, wait: '@bounces' }) + t.note(850, 616, 'Chat of last week', { on: 2, off: 3, wait: '@model' }) + t.note(770, 616, 'New chat', { on: 3, off: 6, wait: '@new' });
    s += t.name(84, 96, ['Memory'], ['Notes that your app saves', 'and sends to the model again'], { on: 6, wait: '@memory' }, '@notes') + t.promise(92, 420, [['What to save', '@save'], ['What to keep out', '@keep'], ['How to stop a false note', '@false']], 7);
    tr.m6all = { 0: function () { return [[0, { x: 60, z: -120 }]]; }, 1: function () { return [[0, { x: 60, z: -120 }, t.OUT], [1500, {}]]; }, 6: function () { return [[0, {}], [330, {}, t.IO], [1450, { x: 318, y: 176, s: .74 }]]; } };
    tr.m6f = { 0: function () { return [[0, { x: 900, y: 616, z: -240, s: 1.1 }]]; } };
    tr.m6b = { 0: function () { return [[0, B]]; }, 3: function () { var a = L(3, '@opens', 0); return [[0, B], [a, B, t.IO], [a + 520, T], [a + 1100, T, t.IO], [a + 1700, B]]; } };
    tr.m6m1 = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { return t.drop(onz(B, M1), 500, 620, 200); } }; tr.m6m2 = { 0: function () { return [[0, { o: 0 }]]; }, 2: function () { return t.drop(onz(B, M2), L(2, '@says', 0), 620, 200); } };
    // a small message leaves with the board: it slides to the low corner and falls out of the picture
    var gone = function (id, M) { tr[id][3] = function () { var a = L(3, '@opens', 0), p = onz(T, M), e = onz(T, { x: M.x + 260, y: M.y, z: M.z }); return [[0, onz(B, M)], [a, onz(B, M), t.IO], [a + 520, p, t.IN], [a + 900, e, 'linear'], [a + 1250, P(e, { x: e.x + 110, y: 830, rz: 70 })], [a + 1251, { o: 0 }]]; }; }; gone('m6m1', M1); gone('m6m2', M2);
    tr.m6n = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { return t.drop(onz(B, N), L(1, '@never', 0) + 500, 700, 240); } }; tr.m6x = { 0: function () { return [[0, { o: 0 }]]; } };
    tr.m6d = { 0: function () { return [[0, { o: 0 }]]; }, 4: function () { return t.drop(onz(B, { x: 0, y: 0, z: 32 }), L(4, '@pays', 0), 700, 240); } };
    var lost = function () { t.move('m6n', false, [[0, { o: 0 }]]); t.move('m6x', false, [[0, F]]); };
    return { s: s, bare: 1, go: play(tr, 7, {
      1: function (mv) { if (!mv) return; t.sway('m6cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['m6p', 'm6q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      3: function (mv) { if (!mv) return lost(); var a = L(3, '@opens', 0), p = onz(T, N), e = onz(T, { x: N.x + 120, y: N.y, z: N.z }), q = P(p, { s: 1.006 }); t.move('m6n', true, [[0, onz(B, N)], [a, onz(B, N), t.IO], [a + 520, p], [a + 770, p], [a + 771, P(p, { s: .001 })], [a + 790, { o: 0 }]]); t.move('m6x', true, [[0, P(q, { o: 0 })], [a + 520, P(q, { o: 0 })], [a + 760, q, t.IN], [a + 1080, e, t.IN], [a + 1520, F, t.OUT], [a + 1640, P(F, { y: F.y - 12 }), t.IN], [a + 1760, F]]); },
      4: lost, 5: function (mv) { lost(); if (mv) { var a = L(5, '@promise', 0); t.move('m6x', true, [[0, F], [a, F, t.IO], [a + 420, P(F, { y: F.y - 34, rz: 4 }), t.IO], [a + 1200, P(F, { y: F.y - 34, rz: 4 }), t.IO], [a + 1600, F]]); } }, 6: lost, 7: lost }) };
  };
})();
