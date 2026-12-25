/* Step 1, the opening, in the studio look: a customer asks about the code R03. Six texts stand on a track. The gate lets four through and closes in front of the right one. With the merged list, the right text goes over the others to place three.
   The order of the texts is the real one of the test (20 texts, nomic-embed-text and BM25). */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.lane;
  var CUSTOMER = { pose: 'phone', top: '#B07A54', topD: '#946241', hair: '#1F1B1A', cut: 'bun', skin: '#8F6750', skinD: '#7C5743', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var P0 = { x: 940, y: 400, z: -240, ry: -50, rx: 7 }, P1 = { x: 934, y: 428, z: -60, ry: -20, rx: 7, s: .92 }, P2 = { x: 924, y: 410, z: -60, ry: -20, rx: 7, s: .96 };
  S[1] = function () {
    var s = t.light();
    s += t.person('m1p', CUSTOMER, { on: 0, off: 7 }, HERE) + t.person('m1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 7, wait: '@know' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 7, wait: '@customer' });
    s += t.scene(G.html('m1'), { on: 0 }, 'm1m');
    s += t.says(296, 40, ['My payment came back', 'with the code R03. Why?'], { on: 1, off: 7, wait: '@payment' }, { size: 28, tail: 34 });
    s += t.sheet(356, 176, 284, 142, 'Support bot', { on: 2, off: 7, wait: '@says' }) + t.words(387, 232, 31, ['I do not know', 'this code'], { on: 2, off: 7, wait: '@know' }) + t.tag(900, 226, 'R03', 'No account found', { on: 3, off: '4@search', wait: '@explains' });
    s += t.note(1034, 598, 'The model reads these four', { on: 4, off: 7, wait: '@four' }) + t.tag(628, 594, 'Place 6', '', { on: 5, off: 7, wait: '@six' });
    s += t.name(84, 86, ['Hybrid', 'search'], ['Search for words and for meaning,', 'then make one list'], { on: 7, wait: '@hybrid' }, '@searches', 116);
    s += t.promise(92, 478, [['Where each search is blind', '@blind'], ['How to merge two lists', '@merge'], ['How to do it in Postgres', '@database']], 8);
    var foot = function (P) { return { x: P.x, y: P.y + 132, z: P.z - 100 }; };
    function rest(P, list, dx, open, bad) { t.move('m1g', false, [[0, P]]); t.move('m1f', false, [[0, foot(P)]]); G.set('m1', list, dx, open); if (bad) { t.move('m1R03', false, [[0, G.gone]]); t.move('m1x', false, [[0, G.at(5)]]); } }
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, G.MEAN, -46, 1); },
      1: function (mv) { rest(P1, G.MEAN, -46, 1); t.move('m1g', mv, [[0, P0, t.OUT], [1600, P1]]); t.move('m1f', mv, [[0, foot(P0), t.OUT], [1600, foot(P1)]]);
        if (mv) ['m1p', 'm1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(P1, G.MEAN, -46, 1); },
      3: function (mv) { rest(P1, G.MEAN, -46, 1); var a = L(3, '@pages', 100), p = G.at(5, -46); t.move('m1R03', mv, [[0, p], [a, p, t.OUT], [a + 420, G.at(5, -46, 54), t.IO], [a + 1500, G.at(5, -46, 54), t.IN], [a + 1900, p]]); },
      4: function (mv) { rest(P1, G.MEAN, 0, 0); if (!mv) return; var a = L(4, '@search', 0), g = L(4, '@four', 0); G.MEAN.forEach(function (q, i) { var p = G.at(i, -46); t.move('m1' + q, true, [[0, p], [a + i * 70, p, t.IO], [a + i * 70 + 800, G.at(i)]]); });
        t.move('m1gate', true, [[0, G.gate(1)], [g, G.gate(1), t.IN], [g + 420, G.gate(0), t.OUT], [g + 520, Object.assign(G.gate(0), { y: -60 }), t.IN], [g + 620, G.gate(0)]]); },
      5: function (mv) { rest(P1, G.MEAN, 0, 0, 1); if (!mv) return; var a = L(5, '@six', 150), p = G.at(5), up = G.at(5, 0, 46), hit = { x: -124, y: p.y - 150, z: -44, rz: 6 }, way = [[0, p], [a, p, t.OUT], [a + 380, up, t.IN], [a + 700, hit, t.OUT], [a + 1150, up, t.IN], [a + 1400, p]]; t.move('m1R03', true, way); t.tint('m1R03', 'm1x', way, a + 640, 240); },
      6: function (mv) { rest(P1, G.MEAN, 0, 0, 1); var a = L(6, '@code', 0), p = G.at(5); t.move('m1x', mv, [[0, p], [a, p, t.OUT], [a + 260, G.at(5, 0, 22), t.IO], [a + 760, p]]); },
      7: function (mv) { rest(P2, G.BOTH, 0, 0); if (!mv) return; t.move('m1g', true, [[0, P1], [330, P1, t.IO], [1300, P2]]); t.move('m1f', true, [[0, foot(P1)], [330, foot(P1), t.IO], [1300, foot(P2)]]); G.swap('m1', L(7, '@one', 300), 1500); },
      8: function () { rest(P2, G.BOTH, 0, 0); }
    } };
  };
})();
