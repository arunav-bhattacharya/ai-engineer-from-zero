/* Step 1, the opening, in the studio look: the real help pages stand on a shelf. The source that the bot names flies along them, finds no place, turns to clay and falls. Then a real id finds its page. */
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
  // the shelf with six pages of the help docs (labs/rag/docs). at(i): the place of page i
  var PAGES = ['AutoPay', 'Security', 'Schedule', 'Late fees', 'Cutoff', 'Payments'];
  var WHO = { pose: 'phone', top: '#8A6FA8', topD: '#73598F', hair: '#2B2523', cut: 'short', beard: 1, skin: '#C08A66', skinD: '#A67450', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var B0 = { x: 1010, y: 318, z: -160, ry: -52, rx: 4 }, B = { x: 962, y: 316, ry: -27, rx: 4, s: .92 }, s = t.light(), tr = {}, at = function (i, z, m) { return P(t.on(B, { x: -146 + i % 3 * 146, y: i < 3 ? -118 : 92, z: z === undefined ? 0 : z }), m); };
    s += t.person('c6p', WHO, { on: 0, off: 6 }, HERE) + t.person('c6q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 6, wait: '@but' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.caustic('c6f', 620, 90) + blk('c6k', 470, 452, 14, PALE, '', 30) + blk('c6s0', 454, 18, 110, PALE, '', 9) + blk('c6s1', 454, 18, 110, PALE, '', 9) + PAGES.map(function (q, i) { return blk('c6b' + i, 128, 142, 52, WHITE, txt(0, 0, 25, q, NAVY, 650), 15); }).join('') + t.card('c6t', 'Refunds & Credits', { kind: 'me', fs: 27, h: 66 }) + t.card('c6h', 'Refunds & Credits', { kind: 'hot', fs: 27, h: 66 }) + t.card('c6i', 'late-fees #2', { kind: 'me', fs: 27, h: 62 }) + t.shade('c6g', 330, 44, .18), { on: 0 }, 'c6c');
    s += t.says(306, 40, ['Can I get my', 'late fee back?'], { on: 1, off: 6, wait: '@can' }, { size: 30, tail: 34 });
    s += t.sheet(394, 182, 300, 172, 'Help bot', { on: 2, off: 6, wait: '@says' }, 1) + t.words(425, 246, 44, ['No.'], { on: 2, off: 6, wait: '@no' }) + t.words(425, 306, 24, ['Source: a help page'], { on: 2, off: 6, wait: '@source' }, '#66728C');
    s += t.stamp(566, 160, 'Wrong', { on: 5, off: 6, wait: '@wrong' }) + t.note(948, 604, 'The real help pages', { on: 3, off: 4, wait: '@app' });
    s += t.name(84, 96, ['Citation'], ['A pointer from a sentence', 'to the real text behind it'], { on: 6, wait: '@citation' }, '@pointer') + t.promise(92, 440, [['How to get citations', '@get'], ['How code checks them', '@code'], ['What they cannot prove', '@cannot']], 7);
    var foot = { x: 640 + (B.x - 640) * 1.2, y: 646, z: -300, s: 1.1 }, T0 = { x: 540, y: 330, z: 60, s: .7 }, F = { x: 560, y: 596, z: 60, rx: 40, rz: -7, s: .95 }, way = [at(0, 150), at(2, 130), at(5, 130), at(3, 150)].map(function (p, i) { return P(p, { rx: B.rx, ry: B.ry, x: p.x - (i > 2 ? 96 : 0), y: p.y + (i > 2 ? 96 : 0) }); });
    tr.c6f = { 0: function () { return [[0, foot]]; } };
    var shelf = function (id, q) { tr[id] = { 0: function () { return [[0, t.on(B0, q)]]; }, 1: function () { return [[0, t.on(B0, q), t.OUT], [1700, t.on(B, q)]]; } }; };
    shelf('c6k', { x: 0, y: -8, z: -58 }); shelf('c6s0', { x: 0, y: -38, z: 10 }); shelf('c6s1', { x: 0, y: 172, z: 10 }); PAGES.forEach(function (q, i) { shelf('c6b' + i, { x: -146 + i % 3 * 146, y: i < 3 ? -118 : 92, z: 0 }); });
    // the source of the bot looks at each place: no page has this name
    [0, 1, 2, 5, 4, 3].forEach(function (i, n) { tr['c6b' + i][3] = function () { var a = L(3, '@looks', 0) + 250 + n * 330; return [[0, at(i)], [a, at(i), t.IO], [a + 200, at(i, 26), t.IO], [a + 480, at(i)]]; }; });
    tr.c6t = { 0: function () { return [[0, P(T0, { o: 0 })]]; }, 2: function () { var a = L(2, '@refunds', 0); return [[0, P(T0, { o: 0 })], [a, P(T0, { o: 0 }), t.OUT], [a + 360, P(T0, { s: 1.04, z: 120 }), t.IO], [a + 760, P(T0, { s: .92, z: 110, y: 400 })]]; }, 3: function () { var a = L(3, '@looks', 0), p = P(T0, { s: .92, z: 110, y: 400 }); return [[0, p], [a, p, t.IO], [a + 560, way[0], 'ease-in-out'], [a + 1150, way[1], 'ease-in-out'], [a + 1600, way[2], 'ease-in-out'], [a + 2200, way[3]]]; } };
    tr.c6h = { 0: function () { return [[0, { o: 0 }]]; } }; tr.c6g = { 0: function () { return [[0, { o: 0 }]]; } };
    tr.c6b3[5] = function () { var a = L(5, '@customer', 0); return [[0, at(3)], [a, at(3), t.IO], [a + 600, at(3, 90)]]; }; tr.c6b3[6] = function () { return [[0, at(3, 90)], [600, at(3, 90)]]; };
    var I1 = P(t.on(B, { x: -146, y: 150, z: 150 }), { rz: 0 }); tr.c6i = { 0: function () { return [[0, { o: 0 }]]; }, 6: function () { var a = L(6, '@pointer', 0), f = { x: 420, y: 420, z: 60, o: 0, s: .8 }; return [[0, f], [a, f], [a + 160, P(f, { o: 1 }), t.IO], [a + 1000, I1]]; } };
    var low = function () { t.move('c6t', false, [[0, { o: 0 }]]); t.move('c6h', false, [[0, F]]); t.move('c6g', false, [[0, { x: F.x + 4, y: F.y + 34 }]]); };
    return { s: s, bare: 1, go: play(tr, 7, {
      1: function (mv) { if (mv) { t.sway('c6c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c6p', 'c6q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      4: function (mv) { if (!mv) return low(); var a = L(4, '@made', 0); swap('c6t', 'c6h', way[3], a, [[a + 520, P(way[3], { y: way[3].y - 14, rz: -8 }), t.IN], [a + 1100, F, t.OUT], [a + 1220, P(F, { y: F.y - 14 }), t.IN], [a + 1340, F]]); var G = { x: F.x + 4, y: F.y + 34 }; t.move('c6g', true, [[0, P(G, { o: 0, s: .6 })], [a + 700, P(G, { o: 0, s: .6 })], [a + 1100, G]]); },
      5: low, 6: function () { low(); t.move('c6h', false, [[0, P(F, { x: 640, y: 604 })]]); t.move('c6g', false, [[0, { x: 644, y: 638 }]]); }, 7: function () { low(); t.move('c6h', false, [[0, P(F, { x: 640, y: 604 })]]); t.move('c6g', false, [[0, { x: 644, y: 638 }]]); } }) };
  };
})();
