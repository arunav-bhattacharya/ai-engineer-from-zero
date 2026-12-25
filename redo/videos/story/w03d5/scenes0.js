/* Step 1, the opening, in the studio look: a payment goes into a solid machine, the payment service. A paid slip comes out, and the reply falls down on its way back. The app sends the payment again, and a second slip comes out in clay. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 330, H = 360, D = 170;
  var CUSTOMER = { pose: 'phone', top: '#5C7FA8', topD: '#48688D', hair: '#7A4A2C', bun: 1, glasses: 1, wears: 'cardigan', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 292, z: -220, ry: -56, rx: -6 }, A = { x: 962, y: 292, ry: -32, rx: -6 };
  // the machine: a block with round corners, from the back to the front, with a display, a slot for the payment and a slot for the slips
  var machine = function () {
    var i, s = '<div class="a d3" id="c1w" style="left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px">', a = function (z, x) { return '<div class="a" style="inset:0;border-radius:44px;transform:translateZ(' + z + 'px);' + x + '"></div>'; };
    for (i = D; i > 0; i -= 3) s += a(-i, 'background:' + (i > D - 4 ? '#AFC2E2' : '#C3D1E9'));
    s += a(0, 'background:linear-gradient(168deg,#FFFFFF 0%,#F6F9FE 55%,#E6EDF8 100%);box-shadow:inset 0 0 0 1.5px rgba(150,170,205,.55)');
    s += '<div class="a t" style="left:34px;top:30px;transform:translateZ(2px);font-size:27px;font-weight:700;color:#1B2438;white-space:nowrap">Payment service</div>';
    s += '<div class="a" style="left:34px;top:92px;width:262px;height:26px;border-radius:13px;transform:translateZ(2px);background:linear-gradient(180deg,#33425F,#55678C)"></div>';
    s += '<div class="a" style="left:34px;top:286px;width:262px;height:26px;border-radius:13px;transform:translateZ(2px);background:linear-gradient(180deg,#33425F,#55678C)"></div>';
    return s + '<div class="a" style="left:34px;top:148px;width:262px;height:106px;border-radius:26px;transform:translateZ(2px);background:linear-gradient(168deg,#E9F0FB,#D8E4F6)"></div><div class="a" id="c1wr" style="inset:-3px;border-radius:47px;transform:translateZ(4px);border:5px solid #4680DB;opacity:0"></div></div>';
  };
  var word = function (id, q, c) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0"><div class="a t" style="left:-125px;top:-33px;width:250px;text-align:center;font-size:50px;font-weight:750;letter-spacing:-.03em;color:' + c + ';white-space:nowrap">' + q + '</div></div>'; };
  var PAY = { icon: 'money', fs: 27, h: 70, w: 212, r: 24, d: 12, pad: 24 }, SLIP = { fs: 27, h: 70, w: 232, r: 20, d: 10, pad: 24 };
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 5, wait: '@customer' }, HERE);
    s += t.tag(96, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.caustic('c1f', 560, 96) + machine() + word('c1n', '$62.40', '#1F3F7A') + word('c1m', '$124.80', '#A14B3A') + t.shade('c1u', 280, 46, .15) + t.shade('c1v', 280, 46, .17) + t.card('c1a', '$62.40', Object.assign({ kind: 'me' }, PAY)) + t.card('c1b', '$62.40', Object.assign({ kind: 'me' }, PAY)) + t.card('c1r', 'Reply: paid', { kind: 'you', fs: 26, h: 66, w: 190, r: 22, d: 11, pad: 22 }) + t.card('c1s', 'Paid $62.40', Object.assign({ kind: 'you' }, SLIP)) + t.card('c1h', 'Paid $62.40', Object.assign({ kind: 'hot' }, SLIP)), { on: 0 }, 'c1c');
    s += t.says(306, 60, ['I pay my bill:', '$62.40'], { on: 1, off: 5, wait: '@pays' }, { size: 30, tail: 34 });
    s += t.note(500, 330, 'No reply', { on: 2, off: '3@sends', wait: '@lost' }) + t.note(500, 330, 'Try again', { on: 3, off: 4, wait: '@again' });
    s += t.stamp(872, 38, 'Paid two times', { on: 4, off: 5, wait: '@two' }, 3) + t.log(388, 330, 'app.log: 0 errors', { on: 4, off: 5, wait: '@no' });
    s += t.name(84, 96, ['Retries'], ['A retry is a second try', 'after a failed call'], { on: 5, wait: '@second' }, '@retry');
    s += t.promise(92, 412, [['Which errors deserve one', '@errors'], ['How long to wait', '@long'], ['How to pay only once', '@pay']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: P.x + 6, y: P.y + 226, z: -300, s: 1.2 }; }, at = function (x, y, z) { return t.on(A, { x: x, y: y, z: z }); };
    var IN = at(0, -76, 34), OUT = at(0, 118, 20), HAND = { x: 470, y: 268, z: 120, rz: -5, s: .96 };
    var S1 = { x: 806, y: 586, z: 70, rx: 44, rz: -7 }, S2 = { x: 1076, y: 596, z: 70, rx: 44, rz: 8 }, FLOOR = { x: 540, y: 598, z: 60, rx: 42, rz: -10 }, under = function (P) { return { x: P.x + 3, y: P.y + 26, z: P.z - 40 }; };
    // the payment leaves the phone, flies to the slot and goes in: it becomes small in the slot
    function pay(id, mv, a) { var z = Object.assign({}, IN, { z: IN.z - 40, s: .001 }); t.move(id, mv, mv ? [[0, Object.assign({}, HAND, { s: .001 })], [a, Object.assign({}, HAND, { s: .001 }), t.OUT], [a + 320, HAND, t.IO], [a + 1200, Object.assign({}, IN, { s: .96 }), t.IN], [a + 1480, z]] : [hide]); }
    // a slip comes out of the lower slot and falls on the floor
    function slip(id, sh, mv, a, F) { var o = Object.assign({}, OUT, { s: .001 }), u = under(F); t.move(id, mv, [[0, o], [a, o, t.OUT], [a + 300, Object.assign({}, OUT, { z: OUT.z + 60 }), t.IN], [a + 760, F, t.OUT], [a + 880, Object.assign({}, F, { y: F.y - 16, rx: 36 }), t.IN], [a + 1010, F]]); t.move(sh, mv, [[0, Object.assign({ o: 0 }, u)], [a + 500, Object.assign({ o: 0 }, u)], [a + 800, u]]); }
    function rest(P, n) {      // n: 0 nothing, 1 the first slip and the reply on the floor, 2 also the second slip
      t.move('c1w', false, [[0, P]]); t.move('c1f', false, [[0, foot(P)]]); t.move('c1a', false, [hide]); t.move('c1b', false, [hide]);
      t.move('c1s', false, [n ? [0, S1] : hide]); t.move('c1u', false, [n ? [0, under(S1)] : hide]); t.move('c1h', false, [n > 1 ? [0, S2] : hide]); t.move('c1v', false, [n > 1 ? [0, under(S2)] : hide]);
      t.move('c1r', false, [n ? [0, FLOOR] : hide]); var c = t.on(P, { x: 0, y: 21, z: 3 }); t.move('c1n', false, [n === 1 ? [0, c] : hide]); t.move('c1m', false, [n > 1 ? [0, c] : hide]);
    }
    function show(id, mv, a) { var c = at(0, 21, 3); t.move(id, mv, [[0, Object.assign({}, c, { s: .001 })], [a, Object.assign({}, c, { s: .001 }), t.OUT], [a + 380, c]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) {
        rest(A, 0); t.move('c1w', mv, [[0, A0, t.OUT], [1700, A]]); t.move('c1f', mv, [[0, foot(A0), t.OUT], [1700, foot(A)]]); pay('c1a', mv, Math.max(L(1, '@sixty', 0), 1700));
        if (mv) { t.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.2 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {
        rest(A, 1); var a = L(2, '@moves', 100), b = L(2, '@reply', 0), e = Math.max(L(2, '@lost', 100), b + 700), o = Object.assign({}, IN, { s: .001 });
        slip('c1s', 'c1u', mv, a, S1); show('c1n', mv, a); t.glow('c1wr', mv, a, 1200);
        t.move('c1r', mv, [[0, o], [b, o, t.OUT], [b + 300, Object.assign({}, IN, { z: IN.z + 60 }), t.IO], [e, { x: 640, y: 262, z: 120, ry: -10, rz: -4 }, t.IN], [e + 560, FLOOR, t.OUT], [e + 700, Object.assign({}, FLOOR, { y: FLOOR.y - 20, rx: 32, rz: -13 }), t.IN], [e + 840, FLOOR]]);
      },
      3: function (mv) { rest(A, 2); var a = L(3, '@sends', 0), b = a + 1500; pay('c1b', mv, a); slip('c1h', 'c1v', mv, b, S2); if (mv) t.move('c1n', true, [[0, at(0, 21, 3)], [b, at(0, 21, 3)], [b + 1, Object.assign(at(0, 21, 3), { s: .001 })]]); show('c1m', mv, b); },
      4: function (mv) { rest(A, 2); var a = L(4, '@two', 200); t.move('c1h', mv, [[0, S2], [a, S2, t.IO], [a + 320, Object.assign({}, S2, { y: S2.y - 30, z: 130, rx: 24, rz: 4 }), t.IO], [a + 900, S2]]); },
      5: function (mv) { rest(A, 2); var a = L(5, '@damage', 200); t.move('c1h', mv, [[0, S2], [a, S2, t.IO], [a + 320, Object.assign({}, S2, { y: S2.y - 30, z: 130, rx: 24, rz: 4 }), t.IO], [a + 900, S2]]); },
      6: function () { rest(A, 2); }
    } };
  };
})();
