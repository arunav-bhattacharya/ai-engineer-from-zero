/* Step 1, the opening, in the studio look: the texts of two customers stand on one floor. The bot takes the three that fit best, and two of them belong to a stranger: they turn to clay. At the name of the topic, a solid filter stands in the floor, the texts of the stranger stay behind it, and three texts of this customer come through. */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, L = k.when, mix = t.mix;
  var CUSTOMER = { pose: 'phone', top: '#8E78A8', topD: '#745F8E', hair: '#6B3F2A', cut: 'bob', skin: '#E3BC9E', pants: '#3F4B66', pantsD: '#323D56' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 850, y: 450, z: -160, rx: 48, rz: -26, s: .84 }, A = { x: 844, y: 460, rx: 36, rz: -9, s: .8 }, Z = { x: 940, y: 334, rx: 36, rz: -9, s: .74 };
  // the order of filter_demo.py: 1 is the best match; own texts are 0, 4 and 6
  var OWN = [0, 4, 6], N = 8, ALL = [0, 1, 2, 3, 4, 5, 6, 7];
  S[1] = function () {
    var s = v.light(), tx = function (id, kind, w) { return v.solid(id, w, 146, 90, kind, { d: 34, fs: 36, r: 15 }); };
    s += v.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + v.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += v.scene(v.solid('c1f', '', 720, 430, 'slate', { d: 26, r: 28 }) + ALL.map(function (i) { return tx('c1t' + i, OWN.indexOf(i) < 0 ? 'sand' : 'blue', OWN.indexOf(i) < 0 ? 'Other' : 'Yours'); }).join('') + [1, 2].map(function (i) { return tx('c1x' + i, 'clay', 'Other'); }).join('') + v.solid('c1g', 'Filter', 640, 56, 'mint', { d: 70, fs: 36, r: 16 }), { on: 0 }, 'c1c', [1700, '60% 45%']);
    s += v.says(326, 44, ['When does my', 'AutoPay run?'], { on: 1, off: 6, wait: '@asks' }, { size: 30, tail: 40 });
    s += v.sheet(384, 192, 426, 122, 'Your bot', { on: 4, off: 6, wait: '@writes'.replace('writes', 'answer') }, 1) + v.words(416, 250, 34, ['Two dates of a stranger'], { on: 4, off: 6, wait: '@answer' }) + v.note(1010, 250, 'Your tests: one customer', { on: 5, off: 6, wait: '@show' });
    s += v.name(84, 78, ['RAG at', 'scale'], ['System design for a', 'chatbot that searches'], { on: 6, wait: 150 }, '@design', 104) + v.promise(92, 474, [['Say the numbers out loud', '@numbers'], ['Put the filter in its place', '@filter'], ['Plan for failures', '@failures']], 7);
    var HID = { x: 0, y: 0, o: 0 }, F = function (C) { return v.on(C, { x: 0, y: 0, z: -34 }); };
    var CELL = function (C, i, z) { return v.on(C, { x: -243 + (i % 4) * 162, y: -138 + Math.floor(i / 4) * 108, z: z || 0 }); }, TRAY = function (C, j, z) { return v.on(C, { x: -162 + j * 162, y: 142, z: z === undefined ? 30 : z }); }, GATE = function (C) { return v.on(C, { x: 0, y: 50, z: 30 }); }, ROW = function (C, i) { return v.on(C, { x: -243 + (i % 4) * 162, y: -150 + Math.floor(i / 4) * 104, z: 0 }); };
    function put(id, P) { v.move(id, false, [[0, P || HID]]); }
    function base(C) { put('c1f', F(C)); ALL.forEach(function (i) { put('c1t' + i, CELL(C, i)); }); ['c1x1', 'c1x2', 'c1g'].forEach(function (id) { put(id); }); }
    function took(bad) { base(A); [0, 1, 2].forEach(function (i) { put('c1t' + i, bad && i ? null : TRAY(A, i)); }); if (bad) [1, 2].forEach(function (i) { put('c1x' + i, TRAY(A, i)); }); }
    function safe(C) { put('c1f', F(C)); [1, 2, 3, 5, 7].forEach(function (i) { put('c1t' + i, ROW(C, i)); }); OWN.forEach(function (i, j) { put('c1t' + i, TRAY(C, j)); }); ['c1x1', 'c1x2'].forEach(function (id) { put(id); }); put('c1g', GATE(C)); }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); },
      1: function (mv) { base(A); if (mv) { v.move('c1f', true, [[0, F(A0), v.IO], [1700, F(A)]]); /* at "my", the texts of this customer rise one after the other */ ALL.forEach(function (i) { var j = OWN.indexOf(i), b = Math.max(1900, L(1, '@my', 0)) + j * 320, Q = CELL(A, i); v.move('c1t' + i, true, [[0, CELL(A0, i), v.IO], [1700, Q]].concat(j < 0 ? [] : [[b, Q, v.IO], [b + 320, CELL(A, i, 70), v.IO], [b + 860, Q]])); }); v.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); v.sway('c1p', 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); } },
      2: function (mv) { took(); if (mv) [0, 1, 2].forEach(function (i) { var a = L(2, '@three', 0) + i * 260, P = CELL(A, i), Q = TRAY(A, i); v.move('c1t' + i, true, [[0, P], [a, P, v.OUT], [a + 340, mix(CELL(A, i, 90), {}), v.IO], [a + 980, TRAY(A, i, 110), v.IN], [a + 1220, Q]]); }); },
      3: function (mv) { took(1); if (mv) [1, 2].forEach(function (i) { var a = L(3, '@two', 0) + (i - 1) * 260, Q = TRAY(A, i); v.move('c1t' + i, true, t.goes(Q, a)); v.move('c1x' + i, true, t.comes(Q, a, [[a + 260, TRAY(A, i, 70), v.IO], [a + 640, Q]])); }); },
      4: function (mv) { took(1); if (mv) [0, 1, 2].forEach(function (i) { var a = L(4, '@three', 0) + i * 160, Q = TRAY(A, i); v.move((i ? 'c1x' : 'c1t') + i, true, [[0, Q], [a, Q, v.IO], [a + 240, TRAY(A, i, 64), v.IO], [a + 560, Q]]); }); },
      5: function () { took(1); },
      6: function (mv) {
        safe(Z); if (!mv) return; var g = Math.max(2300, L(6, '@searches', 0));
        v.move('c1f', true, [[0, F(A)], [250, F(A), v.IO], [1300, F(Z)]]);
        [1, 2].forEach(function (i) { v.move('c1x' + i, true, [[0, TRAY(A, i)], [250, TRAY(A, i), v.IO], [1200, mix(ROW(Z, i), {})], [1300, mix(ROW(Z, i), { o: 0 })]]); v.move('c1t' + i, true, [[0, mix(ROW(Z, i), { o: 0 })], [1180, mix(ROW(Z, i), { o: 0 })], [1280, ROW(Z, i)]]); });
        [3, 5, 7].forEach(function (i) { v.move('c1t' + i, true, [[0, CELL(A, i)], [250, CELL(A, i), v.IO], [1300, ROW(Z, i)]]); });
        v.move('c1g', true, v.drop(GATE(Z), 1500, 700, 200));
        OWN.forEach(function (i, j) { var a = g + j * 280, P = i ? CELL(A, i) : TRAY(A, 0), R = ROW(Z, i); v.move('c1t' + i, true, [[0, P], [250, P, v.IO], [1300, R], [a, R, v.OUT], [a + 340, mix(R, v.on(Z, { x: -243 + (i % 4) * 162, y: -150 + Math.floor(i / 4) * 104, z: 130 })), v.IO], [a + 940, TRAY(Z, j, 120), v.IN], [a + 1180, TRAY(Z, j)]]); });
      },
      7: function () { safe(Z); }
    } };
  };
})();
