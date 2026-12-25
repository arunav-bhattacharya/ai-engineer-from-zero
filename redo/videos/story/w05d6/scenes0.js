/* Step 1, the opening, in the studio look: the late fee on the help page changes, and the cabinet with the copy of the bot does not. A drawer opens, the old fee comes out, turns to clay and lands in the reply. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 316, H = 384;
  var CUSTOMER = { pose: 'phone', top: '#A0705F', topD: '#845848', hair: '#33261F', long: 1, skin: '#C6946F', skinD: '#AC7B58', wears: 'jumper', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var A0 = { x: 1040, y: 330, z: -200, ry: -58, rx: -6 }, A = { x: 1010, y: 330, ry: -30, rx: -6 }, P0 = { x: 560, y: 316, z: 40, ry: 20, rx: -4, s: 1.2 }, P1 = { x: 560, y: 316, z: 40, ry: 12, rx: -4, s: 1.2 }, PS = { x: 778, y: 152, z: 0, ry: 12, rx: -4, s: .62 };
  var thing = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  var word = function (id, q, z, c, w) { return '<div class="a d3"' + (id ? ' id="' + id + '"' : '') + ' style="left:0;top:0;width:0;height:0"><div class="a t" style="left:' + -w / 2 + 'px;top:' + -z * .6 + 'px;width:' + w + 'px;text-align:center;font-size:' + z + 'px;font-weight:750;letter-spacing:-.03em;color:' + c + ';white-space:nowrap">' + q + '</div></div>'; };
  var line = function (y, w) { return '<div class="a" style="left:-110px;top:' + y + 'px;width:' + w + 'px;height:9px;border-radius:5px;background:#DDE5F2;transform:translateZ(2px)"></div>'; };
  // a thin line at the edge: a white front on a white page needs it
  var rim = function (w, h, r) { return '<div class="a" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px;box-shadow:inset 0 0 0 2.5px #B4C4DF;transform:translateZ(1px)"></div>'; };
  // the help page: a thick white sheet with the fee in large letters
  var page = function () { return thing('c1g', t.solid('', '', 280, 340, 'white', { d: 24, r: 26 }) + rim(280, 340, 26) + '<div class="a t" style="left:-110px;top:-140px;width:220px;font-size:29px;font-weight:700;color:#1B2438;transform:translateZ(2px)">Late fee</div>' + line(-78, 220) + line(-56, 180) + word('c1o', '$30', 76, '#1F3F7A', 260) + word('c1n', '$25', 76, '#2F6FE0', 260) + line(92, 220) + line(114, 200) + line(136, 130)); };
  var C = [], i; for (i = 0; i < 9; i++) C.push({ x: -96 + i % 3 * 96, y: -62 + Math.floor(i / 3) * 104, z: 10 });
  var cabinet = function () { return t.solid('c1w', '', W, H, 'slate', { d: 168, r: 34 }) + word('c1t', 'The bot’s copy', 27, '#1B2438', 300) + C.map(function (q, j) { return t.solid('c1k' + j, '<span style="display:block;width:30px;height:8px;border-radius:4px;background:#7F97C2"></span>', 84, 90, 'sky', { d: j === 4 ? 84 : 10, r: 14, fs: 20 }); }).join(''); };
  S[1] = function () {
    var s = t.light(), FEE = { fs: 40, h: 74, w: 128, r: 20, d: 11, pad: 20 };
    s += t.person('c1p', CUSTOMER, { on: 2, off: 5, wait: 0 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 5, wait: '@error' }, HERE) + t.tag(96, 604, 'Customer', '', { on: 2, off: 5, wait: '@customer' });
    s += t.says(296, 40, ['How much is', 'the late fee?'], { on: 2, off: 5, wait: '@much' }, { size: 28, tail: 34 });
    s += t.sheet(362, 190, 300, 206, 'Help bot', { on: 2, off: 5, wait: '@fee' }) + t.words(394, 256, 32, ['The late fee is'], { on: 4, off: 5, wait: 0 });
    s += t.scene(t.caustic('c1f', 560, 96) + cabinet() + page() + t.card('c1a', '$30', Object.assign({ kind: 'me' }, FEE)) + t.card('c1h', '$30', Object.assign({ kind: 'hot' }, FEE)), { on: 0 }, 'c1c');
    s += t.typing('c1d', 396, 296, { on: 2, off: 4, wait: '@late' });
    s += t.sure(586, 206, { on: 4, off: 5, wait: '@sure' }) + t.stamp(566, 350, 'Old fee', { on: 4, off: 5, wait: '@error' }, -4) + t.log(392, 432, 'bot.log: 0 errors', { on: 4, off: 5, wait: '@error+400' });
    s += t.name(84, 84, ['The index'], ['Your pages, cut into pieces', 'that a program can search'], { on: 5, wait: '@index' }, '@cut', 116);
    s += t.promise(92, 424, [['Build it', '@build'], ['Search it', '@search'], ['Keep it up to date', '@keep']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: P.x, y: P.y + 226, z: -300, s: 1.2 }; }, CP = { x: 0, y: 14, z: 3 }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); };
    var OPEN = 84, IN = t.on(A, Object.assign({}, C[4], { z: 54, y: C[4].y - 30 })), UP = t.on(A, { x: C[4].x, y: C[4].y - 74, z: 96 }), R = { x: 470, y: 340, z: 60, rz: -3 }, F = { x: 860, y: 560, z: 120, ry: -14, rz: -6, s: 1.16 };
    function cab(P, o, mv, at) { t.move('c1w', false, [[0, P]]); t.move('c1t', false, [[0, t.on(P, { x: 0, y: -148, z: 3 })]]); C.forEach(function (q, j) { t.move('c1k' + j, false, [[0, t.on(P, j === 4 && o ? Object.assign({}, q, { z: OPEN }) : q)]]); }); }
    // n: 1 = the page has the new fee; o: the drawer is open; h: the place of the old fee
    function rest(P, G, n, o, h) { cab(P, o); t.move('c1f', false, [[0, foot(P)]]); t.move('c1g', false, [[0, G]]); t.move('c1o', false, [n ? hide : [0, CP]]); t.move('c1n', false, [n ? [0, CP] : hide]); t.move('c1a', false, [hide]); t.move('c1h', false, [h ? [0, h] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, P0, 0, 0); },
      1: function (mv) {
        rest(A, P1, 1, 0); if (!mv) return; var a = Math.max(L(1, '@twenty', 100), 1500);
        t.move('c1w', true, [[0, A0, t.OUT], [1600, A]]); t.move('c1t', true, [[0, t.on(A0, { x: 0, y: -148, z: 3 }), t.OUT], [1600, t.on(A, { x: 0, y: -148, z: 3 })]]); C.forEach(function (q, j) { t.move('c1k' + j, true, [[0, t.on(A0, q), t.OUT], [1600, t.on(A, q)]]); }); t.move('c1f', true, [[0, foot(A0), t.OUT], [1600, foot(A)]]);
        t.move('c1g', true, [[0, P0, t.OUT], [1500, P1]]); t.move('c1o', true, [[0, CP], [a, CP, t.IN], [a + 260, tiny(CP)]]); t.move('c1n', true, [[0, tiny(CP)], [a + 240, tiny(CP), t.OUT], [a + 460, Object.assign({}, CP, { s: 1.16 }), t.IO], [a + 760, CP]]);
        t.sway('c1c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.6, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); });
      },
      2: function (mv) { rest(A, PS, 1, 0); t.move('c1g', mv, [[0, P1, t.IO], [800, PS]]); if (mv) t.dots('c1d', mv, L(2, '@late', 0) * k.RATE, 2600); },
      3: function (mv) {
        rest(A, PS, 1, 1, UP); var a = L(3, '@looks', 200), b = Math.max(L(3, '@old', 200), a + 700), q = C[4], up = [[0, tiny(IN)], [b, tiny(IN), t.OUT], [b + 260, IN, t.IO], [b + 760, UP], [b + 900, UP]];
        t.move('c1k4', mv, [[0, t.on(A, q)], [a, t.on(A, q), t.IO], [a + 620, t.on(A, Object.assign({}, q, { z: OPEN }))]]);
        // the fee comes out of the drawer in blue, and it turns to clay above it
        if (mv) { t.move('c1a', true, up.slice(0, 4).concat([[b + 761, tiny(UP)]])); t.move('c1h', true, [[0, tiny(UP)], [b + 759, tiny(UP)], [b + 760, UP], [b + 900, UP]]); }
      },
      4: function (mv) { rest(A, PS, 1, 1, R); var a = L(4, '@says', 300); t.move('c1h', mv, [[0, UP], [a, UP, t.IO], [a + 520, { x: 740, y: 262, z: 170, ry: -8, rz: 3 }, t.IO], [a + 1050, R]]); },
      5: function (mv) { rest(A, PS, 1, 1, F); t.move('c1h', mv, [[0, R, t.IO], [900, F]]); },
      6: function (mv) { rest(A, PS, 1, 1, F); var a = L(6, '@keep', 0); t.move('c1h', mv, [[0, F], [a, F, t.IO], [a + 320, Object.assign({}, F, { y: F.y - 26, rz: 3 }), t.IO], [a + 800, F]]); }
    } };
  };
})();
