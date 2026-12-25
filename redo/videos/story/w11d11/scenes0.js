/* Step 1, the opening, in the studio look: a customer asks about a dog, and the app finds no rule. Twelve pages stand in a row, and page two has the rule. A short glass covers only the last four pages. Then a long glass covers all of them. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.row12, N = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  var CUSTOMER = { pose: 'phone', top: '#C07F6E', topD: '#A56A5B', hair: '#3A2A22', cut: 'pony', skin: '#C99470', skinD: '#B07F5D', pants: '#39435C', pantsD: '#2D364C' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var P0 = { x: 950, y: 400, z: -260, ry: -50, rx: -14 }, P1 = { x: 930, y: 398, z: -70, ry: -22, rx: -13, s: .92 }, P2 = { x: 920, y: 398, z: -70, ry: -22, rx: -13, s: .92 };
  S[1] = function () {
    var s = t.light();
    s += t.person('p1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('p1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 6, wait: '@rule' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(G.html('p1', N, 1), { on: 0 }, 'p1m');
    s += t.says(296, 40, ['Can I keep a dog', 'in this flat?'], { on: 1, off: 6, wait: '@dog' }, { size: 28, tail: 34 });
    s += t.sheet(330, 172, 270, 132, 'Contract app', { on: 2, off: 6, wait: '@says' }) + t.words(361, 256, 30, ['Not mentioned'], { on: 2, off: 6, wait: '@mention' });
    s += t.tag(700, 236, 'Page 2', 'no dogs', { on: 3, off: 6, wait: '@rule' }) + t.stamp(488, 340, 'No error', { on: 4, off: 6, wait: '@error' }, -5) + t.note(960, 604, 'It reads mostly this part', { on: 5, off: 6, wait: '@last' });
    s += t.name(84, 86, ['Long', 'context'], ['What goes in,', 'and what the model finds'], { on: 6, wait: '@long' }, '@goes', 116);
    s += t.promise(92, 478, [['What a long text costs', '@costs'], ['What a model skips', '@skips'], ['How to test yours', '@test']], 7);
    function rest(P, q) { G.pose('p1', P); G.set('p1', q, 1); }
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, {}); },
      1: function (mv) { rest(P1, {}); t.move('p1g', mv, [[0, P0, t.OUT], [1600, P1]]); if (mv) ['p1p', 'p1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(P1, {}); },
      3: function (mv) { rest(P1, {}); var a = L(3, '@page', 0); t.move('p1t1', mv, [[0, G.t(1)], [a, G.t(1), t.OUT], [a + 420, G.t(1, 74), t.IO], [a + 1700, G.t(1, 74), t.IN], [a + 2050, G.t(1)]]); },
      4: function (mv) { rest(P1, {}); if (!mv) return; var a = L(4, '@full', 0); for (var i = 0; i < 12; i++) t.move('p1t' + i, true, [[0, G.t(i)], [a + i * 70, G.t(i), t.OUT], [a + i * 70 + 200, G.t(i, 26), t.IO], [a + i * 70 + 460, G.t(i)]]); },
      5: function (mv) { rest(P1, { w: 1, bad: 1 }); if (!mv) return; var a = L(5, '@read', 0); t.move('p1w', true, t.drop(G.w, a, 680, 190)); var way = [[0, G.t(1)], [100, G.t(1)]]; t.move('p1t1', true, way); t.tint('p1t1', 'p1bad', way, a + 700, 260); },
      6: function (mv) { rest(P2, { w: 1, a: 1 }); if (!mv) return; var a = L(6, '@very', 0); t.move('p1g', true, [[0, P1], [300, P1, t.IO], [1100, P2]]); var way = [[0, G.t(1)], [100, G.t(1)]]; t.move('p1bad', true, way); t.tint('p1bad', 'p1t1', way, a + 800, 260); t.move('p1a', true, t.drop(G.a, a, 760, 220)); },
      7: function () { rest(P2, { w: 1, a: 1 }); }
    } };
  };
})();
