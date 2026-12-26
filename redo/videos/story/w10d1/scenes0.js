/* Step 1, the opening, in the studio look: a question goes into a closed block, its light turns green, and a wrong fee comes out. Then the cover lifts, and the second of three steps slides out: an old page. */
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
  var WHO = { pose: 'phone', top: '#4E8F93', topD: '#3F787C', hair: '#1F1A1A', cut: 'afro', skin: '#8D5B3E', skinD: '#774A31', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // a block turns to another colour at `a` ms and only then goes its way (rest: keys from a + 250 on). Both keep their solid side, also while they wait
  var swap = function (id, id2, p, a, rest) { var q = Object.assign({}, p, { s: (p.s || 1) * 1.006 }), z = Object.assign({}, q, { o: 0 }); t.move(id, true, [[0, p], [a + 270, p], [a + 271, Object.assign({}, p, { s: .001 })]]); t.move(id2, true, [[0, z], [a, z], [a + 250, q, t.IO]].concat(rest)); };
  // the same pieces for the other steps
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  S[1] = function () {
    var W = 392, H = 500, M0 = { x: 1010, y: 318, z: -160, ry: -58, rx: 3 }, M = { x: 956, y: 316, ry: -34, rx: 3, s: .92 }, C = { x: 962, y: 326, ry: -36, rx: 3, s: 1.04 }, s = t.light(), slot = function (y) { return '<div class="a" style="left:-120px;top:' + (y - 9) + 'px;width:240px;height:18px;border-radius:9px;background:linear-gradient(180deg,#2B3A5C,#4A5F8C)"></div>'; };
    var row = function (n, a, b, hot) { return disc(-132, 0, 23, hot ? 'rgba(255,255,255,.24)' : '#4680DB') + txt(-132, 0, 26, n, '#fff') + '<div class="a t" style="left:-90px;top:-41px;white-space:nowrap;line-height:1.3;font-size:23px;font-weight:600;color:' + (hot ? '#FFE9E3' : SOFT) + '">' + a + '</div><div class="a t" style="left:-90px;top:-7px;white-space:nowrap;line-height:1.3;font-size:31px;font-weight:700;color:' + (hot ? '#fff' : NAVY) + '">' + b + '</div>'; };
    s += t.person('o1p', WHO, { on: 0, off: 6 }, HERE) + t.person('o1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 6, wait: '@open' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.caustic('o1f', 560, 90) + blk('o1a', 344, 138, 140, WHITE, row(1, 'Question', 'Late fee?'), 26) + blk('o1b', 344, 138, 140, WHITE, row(2, 'Page', 'Old fee: $25'), 26) + blk('o1c', 344, 138, 140, WHITE, row(3, 'Answer', '$25'), 26) + blk('o1h', 344, 138, 140, HOT, row(2, 'Page', 'Old fee: $25', 1), 26)
      + blk('o1s', W, H, 172, PALE, slot(-190) + txt(0, -118, 38, 'Support bot') + disc(0, 14, 66, '#fff') + disc(0, 14, 52, '#D3DDED') + '<div class="a d3" id="o1l" style="left:0;top:14px;width:0;height:0">' + disc(0, 0, 66, 'rgba(95,181,140,.26)') + disc(0, 0, 52, 'linear-gradient(170deg,#7CCBA4,#4F9E73)') + txt(0, 0, 40, 'OK', '#fff', 750) + '</div>' + slot(168), 46)
      + t.card('o1i', 'Late fee?', { kind: 'me', fs: 28, h: 68 }) + t.card('o1o', '$25', { kind: 'me', fs: 34, h: 72 }), { on: 0 }, 'o1cam');
    s += t.says(306, 44, ['What is', 'the late fee?'], { on: 1, off: 6, wait: '@what' }, { size: 30, tail: 34 });
    s += t.sheet(394, 202, 340, 164, 'Support bot', { on: 2, off: 6, wait: '@answer' }, 1) + t.words(425, 266, 66, ['$25'], { on: 2, off: 6, wait: '@twenty' }) + t.stamp(590, 180, 'Wrong', { on: 4, off: 6, wait: '@wrong' });
    s += t.part('<div class="a" style="left:414px;top:396px;width:320px;height:160px;border-radius:28px;background:#fff;border:1.5px solid #DCE4F2"></div>' + [['Your bill', '$30', NAVY], ['Paid', '$25', NAVY], ['Still open', '$5', '#A14B3A']].map(function (q, i) { return '<div class="a" style="left:440px;top:' + (414 + i * 42) + 'px;width:268px;display:flex;justify-content:space-between;line-height:1.3;font-size:26px;font-weight:' + (i === 2 ? 750 : 600) + ';color:' + q[2] + '"><span class="t">' + q[0] + '</span><span class="t">' + q[1] + '</span></div>'; }).join(''), { on: 3, off: 6, wait: '@thirty' }, { from: 'translateY(20px)' });
    s += t.log(812, 598, 'server.log: 200 OK', { on: 4, off: 5, wait: '@server' }) + t.note(944, 604, 'What happens inside?', { on: 5, off: 6, wait: '@inside' });
    s += t.name(84, 96, ['Trace'], ['The record of each step', 'behind one answer'], { on: 6, wait: '@trace' }, '@record') + t.promise(92, 440, [['How to write a trace', '@write'], ['How to find the wrong step', '@find'], ['How private data stays out', '@private']], 8);
    var foot = function (q) { return { x: 640 + (q.x - 640) * 1.2, y: 302 + 288 * 1.2, z: -300, s: 1.1 }; }, on = function (p, y, z, more) { return P(t.on(p, { x: 0, y: y, z: z === undefined ? -16 : z }), more); }, Y = [-152, 0, 152], tr = {}, top = function () { return L(6, '@shows', -250); };
    tr.o1s = { 0: function () { return [[0, M0]]; }, 1: function () { return [[0, M0, t.OUT], [1700, M]]; },
      2: function () { var a = L(2, '@green', -900), q = [[0, M], [a, M]]; [1, -1, 1, -1].forEach(function (d, i) { q.push([a + 110 + i * 120, P(M, { x: M.x + d * 4, rz: d * .5 })]); }); q.push([a + 620, M]); return q; },
      5: function () { var a = L(5, '@inside', 0), q = [[0, M], [a, M]]; [1, -1, 1, -1, 1, -1].forEach(function (d, i) { q.push([a + 120 + i * 130, P(M, { x: M.x + d * 6, rz: d * .9 })]); }); q.push([a + 960, M]); return q; },
      6: function () { var a = top(); return [[0, M], [a, M, t.IO], [a + 1500, P(C, { y: -420, rz: -5 })], [a + 1530, P(C, { y: -420, rz: -5, o: 0 })]]; } };
    tr.o1f = { 0: function () { return [[0, foot(M)]]; } };
    ['o1a', 'o1b', 'o1c'].forEach(function (id, i) { tr[id] = { 0: function () { return [[0, on(M, Y[i], -16, { o: 0 })]]; }, 6: function () { var a = top(); return [[0, on(M, Y[i], -16, { o: 0 })], [a - 60, on(M, Y[i], -16, { o: 0 })], [a - 40, on(M, Y[i])], [a, on(M, Y[i]), t.IO], [a + 1500, on(C, Y[i])]]; } }; });
    tr.o1l = { 0: function () { return [[0, { o: 0, s: .8 }]]; }, 2: function () { var a = L(2, '@green', 0); return [[0, { o: 0, s: .8 }], [a, { o: 0, s: .8 }, t.OUT], [a + 260, { s: 1.14 }, t.IO], [a + 620, {}]]; }, 4: function () { var a = L(4, '@ok', 0); return [[0, {}], [a, {}, t.OUT], [a + 260, { s: 1.2 }, t.IO], [a + 700, {}]]; } };
    var IN = on(M, -190, 10), OUTP = on(M, 168, 10);
    tr.o1i = { 1: function () { var a = L(1, '@late', 0), f = { x: 560, y: 150, z: 40, o: 0 }; return [[0, f], [a, f], [a + 160, P(f, { o: 1 }), t.IO], [a + 1100, P(IN, { x: IN.x - 40, y: IN.y - 62, z: IN.z + 130 })]]; },
      2: function () { var f = P(IN, { x: IN.x - 40, y: IN.y - 62, z: IN.z + 130 }), a = L(2, '@goes', 0); return [[0, f], [a, f, t.IO], [a + 420, P(IN, { z: IN.z + 20, rx: 62, y: IN.y - 14 }), t.IN], [a + 700, P(IN, { rx: 78, s: .7, o: 0 })]]; } };
    tr.o1o = { 2: function () { var a = L(2, '@comes', 200), f = P(OUTP, { rx: 70, s: .7, o: 0 }); return [[0, f], [a, f, t.OUT], [a + 380, P(OUTP, { z: OUTP.z + 90, y: OUTP.y + 26, x: OUTP.x - 20 }), t.IO], [a + 900, { x: 700, y: 330, z: 60 }, t.IO], [a + 1350, { x: 500, y: 300, o: 0, s: .9 }]]; },
      5: function () { var a = L(5, '@writes', 0), f = P(OUTP, { rx: 70, s: .7, o: 0 }); return [[0, f], [a, f, t.OUT], [a + 420, P(OUTP, { z: OUTP.z + 90, y: OUTP.y + 26, x: OUTP.x - 20 })]]; }, 6: function () { var f = P(OUTP, { z: OUTP.z + 90, y: OUTP.y + 26, x: OUTP.x - 20 }); return [[0, f], [300, P(f, { o: 0 })]]; } };
    var OUT2 = P(on(C, 0, 128), {}), way = function () { var a = L(7, '@two', -100); return [[0, on(C, 0)], [a, on(C, 0), t.IO], [a + 1000, P(OUT2, { x: OUT2.x - 6 }), t.IO], [a + 1300, OUT2]]; };
    tr.o1h = {};
    return { s: s, bare: 1, go: play(tr, 8, {
      1: function (mv) { if (mv) { t.sway('o1cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['o1p', 'o1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      7: function (mv) { var w = way(), a = L(7, '@two', -100); if (mv) { swap('o1b', 'o1h', on(C, 0), a, [[a + 1150, P(OUT2, { x: OUT2.x - 6 }), t.IO], [a + 1450, OUT2]]); } else { t.move('o1b', false, [[0, P(OUT2, { o: 0 })]]); t.move('o1h', false, [[0, OUT2]]); } },
      8: function () { t.move('o1b', false, [[0, P(OUT2, { o: 0 })]]); t.move('o1h', false, [[0, OUT2]]); }
    }) };
  };
})();
