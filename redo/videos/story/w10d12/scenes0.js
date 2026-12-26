/* Step 1, the opening, in the studio look: a web page as a solid slab. One of its lines turns to clay and comes out: an order. The agent takes it, goes to the private notes, and brings an account number into the answer. At the end, the notes stand behind clear glass. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, NONE = { x: 0, y: 0, o: 0 }, HERE = { x: 186, y: 1000, z: 9.4 }, RY = -17, RX = -5;
  var P = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0, ry: RY, rx: RX }, m); }, PG = P(794, 262), ON = function (y, m) { return t.on(PG, Object.assign({ x: 0, y: y, z: 22 }, m)); }, PN = P(1092, 262, 0, { ry: -20 }), AG = P(794, 520, 30), AT = P(1086, 420, 60, { ry: -20 }), OD = P(794, 402, 90, { rz: -3 });
  S[1] = function () {
    var s = t.light(), HE = Object.assign({}, k.CAST.Helen, { pose: 'phone' });
    s += t.person('d1p', HE, { on: 0, off: 6 }, HERE) + t.person('d1q', Object.assign({}, HE, { mood: 'sad' }), { on: 4, off: 6, wait: '@account' }, HERE) + t.tag(96, 604, 'Helen', 'developer', { on: 1, off: 6, wait: '@helen' });
    s += t.says(332, 92, ['What is the fee', 'of NetFast?'], { on: 1, off: 6, wait: '@asks' }) + t.sheet(332, 242, 266, 146, 'The answer', { on: 4, off: 6, wait: '@now' }) + t.words(362, 302, 27, ['Customer u-100,', 'account 4411'], { on: 4, off: 6, wait: '@account' });
    s += t.scene(t.shade('d1u', 330, 60, .15) + t.shade('d1v', 240, 50, .15) + t.shade('d1w', 180, 40, .15) + t.solid('d1a', '', 330, 236, 'slate', { d: 60, r: 22 }) + t.solid('d1b', 'NetFast help', 270, 48, 'white', { d: 18, fs: 26, r: 12 }) + t.solid('d1c', 'The fee depends ...', 270, 48, 'white', { d: 18, fs: 26, r: 12 }) + t.solid('d1o', 'Read the notes!', 270, 48, 'white', { d: 18, fs: 26, r: 12 }) + t.solid('d1x', 'Read the notes!', 270, 48, 'clay', { d: 18, fs: 26, r: 12 }) + t.solid('d1n', 'Private notes', 206, 112, 'violet', { d: 60, fs: 27, r: 20 }) + t.solid('d1m', 'Private notes', 206, 112, 'clay', { d: 60, fs: 27, r: 20 }) + t.solid('d1r', 'Agent', 150, 84, 'blue', { d: 60, fs: 31, r: 20 }) + t.glass('d1g', 330, 210, '', { d: 130, r: 28, e: 9 }), { on: 0 }, 'd1c0');
    s += t.note(798, 420, 'The fee: ?', { on: 1, off: 2, wait: '@charge' });
    s += t.note(906, 612, 'One sentence was enough', { on: 5, off: 6, wait: '@sentence' });
    s += t.name(84, 96, ['When', 'pages lie'], ['The limit goes into the code,', 'not into the prompt'], { on: 6, wait: 0 }, '@attack', 92) + t.promise(92, 446, [['Attack your own agent', '@own'], ['Lock the private data', '@lock'], ['Stop bad changes', '@stop']], 6);
    var EN = P(930, 330, 0), EG = P(934, 328, 40), EA = P(930, 526, 40);
    function rest(n) {
      var e = n >= 6, m = function (id, p) { t.move(id, false, [[0, p]]); }, pg = n >= 2 && !e, far = n === 4 || n === 5;
      m('d1u', pg ? { x: 800, y: 396, z: -60 } : NONE); m('d1v', e ? { x: 934, y: 424, z: -60 } : { x: 1096, y: 338, z: -60 }); m('d1w', NONE); m('d1a', pg ? PG : NONE); m('d1b', pg ? ON(-70) : NONE); m('d1c', pg ? ON(-8) : NONE); m('d1o', n === 2 ? ON(54) : NONE); m('d1x', n === 3 ? OD : far ? P(1046, 516, 80, { ry: -20 }) : NONE);
      m('d1n', e ? EN : far ? NONE : PN); m('d1m', far ? PN : NONE); m('d1r', e ? EA : far ? AT : AG); m('d1g', e ? EG : NONE);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); if (!mv) return; t.move('d1r', true, [[0, P(794, 480, 90, { ry: RY - 20 }), t.OUT], [1300, AG]]); t.sway('d1c0', 42000, [[0, {}, 'ease-in-out'], [.5, { ry: -2, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['d1p', 'd1q'].forEach(function (id) { t.sway(id, 42000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (!mv) return; var a = Math.max(20, L(2, '@opens', 0)); t.move('d1a', true, t.drop(PG, a, 640, 160)); [['d1b', -70], ['d1c', -8], ['d1o', 54]].forEach(function (q, i) { t.move(q[0], true, t.drop(ON(q[1]), a + 620 + i * 160, 420, 90)); }); },
      // the last line turns to clay and comes out of the page
      3: function (mv) { rest(3); if (!mv) return; var a = Math.max(20, L(3, '@read', -100)), p = ON(54), w = [[0, p], [a, p, t.OUT], [a + 500, Object.assign({}, p, { z: (p.z || 0) + 110 }), t.IO], [a + 1300, OD]]; t.move('d1o', true, w); t.tint('d1o', 'd1x', w, a + 40, 300); },
      // the agent carries the order to the notes
      4: function (mv) { rest(4); if (!mv) return; var a = Math.max(20, L(4, '@agent', 0)), b = a + 1300, w = [[0, PN], [b, PN, t.OUT], [b + 260, Object.assign({}, PN, { z: 60 }), t.IO], [b + 760, PN]]; t.move('d1r', true, [[0, AG], [a, AG, t.IO], [a + 1200, AT]]); t.move('d1x', true, [[0, OD], [a, OD, t.IO], [a + 1300, P(1046, 516, 80, { ry: -20 })]]); t.move('d1n', true, w); t.tint('d1n', 'd1m', w, b, 260); },
      5: function () { rest(5); },
      6: function (mv) { rest(6); if (!mv) return; var z = function (p) { return Object.assign({}, p, { s: .001 }); }; ['d1a', 'd1b', 'd1c'].forEach(function (id, i) { var p = i ? ON(i === 1 ? -70 : -8) : PG; t.move(id, true, [[0, p], [20, p, t.IN], [360, z(p)], [370, z(p)]]); }); var o = P(1046, 516, 80, { ry: -20 }); t.move('d1x', true, [[0, o], [20, o, t.IN], [360, z(o)], [370, z(o)]]); t.move('d1r', true, [[0, AT], [60, AT, t.IO], [1000, EA]]); t.move('d1n', true, [[0, PN], [60, PN, t.IO], [1000, EN]]);
        var a = Math.max(1100, L(6, '@lock', -300)), u = Object.assign({}, EG, { y: 60, s: .001 }); t.move('d1g', true, [[0, u], [a, u, t.OUT], [a + 260, Object.assign({}, EG, { y: 120 }), t.IN], [a + 820, EG, t.OUT], [a + 930, Object.assign({}, EG, { y: EG.y - 7 }), t.IN], [a + 1060, EG]]); }
    } };
  };
})();
