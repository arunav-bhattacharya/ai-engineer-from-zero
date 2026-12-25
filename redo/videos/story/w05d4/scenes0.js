/* Step 1, the opening, in the studio look: a thick white board with fifty-six small offers. A light reads them row by row, and other customers wait. Then the light takes a short way: four jumps to a good ladder.
   The best ladder stands at another place, turns to clay, and nobody looked there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 480, H = 520, D = 96, COLS = 7, ROWS = 8, TW = 52, TH = 46, GX = 60, GY = 54, X0 = -W / 2;
  var A0 = { x: 1010, y: 316, z: -160, ry: -62, rx: 3 }, A = { x: 966, y: 314, ry: -33, rx: 3, s: .95 }, C = { x: 966, y: 314, ry: -33, rx: 3, s: .97 }, HERE = { x: 186, y: 1000, z: 9.4 };
  var CUSTOMER = { pose: 'phone', top: '#5D7FB8', topD: '#4A6898', hair: '#C9A36B', cut: 'bob', skin: '#E7BD9E', skinD: '#CFA080', pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s, id) { return '<div class="a"' + (id ? ' id="' + id + '"' : '') + ' style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var cx = function (c) { return (c - 3) * GX; }, cy = function (r) { return -H / 2 + 98 + r * GY; }, WAY = [[0, 1], [4, 2], [3, 5], [5, 6]], BEST = [1, 6];
  var ladder = function (c) { return '<svg style="position:absolute;left:50%;top:50%;margin:-17px 0 0 -17px" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"><path d="M8 2.500L6 21.500M16 2.500L18 21.500M7.600 7H16.400M7.200 12H16.800M6.700 17H17.300"/></svg>'; };
  var isL = function (c, r) { return (c === BEST[0] && r === BEST[1]) || (c === WAY[3][0] && r === WAY[3][1]); };
  function body() {
    var s = '', i, r, c;
    for (i = D; i > 0; i -= 2) s += a(X0, -H / 2, W, H, 'border-radius:44px;background:' + (i > D - 5 ? '#AFC1E0' : '#D3DFF1') + ';transform:translateZ(' + -i + 'px)');
    s += a(X0, -H / 2, W, H, 'border-radius:44px;background:linear-gradient(150deg,#FFFFFF 0%,#FBFCFF 48%,#E8EFFA 100%);box-shadow:inset 0 0 0 1.8px rgba(130,155,202,.72)') + a(X0, -H / 2 + 20, W, 34, 'text-align:center;font-size:25px;font-weight:650;color:#22304F;transform:translateZ(1px)', '<span class="t">300,000 offers</span>');
    for (r = 0; r < ROWS; r++) {
      var row = ''; for (c = 0; c < COLS; c++) row += a(c * GX, 0, TW, TH, 'border-radius:12px;background:#DCE6F6;box-shadow:inset 0 0 0 1.2px rgba(130,156,202,.4)', isL(c, r) ? ladder('#6E86B4') : '');
      // the read part of a row: the same tiles in blue, in a window that opens from left to right
      var blue = ''; for (c = 0; c < COLS; c++) blue += a(c * GX, 0, TW, TH, 'border-radius:12px;background:linear-gradient(170deg,#A9C6F5,#7FA8EC)', isL(c, r) ? ladder('#fff') : '');
      s += '<div class="a" style="left:' + (cx(0) - TW / 2) + 'px;top:' + (cy(r) - TH / 2) + 'px;width:' + COLS * GX + 'px;height:' + TH + 'px;transform:translateZ(2px)">' + row + '<div class="a" style="left:0;top:0;width:100%;height:100%;overflow:hidden"><div class="a" id="c1o' + r + '" style="left:0;top:0;width:100%;height:100%;overflow:hidden"><div class="a" id="c1i' + r + '" style="left:0;top:0;width:100%;height:100%">' + blue + '</div></div></div></div>';
    }
    return s;
  }
  var tile = function (id, kind, icon) { return t.card(id, '', { kind: kind, h: TH + 6, w: TW + 6, r: 14, d: 14, pad: 0, fs: 20 }).replace(/<\/div>$/, '') + (icon ? '<div class="a" style="inset:0">' + ladder('#fff') + '</div>' : '') + '</div>'; };
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: '@wait' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 560, 90, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + body() + WAY.map(function (q, i) { return tile('c1s' + i, 'me', i === 3); }).join('') + tile('c1j', 'me') + tile('c1b', 'hot', 1) + '</div>', { on: 0 }, 'c1c');
    s += t.says(326, 58, ['A light wooden', 'ladder, please'], { on: 1, off: 5, wait: '@light' }, { size: 30, tail: 40 });
    s += t.sheet(394, 206, 336, 158, 'Your market', { on: 2, off: 5, wait: 0 }, 1) + t.words(425, 272, 40, ['Please wait'], { on: 2, off: '4@fast', wait: '@reads' }) + t.typing('c1d', 426, 332, { on: 2, off: '4@fast', wait: '@reads+200' });
    ['Customer 2 waits', 'Customer 3 waits', 'Customer 4 waits'].forEach(function (q, i) { s += t.sheet(410 + i * 14, 382 + i * 64, 292, 56, '', { on: 3, off: 4, wait: L(3, '@people', 0) + i * 700 }) + t.words(436 + i * 14, 396 + i * 64, 27, [q], { on: 3, off: 4, wait: L(3, '@people', 0) + i * 700 }); });
    s += t.words(425, 266, 38, ['A good', 'ladder'], { on: 4, off: 5, wait: '@fast' }) + t.stamp(520, 356, 'Not the best', { on: 4, off: 5, wait: '@miss' });
    s += t.name(84, 86, ['Vector', 'database'], ['It stores meaning as numbers,', 'and it finds what is close'], { on: 5, wait: '@vector' }, '@stores', 120);
    s += t.promise(92, 484, [['Make a slow search fast', '@fast'], ['Prove that it is fast', '@prove'], ['Count what it misses', '@count']], 6);
    var foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 656, z: -300 }; }, O = { x: 0, y: 0 }, NO = { x: 0, y: 0, o: 0 }, FW = COLS * GX, at = function (q, z, m) { return Object.assign({ x: cx(q[0]), y: cy(q[1]), z: z }, m); };
    // n rows are read: the window of a row and its content move against each other, so that the blue tiles stand still and the window opens
    var row = function (r, mv, k0, k1) { t.move('c1o' + r, mv, k0.map(function (q) { return [q[0], { x: q[1] * FW - FW, y: 0 }, q[2]]; })); t.move('c1i' + r, mv, k0.map(function (q) { return [q[0], { x: FW - q[1] * FW, y: 0 }, q[2]]; })); };
    function rest(P, read, way, best) {
      t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); for (var r = 0; r < ROWS; r++) row(r, false, [[0, r < read ? 1 : 0]]);
      WAY.forEach(function (q, i) { t.move('c1s' + i, false, [[0, way ? at(q, 18) : NO]]); }); t.move('c1j', false, [[0, NO]]); t.move('c1b', false, [[0, best ? at(BEST, 18) : NO]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) {
        rest(A, 0); t.move('c1w', mv, [[0, A0, t.OUT], [1700, A]]);
        if (mv) { t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, 5); if (!mv) return; var b = L(2, '@reads', -100); for (var r = 0; r < 5; r++) row(r, true, [[0, 0], [b + r * 720, 0], [b + r * 720 + 700, 1]]); t.dots('c1d', mv, L(2, '@reads', 200), 2600); },
      3: function (mv) { rest(A, 8); if (!mv) return; for (var r = 0; r < 5; r++) row(r, false, [[0, 1]]); for (r = 5; r < 8; r++) row(r, true, [[0, 0], [300 + (r - 5) * 1500, 0], [300 + (r - 5) * 1500 + 1450, 1]]); t.dots('c1d', mv, 0, 5200); },
      4: function (mv) {
        rest(A, 0, 1, 1); if (!mv) return; var b = L(4, '@short', -200), i, h = [[0, at(WAY[0], 20, { o: 0 })], [b, at(WAY[0], 90, { o: 0 }), t.OUT], [b + 260, at(WAY[0], 26)]];
        for (i = 0; i < 8; i++) row(i, true, [[0, 1], [200 + i * 60, 1], [700 + i * 60, 0]]);
        for (i = 1; i < 4; i++) { var c = b + 260 + (i - 1) * 720, m = [(WAY[i - 1][0] + WAY[i][0]) / 2, (WAY[i - 1][1] + WAY[i][1]) / 2]; h.push([c + 80, at(WAY[i - 1], 26), t.IO], [c + 380, at(m, 120), t.IO], [c + 700, at(WAY[i], 26)]); }
        t.move('c1j', true, h.concat([[b + 2700, at(WAY[3], 26, { o: 0 })]])); WAY.forEach(function (q, i) { var c = b + (i ? 260 + i * 720 : 260); t.move('c1s' + i, true, [[0, at(q, 18, { s: .001 })], [c - 30, at(q, 18, { s: .001 })], [c, at(q, 18)]]); });
        var e = L(4, '@miss', -150); t.move('c1b', true, [[0, at(BEST, 18, { s: .001 })], [e, at(BEST, 18, { s: .001 }), t.OUT], [e + 200, at(BEST, 100, { s: 1.12 }), t.IO], [e + 700, at(BEST, 18)]]);
      },
      5: function (mv) { rest(C, 0, 1, 1); t.move('c1w', mv, [[0, A], [300, A, t.IO], [1300, C]]); },
      6: function (mv) { rest(C, 0, 1, 1); var e = L(6, '@misses', -200); t.move('c1b', mv, [[0, at(BEST, 18)], [e, at(BEST, 18), t.IO], [e + 320, at(BEST, 90, { s: 1.1 }), t.IO], [e + 900, at(BEST, 18)]]); }
    } };
  };
})();
