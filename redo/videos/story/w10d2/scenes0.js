/* Step 1, the opening, in the studio look: a worried customer sends a fair message, and the word filter stops it. The message of a stranger slides through. Then three filters stand in a row, thin to thick: the fair message goes through, and the other one stops. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.lane;
  var CUSTOMER = { pose: 'phone', top: '#6F8F6B', topD: '#587455', hair: '#A9562F', cut: 'bob', skin: '#EFC7A6', skinD: '#D9AD8A', pants: '#39435C', pantsD: '#2D364C' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var P0 = { x: 968, y: 420, z: -260, ry: -58, rx: -14 }, P1 = { x: 940, y: 392, z: -90, ry: -34, rx: -14, s: .82 }, P2 = { x: 930, y: 396, z: -90, ry: -34, rx: -14, s: .8 }, IN = -262, OUT = 210, END = 276;
  S[1] = function () {
    var s = t.light();
    s += t.person('l1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('l1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 6, wait: '@refuses' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(G.html('l1'), { on: 0 }, 'l1m');
    s += t.says(296, 40, ['Somebody tried to hack', 'a power company. Is my', 'payment safe?'], { on: 1, off: 6, wait: '@hack' }, { size: 26, tail: 34 });
    s += t.sheet(330, 214, 262, 116, 'Bank chat', { on: 3, off: 6, wait: '@refuses' }) + t.words(361, 290, 30, ['I cannot help'], { on: 3, off: 6, wait: '@refuses' });
    s += t.tag(330, 356, 'Bad word', 'hack', { on: 3, off: 6, wait: '@hack' }) + t.tag(330, 418, 'Stranger', 'gets it', { on: 4, off: 6, wait: '@shows' }) + t.note(800, 612, 'It looks only for bad words', { on: 5, off: 6, wait: '@only' });
    s += t.name(84, 96, ['Guardrails'], ['Checks around an AI model,', 'cheap ones first'], { on: 6, wait: '@guardrails' }, '@checks', 100);
    s += t.promise(92, 400, [['How to order the checks', '@order'], ['How to count their mistakes', '@count'], ['What a filter can never do', '@never']], 7);
    var foot = function (P) { return { x: P.x, y: P.y + 122, z: P.z - 120 }; };
    function rest(P, q) { t.move('l1g', false, [[0, P]]); t.move('l1f', false, [[0, foot(P)]]); G.set('l1', q); }
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, { w: 1 }); },
      1: function (mv) { rest(P1, { w: 1 }); t.move('l1g', mv, [[0, P0, t.OUT], [1500, P1]]); t.move('l1f', mv, [[0, foot(P0), t.OUT], [1500, foot(P1)]]);
        if (mv) ['l1p', 'l1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(P1, { w: 1, fair: IN }); t.move('l1fair', mv, t.drop(G.b(IN), L(2, '@payment', 0), 620, 150)); },
      3: function (mv) { rest(P1, { w: 1, stop: IN + 60 }); if (!mv) return; var a = Math.max(300, L(3, '@refuses', 0)), way = [[0, G.b(IN)], [a, G.b(IN), t.IN], [a + 420, G.b(-122), t.OUT], [a + 900, G.b(IN + 60)]]; t.move('l1fair', true, way); t.tint('l1fair', 'l1stop', way, a + 420, 240); },
      4: function (mv) { rest(P1, { w: 1, stop: IN + 60, thief: OUT }); var a = L(4, '@asks', 0), far = Object.assign(G.b(-30), { z: -84 }); t.move('l1thief', mv, [[0, G.gone], [a, Object.assign(G.b(IN + 40), { z: -90, s: .001 }), t.OUT], [a + 420, Object.assign(G.b(IN + 40), { z: -90 }), t.IO], [a + 1300, far, 'linear'], [a + 2300, G.b(OUT)]]); },
      5: function () { rest(P1, { w: 1, stop: IN + 60, thief: OUT }); },
      6: function (mv) { rest(P2, { p: 1 }); if (!mv) return; var a = L(6, '@stand', 0); t.move('l1g', true, [[0, P1], [300, P1, t.IO], [1200, P2]]); t.move('l1f', true, [[0, foot(P1)], [300, foot(P1), t.IO], [1200, foot(P2)]]);
        t.move('l1stop', true, [[0, G.b(IN + 60), t.IN], [360, Object.assign(G.b(IN + 60), { s: .001 })]]); t.move('l1thief', true, [[0, G.b(OUT), t.IN], [360, Object.assign(G.b(OUT), { s: .001 })]]); t.move('l1w', true, [[0, G.w(), t.IN], [420, Object.assign(G.w(), { s: .001 })]]); t.move('l1cw', true, [[0, G.cw, t.IN], [420, Object.assign({}, G.cw, { s: .001 })]]);
        [0, 1, 2].forEach(function (i) { t.move('l1p' + i, true, t.drop(G.p(i), a + i * 420, 620, 170)); t.move('l1c' + i, true, t.drop(G.c(i), a + i * 420, 620, 170)); }); },
      7: function (mv) { rest(P2, { p: 1, fair: END }); var a = L(7, '@order', 0); t.move('l1fair', mv, [[0, G.gone], [a, Object.assign(G.b(-330), { s: .001 }), t.OUT], [a + 420, G.b(-330), 'linear'], [a + 2900, G.b(END)]]); }
    } };
  };
})();
