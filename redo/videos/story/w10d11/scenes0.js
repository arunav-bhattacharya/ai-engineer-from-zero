/* Step 1, the opening, in the studio look: a tower of solid blocks. The page is the floor, the quote stands on it, and the answer of the app stands on top. A new version of the page pushes the old one out, so the quote and the answer fall. At the end, the tower stands again on the new page. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, NONE = { x: 0, y: 0, o: 0 }, HERE = { x: 186, y: 1000, z: 9.4 }, RY = -17, RX = -7;
  var P = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0, ry: RY, rx: RX }, m); }, CX = 880, PG = P(CX, 480), QT = P(CX, 388, 10), AN = P(CX, 292, 20), LOW = P(CX, 378, 20), OUT = P(CX - 60, 700, -300, { s: .001 }), IN = P(1640, 480), QF = P(716, 566, 110, { rz: -7 }), AF = P(1050, 572, 110, { rz: 8 });
  S[1] = function () {
    var s = t.light(), KA = Object.assign({}, k.CAST.Kate, { pose: 'phone' });
    s += t.person('c1p', KA, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, KA, { mood: 'sad' }), { on: 2, off: 6, wait: '@bill' }, HERE) + t.tag(96, 604, 'Kate', 'customer', { on: 1, off: 6, wait: '@customer' });
    s += t.says(332, 92, ['What does City Power', 'charge for a late payment?'], { on: 1, off: 6, wait: '@asks' }) + t.sheet(344, 232, 214, 140, 'Her bill', { on: 2, off: 6, wait: '@but' }) + t.words(374, 300, 58, ['2%'], { on: 2, off: 6, wait: '@two' });
    s += t.scene(t.shade('c1u', 470, 90, .16) + t.solid('c1a', 'Page of City Power', 400, 76, 'slate', { d: 150, fs: 30, r: 18 }) + t.solid('c1b', 'The new page', 400, 76, 'mint', { d: 150, fs: 30, r: 18 }) + t.solid('c1s', 'Quote: “1.5%”', 270, 76, 'violet', { d: 96, fs: 29, r: 18 }) + t.solid('c1t', 'Quote: “1.5%”', 270, 76, 'clay', { d: 96, fs: 29, r: 18 }) + t.solid('c1m', 'App: 1.5%', 224, 88, 'blue', { d: 80, fs: 34, r: 20 }) + t.solid('c1n', 'App: 1.5%', 224, 88, 'clay', { d: 80, fs: 34, r: 20 }) + t.solid('c1v', 'Quote: “2%”', 270, 76, 'violet', { d: 96, fs: 29, r: 18 }) + t.solid('c1w', 'App: 2%', 224, 88, 'blue', { d: 80, fs: 34, r: 20 }), { on: 0 }, 'c1c');
    s += t.note(880, 352, 'Old quote, no proof', { on: 5, off: 6, wait: '@proof' });
    s += t.name(84, 96, ['The evidence', 'ledger'], ['Each quote gets a row,', 'and each row gets a check'], { on: 6, wait: 0 }, '@ledger', 92) + t.promise(92, 446, [['One row for each quote', '@row'], ['Four checks', '@checks'], ['Three verdicts', '@verdicts']], 6);
    function rest(n) {
      var f = n === 4 || n === 5, e = n >= 6, g = { x: CX + 110 }, m = function (p, q) { t.move(p, false, [[0, q]]); };
      m('c1u', { x: e ? CX + 116 : CX + 6, y: 560, z: -120 }); m('c1a', n < 4 ? PG : NONE); m('c1b', f ? PG : e ? P(CX + 110, 480) : NONE); m('c1s', n === 3 ? QT : NONE); m('c1t', f ? QF : NONE); m('c1m', n === 2 ? LOW : n === 3 ? AN : NONE); m('c1n', f ? AF : NONE); m('c1v', e ? P(CX + 110, 388, 10) : NONE); m('c1w', e ? P(CX + 110, 292, 20) : NONE);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); if (!mv) return; t.move('c1a', true, [[0, P(CX, 440, 60, { ry: RY - 14 }), t.OUT], [1400, PG]]); t.sway('c1c', 42000, [[0, {}, 'ease-in-out'], [.5, { ry: -2, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 42000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (mv) t.move('c1m', true, t.drop(LOW, Math.max(20, L(2, '@app', 0)), 620, 160)); },
      // the quote slides under the answer
      3: function (mv) { rest(3); if (!mv) return; var a = Math.max(20, L(3, '@reads', 0)); t.move('c1m', true, [[0, LOW], [a, LOW, t.IO], [a + 500, P(CX, 276, 20), t.IO], [a + 1300, P(CX, 276, 20), t.IN], [a + 1500, AN]]); t.move('c1s', true, [[0, P(1640, 388, 10)], [a + 400, P(1640, 388, 10), t.OUT], [a + 1200, QT]]); },
      // the new page pushes the old one out
      4: function (mv) { rest(4); if (!mv) return; var a = Math.max(900, L(4, '@changed', 0)), f = a + 520, x = Math.max(20, Math.min(a - 1000, L(4, '@exact', 0))), w1 = [[0, QT], [x, QT, t.OUT], [x + 260, Object.assign({}, QT, { z: 70 }), t.IO], [x + 800, QT], [f, QT, t.IN], [f + 420, QF, t.OUT], [f + 540, Object.assign({}, QF, { y: QF.y - 12 }), t.IN], [f + 660, QF]], w2 = [[0, AN], [f + 60, AN, t.IN], [f + 560, AF, t.OUT], [f + 700, Object.assign({}, AF, { y: AF.y - 14 }), t.IN], [f + 840, AF]];
        t.move('c1a', true, [[0, PG], [a, PG, t.IO], [a + 760, P(CX - 420, 500, -260, { s: .4 }), t.IN], [a + 1000, OUT], [a + 1010, OUT]]); t.move('c1b', true, [[0, IN], [a, IN, t.OUT], [a + 900, PG]]);
        t.move('c1s', true, w1); t.tint('c1s', 'c1t', w1, f, 260); t.move('c1m', true, w2); t.tint('c1m', 'c1n', w2, f + 100, 260); },
      5: function () { rest(5); },
      6: function (mv) { rest(6); if (!mv) return; var g = P(CX + 110, 480), z = function (p) { return Object.assign({}, p, { s: .001 }); }; t.move('c1b', true, [[0, PG], [60, PG, t.IO], [900, g]]); t.move('c1t', true, [[0, QF], [20, QF, t.IN], [380, z(QF)], [390, z(QF)]]); t.move('c1n', true, [[0, AF], [20, AF, t.IN], [380, z(AF)], [390, z(AF)]]);
        t.move('c1v', true, t.drop(P(CX + 110, 388, 10), Math.max(1000, L(6, '@row', -200)), 560, 160)); t.move('c1w', true, t.drop(P(CX + 110, 292, 20), Math.max(1700, L(6, '@checks', 0)), 560, 160)); }
    } };
  };
})();
