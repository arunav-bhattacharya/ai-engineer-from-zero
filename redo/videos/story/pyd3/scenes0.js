/* Step 1, the opening, in the studio look: a customer sees a wrong bill. Two texts slide together on a track and make 1001.5. Then a glass gate opens the first text, and a right number comes out */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.jn;
  var CUSTOMER = { pose: 'phone', top: '#B0757C', topD: '#935C64', hair: '#C2A27E', cut: 'long', glasses: 1, skin: '#EBC3A5', skinD: '#D6A888', pants: '#39435C', pantsD: '#2D364C' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var P0 = { x: 890, y: 420, z: -260, ry: 34, rx: -34 }, P1 = { x: 926, y: 404, z: -80, ry: -16, rx: -28, s: .9 };
  S[1] = function () {
    var s = t.light();
    s += t.person('p1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('p1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 5, wait: '@thousand' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(G.html('j1'), { on: 0 }, 'j1m');
    s += t.sheet(300, 34, 290, 122, 'You paid', { on: 1, off: 5, wait: '@pays' }) + t.words(331, 112, 30, ['$100 + $1.50'], { on: 1, off: 5, wait: '@hundred' }) + t.sheet(330, 172, 290, 132, 'Your bill', { on: 2, off: 5, wait: '@bill' }) + t.words(361, 252, 38, ['$1001.50'], { on: 2, off: 5, wait: '@thousand' });
    s += t.stamp(800, 130, 'No error', { on: 3, off: 5, wait: '@error' }, -5) + t.note(720, 620, 'Two texts, side by side', { on: 4, off: 5, wait: '@side' });
    s += t.name(84, 86, ['Validation'], ['Open each value from outside,', 'and check it before you use it'], { on: 5, wait: '@validation' }, '@opens', 104);
    s += t.promise(92, 478, [['What types in Python do', '@types'], ['How to check data', '@check'], ['Where: at the door', '@door']], 6);
    function rest(P, st) { t.move('j1g', false, [[0, P]]); G.set('j1', st); }
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, { a: 'a0', b: 'b0' }); },
      1: function (mv) { rest(P1, { a: 'a0', b: 'b0' }); t.move('j1g', mv, [[0, P0, t.OUT], [1700, P1]]); if (mv) ['p1p', 'p1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(P1, { j: 'j' }); if (!mv) return; var a = L(2, '@thousand', 0), wa = [[0, G.p.a0], [a, G.p.a0, t.IN], [a + 520, G.p.a1]], wb = [[0, G.p.b0], [a, G.p.b0, t.IN], [a + 520, G.p.b1]]; t.move('j1a', true, wa.concat([[a + 700, G.p.a1], [a + 710, G.GONE]])); t.move('j1b', true, wb.concat([[a + 700, G.p.b1], [a + 710, G.GONE]])); t.move('j1j', true, [[0, G.GONE], [a + 690, G.GONE], [a + 700, G.p.j, t.OUT], [a + 900, Object.assign({}, G.p.j, { z: 90 }), t.IO], [a + 1300, G.p.j]]); },
      3: function () { rest(P1, { j: 'j' }); },
      4: function (mv) { rest(P1, { a: 'a0', b: 'b0' }); if (!mv) return; var a = 200; t.move('j1j', true, [[0, G.p.j], [a, G.p.j], [a + 10, G.GONE]]); t.move('j1a', true, [[0, G.GONE], [a, G.GONE], [a + 10, G.p.a1, t.OUT], [a + 600, G.p.a0]]); t.move('j1b', true, [[0, G.GONE], [a, G.GONE], [a + 10, G.p.b1, t.OUT], [a + 600, G.p.b0]]); },
      5: function (mv) { rest(P1, { gl: 'gl', n: 'out' }); if (!mv) return; var a = L(5, '@opens', 0), b = Math.max(a + 900, L(5, '@checks', 0)); t.move('j1b', true, [[0, G.p.b0], [200, G.p.b0, t.IN], [600, Object.assign({}, G.p.b0, { x: 420, o: 0 })]]); t.move('j1gl', true, t.drop(G.p.gl, Math.max(300, a - 700), 700, 200)); t.move('j1a', true, [[0, G.p.a0], [a, G.p.a0, t.IO], [a + 700, G.p.mid], [b, G.p.mid], [b + 10, G.GONE]]); t.move('j1n', true, [[0, G.GONE], [b, G.GONE], [b + 10, G.p.mid], [b + 500, G.p.mid, t.IO], [b + 1200, G.p.out]]); },
      6: function () { rest(P1, { gl: 'gl', n: 'out' }); }
    } };
  };
})();
