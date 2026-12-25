/* Step 1, the opening, in the studio look: pieces of code make a bridge from Saturday to Monday. The bill rolls onto it, the made-up name turns to clay and breaks, and the bill falls. */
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
  var WHO = Object.assign({}, k.CAST.Tom, { pose: 'phone' }), HERE = { x: 176, y: 1000, z: 9.4 }, MONO = "font-family:'JetBrains Mono',monospace;letter-spacing:0;";
  // a block turns to another colour at `a` ms and only then goes its way (rest: keys from a + 250 on). Both keep their solid side, also while they wait
  var swap = function (id, id2, p, a, rest) { var q = Object.assign({}, p, { s: (p.s || 1) * 1.006 }), z = Object.assign({}, q, { o: 0 }); t.move(id, true, [[0, p], [a + 270, p], [a + 271, Object.assign({}, p, { s: .001 })]]); t.move(id2, true, [[0, z], [a, z], [a + 250, q, t.IO]].concat(rest)); };
  // the same pieces for the other steps
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  S[1] = function () {
    var B = { x: 800, y: 372, ry: -24, rx: 5 }, B0 = { x: 850, y: 372, z: -140, ry: -48, rx: 5 }, s = t.light(), PC = [['paydates', 148], ['.add_', 100], ['working_', 148], ['day', 72]], G = 468, x = -G / 2, PX = PC.map(function (q) { var c = x + q[1] / 2; x += q[1]; return c; }), TX = G / 2 + 80;
    var day = function (n, d) { return '<div class="a" style="left:-58px;top:-88px;width:116px;height:104px;border-radius:20px;background:#fff"></div><div class="a" style="left:-58px;top:-88px;width:116px;height:32px;border-radius:20px 20px 0 0;background:linear-gradient(180deg,#76A7F0,#4680DB)"></div>' + txt(0, -20, 46, d, NAVY, 750) + txt(0, 50, 28, n); };
    var piece = function (id, i, c) { return blk(id, PC[i][1] - 3, 56, 104, c, txt(0, 0, 28, PC[i][0], c[4], 700, MONO), 13); };
    s += t.person('o2p', WHO, { on: 0, off: 6 }, HERE) + t.person('o2q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 6, wait: '@breaks+500' }, HERE) + t.tag(100, 604, 'Tom', 'developer', { on: 1, off: 6, wait: '@your' });
    s += t.scene(grp('o2all', t.caustic('o2f', 860, 110) + blk('o2a', 158, 250, 130, PALE, day('Saturday', '4'), 24) + blk('o2b', 158, 250, 130, PALE, day('Monday', '6'), 24) + PC.map(function (q, i) { return piece('o2p' + i, i, WHITE) + (i ? piece('o2h' + i, i, HOT) : ''); }).join('')
      + grp('o2c', blk('', 126, 84, 92, ME, txt(0, -23, 22, 'Payment', '#E4EEFF', 600) + txt(0, 15, 32, '$84', '#fff', 750), 20) + [-36, 36].map(function (q) { return disc(q, 50, 17, '#33486F') + disc(q, 50, 7, '#fff'); }).join(''))), { on: 0 }, 'o2cam');
    s += t.says(330, 48, ['Move the payment', 'to Monday, please.'], { on: 1, off: 3, wait: '@ask' }, { size: 30, tail: 30 });
    s += t.says(842, 40, ['<span style="font-size:23px;font-weight:600;color:#66728C">Chat app</span>', 'This code does it.'], { on: 2, off: 3, wait: 0 }, { kind: 'you', size: 29, tail: 60 });
    s += t.sure(1108, 36, { on: 2, off: 3, wait: '@perfect' });
    s += t.log(344, 96, 'AttributeError: no add_working_day', { on: 3, off: 5, wait: '@function' });
    s += t.sheet(884, 60, 316, 136, 'Your customer', { on: 4, off: 6, wait: '@never' }) + t.words(916, 124, 36, ['Late fee: $25'], { on: 4, off: 6, wait: '@late' }, '#A14B3A');
    s += t.words(344, 84, 46, ['A likely guess,', 'not a real name'], { on: 5, off: 6, wait: '@guess' });
    s += t.name(84, 96, ['LLM'], ['A large language model:', 'it writes text one likely', 'piece at a time'], { on: 6, wait: '@llm' }, '@large') + t.promise(92, 452, [['How it picks each piece', '@picks'], ['Why it makes up names', '@makes'], ['How to stop that', '@stop']], 7);
    var on = function (x, y, z, more) { return P(t.on(B, { x: x, y: y, z: z || 0 }), more); }, tr = {}, FY = 184, WAY = function (x) { return on(x, -95, 4); }, END = { x: 306, y: 84, s: .72 };
    tr.o2all = { 0: function () { return [[0, { x: 40, z: -120 }]]; }, 1: function () { return [[0, { x: 40, z: -120 }, t.OUT], [1600, {}]]; }, 6: function () { return [[0, {}], [330, {}, t.IO], [1450, END]]; } };
    tr.o2f = { 0: function () { return [[0, { x: 810, y: 640, z: -260, s: 1.1 }]]; } };
    tr.o2a = { 0: function () { return [[0, on(-TX, 97, 12)]]; } }; tr.o2b = { 0: function () { return [[0, on(TX, 97, 12)]]; } };
    tr.o2c = { 0: function () { return [[0, WAY(-TX)]]; },
      3: function () { var a = L(3, '@breaks', 0), m = -28; return [[0, WAY(-TX)], [150, WAY(-TX), 'cubic-bezier(.5,0,.75,.8)'], [a, WAY(m), t.IN], [a + 620, on(m + 26, 92, 60, { rz: 24 }), t.OUT], [a + 780, on(m + 30, 72, 60, { rz: 13 }), t.IN], [a + 960, on(m + 32, 98, 60, { rz: 17 })]]; } };
    var LIE = [null, [-96, FY, 96, -17], [96, FY + 6, 96, 9], [212, FY - 26, 30, -38]];
    PC.forEach(function (q, i) { tr['o2p' + i] = { 0: function () { return [[0, on(PX[i], -210, 150, { o: 0 })]]; }, 2: function () { var a = L(2, '@writes', 0) + i * 680, f = on(PX[i], -210, 150, { o: 0 }); return [[0, f], [a, f, t.OUT], [a + 130, on(PX[i], -180, 120), t.IN], [a + 520, on(PX[i], 5), t.OUT], [a + 660, on(PX[i], 0)]]; } }; });
    var fall = function (i) { var a = L(3, '@breaks', 0) + [0, 0, 70, 170][i], d = LIE[i], e = on(d[0], d[1], d[2], { rz: d[3] }); return [[0, on(PX[i], 0)], [a, on(PX[i], 0), t.IN], [a + 560, P(e, { rz: d[3] * 1.6 }), t.OUT], [a + 710, P(e, { y: e.y - 16 }), t.IN], [a + 870, e]]; }, last = function (i) { var q = fall(i); return q[q.length - 1][1]; };
    var after = function () { [1, 2, 3].forEach(function (i) { t.move('o2p' + i, false, [[0, P(last(i), { o: 0 })]]); t.move('o2h' + i, false, [[0, last(i)]]); }); }, before = function () { [1, 2, 3].forEach(function (i) { t.move('o2h' + i, false, [[0, { o: 0 }]]); }); };
    return { s: s, bare: 1, go: play(tr, 7, {
      0: before, 1: function (mv) { before(); if (mv) { t.sway('o2cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['o2p', 'o2q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } }, 2: before,
      3: function (mv) { if (!mv) return after(); [1, 2, 3].forEach(function (i) { var w = fall(i); swap('o2p' + i, 'o2h' + i, on(PX[i], 0), w[1][0] - 260, [[w[1][0], on(PX[i], 0), t.IN]].concat(w.slice(2))); }); },
      4: after, 5: after, 6: after, 7: after }) };
  };
})();
