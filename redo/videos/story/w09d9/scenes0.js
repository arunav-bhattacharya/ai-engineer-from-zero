/* Step 1, the opening, in the studio look: the request jumps from agent to agent, and a green answer says that it is done. Then the glass box with the payments turns over, and nothing falls out. At the name of the topic, the request goes to one agent, and from there into the box. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#6F8F6B', topD: '#587455', hair: '#241D1B', cut: 'curly', skin: '#8A5F47', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 836, y: 456, z: -140, rx: -8, ry: -40, s: .84 }, A = { x: 826, y: 514, rx: -14, ry: -9, s: .86 }, Z = { x: 926, y: 340, rx: -14, ry: -11, s: .7 }, AG = [['k', 'Planner', -318], ['h', 'Help<br>agent', -148], ['b', 'Billing<br>agent', 22]], BX = 262;
  S[1] = function () {
    var s = v.light();
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@another' }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1g', 920, 90, .13) + v.solid('c1f', '', 860, 22, 'slate', { d: 120, r: 10 }) + AG.map(function (a) { return v.solid('c1' + a[0], a[1], 152, 116, t.ICE, { d: 80, fs: 29, r: 18 }); }).join('') + v.glass('c1w', 230, 132, '', { d: 90, r: 20, e: 7 }) + v.solid('c1r', 'Pay $84.20', 158, 58, 'sky', { d: 34, fs: 27, r: 14 }) + v.solid('c1x', 'Pay $84.20', 158, 58, 'clay', { d: 34, fs: 27, r: 14 }) + v.solid('c1m', 'Pay $84.20', 158, 58, 'mint', { d: 34, fs: 27, r: 14 }), { on: 0 }, 'c1c');
    s += v.says(326, 44, ['The late fee? And', 'pay my power bill'], { on: 1, off: 6, wait: '@fee' }, { size: 28, tail: 40 });
    s += v.sheet(384, 192, 368, 176, 'Your app', { on: 3, off: 6, wait: '@sounds' }, 1) + v.words(416, 254, 40, ['Fee: $30. Your', 'bill is scheduled'], { on: 3, off: 6, wait: '@thirty' }) + v.sure(688, 208, { on: 3, off: 6, wait: '@scheduled' });
    s += v.note(960, 612, 'Payments: empty', { on: 4, off: 6, wait: '@empty' }) + v.stamp(768, 190, 'Late fee', { on: 5, off: 6, wait: '@another' });
    s += v.name(84, 78, ['Multi-agent', 'system'], ['A team of AI agents', 'with rules in your code'], { on: 6, wait: 150 }, '@needs', 88) + v.promise(92, 474, [['Build such a team', '@build'], ['Set its limits', '@limits'], ['Keep a payment safe', '@safe']], 7);
    var at = function (C, x, y, q) { return v.on(C, { x: x, y: y, z: q === undefined ? -20 : q }); }, HID = { x: 0, y: 0, o: 0 }, FL = function (C) { return at(C, 0, 82, -20); }, SH = function (C) { return { x: C.x, y: C.y + 145 * C.s, z: -280, s: C.s }; }, U = function (C, i) { return at(C, AG[i][2], -92, -10); }, W = function (C) { return at(C, BX, 2, -10); }, IN = function (C) { return at(C, BX, 24, -14); };
    var UP = mix(W(A), { y: W(A).y - 24, rz: 180 }), TIP = mix(W(A), { y: W(A).y - 96, z: 60, rz: 155 });
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { put('c1g', SH(C)); put('c1f', FL(C)); AG.forEach(function (a) { put('c1' + a[0], at(C, a[2], 12)); }); put('c1w', W(C)); put('c1r'); put('c1x'); put('c1m'); }
    function jump(i, j, a) { var P = U(A, i), Q = U(A, j); return [[a, P, v.IO], [a + 330, mix(P, { x: (P.x + Q.x) / 2, y: Math.min(P.y, Q.y) - 46 }), v.IO], [a + 700, Q]]; }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); put('c1r', U(A, 0)); if (mv) { [['c1g', SH], ['c1f', FL], ['c1w', W]].concat(AG.map(function (a) { return ['c1' + a[0], function (C) { return at(C, a[2], 12); }]; })).forEach(function (q) { v.move(q[0], true, [[0, q[1](A0), v.IO], [1500, q[1](A)]]); }); v.move('c1r', true, v.drop(U(A, 0), L(1, '@pay', 0), 700, 190)); v.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { base(A); put('c1r', U(A, 2)); if (mv) v.move('c1r', true, [[0, U(A, 0)]].concat(jump(0, 1, L(2, '@reads', 0)), jump(1, 2, L(2, '@pays', 0)))); },
      3: function (mv) { base(A); put('c1r', U(A, 0)); if (mv) v.move('c1r', true, [[0, U(A, 2)]].concat(jump(2, 1, 200), jump(1, 0, 1000))); },
      4: function (mv) { base(A); put('c1w', UP); put('c1x', U(A, 0)); if (mv) { var a = L(4, '@table', 0), c = L(4, '@talked', 0); v.move('c1w', true, [[0, W(A)], [a, W(A), v.IO], [a + 620, TIP, v.IO], [a + 860, mix(TIP, { rz: 200 }), v.IO], [a + 1080, mix(TIP, { rz: 160 }), v.IO], [a + 1300, mix(TIP, { rz: 186 }), v.IO], [a + 1800, UP]]); v.move('c1r', true, t.goes(U(A, 0), c)); v.move('c1x', true, t.comes(U(A, 0), c, [[c + 420, mix(U(A, 0), { y: U(A, 0).y - 12, z: 40 }), v.IO], [c + 860, U(A, 0)]])); } },
      5: function () { base(A); put('c1w', UP); put('c1x', U(A, 0)); },
      6: function (mv) {
        base(Z); put('c1m', IN(Z)); if (!mv) return; var g = Math.max(2300, L(6, '@who', 0)), P = U(Z, 0), Q = U(Z, 2), I = IN(Z), O = mix(I, { y: I.y - 150 * Z.s, z: I.z + 20 });
        [['c1g', SH], ['c1f', FL]].concat(AG.map(function (a) { return ['c1' + a[0], function (C) { return at(C, a[2], 12); }]; })).forEach(function (q) { v.move(q[0], true, [[0, q[1](A)], [300, q[1](A), v.IO], [1300, q[1](Z)]]); });
        v.move('c1w', true, [[0, UP], [300, UP, v.IO], [1300, W(Z)]]); v.move('c1x', true, [[0, U(A, 0)], [300, U(A, 0), v.IO], [1300, P], [g, P], [g + 60, mix(P, { s: .001 })]]);
        v.move('c1m', true, [[0, mix(P, { s: .001 })], [g, mix(P, { s: .001 })], [g + 60, P, v.IO], [g + 480, mix(P, { x: (P.x + Q.x) / 2, y: Q.y - 50 }), v.IO], [g + 960, Q], [g + 1300, Q, v.IO], [g + 1760, O, 'ease-in'], [g + 2160, I, v.OUT], [g + 2270, mix(I, { y: I.y - 9 }), v.IN], [g + 2380, I]]);
      },
      7: function () { base(Z); put('c1m', IN(Z)); }
    } };
  };
})();
