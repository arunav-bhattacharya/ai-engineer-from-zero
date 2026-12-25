/* Step 1, the opening, in the studio look: six help pages are blocks on a rail. They get numbers, stand in a line, and a gate lets the first three through. The lunch page is first; the right page is last, turns to clay and falls off the rail. */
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
  // a help page as a solid block: its name and, as a thing of its own (id + 'n'), its number
  var page = function (id, name, num, c, o) { o = o || {}; var W = o.w || 118, H = o.h || 130, ink = c === t.KIND.hot || c === t.KIND.me ? '#fff' : NAVY; return blk(id, W, H, o.d || 44, c, txt(0, num === undefined ? 0 : -H * .22, o.fs || 27, name, ink, 650) + (num === undefined ? '' : grp(id + 'n', txt(0, H * .2, o.nz || 32, num, ink, 750))), 18); };
  // the pages of this lesson with their real distances (nomic-embed-text), as the wrong sort puts them
  var LINE = [['Lunch', '0.46'], ['Card', '0.45'], ['Bank', '0.43'], ['Late fee', '0.41'], ['Cutoff', '0.29'], ['AutoPay', '0.26']];
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, page: page, LINE: LINE, PALE: PALE, WHITE: WHITE, SKY: t.BLOCK.sky, MINT: t.BLOCK.mint };
  var WHO = { pose: 'phone', top: '#5B8F7C', topD: '#4A7867', hair: '#A8683C', long: 1, skin: '#E3B99A', skinD: '#C99C7D', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var B = { x: 778, y: 474, ry: -20, rx: 8 }, s = t.light(), X = function (i) { return -330 + i * 126 + (i > 2 ? 32 : 0); }, MIX = [4, 1, 5, 3, 0, 2], tr = {};      // MIX[i]: the place of page i before the sort
    s += t.person('o4p', WHO, { on: 0, off: 6 }, HERE) + t.person('o4q', Object.assign({}, WHO, { mood: 'sad' }), { on: 5, off: 6, wait: '@says' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(grp('o4all', t.caustic('o4f', 900, 90) + blk('o4r', 796, 24, 110, PALE, '', 11) + LINE.map(function (q, i) { return page('o4b' + i, q[0], q[1], i === 5 ? t.KIND.me : WHITE); }).join('') + page('o4x', 'AutoPay', '0.26', t.KIND.hot) + blk('o4g', 18, 218, 104, t.BLOCK.blue, '', 9)), { on: 0 }, 'o4cam');
    s += t.says(306, 40, ['When does automatic', 'payment happen?'], { on: 1, off: 6, wait: '@when' }, { size: 30, tail: 34 });
    s += t.sheet(400, 184, 330, 122, 'Help bot', { on: 5, off: 6, wait: '@bot' }) + t.words(431, 246, 38, ['I do not know.'], { on: 5, off: 6, wait: '@says' });
    s += t.log(766, 212, 'search.log: 0 errors', { on: 5, off: 6, wait: '@no' }) + t.note(610, 326, 'The first 3', { on: 3, off: 5, wait: '@first' });
    s += t.name(84, 76, ['Similarity', 'search'], ['It sorts texts by how close', 'their meaning is to the question'], { on: 6, wait: '@similarity' }, '@sorts', 112) + t.promise(92, 478, [['How to read the numbers', '@read'], ['How many pages to keep', '@many'], ['Which ones are too weak', '@weak']], 7);
    var on = function (x, y, z, m) { return P(t.on(B, { x: x, y: y, z: z || 0 }), m); }, at = function (i, m) { return on(X(i), 0, 0, m); }, hide = function () { return [[0, { o: 0 }]]; }, END = { x: 268, y: 128, s: .79 };
    tr.o4all = { 0: function () { return [[0, { x: 60, z: -120 }]]; }, 1: function () { return [[0, { x: 60, z: -120 }, t.OUT], [1600, {}]]; }, 6: function () { return [[0, {}], [330, {}, t.IO], [1450, END]]; } };
    tr.o4f = { 0: function () { return [[0, { x: 806, y: 620, z: -240, s: 1.1 }]]; } }; tr.o4r = { 0: function () { return [[0, on(17, 79, 20)]]; } };
    LINE.forEach(function (q, i) {
      var id = 'o4b' + i, M = on(X(MIX[i]) , 0, 0);
      tr[id] = { 0: function () { return [[0, P(M, { y: M.y - 260, o: 0 })]]; }, 1: function () { return t.drop(M, 500 + MIX[i] * 230, 700, 260); },
        2: function () { var a = L(2, '@searches', 0) + MIX[i] * 150; return [[0, M], [a, M, t.IO], [a + 200, P(M, { y: M.y - 16 }), t.IO], [a + 460, M]]; },
        3: function () { var a = L(3, '@puts', 0), u = P(on((X(MIX[i]) + X(i)) / 2, i % 2 ? -96 : -40, i % 2 ? 40 : 120)); return [[0, M], [a, M, t.IO], [a + 520, u, t.IO], [a + 1100, at(i)]]; },
        4: function () { if (i !== 0 && i !== 5) return [[0, at(i)]]; var a = L(4, i ? '@right' : '@lunch', 0); return [[0, at(i)], [a, at(i), t.IO], [a + 260, on(X(i), -26, 30), t.IO], [a + 620, at(i)]]; } };
      tr[id + 'n'] = { 0: hide, 3: function () { var a = L(3, '@number', -200) + MIX[i] * 90; return [[0, { o: 0, y: 14 }], [a, { o: 0, y: 14 }, t.OUT], [a + 300, {}]]; } };
    });
    tr.o4g = { 0: hide, 3: function () { return t.drop(on((X(2) + X(3)) / 2, -24, 4), L(3, '@keeps', 0), 700, 240); } };
    tr.o4xn = { 0: function () { return [[0, {}]]; } };
    var F = { x: 1018, y: 566, z: 210, rx: 34, rz: -10, s: .84 }, low = function () { t.move('o4b5', false, hide()); t.move('o4x', false, [[0, F]]); }, up = function () { t.move('o4x', false, hide()); };
    return { s: s, bare: 1, go: play(tr, 7, { 0: up, 2: up, 3: up, 4: up,
      1: function (mv) { up(); if (mv) { t.sway('o4cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['o4p', 'o4q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      5: function (mv) { if (!mv) return low(); var a = L(5, '@right', 0), p = at(5); swap('o4b5', 'o4x', p, a, [[a + 520, on(X(5) + 60, -8, 20, { rz: 6 }), t.IN], [a + 1120, F, t.OUT], [a + 1240, P(F, { y: F.y - 12 }), t.IN], [a + 1360, F]]); },
      6: low, 7: low }) };
  };
})();
