/* Step 1, the opening, in the studio look: a thick gift box with the word Free. The lid flies off, an AI model comes out, and the app of the team stands on it. Then the paper with the license comes out of the box. One line stops the sale: the app turns to clay, sinks back, and the lid closes. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 900, y: 404, rx: -15, ry: -24, s: .92 }, A0 = { x: 940, y: 424, z: -300, rx: -15, ry: -58, s: .92 }, C = { x: 890, y: 398, rx: -15, ry: -24, s: .92 };
  var CUSTOMER = { pose: 'phone', top: '#4E8A84', topD: '#3D726D', hair: '#3A2C26', cut: 'crop', skin: '#C99B7C', skinD: '#B08566', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.gift('c1g', N), s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 6, wait: '@cannot' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 2, off: 6, wait: '@customer' });
    s += t.scene(F.html, { on: 0 }, 'c1c');
    s += t.says(306, 44, ['I want to buy', 'this app!'], { on: 2, off: 6, wait: '@wants' }, { size: 30, tail: 34 });
    s += t.sheet(372, 214, 270, 186, 'Your app', { on: 4, off: 6, wait: '@cannot' }, 1) + t.words(402, 280, 42, ['Not', 'for sale'], { on: 4, off: 6, wait: '@sell' });
    s += t.note(900, 622, 'Free to download', { on: 1, off: 4, wait: '@free' }) + t.note(900, 622, 'Free to download, not free to sell', { on: 5, off: 6, wait: '@download' });
    s += t.name(84, 86, ['Open vs', 'closed models'], ['Who holds the model,', 'and what you may do with it'], { on: 6, wait: '@open' }, '@holds', 88);
    s += t.promise(92, 460, [['Compare the two kinds', '@compare'], ['Read a license', '@license'], ['Choose with your own test', '@choose']], 7);
    function lid(a) { t.move('c1gl', true, [[0, F.LID({ y: -420, s: .001 })], [a, F.LID({ y: -420, s: .001 })], [a + 1, F.LID({ y: -330 }), 'ease-in'], [a + 560, F.LID(), 'ease-out'], [a + 660, F.LID({ y: -36 }), 'ease-in'], [a + 760, F.LID()]]); }
    return { s: s, bare: 1, go: {
      0: function () { F.rest({ P: A0, lid: 1 }); },
      1: function (mv) { F.rest({ P: N, up: 1 }); if (!mv) return; t.move('c1g', true, [[0, A0, t.OUT], [1700, N]]); var a = Math.max(1900, L(1, '@finds', 0)), b = Math.max(a + 700, L(1, '@model', 0));
        t.move('c1gl', true, [[0, F.LID()], [a, F.LID(), t.IO], [a + 160, F.LID({ y: -18 }), 'ease-out'], [a + 800, F.LID({ y: -330, x: 60, rz: 18 }), 'ease-in'], [a + 1000, F.LID({ y: -400, x: 80, rz: 24, s: .001 })]]); t.move('c1gm', true, [[0, F.MOD(0, { s: .001 })], [a + 200, F.MOD(0, { s: .001 })], [a + 201, F.MOD(0), t.OUT], [Math.max(a + 1000, b), F.MOD(1, { y: -70 }), t.IO], [Math.max(a + 1000, b) + 260, F.MOD(1)]]);
        t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { F.rest({ P: N, up: 1, app: 1 }); if (mv) t.move('c1ga', true, t.drop(F.APP(1), L(2, '@product', 0), 220)); },
      3: function (mv) { F.rest({ P: N, up: 1, app: 1, paper: 1 }); if (!mv) return; var a = L(3, '@license', -200); t.move('c1gp', true, [[0, F.PAP({ x: 20, y: 80, z: -60, s: .001 })], [a, F.PAP({ x: 20, y: 80, z: -60, s: .001 })], [a + 1, F.PAP({ x: 40, y: 60, z: -60, s: .5 }), 'ease-out'], [a + 420, F.PAP({ x: 130, y: -150, z: 40, s: .8 }), t.IO], [a + 1050, F.PAP()]]); },
      4: function (mv) { F.rest({ P: N, lid: 1, paper: 2 }); if (!mv) return; var a = L(4, '@paid', -200), b = Math.max(a + 900, L(4, '@cannot', 0)), A = F.PAP(), U = F.APP(1), M = F.MOD(1);
        d.swap('c1gp', 'c1gq', [[0, A], [a, A, t.IO], [a + 240, F.PAP({ z: 130, s: 1.05 }), t.IO], [a + 620, A]], a + 240); d.swap('c1ga', 'c1gx', [[0, U], [a + 300, U, t.IO], [a + 520, F.APP(1, { y: U.y - 14, rz: -4 }), t.IO], [a + 800, U], [b, U, 'ease-in'], [b + 520, F.APP(0)], [b + 521, F.APP(0, { s: .001 })]], a + 520);
        t.move('c1gm', true, [[0, M], [b, M, 'ease-in'], [b + 480, F.MOD(0)], [b + 481, F.MOD(0, { s: .001 })]]); lid(b + 420); },
      5: function (mv) { F.rest({ P: N, lid: 1, paper: 2 }); if (!mv) return; var a = L(5, '@not', 0), A = F.LID(); t.move('c1gl', true, [[0, A], [a, A, t.IO], [a + 180, F.LID({ y: -40, rz: 3 }), 'ease-in'], [a + 420, A]]); },
      6: function (mv) { F.rest({ P: C, lid: 1, paper: 2 }); t.move('c1g', mv, [[0, N], [330, N, t.IO], [1380, C]]); },
      7: function (mv) { F.rest({ P: C, lid: 1, paper: 2 }); if (!mv) return; var a = L(7, '@license', 0), A = F.PAP(); t.move('c1gq', true, [[0, A], [a, A, t.IO], [a + 260, F.PAP({ z: 130, s: 1.05 }), t.IO], [a + 640, A]]); }
    } };
  };
})();
