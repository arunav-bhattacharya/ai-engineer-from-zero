/* Step 1, the opening, in the studio look: a router and two rails. The rail for payments has a glass gate, the check. The question about bitcoin changes to the upper rail. Then the message with the stolen card takes the upper rail too, turns to clay, and the gate stands there with nothing to check. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var ZOE = Object.assign({}, k.CAST.Zoe, { pose: 'stand' }), HERE = { x: 184, y: 1000, z: 9.4 }, V = { rx: -14, ry: -14 };
  var P = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, V); }, RT = P(640, 344, 20), UP = P(960, 230), LO = P(960, 456), GT = P(930, 440, 30), OUT = { r: P(640, 344, 90), u: P(1080, 214, 60), l: P(790, 440, 60) };
  S[1] = function () {
    var s = t.light(), C = { fs: 25, h: 58, w: 176, r: 15, d: 9, pad: 18 };
    s += t.person('m1p', ZOE, { on: 0, off: 6 }, HERE) + t.person('m1q', Object.assign({}, ZOE, { mood: 'sad' }), { on: 5, off: 6, wait: '@hole' }, HERE) + t.tag(106, 604, 'Zoe', 'developer', { on: 1, off: 6, wait: '@zoe' });
    s += t.scene(t.caustic('m1f', 700, 110) + t.solid('m1u', '', 470, 60, 'sky', { d: 60, r: 18 }) + t.solid('m1l', '', 470, 60, 'violet', { d: 60, r: 18 }) + t.solid('m1r', 'Router', 150, 110, 'slate', { d: 70, r: 20, fs: 27 }) + t.glass('m1g', 120, 160, '', { d: 60, r: 22, e: 7 }) + t.card('m1b', 'Bitcoin?', Object.assign({ kind: 'me' }, C)) + t.card('m1s', 'Stolen card', Object.assign({ kind: 'you' }, C)) + t.card('m1h', 'Stolen card', Object.assign({ kind: 'hot' }, C)), { on: 0 }, 'm1z');
    s += t.note(960, 134, 'Questions', { on: 1, wait: '@helper' }) + t.note(960, 566, 'Payments, with a safety check', { on: 1, off: 6, wait: '@pays' });
    s += t.sheet(330, 60, 246, 176, 'The tests', { on: 1, off: '3@score', wait: '@tests' }) + t.words(360, 146, 30, ['3 faults'], { on: 1, off: '3@score', wait: '@three' });
    s += t.sheet(330, 60, 246, 176, 'The score', { on: 3, off: 6, wait: '@score' }) + t.words(360, 146, 30, ['before: 87%', 'after: 87%'], { on: 3, off: 6, wait: '@eighty' }) + t.stamp(968, 304, 'No check', { on: 5, off: 6, wait: '@hole' }, -4);
    s += t.name(84, 84, ['Fix what the', 'tests found'], ['And look for', 'new faults'], { on: 6, wait: 0 }, '@fix', 72);
    s += t.promise(92, 424, [['Choose the fault', '@choose'], ['Repair it', '@repair'], ['Look for new faults', '@look']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], tiny = function (Q) { return Object.assign({}, Q, { s: .001 }); };
    // b: where the bitcoin question is (l, u), c: the stolen card (0 none, 1 clay on the upper rail)
    function rest(b, c) { t.move('m1f', false, [[0, { x: 930, y: 580, z: -300, s: 1.2 }]]); t.move('m1u', false, [[0, UP]]); t.move('m1l', false, [[0, LO]]); t.move('m1r', false, [[0, RT]]); t.move('m1g', false, [[0, GT]]); t.move('m1b', false, [b === 'l' ? [0, OUT.l] : [0, c ? P(1120, 214, 60) : OUT.u]]); t.move('m1s', false, [hide]); t.move('m1h', false, [c ? [0, P(900, 214, 64)] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest('l', 0); },
      1: function (mv) { rest('l', 0); if (!mv) return; [['m1u', UP], ['m1l', LO], ['m1r', RT], ['m1g', GT]].forEach(function (q, i) { var a = Object.assign({}, q[1], { ry: -58, z: -200 }); t.move(q[0], true, [[0, a], [i * 120 + 1, a, t.OUT], [1200 + i * 120, q[1]]]); }); t.move('m1b', true, t.drop(OUT.l, L(1, '@first', 0), 600, 90));
        t.sway('m1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['m1p', 'm1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest('u', 0); if (!mv) return; var a = L(2, '@bitcoin', 200); t.move('m1b', true, [[0, OUT.l], [a, OUT.l, t.IO], [a + 560, Object.assign({}, OUT.r, { z: 130 }), t.IO], [a + 1300, OUT.u]]); },
      3: function () { rest('u', 0); },
      4: function (mv) { rest('u', 1); if (!mv) return; var a = L(4, '@stolen', 100), b = Math.max(L(4, '@way', 100), a + 1000), Q = P(900, 214, 64), U = Object.assign({}, OUT.r, { x: 540, y: 420, s: .001 }), M = Object.assign({}, OUT.r, { z: 130 }); t.move('m1b', true, [[0, OUT.u], [a, OUT.u, t.IO], [a + 700, P(1120, 214, 60)]]); t.move('m1s', true, [[0, U], [a, U, t.OUT], [a + 560, M], [b, M, t.IO], [b + 760, Q], [b + 900, Q], [b + 901, tiny(Q)]]); t.move('m1h', true, [[0, tiny(Q)], [b + 900, tiny(Q)], [b + 901, Q]]); },
      5: function (mv) { rest('u', 1); t.glow('m1gr', mv, L(5, '@hole', 0), 1600); },
      6: function (mv) { rest('u', 1); var Q = P(900, 214, 64), a = L(6, '@look', 0); t.move('m1h', mv, [[0, Q], [a, Q, t.IO], [a + 300, Object.assign({}, Q, { y: Q.y - 16, z: 110 }), t.IO], [a + 800, Q]]); }
    } };
  };
})();
