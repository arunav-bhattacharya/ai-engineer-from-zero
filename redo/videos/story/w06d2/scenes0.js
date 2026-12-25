/* Step 1, the opening, in the studio look: a pile of thick help pages, one behind the other. The front page sounds right, the bot answers from it, and it turns to clay. The page with the real reason is further back. At the name of the topic, each page moves up for a look, and the right page goes to the front. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 966, y: 368, rx: -9, ry: -17, s: .92 }, A0 = { x: 1010, y: 390, z: -300, rx: -9, ry: -52, s: .92 }, C = { x: 966, y: 372, rx: -9, ry: -17, s: .92 };
  var CUSTOMER = { pose: 'phone', top: '#5E7E9B', topD: '#4B6882', hair: '#2F2A2A', skin: '#A97C5F', skinD: '#946A50', beard: 1, pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.pile('c1l', N), s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 6, wait: '@wrong' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(F.html, { on: 0 }, 'c1c');
    s += t.says(306, 44, ['I agreed to $40.', 'Why $60?'], { on: 1, off: 6, wait: '@agreed' }, { size: 30, tail: 34 });
    s += t.sheet(372, 202, 330, 186, 'Support bot', { on: 3, off: 6, wait: 0 }, 1) + t.words(402, 266, 37, ['You took back', 'your permission'], { on: 3, off: 6, wait: '@took' });
    s += t.stamp(436, 400, 'Wrong', { on: 3, off: 6, wait: '@wrong' });
    s += t.note(966, 612, 'The real reason is further down', { on: 4, off: 6, wait: '@further' });
    s += t.name(84, 96, ['Reranking'], ['A second step reads the pages', 'again and finds a better order'], { on: 6, wait: '@reranking' }, '@second', 104);
    s += t.promise(92, 400, [['Add this step', '@add'], ['Test it', '@test'], ['See when it cannot help', '@see']], 7);
    function hop(id, A, a, up) { t.move(id, true, [[0, A], [a, A, t.IO], [a + 260, Object.assign({}, A, { y: A.y - (up || 30) }), t.IO], [a + 640, A]]); }
    return { s: s, bare: 1, go: {
      0: function () { F.rest({ P: A0 }); },
      1: function (mv) { F.rest({ P: N }); if (!mv) return; t.move('c1l', true, [[0, A0, t.OUT], [1700, N]]); t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { F.rest({ P: N, front: 1 }); if (!mv) return; var a = L(2, '@searches', 0), b = L(2, '@first', 0); for (var i = 5; i > 0; i--) hop('c1lc' + i, F.at(i), a + (5 - i) * 130, 26); d.swap('c1lc0', 'c1ls', [[0, F.at(0)], [b, F.at(0), t.IO], [b + 420, F.at(0, { y: 40, z: 130 }), t.IO], [b + 950, F.OUT]], b + 420); },
      3: function (mv) { F.rest({ P: N, front: 2 }); if (!mv) return; var a = L(3, '@wrong', 0), A = F.OUT; d.swap('c1ls', 'c1lx', [[0, A], [a, A, t.IO], [a + 240, Object.assign({}, A, { y: A.y - 26, rz: -3 }), t.IN], [a + 600, A]], a + 200); },
      4: function (mv) { F.rest({ P: N, front: 2, right: 1 }); if (!mv) return; var a = L(4, '@real', 0), A = F.at(5); d.swap('c1lc5', 'c1lm', [[0, A], [a, A, t.IO], [a + 350, F.at(5, { y: A.y - 46 }), t.IO], [a + 1000, A]], a + 300); },
      5: function (mv) { F.rest({ P: N, front: 2, right: 1 }); if (!mv) return; hop('c1lx', F.OUT, L(5, '@sound', 0), 22); hop('c1lm', F.at(5), L(5, '@answers', 0), 34); },
      6: function (mv) { F.rest({ P: C, front: 2, right: 1, sorted: 1 }); t.move('c1l', mv, [[0, N], [330, N, t.IO], [1380, C]]); if (!mv) return;
        // one page after the other moves up for a look; then the right page goes over the pile to the front, and the others make room
        var a = Math.max(1500, L(6, '@reads', 0)), b = Math.max(a + 1600, L(6, '@better', -100)), A = F.at(5), look = function (i, P0) { var c = a + i * 200; return [[0, P0], [c, P0, t.IO], [c + 170, Object.assign({}, P0, { y: P0.y - 30 }), t.IO], [c + 400, P0]]; };
        t.move('c1lm', true, look(5, A).concat([[b, A, t.IO], [b + 450, F.at(5, { y: A.y - 74 }), t.IO], [b + 1000, { x: -40, y: -60, z: 190 }, t.IO], [b + 1500, F.at(0)]]));
        for (var i = 1; i < 5; i++) t.move('c1lc' + i, true, look(i, F.at(i)).concat([[b + 500, F.at(i), t.IO], [b + 1150, F.at(i + 1)]]));
        d.swap('c1lx', 'c1lc0', look(0, F.OUT).concat([[b + 100, F.OUT, t.IO], [b + 700, F.at(1)]]), b + 400); },
      7: function (mv) { F.rest({ P: C, front: 2, right: 1, sorted: 1 }); if (mv) hop('c1lm', F.at(0), L(7, '@test', 0), 22); }
    } };
  };
})();
