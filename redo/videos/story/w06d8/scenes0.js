/* Step 1, the opening, in the studio look: the tall block of the own code turns, and a small closed box stands there, the framework. The answer comes, but the card with its source tips on the way, turns to clay and falls on the floor. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 300, H = 400, BW = 290, BH = 216;
  var CUSTOMER = { pose: 'phone', top: '#6F8F6B', topD: '#587255', hair: '#8C8A88', cut: 'crop', glasses: 1, skin: '#D9A987', skinD: '#C08E6B', wears: 'cardigan', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var A0 = { x: 900, y: 324, z: -120, ry: -54, rx: -6 }, A = { x: 900, y: 324, ry: -30, rx: -6 }, B = { x: 984, y: 356, ry: -30, rx: -6 };
  var thing = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  var word = function (x, y, z, q, c, w, a) { return '<div class="a t" style="left:' + x + 'px;top:' + y + 'px;width:' + (w || 240) + 'px;text-align:' + (a || 'left') + ';font-size:' + z + 'px;font-weight:720;letter-spacing:-.02em;color:' + (c || '#1B2438') + ';white-space:nowrap;transform:translateZ(2px)">' + q + '</div>'; };
  // the code of the bot: a thick sheet with many lines
  var code = function () { var s = '', w = [150, 210, 118, 190, 226, 140, 90, 200, 170, 222, 126, 184, 208, 96], c = ['#C9D7EE', '#A9C3F0', '#DDE5F2', '#C9D7EE']; w.forEach(function (q, i) { s += '<div class="a" style="left:' + (-114 + (i % 4 === 1 || i % 5 === 3 ? 22 : 0)) + 'px;top:' + (-88 + i * 18) + 'px;width:' + q * .94 + 'px;height:8px;border-radius:4px;background:' + c[i % 4] + ';transform:translateZ(2px)"></div>'; }); return thing('c1w', t.solid('', '', W, H, 'slate', { d: 60, r: 28 }) + word(-114, -168, 27, 'Your code') + word(-114, -132, 25, '129 lines', '#4680DB') + s); };
  // the framework: a closed box with a lid
  var kit = function () { return thing('c1b', t.solid('', '', BW, BH, 'sky', { d: 150, r: 26 }) + thing('c1k', t.solid('', '', BW + 18, 46, 'blue', { d: 168, r: 16 })) + word(-112, -30, 31, 'Framework') + word(-112, 14, 25, '10 lines', '#3767B8')); };
  S[1] = function () {
    var s = t.light(), SRC = { icon: 'doc', fs: 26, h: 68, w: 248, r: 20, d: 11, pad: 22 };
    s += t.person('c1p', CUSTOMER, { on: 3, off: 5, wait: 0 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 5, wait: '@gone' }, HERE) + t.tag(96, 604, 'Customer', '', { on: 3, off: 5, wait: '@customer' });
    s += t.sheet(300, 176, 330, 206, 'The bot', { on: 1, off: 3, wait: '@answer' }) + t.words(332, 238, 52, ['$30'], { on: 1, off: 3, wait: '@answer' });
    s += t.says(296, 40, ['How much is', 'the late fee?'], { on: 3, off: 5, wait: '@much' }, { size: 28, tail: 34 }) + t.sheet(362, 190, 322, 196, 'Help bot', { on: 3, off: 5, wait: '@late' }) + t.typing('c1d', 396, 280, { on: 3, off: '3@right', wait: '@fee' }) + t.words(394, 254, 52, ['$30'], { on: 3, off: 5, wait: '@right' }) + t.sure(610, 206, { on: 3, off: 5, wait: '@right' });
    s += t.scene(t.caustic('c1f', 540, 92) + code() + kit() + t.shade('c1u', 260, 44, .16) + t.card('c1a', 'late-fees.md', Object.assign({ kind: 'me' }, SRC)) + t.card('c1h', 'late-fees.md', Object.assign({ kind: 'hot' }, SRC)) + t.card('c1n', 'Name no source', { kind: 'you', fs: 26, h: 70, w: 236, r: 20, d: 12, pad: 24 }), { on: 0 }, 'c1c');
    s += t.stamp(398, 398, 'No source', { on: 4, off: 5, wait: '@gone+500' }, -3) + t.log(392, 484, 'bot.log: 0 errors', { on: 4, off: 5, wait: '@error' });
    s += t.name(84, 84, ['Frameworks'], ['Ready parts, and choices', 'that you do not see'], { on: 5, wait: 0 }, '@choices', 108);
    s += t.promise(92, 424, [['Find the hidden choices', '@find'], ['Change them', '@change'], ['Decide when to use one', '@decide']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P, h) { return { x: P.x, y: P.y + h, z: -300, s: 1.2 }; }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); };
    var OWN = { x: 466, y: 336, z: 60, rz: -2 }, OUT = t.on(B, { x: -60, y: 30, z: 40 }), MID = { x: 720, y: 330, z: 130, ry: -10, rz: -4 }, F = { x: 716, y: 590, z: 70, rx: 40, rz: -7 }, UF = { x: 719, y: 616, z: 30 }, LID = { x: 0, y: -BH / 2 - 12, z: 9 }, OPEN = { x: 0, y: -BH / 2 - 118, z: -40, rx: 24 }, RULE = t.on(B, { x: 0, y: -BH / 2 - 42, z: 20 });
    // m: 0 the code, 1 the box; f: the source lies on the floor; o: the box is open
    function rest(m, f, o) { t.move('c1w', false, [m ? hide : [0, A]]); t.move('c1b', false, [m ? [0, B] : hide]); t.move('c1k', false, [[0, o ? OPEN : LID]]); t.move('c1f', false, [[0, foot(m ? B : A, m ? 150 : 236)]]); t.move('c1a', false, [hide]); t.move('c1h', false, [f ? [0, F] : hide]); t.move('c1u', false, [f ? [0, UF] : hide]); t.move('c1n', false, [o ? [0, RULE] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); t.move('c1w', false, [[0, A0]]); },
      1: function (mv) {
        rest(0); t.move('c1a', false, [[0, OWN]]); if (!mv) return; var a = L(1, '@source', 400), u = t.on(A, { x: -40, y: 40, z: 30, o: undefined });
        t.move('c1w', true, [[0, A0, t.OUT], [1500, A]]); t.move('c1a', true, [[0, tiny(u)], [a, tiny(u), t.OUT], [a + 260, Object.assign({}, u, { z: 90 }), t.IO], [a + 1000, OWN]]);
        t.sway('c1c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.6, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); });
      },
      2: function (mv) {
        rest(1); t.move('c1a', false, [[0, OWN]]); if (!mv) return; var a = L(2, '@framework', 300);
        // the block turns away and gets small, the box turns to the viewer at the same place
        t.move('c1w', true, [[0, A], [a, A, t.IN], [a + 420, Object.assign({}, A, { ry: 60, s: .5 })], [a + 421, tiny(A)]]); t.move('c1b', true, [[0, tiny(B)], [a + 420, tiny(B)], [a + 421, Object.assign({}, B, { ry: -100, s: .6 }), t.OUT], [a + 1150, B]]);
      },
      3: function (mv) { rest(1); t.move('c1a', mv, [[0, OWN, t.IN], [500, Object.assign({}, OWN, { x: OWN.x - 60, y: 260, s: .001 })]]); if (mv) t.dots('c1d', mv, L(3, '@fee', 0) * k.RATE, 1600); if (!mv) t.move('c1a', false, [hide]); },
      4: function (mv) {
        rest(1, 1); if (!mv) return; var a = 120, d = Math.max(L(4, '@gone', 150), a + 900), up = Object.assign({}, MID, { y: MID.y - 14, rz: -12 });
        t.move('c1a', true, [[0, tiny(OUT)], [a, tiny(OUT), t.OUT], [a + 260, OUT, t.IO], [d, MID], [d + 1, tiny(MID)]]);
        t.move('c1h', true, [[0, tiny(MID)], [d - 1, tiny(MID)], [d, MID, t.IO], [d + 220, up, t.IN], [d + 820, F, t.OUT], [d + 950, Object.assign({}, F, { y: F.y - 18, rx: 32, rz: -10 }), t.IN], [d + 1090, F]]); t.move('c1u', true, [[0, Object.assign({ o: 0 }, UF)], [d + 500, Object.assign({ o: 0 }, UF)], [d + 830, UF]]);
      },
      5: function (mv) { rest(1, 1, 1); if (!mv) return; var a = L(5, '@choices', 500), z = tiny(t.on(B, { x: 0, y: -30, z: -40 })); t.move('c1k', true, [[0, LID], [a, LID, t.IO], [a + 700, OPEN]]); t.move('c1n', true, [[0, z], [a + 380, z, t.OUT], [a + 1100, RULE]]); },
      6: function (mv) { rest(1, 1, 1); var a = L(6, '@find', 0); t.move('c1n', mv, [[0, RULE], [a, RULE, t.IO], [a + 320, Object.assign({}, RULE, { y: RULE.y - 18, z: RULE.z + 60 }), t.IO], [a + 800, RULE]]); }
    } };
  };
})();
