/* Step 1, the opening, in the studio look: a thick chip with eight holes. The questions of the morning find a place at once. At noon all holes are full, and the question of the customer stands in the line, until it turns to clay. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 918, y: 330, rx: 50, rz: -20, s: .86 }, A0 = { x: 960, y: 330, z: -300, rx: 50, rz: -64, s: .86 }, C = { x: 926, y: 330, rx: 50, rz: -20, s: .8 };
  var CUSTOMER = { pose: 'phone', top: '#C58B4E', topD: '#A87340', hair: '#2B2322', cut: 'long', skin: '#D9AE8C', skinD: '#C0926F', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.chip('c1k', 4, 2, N), s = t.light(), MORN = [0, 2, 5], REST = [1, 3, 4, 6, 7], ALL = [0, 1, 2, 3, 4, 5, 6, 7], bl = '';
    ALL.forEach(function (i) { bl += d.q('c1b' + i, 'mint'); }); bl += d.q('c1m', 'blue') + d.q('c1n', 'clay') + d.q('c1o', 'sand') + d.q('c1r', 'sand');
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 6, wait: '@three' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 2, off: 6, wait: '@customer' });
    s += t.says(306, 44, ['Where is', 'my card?'], { on: 2, off: 6, wait: '@asks' }, { size: 30, tail: 34 });
    s += t.sheet(372, 214, 268, 150, 'In the morning', { on: 2, off: 3, wait: '@first' }, 1) + t.words(402, 280, 42, ['On its way.'], { on: 2, off: 3, wait: '@word' });
    s += t.sheet(372, 214, 268, 150, 'At noon', { on: 3, off: 6, wait: '@asks' }, 1) + t.words(402, 280, 42, ['. . .'], { on: 3, off: 6, wait: '@asks' }) + t.stamp(352, 392, 'Three seconds', { on: 4, off: 6, wait: '@three' });
    s += t.note(918, 622, 'Eight places', { on: 1, off: 3, wait: '@eight' }) + t.note(918, 622, 'All eight places are taken', { on: 3, off: 6, wait: '@taken' });
    s += t.name(84, 86, ['Inference', 'optimization'], ['More answers from the same chip,', 'and less wait for each user'], { on: 6, wait: '@inference' }, '@model', 88);
    s += t.promise(92, 460, [['See what the chip waits for', '@waits'], ['Find its limit', '@limit'], ['Repair the noon', '@repair']], 8);
    s += t.scene(F.wrap(bl), { on: 0 }, 'c1c');
    var OUT = function (q) { return F.line(q); }, up = function (p, z) { return Object.assign({}, p, { z: p.z + z }); }, hid = function (p) { return Object.assign({}, p, { s: .001 }); };
    var set = function (n, P) { F.rest(P); var a = function (id, p, y) { t.move(id, false, [[0, y ? p : Object.assign({}, p, { o: 0 })]]); }, full = n >= 3; ALL.forEach(function (i) { a('c1b' + i, F.hole(i), full || n >= 1 && MORN.indexOf(i) >= 0); }); a('c1m', n >= 3 ? OUT(-1) : F.hole(6), n === 2 || n === 3); a('c1n', OUT(-1), n >= 4); a('c1o', OUT(1), n >= 3); a('c1r', OUT(0), n >= 3); };
    var into = function (id, p, a) { t.move(id, true, [[0, hid(up(p, 190))], [a, hid(up(p, 190)), t.OUT], [a + 160, up(p, 190), 'ease-in'], [a + 520, p, t.OUT], [a + 610, up(p, 7), 'ease-in'], [a + 700, p]]); };
    return { s: s, bare: 1, go: {
      0: function () { set(0, A0); },
      1: function (mv) { set(1, N); if (!mv) return; t.move('c1k', true, [[0, A0, t.OUT], [1700, N]]); var a = Math.max(1700, L(1, '@eight', -300)); MORN.forEach(function (i, j) { into('c1b' + i, F.hole(i), a + j * 380); });
        t.sway('c1c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { set(2, N); if (!mv) return; var a = L(2, '@question', 0), p = F.hole(6); t.move('c1m', true, [[0, hid(OUT(-1))], [a, hid(OUT(-1)), t.OUT], [a + 200, OUT(-1), t.IO], [a + 620, { x: p.x + 60, y: p.y + 70, z: 130 }, t.IO], [a + 1000, up(p, 80), 'ease-in'], [a + 1250, p]]); },
      3: function (mv) { set(3, N); if (!mv) return; var a = L(3, '@noon', 0); t.move('c1m', true, [[0, F.hole(6)], [120, F.hole(6), 'ease-in'], [420, up(F.hole(6), 190)], [560, hid(up(F.hole(6), 200))], [L(3, '@asks', 0), hid(OUT(-1)), t.OUT], [L(3, '@asks', 0) + 260, OUT(-1)]]); REST.forEach(function (i, j) { into('c1b' + i, F.hole(i), a + 260 + j * 190); }); into('c1o', OUT(1), a + 1300); into('c1r', OUT(0), a + 1500); },
      4: function (mv) { set(4, N); if (!mv) return; var a = L(4, '@three', 0), A = OUT(-1), w = L(4, '@wait', 0); d.swap('c1m', 'c1n', [[0, A], [w, A, t.IO], [w + 200, up(A, 40), t.IO], [w + 460, A], [a, A, t.IO], [a + 200, up(A, 26), t.IO], [a + 480, A]], a + 200); },
      5: function (mv) { set(4, N); if (!mv) return; var a = L(5, '@model', 0); ALL.forEach(function (i) { var p = F.hole(i); t.move('c1b' + i, true, [[0, p], [a + i * 90, p, t.IO], [a + i * 90 + 200, up(p, 30), t.IO], [a + i * 90 + 440, p]]); }); },
      6: function (mv) { set(4, C); t.move('c1k', mv, [[0, N], [330, N, t.IO], [1380, C]]); }, 7: function () { set(4, C); }, 8: function () { set(4, C); }
    } };
  };
})();
