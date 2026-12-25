/* Step 1, the opening: two agents as solid blocks at the ends of a glass table. The first one puts the same question on the table again and again, a heavy limit falls on the pile, and the second one gives an invented answer. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var SAM = Object.assign({}, k.CAST.Sam, { pose: 'type' }), HERE = { x: 182, y: 1000, z: 9.4 };
  var P = { x: 880, y: 330, rx: -10, ry: -14 }, A = t.on(P, { x: -212, y: -4, z: 10 }), B = t.on(P, { x: 212, y: -4, z: 10 }), M = 5, card = function (i) { return t.on(P, { x: (i % 2 ? 7 : -7), y: 68 - i * 29, z: -20 }); }, LIM = t.on(P, { x: 0, y: -116, z: 70 }), OUT = { x: 1010, y: 556, z: 60, rx: -10, ry: -14 };
  S[1] = function () {
    var s = t.light(), i, cards = '';
    for (i = 0; i < M; i++) cards += t.solid('c1c' + i, 'Find the bill', 186, 27, i % 2 ? 'sky' : 'sand', { d: 60, fs: 21, r: 8 });
    s += t.person('c1p', SAM, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, SAM, { mood: 'sad' }), { on: 4, off: 6, wait: '@invents' }, HERE) + t.tag(92, 604, 'Sam', 'developer', { on: 1, off: 6, wait: '@developer' });
    s += t.scene(t.shade('c1f', 640, 84, .15) + t.glass('c1g', 640, 236, '', { d: 104, r: 34, e: 11 }) + t.solid('c1a', 'Agent 1', 150, 150, 'violet', { d: 60, fs: 28, r: 20, sub: 'finds the bill' }) + t.solid('c1b', 'Agent 2', 150, 150, 'mint', { d: 60, fs: 28, r: 20, sub: 'proposes' }) + cards + t.solid('c1l', 'Limit', 210, 64, 'slate', { d: 70, fs: 30, r: 16 }) + t.solid('c1o', 'Pay bill: NONE', 290, 84, 'blue', { d: 28, fs: 34, r: 18 }) + t.solid('c1x', 'Pay bill: NONE', 290, 84, 'clay', { d: 28, fs: 34, r: 18 }), { on: 0 }, 'c1z');
    s += t.says(318, 52, ['Pay the', 'power bill'], { on: 1, off: 6, wait: '@pay' }, { size: 28, tail: 34 }) + t.log(610, 580, '0 errors', { on: 5, off: 6, wait: '@no' });
    s += t.name(84, 86, ['Multi-agent', 'frameworks'], ['A library that connects', 'several agents'], { on: 6, wait: '@multi' }, '@framework', 78) + t.promise(92, 430, [['What a framework does', '@framework'], ['What it does not do', '@not'], ['When one agent is better', '@one']], 7);
    function rest(n) {
      t.move('c1f', false, [[0, { x: P.x + 10, y: 480, z: -160 }]]); t.move('c1g', false, [[0, P]]); t.move('c1a', false, [[0, n ? A : GONE]]); t.move('c1b', false, [[0, n ? B : GONE]]);
      for (var j = 0; j < M; j++) t.move('c1c' + j, false, [[0, n > 1 ? card(j) : GONE]]); t.move('c1l', false, [[0, n > 2 ? LIM : GONE]]); t.move('c1o', false, [[0, GONE]]); t.move('c1x', false, [[0, n > 3 ? OUT : GONE]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; var a = L(1, '@two', 0); t.move('c1a', true, t.drop(A, a, 640, 150)); t.move('c1b', true, t.drop(B, a + 320, 640, 150));
        t.sway('c1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@looks', 0), z = Math.max(600, (L(2, '@again#2', 400) - a) / 5); for (var j = 0; j < M; j++) { var o = Object.assign({}, A, { z: 90, s: .001 }), c = a + j * z; t.move('c1c' + j, true, [[0, o], [c, o], [c + 90, Object.assign({}, o, { s: .5 }), t.IO], [c + 560, card(j)]]); } },
      3: function (mv) { rest(3); if (mv) t.move('c1l', true, t.drop(LIM, L(3, '@limit', 0), 680, 190)); },
      4: function (mv) { rest(4); if (!mv) return; var a = L(4, '@says', -900), o = Object.assign({}, B, { z: 90, s: .001 }), way = [[0, o], [a, o], [a + 100, Object.assign({}, o, { s: .4 }), t.IO], [a + 900, OUT], [a + 2200, OUT]]; t.move('c1o', true, way); t.move('c1x', true, way); t.tint('c1o', 'c1x', way, Math.max(a + 1100, L(4, '@none', 0)), 260); },
      5: function () { rest(5); }, 6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();
