/* Step 1, the opening, in the studio look: letters fall through the bot into two boxes. One refund letter turns to clay and falls into the wrong box, and a pile grows there. */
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
  var WHO = { pose: 'phone', top: '#7E72A8', topD: '#685D8E', hair: '#8A8F9C', cut: 'crop', glasses: 1, skin: '#D9A987', skinD: '#C08F6E', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // a block turns to another colour at `a` ms and only then goes its way (rest: keys from a + 250 on). Both keep their solid side, also while they wait
  var swap = function (id, id2, p, a, rest) { var q = Object.assign({}, p, { s: (p.s || 1) * 1.006 }), z = Object.assign({}, q, { o: 0 }); t.move(id, true, [[0, p], [a + 270, p], [a + 271, Object.assign({}, p, { s: .001 })]]); t.move(id2, true, [[0, z], [a, z], [a + 250, q, t.IO]].concat(rest)); };
  // the same pieces for the other steps
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  S[1] = function () {
    var B = { x: 850, y: 330, ry: -24, rx: 8 }, s = t.light(), BX = [-152, 152], BY = 196;
    var letter = function (id, hot, name) { var c = hot ? HOT : ME; return blk(id, 112, 74, 10, c, '<svg class="a" style="left:-56px;top:-37px;overflow:visible" width="112" height="74"><path d="M10 11 L56 44 L102 11" fill="none" stroke="#fff" stroke-opacity=".72" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' + (name ? txt(0, 21, 24, 'refund', '#fff', 700) : ''), 13); };
    var plate = function (w, h, x, y, z, r, inner) { return blk('', w, h, 10, PALE, inner, 16, 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px) rotateY(' + (r || 0) + 'deg)'); };
    var back = function (id) { return grp(id, plate(262, 150, 0, -8, -62) + (id === 'o3b0' ? plate(100, 118, 116, 8, -2, 90) : '')); }, front = function (id, n) { return grp(id, plate(262, 124, 0, 5, 64, 0, txt(0, 0, 32, n))); };
    var IDS = ['g1', 'g2', 'g3', 'g4', 'g5', 'b1x', 'b2x'];
    s += t.person('o3p', WHO, { on: 0, off: 5 }, HERE) + t.person('o3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 5, wait: '@wrong' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(grp('o3all', t.caustic('o3f', 860, 110) + back('o3b0') + back('o3b1') + letter('o3e', 0, 1) + letter('o3eh', 1, 1) + IDS.map(function (id) { return letter('o3' + id, id[0] === 'b'); }).join('') + front('o3f0', 'Refund team') + front('o3f1', 'Payment team')
      + t.card('o3r', '1 clear rule', { kind: 'you', fs: 27, h: 64 }) + blk('o3m', 262, 158, 132, PALE, '<div class="a" style="left:-84px;top:-60px;width:168px;height:15px;border-radius:8px;background:linear-gradient(180deg,#2B3A5C,#4A5F8C)"></div>' + txt(0, 4, 40, 'Your bot', NAVY, 750) + txt(0, 44, 23, 'AI model', SOFT, 600), 34)), { on: 0 }, 'o3cam');
    s += t.says(316, 44, ['The late fee was', 'your mistake.', 'Please pay it back.'], { on: 1, off: 4, wait: '@paid' }, { size: 28, tail: 34 });
    s += t.stamp(1036, 366, 'Wrong', { on: 3, off: 4, wait: '@wrong' });
    s += t.words(394, 96, 96, ['1 in 5'], { on: 4, off: 5, wait: '@one' }, '#A14B3A') + t.words(398, 206, 29, ['refund messages', 'goes to the', 'wrong team'], { on: 4, off: 5, wait: '@same' }, '#33405E');
    s += t.name(84, 60, ['Fine-', 'tuning'], ['More training for a model,', 'on your own examples'], { on: 5, wait: '@fine' }, '@train', 116) + t.promise(92, 468, [['Which fix comes first', '@first'], ['When to train', '@train'], ['What a license allows', '@license']], 7);
    var on = function (x, y, z, more) { return P(t.on(B, { x: x, y: y, z: z || 0 }), more); }, tr = {}, MOUTH = on(0, -262, -40), END = { x: 262, y: 66, s: .8 };
    tr.o3all = { 0: function () { return [[0, { x: 46, z: -130 }]]; }, 1: function () { return [[0, { x: 46, z: -130 }, t.OUT], [1600, {}]]; }, 5: function () { return [[0, {}], [330, {}, t.IO], [1450, END]]; } };
    tr.o3f = { 0: function () { return [[0, { x: 860, y: 640, z: -260, s: 1.1 }]]; } };
    [0, 1].forEach(function (i) { tr['o3b' + i] = { 0: function () { return [[0, on(BX[i], BY)]]; } }; tr['o3f' + i] = { 0: function () { return [[0, on(BX[i], BY)]]; } }; });
    var M = on(0, -160, 50);
    tr.o3m = { 0: function () { return [[0, M]]; }, 2: function () { var a = L(2, '@reads', 0) + 500; return [[0, M], [a, M, t.OUT], [a + 160, P(M, { s: 1.045 }), t.IO], [a + 520, M]]; }, 6: function () { var a = L(6, '@rule', 500); return [[0, M], [a, M, t.OUT], [a + 160, P(M, { s: 1.05 }), t.IO], [a + 520, M]]; } };
    // one letter falls from under the bot into a box: b = the box, dx and y = where it lies
    var fall = function (a, b, dx, y, z, r) { var e = on(BX[b] + dx, y, z, { rz: r }); return [[0, on(0, -130, -10, { o: 0 })], [a, on(0, -130, -10, { o: 0 })], [a + 60, on(b ? 22 : -22, -112, -10), t.IN], [a + 330, on(BX[b] * .8, -8, 0, { rz: b ? 26 : -26 }), t.IN], [a + 640, P(e, { y: e.y + 7 }), t.OUT], [a + 760, P(e, { y: e.y - 7 }), t.IN], [a + 880, e]]; };
    var E0 = { x: 560, y: 190, z: 60, o: 0 }, INM = on(0, -160, -10);
    tr.o3e = { 1: function () { var a = L(1, '@pay', 0); return [[0, E0], [a, E0], [a + 160, P(E0, { o: 1 }), t.IO], [a + 1100, on(0, -296, -20)]]; }, 2: function () { var a = L(2, '@reads', 0), f = on(0, -296, -20); return [[0, f], [a, f, t.IN], [a + 480, INM], [a + 500, P(INM, { o: 0 })]]; } };
    var wrong = function () { return fall(L(3, '@lands', -520), 1, -44, 100, 4, -9); }, WE = function () { var q = wrong(); return q[q.length - 1][1]; };
    [[-54, 112, -20, 7], [48, 106, -8, -9], [-34, 88, 10, -6], [38, 74, 26, 10]].forEach(function (q, i) { tr['o3g' + (i + 1)] = { 4: function () { return fall(200 + i * 300, 0, q[0], q[1], q[2], q[3]); } }; });
    var PILE = [[46, 96, 14, 10], [4, 66, 30, -5]];
    tr.o3g5 = { 6: function () { return fall(L(6, '@enough', -500), 0, -8, 46, 38, -4); } };
    tr.o3r = { 6: function () { var a = L(6, '@clear', 0), f = on(20, -292, 60, { o: 0 }); return [[0, f], [a, f, t.OUT], [a + 380, P(f, { o: 1, y: f.y + 14 }), t.IO], [a + 900, P(f, { o: 1, y: f.y + 14 }), t.IN], [a + 1350, P(INM, { s: .7 })], [a + 1370, P(INM, { s: .7, o: 0 })]]; } };
    var pile = function (b, mv) { PILE.forEach(function (q, i) { var w = fall([L(4, '@pile', -350), L(4, '@each', 100)][i], 1, q[0], q[1], q[2], q[3]); if (b < 4) t.move(HB[i], false, [[0, { o: 0 }]]); else t.move(HB[i], mv && b === 4, b === 4 && mv ? w : [[0, w[w.length - 1][1]]]); }); }, HB = ['o3b1x', 'o3b2x'];
    var more = {}; for (var b = 0; b <= 7; b++) (function (b) { more[b] = function (mv) {
      pile(b, mv);
      if (b < 3) t.move('o3eh', false, [[0, { o: 0 }]]);
      else if (b === 3 && mv) { t.move('o3e', true, wrong()); t.tint('o3e', 'o3eh', wrong(), L(3, '@lands', -150), 260); }
      else { t.move('o3e', false, [[0, P(WE(), { o: 0 })]]); t.move('o3eh', false, [[0, WE()]]); }
      if (b === 1) { if (mv) { t.sway('o3cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['o3p', 'o3q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } }
    }; })(b);
    return { s: s, bare: 1, go: play(tr, 7, more) };
  };
})();
