/* Step 1, the opening, in the studio look: a coin of 19.99 goes through the old machine and comes out the same; the new machine lets one cent fall. The cent stays, and a late fee drops on it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var CUS = { pose: 'phone', top: '#B98A54', topD: '#9C7244', hair: '#5B4636', cut: 'bob', skin: '#EBC3A2', skinD: '#CFA383', wears: 'shirt', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var V = { rx: -10, ry: -16 }, P = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, V); }, OLD = P(640, 236), NEW = P(980, 236), A = P(640, 446, 60), B = P(980, 446, 60), C = P(1150, 470, 90), F = P(960, 560, 160);
  S[1] = function () {
    var s = t.light();
    s += t.person('g1p', CUS, { on: 0, off: 6 }, HERE) + t.person('g1q', Object.assign({}, CUS, { mood: 'sad' }), { on: 4, off: 6, wait: '@late' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.says(276, 40, ['I pay', '$19.99'], { on: 1, off: 6, wait: '@nineteen' }, { size: 27, tail: 34 });
    s += t.scene(t.caustic('g1f', 760, 110) + t.shade('g1s', 640, 50, .14) + t.solid('g1o', 'Python', 250, 190, 'violet', { d: 100, r: 26, fs: 36 }) + t.solid('g1n', 'Kotlin', 250, 190, 'sky', { d: 100, r: 26, fs: 36 }) + t.solid('g1a', '$19.99', 170, 66, 'mint', { d: 24, r: 22, fs: 30 }) + t.solid('g1b', '$19.98', 170, 66, 'clay', { d: 24, r: 22, fs: 30 }) + t.solid('g1c', '1¢', 74, 66, 'sand', { d: 24, r: 28, fs: 26 }) + t.solid('g1l', 'Late fee: $30', 330, 90, 'clay', { d: 40, r: 22, fs: 34 }), { on: 0 }, 'g1z');
    s += t.note(640, 96, 'The old version', { on: 2, off: 6, wait: '@python' }) + t.note(980, 96, 'The new version', { on: 2, off: 6, wait: '@kotlin' }) + t.log(860, 590, 'tests: all green', { on: 2, off: 4, wait: '@green' }) + t.log(558, 508, 'bill: paid', { on: 5, off: 6, wait: '@old' });
    s += t.name(84, 84, ['From Python', 'to Kotlin'], ['Two versions,', 'one result'], { on: 6, wait: 0 }, '@kotlin', 76);
    s += t.promise(92, 464, [['Put the app into Kotlin', '@put'], ['Compare both versions', '@test'], ['Find the lost cent', '@same']], 6);
    var tiny = function (Q) { return Object.assign({}, Q, { s: .001 }); }, G = [0, { x: 0, y: 0, o: 0 }], R = { o: P(760, 236), n: P(1050, 236), a: P(760, 446, 60), b: P(1050, 446, 60) }, small = function (Q) { return Object.assign({}, Q, { s: .86 }); };
    // n: 1 only the old one, 2 both, 3 the coins, 4 the fee, 6 the end
    function rest(n) { var e = n > 5; t.move('g1f', false, [[0, { x: 830, y: 600, z: -300, s: 1.2 }]]); t.move('g1s', false, [[0, { x: 830, y: 576, z: -160 }]]); t.move('g1o', false, [[0, e ? small(R.o) : OLD]]); t.move('g1n', false, [n > 1 ? [0, e ? small(R.n) : NEW] : G]); t.move('g1a', false, [n > 0 ? [0, e ? small(R.a) : A] : G]); t.move('g1b', false, [n > 2 ? [0, e ? small(R.b) : B] : G]); t.move('g1c', false, [n > 2 && !e ? [0, C] : G]); t.move('g1l', false, [n > 3 && !e ? [0, F] : G]); }
    function out(id, M, E, at) { t.move(id, true, [[0, tiny(Object.assign({}, M, { y: 330, z: 40 }))], [at, tiny(Object.assign({}, M, { y: 330, z: 40 })), t.OUT], [at + 300, Object.assign({}, E, { y: 370 }), t.IN], [at + 800, E]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; out('g1a', OLD, A, L(1, '@nineteen', 200)); t.sway('g1z', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (mv) t.move('g1n', true, t.drop(NEW, L(2, '@kotlin', 0), 640, 120)); },
      3: function (mv) { rest(3); if (!mv) return; out('g1b', NEW, B, L(3, '@sends', 0)); out('g1c', NEW, C, L(3, '@cent', 0)); },
      4: function (mv) { rest(4); if (mv) t.move('g1l', true, t.drop(F, L(4, '@late', 0), 700, 120)); },
      5: function (mv) { rest(5); if (!mv) return; var a = L(5, '@fault', 0); t.move('g1c', true, [[0, C], [a, C, t.IO], [a + 300, Object.assign({}, C, { y: C.y - 26, z: 170 }), t.IO], [a + 800, C]]); },
      6: function (mv) { rest(6); if (!mv) return; [['g1o', OLD, R.o], ['g1n', NEW, R.n], ['g1a', A, R.a], ['g1b', B, R.b]].forEach(function (q) { t.move(q[0], true, [[0, q[1], t.IO], [900, small(q[2])]]); }); t.move('g1c', true, [[0, C, t.IN], [500, tiny(C)]]); t.move('g1l', true, [[0, F, t.IN], [500, tiny(F)]]); }
    } };
  };
})();
