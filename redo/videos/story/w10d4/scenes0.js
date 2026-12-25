/* Step 1, the opening, in the studio look: a card number goes into the app, and eight copies come out like the slats of a blind. A dark cover is only on the one for the screen. At the name of the topic, a mask stands in front of the app, and all copies come out covered. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix, CARD = '4111 1111 1111 1111', DARK = ['#6B7893', '#46536E', '#36425C', '#232C42', '#FFFFFF'];
  var CUSTOMER = { pose: 'phone', top: '#8A7BA8', topD: '#6F628C', hair: '#B08A5A', cut: 'bob', skin: '#E2BB9C', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 836, y: 412, z: -140, rx: -6, ry: -36, s: .84 }, A = { x: 822, y: 420, rx: -10, ry: -12, s: .9 }, Z = { x: 922, y: 330, rx: -10, ry: -12, s: .7 }, I = [0, 1, 2, 3, 4, 5, 6, 7];
  S[1] = function () {
    var s = v.light(), sl = function (id, tx, kind, w) { return v.solid(id, tx, w || 292, 42, kind, { d: 26, fs: 26, r: 12 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@stranger' }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.shade('c1g', 760, 90, .13) + sl('c1n', CARD, 'sky') + v.solid('c1a', 'Your<br>app', 200, 190, t.ICE, { d: 120, fs: 36, r: 26 }) + v.solid('c1k', 'PII<br>mask', 130, 150, 'violet', { d: 90, fs: 34, r: 20 }) + sl('c1s', '•••• 1111', DARK) + I.map(function (i) { return sl('c1b' + i, CARD, 'blue') + sl('c1x' + i, CARD, 'clay') + sl('c1m' + i, '•••• 1111', DARK); }).join(''), { on: 0 }, 'c1c');
    s += v.says(326, 44, ['My card was', 'charged twice'], { on: 1, off: 6, wait: '@types' }, { size: 28, tail: 40 });
    s += v.note(560, 612, 'Support screen: safe?', { on: 2, off: 6, wait: '@screen' }) + v.note(900, 160, 'Prompt, log, trace', { on: 3, off: '4@eight', wait: '@prompt' }) + v.stamp(930, 96, '8 full copies', { on: 4, off: 6, wait: '@eight' });
    s += v.name(84, 78, ['PII mask'], ['PII is personal data.', 'Hide it before the first copy'], { on: 6, wait: 150 }, '@hides', 104) + v.promise(92, 474, [['Find all the copies', '@find'], ['Hide the right numbers', '@hide'], ['Close the ways back', '@close']], 7);
    var at = function (C, x, y, z) { return v.on(C, { x: x, y: y, z: z || 0 }); }, HID = { x: 0, y: 0, o: 0 }, AP = function (C) { return at(C, -196, 0, 0); }, IN = function (C) { return mix(at(C, -196, 0, -70), { s: .001 }); }, TOP = function (C) { return at(C, -196, -168, 0); }, CO = function (C, i) { return at(C, 196 + (i % 2 ? 16 : -16), -192 + i * 55, i % 2 ? -10 : 14); }, SC = function (C) { return at(C, -196, 158, 10); }, MA = function (C) { return at(C, -410, 0, 10); }, G = function (C) { return { x: C.x, y: C.y + 250 * C.s, z: -260, s: C.s }; };
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { put('c1g', G(C)); put('c1a', AP(C)); put('c1n'); put('c1s'); put('c1k'); I.forEach(function (i) { put('c1b' + i); put('c1x' + i); put('c1m' + i); }); }
    function fan(id, C, i, a) { var Q = CO(C, i), P = IN(C); v.move(id, true, [[0, P], [a, P], [a + 40, mix(P, { s: C.s * .5 }), v.OUT], [a + 760, Q]]); }
    var AT = [[3, '@prompt', 0], [3, '@log', 0], [3, '@log', 180], [3, '@trace', 0], [3, '@trace', 160], [3, '@trace', 320], [3, '@trace', 480], [4, '@message', 0]];
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); if (mv) { v.move('c1a', true, [[0, AP(A0), v.IO], [1500, AP(A)]]); v.move('c1g', true, [[0, G(A0), v.IO], [1500, G(A)]]); var a = L(1, '@card', 0); v.move('c1n', true, v.drop(TOP(A), a, 640, 110).concat([[a + 1500, TOP(A), v.IO], [a + 2050, mix(at(A, -196, -60, -40), { s: A.s * .6 })], [a + 2120, IN(A)]])); v.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 2 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { base(A); put('c1s', SC(A)); if (mv) { var a = L(2, '@screen', 0), P = IN(A); v.move('c1s', true, [[0, P], [a, P], [a + 40, mix(P, { s: A.s * .5 }), v.OUT], [a + 700, SC(A)]]); } },
      3: function (mv) { base(A); put('c1s', SC(A)); I.slice(0, 7).forEach(function (i) { put('c1b' + i, CO(A, i)); if (mv) fan('c1b' + i, A, i, L(3, AT[i][1], 0) + AT[i][2]); }); },
      4: function (mv) { base(A); put('c1s', SC(A)); I.forEach(function (i) { put('c1b' + i, CO(A, i)); if (!mv) return; if (i === 7) fan('c1b7', A, 7, L(4, '@message', 0)); else { var a = L(4, '@eight', 0) + i * 90, q = CO(A, i); v.move('c1b' + i, true, [[0, q], [a, q, v.IO], [a + 240, mix(q, { z: q.z + 46, x: q.x + 8 }), v.IO], [a + 560, q]]); } }); },
      5: function (mv) { base(A); put('c1s', SC(A)); I.forEach(function (i) { put('c1x' + i, CO(A, i)); if (mv) { var a = L(5, '@lost', 0) + i * 110, q = CO(A, i); v.move('c1b' + i, true, t.goes(q, a)); v.move('c1x' + i, true, t.comes(q, a, [[a + 360, mix(q, { z: q.z + 40 }), v.IO], [a + 700, q]])); } }); },
      6: function (mv) {
        base(Z); put('c1k', MA(Z)); I.forEach(function (i) { put('c1m' + i, CO(Z, i)); }); if (!mv) return; var g = Math.max(2700, L(6, '@hides', 300));
        v.move('c1a', true, [[0, AP(A)], [300, AP(A), v.IO], [1300, AP(Z)]]); v.move('c1g', true, [[0, G(A)], [300, G(A), v.IO], [1300, G(Z)]]); v.move('c1s', true, [[0, SC(A)], [200, SC(A), v.IO], [600, mix(SC(A), { s: .001 })], [620, mix(SC(A), { s: .001, o: 0 })]]);
        I.forEach(function (i) { var q = CO(A, i); v.move('c1x' + i, true, [[0, q], [i * 40, q, v.IO], [500 + i * 40, mix(q, { s: .001 })], [520 + i * 40, mix(q, { s: .001, o: 0 })]]); fan('c1m' + i, Z, i, g + 900 + i * 110); });
        v.move('c1k', true, v.drop(MA(Z), 1350, 700, 200)); var P = at(Z, -410, -150, 0); v.move('c1n', true, [[0, mix(P, { s: .001 })], [g - 700, mix(P, { s: .001 }), v.OUT], [g - 300, P], [g, P, v.IO], [g + 420, mix(at(Z, -410, -40, -40), { s: Z.s * .4 })], [g + 480, mix(at(Z, -410, 0, -60), { s: .001 })]]);
      },
      7: function () { base(Z); put('c1k', MA(Z)); I.forEach(function (i) { put('c1m' + i, CO(Z, i)); }); }
    } };
  };
})();
