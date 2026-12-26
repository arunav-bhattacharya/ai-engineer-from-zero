/* Step 1, the opening, in the studio look: four rounds drop into a row, the design round turns red when the clock ends, then a mail with a no falls in front of them, and its back is empty. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var YOU = { pose: 'phone', top: '#7C6F9B', topD: '#655A80', hair: '#2A2A33', cut: 'crop', skin: '#D9A681', skinD: '#BE8C68', wears: 'jumper', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var N = ['Call', 'Design', 'Code', 'Project'], V = { rx: -10, ry: -16 }, P = function (i, dy, z) { return Object.assign({ x: 560 + i * 178, y: 300 + (dy || 0), z: z || 0 }, V); }, M = Object.assign({ x: 830, y: 306, z: 220 }, V), B = function (i) { return Object.assign({ x: 560 + i * 178, y: 246, z: -190 }, V); };
  S[1] = function () {
    var s = t.light();
    s += t.person('g1p', YOU, { on: 0, off: 6 }, HERE) + t.person('g1q', Object.assign({}, YOU, { mood: 'sad' }), { on: 4, off: 6, wait: '@no' }, HERE) + t.tag(100, 604, 'You', '', { on: 1, off: 6, wait: '@you' });
    s += t.scene(t.caustic('g1f', 760, 110) + t.shade('g1s', 640, 50, .16) + N.map(function (n, i) { return t.solid('g1b' + i, n, 156, 190, 'sky', { d: 60, r: 20, fs: 28 }); }).join('') + t.solid('g1c', 'Design', 156, 190, 'clay', { d: 60, r: 20, fs: 28 }) + t.solid('g1m', 'Thank you, but no', 470, 210, 'sand', { d: 40, r: 22, fs: 36 }), { on: 0 }, 'g1z');
    s += t.note(826, 116, 'One day, four rounds', { on: 2, off: 4, wait: '@row' }) + t.stamp(560, 456, 'Time is over', { on: 3, off: 4, wait: '@clock' }, -4) + t.log(840, 440, 'cost: not said', { on: 3, off: 4, wait: '@cost' }) + t.log(840, 494, 'failures: not said', { on: 3, off: 4, wait: '@failures' });
    s += t.note(826, 116, 'The mail, two days later', { on: 4, off: 6, wait: '@mail' }) + t.stamp(850, 470, 'No reason', { on: 4, off: 6, wait: '@why' }, -4);
    s += t.name(84, 84, ['The final', 'mock'], ['A test interview', 'at home'], { on: 6, wait: 0 }, '@final', 80);
    s += t.promise(92, 464, [['Run all the rounds', '@run'], ['Find the weak point', '@find'], ['Know what to repair', '@repair']], 6);
    var tiny = function (Q) { return Object.assign({}, Q, { s: .001 }); }, GONE = [0, { x: 0, y: 0, o: 0 }];
    var E = function (i) { return Object.assign({ x: 660 + i * 150, y: 320, z: 0 }, V); };
    // a: 0 = all blue in the row, 1 = the design round is red, 2 = the mail stands in front, 3 = the row at the right side
    function rest(a) { var pos = a === 3 ? E : a === 2 ? B : P; t.move('g1f', false, [[0, { x: 850, y: 560, z: -300, s: 1.2 }]]); t.move('g1s', false, [[0, { x: 850, y: 540, z: -160 }]]); N.forEach(function (n, i) { t.move('g1b' + i, false, [i === 1 && a || a === 2 ? GONE : [0, a === 3 ? Object.assign(pos(i), { s: .86 }) : pos(i)]]); }); t.move('g1c', false, [a && a !== 2 ? [0, a === 3 ? Object.assign(pos(1), { s: .86 }) : pos(1)] : GONE]); t.move('g1m', false, [a === 2 ? [0, M] : GONE]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(0); if (!mv) return; N.forEach(function (n, i) { t.move('g1b' + i, true, t.drop(P(i), 500 + i * 420, 640, 120)); });
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(0); if (!mv) return; ['@call', '@design', '@code', '@project'].forEach(function (w, i) { var a = L(2, w, 0); t.move('g1b' + i, true, [[0, P(i)], [a, P(i), t.IO], [a + 260, P(i, -26, 60), t.IO], [a + 680, P(i)]]); }); },
      3: function (mv) { rest(1); if (!mv) return; var a = L(3, '@clock', 0), Q = P(1); t.move('g1b1', true, [[0, Q], [a, Q], [a + 1, tiny(Q)]]); t.move('g1c', true, [[0, tiny(Q)], [a, tiny(Q)], [a + 1, Q, t.IO], [a + 280, P(1, 14, 90), t.IO], [a + 760, Q]]); },
      4: function (mv) { rest(2); if (!mv) return; var a = L(4, '@mail', 0); N.forEach(function (n, i) { t.move(i === 1 ? 'g1c' : 'g1b' + i, true, [[0, P(i)], [a, P(i), t.IN], [a + 420, tiny(Object.assign({}, P(i), { y: 340 }))]]); }); t.move('g1m', true, t.drop(M, a, 700, 160)); },
      5: function (mv) { rest(2); if (!mv) return; var a = L(5, '@not', 0); t.move('g1m', true, [[0, M], [a, M, t.IO], [a + 360, Object.assign({}, M, { ry: -30, z: 250 }), t.IO], [a + 1000, M]]); },
      6: function (mv) { rest(3); if (!mv) return; t.move('g1m', true, [[0, M, t.IN], [500, tiny(Object.assign({}, M, { y: 200 }))]]); N.forEach(function (n, i) { t.move(i === 1 ? 'g1c' : 'g1b' + i, true, [[0, tiny(E(i))], [300 + i * 120, tiny(E(i)), t.OUT], [1000 + i * 120, Object.assign(E(i), { s: .86 })]]); }); }
    } };
  };
})();
