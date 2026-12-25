/* Step 1, the opening, in the studio look: two agents and a ticket between them. The label with the number of the payment tears off, turns to clay and falls. So the coin lands in the box of the power bill, and the box of the water bill stays empty. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var CUSTOMER = { pose: 'phone', top: '#5B7B9A', topD: '#48637E', hair: '#2F2624', cut: 'bob', glasses: 1, skin: '#E3BC9F', skinD: '#C99E80', wears: 'cardigan', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var A = { x: 816, y: 176, rx: -8, ry: -20 }, B = { x: 1096, y: 176, rx: -8, ry: -20 }, WB = { x: 846, y: 444, rx: -10, ry: -20 }, PB = { x: 1086, y: 444, rx: -10, ry: -20 };
  S[1] = function () {
    var s = t.light(), TK = { kind: 'you', fs: 26, h: 70, w: 150, r: 16, d: 10, pad: 20 }, TG = { fs: 24, h: 54, w: 150, r: 14, d: 9, pad: 16 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@right' }, HERE) + t.tag(96, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.says(296, 34, ['PAY-0043 failed.', 'Please pay that bill again.'], { on: 1, off: 6, wait: '@payment' }, { size: 27, tail: 34 });
    s += t.scene(t.caustic('c1f', 700, 100) + t.solid('c1a', 'Agent 1', 176, 116, 'violet', { d: 84, r: 24, fs: 27, sub: 'plans' }) + t.solid('c1b', 'Agent 2', 176, 116, 'violet', { d: 84, r: 24, fs: 27, sub: 'pays' }) + t.glass('c1w', 216, 164, '', { d: 90, r: 28, e: 8 }) + t.glass('c1v', 216, 164, '', { d: 90, r: 28, e: 8 }) + t.shade('c1u', 170, 34, .16) + t.card('c1t', 'Ticket', TK) + t.card('c1g', 'PAY-0043', Object.assign({ kind: 'me' }, TG)) + t.card('c1h', 'PAY-0043', Object.assign({ kind: 'hot' }, TG)) + t.solid('c1c', '$84.20', 160, 92, 'blue', { d: 44, r: 20, fs: 29 }), { on: 0 }, 'c1z');
    s += t.note(846, 556, 'Water bill', { on: 4, off: 6, wait: '@water' }) + t.note(1086, 556, 'Power bill', { on: 4, off: 6, wait: '@power' });
    s += t.sheet(362, 184, 330, 176, 'Answer', { on: 5, off: 6, wait: '@answer' }) + t.words(394, 248, 36, ['Done, it is', 'scheduled.'], { on: 5, off: 6, wait: '@done' }) + t.sure(616, 204, { on: 5, off: 6, wait: '@right' }) + t.stamp(500, 356, 'Wrong bill', { on: 5, off: 6, wait: '@error' }, -4) + t.log(392, 448, 'app.log: 0 errors', { on: 5, off: 6, wait: '@error+400' });
    s += t.name(84, 84, ['Test the', 'team'], ['Look at the result first,', 'then at the way to it'], { on: 6, wait: 0 }, '@team', 100);
    s += t.promise(92, 464, [['Test a team of agents', '@test'], ['Find the one that failed', '@failed'], ['Keep the fault away', '@keep']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, T0 = { x: 850, y: 290, z: 130, rz: -2 }, TM = { x: 952, y: 276, z: 170, rz: 2 }, T1 = { x: 1090, y: 290, z: 130, rz: -1 }, tag = function (P) { return Object.assign({}, P, { y: P.y + 58, z: P.z + 14, rz: 4 }); };
    var F = { x: 660, y: 592, z: 80, rx: 40, rz: -9 }, UF = { x: 663, y: 616, z: 40 }, IN = t.on(PB, { x: 0, y: 14, z: -20 }), COIN = { x: 1096, y: 280, z: 60, ry: -20, rx: -8 };
    // n: 0 nothing, 1 the ticket at agent 1, 2 the ticket at agent 2 with no label, 3 also the coin in the box
    function rest(n) { [['c1a', A], ['c1b', B], ['c1w', WB], ['c1v', PB]].forEach(function (q) { t.move(q[0], false, [[0, q[1]]]); }); t.move('c1f', false, [[0, { x: 966, y: 560, z: -300, s: 1.2 }]]); t.move('c1t', false, [n === 1 ? [0, T0] : n === 2 ? [0, T1] : hide]); t.move('c1g', false, [n === 1 ? [0, tag(T0)] : hide]); t.move('c1h', false, [n > 1 ? [0, F] : hide]); t.move('c1u', false, [n > 1 ? [0, UF] : hide]); t.move('c1c', false, [n > 2 ? [0, IN] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(0); if (!mv) return; [['c1a', A], ['c1b', B], ['c1w', WB], ['c1v', PB]].forEach(function (q, i) { t.move(q[0], true, [[0, Object.assign({}, q[1], { ry: -58, z: -160 })], [i * 90 + 1, Object.assign({}, q[1], { ry: -58, z: -160 }), t.OUT], [1300 + i * 90, q[1]]]); });
        t.sway('c1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(1); if (!mv) return; var a = L(2, '@ticket', 200), u = tiny({ x: 820, y: 190, z: 110 }); t.move('c1t', true, [[0, u], [a, u, t.OUT], [a + 620, T0]]); t.move('c1g', true, [[0, tiny(tag(T0))], [a + 420, tiny(tag(T0)), t.OUT], [a + 800, tag(T0)]]); },
      3: function (mv) {
        rest(2); if (!mv) return; var a = 200, d = Math.max(L(3, '@loses', 0), a + 700), g = tag(TM);
        t.move('c1t', true, [[0, T0], [a, T0, t.IO], [d, TM, t.IO], [d + 900, T1]]); t.move('c1g', true, [[0, tag(T0)], [a, tag(T0), t.IO], [d, g], [d + 1, tiny(g)]]);
        t.move('c1h', true, [[0, tiny(g)], [d - 1, tiny(g)], [d, g, t.IO], [d + 200, Object.assign({}, g, { y: g.y + 10, rz: -14 }), t.IN], [d + 900, F, t.OUT], [d + 1030, Object.assign({}, F, { y: F.y - 16, rx: 32, rz: -12 }), t.IN], [d + 1160, F]]); t.move('c1u', true, [[0, tiny(UF)], [d + 560, tiny(UF)], [d + 900, UF]]);
      },
      4: function (mv) { rest(3); if (!mv) return; var a = L(4, '@pays', 100), U = Object.assign({}, COIN, { s: .001 }); t.move('c1t', true, [[0, T1, t.IN], [500, tiny({ x: 1096, y: 196, z: 110 })]]); t.move('c1c', true, [[0, U], [a, U, t.OUT], [a + 300, COIN, t.IN], [a + 820, IN, t.OUT], [a + 920, Object.assign({}, IN, { y: IN.y - 8 }), t.IN], [a + 1020, IN]]); },
      5: function (mv) { rest(3); t.glow('c1wr', mv, L(5, '@error', 0), 1600); },
      6: function (mv) { rest(3); var a = L(6, '@find', 0); t.move('c1h', mv, [[0, F], [a, F, t.IO], [a + 320, Object.assign({}, F, { y: F.y - 26, z: 140, rx: 22, rz: 3 }), t.IO], [a + 900, F]]); }
    } };
  };
})();
