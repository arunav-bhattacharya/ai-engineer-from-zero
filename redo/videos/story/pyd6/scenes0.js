/* Step 1, the opening, in the studio look: a thick keyboard. A teammate asks for one small function, and the keys do not move. Search cards drop behind it, one after the other. At the end, the keys go down: drills. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 916, y: 410, rx: 48, rz: -12, s: .84 }, A0 = { x: 960, y: 430, z: -300, rx: 48, rz: -52, s: .84 }, C = { x: 926, y: 410, rx: 48, rz: -12, s: .8 };
  var MATE = { pose: 'phone', top: '#4E7E9E', topD: '#3F6882', hair: '#C9A26B', cut: 'long', skin: '#EBC8AC', skinD: '#D0A98C', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.board('c1k', N), s = t.light(), Q = ['stars in Python?', 'last four letters?', 'join two texts?'], P = function (i) { return { x: 890 + i * 26, y: 212 - i * 58, z: -60 + i * 40, rx: -8, ry: -18, rz: [-2, 1, -1][i] }; };
    s += t.person('c1p', MATE, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, MATE, { mood: 'sad' }), { on: 4, off: 6, wait: '@minutes' }, HERE);
    s += t.tag(100, 604, 'Teammate', '', { on: 2, off: 6, wait: '@teammate' });
    s += t.says(306, 44, ['Please hide the', 'card number'], { on: 2, off: 6, wait: '@hide' }, { size: 30, tail: 34 });
    s += t.sheet(372, 214, 250, 150, 'Your file', { on: 3, off: 6, wait: '@empty' }, 1) + t.words(402, 280, 40, ['empty'], { on: 3, off: 6, wait: '@empty' }) + t.stamp(368, 392, 'Ten minutes', { on: 4, off: 6, wait: '@ten' });
    s += t.note(916, 618, 'Five lessons, all clear', { on: 1, off: 3, wait: '@five' }) + t.note(916, 618, 'The keys do not move', { on: 3, off: 5, wait: '@fingers' }) + t.note(916, 618, 'You read, but you do not write', { on: 5, off: 6, wait: '@write' });
    s += t.name(84, 86, ['Drills day'], ['Small functions from memory,', 'with a clock and a test'], { on: 6, wait: '@drills' }, '@small', 88);
    s += t.promise(92, 460, [['Do one drill', '@drill'], ['See which ones to repeat', '@repeat'], ['Use one at work', '@work']], 7);
    s += t.scene(F.html() + Q.map(function (q, i) { return d.piece('c1s' + i, 330, 74, 30, 18, 'white', '<div class="a" style="inset:0;display:flex;align-items:center;gap:12px;padding-left:20px;font-size:28px;font-weight:650;white-space:nowrap;color:#1B2438"><svg width="30" height="30" viewBox="0 0 30 30"><circle cx="12" cy="12" r="8.500" fill="none" stroke="#4F83D9" stroke-width="4"/><path d="M18.500,18.500 L26,26" stroke="#4F83D9" stroke-width="4.500" stroke-linecap="round"/></svg><span class="t">' + q + '</span></div>'); }).join(''), { on: 0 }, 'c1c');
    var set = function (n, P0) { F.rest(P0); Q.forEach(function (q, i) { t.move('c1s' + i, false, [[0, n === 4 || n === 5 ? P(i) : Object.assign(P(i), { o: 0 })]]); }); };
    return { s: s, bare: 1, go: {
      0: function () { set(0, A0); },
      1: function (mv) { set(1, N); if (!mv) return; t.move('c1k', true, [[0, A0, t.OUT], [1700, N]]);
        t.sway('c1c', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { set(2, N); }, 3: function (mv) { set(3, N); if (mv) F.press('d', L(3, '@fingers', 0)); },
      4: function (mv) { set(4, N); if (!mv) return; [L(4, '@search', 0), L(4, '@first', 0), L(4, '@second', 0)].forEach(function (a, i) { t.move('c1s' + i, true, t.drop(P(i), a + i * 200, 480, 150)); }); },
      5: function () { set(5, N); },
      6: function (mv) { set(6, C); if (!mv) return; t.move('c1k', true, [[0, N], [330, N, t.IO], [1380, C]]); Q.forEach(function (q, i) { t.move('c1s' + i, true, [[0, P(i)], [i * 90, P(i), 'ease-in'], [i * 90 + 320, Object.assign(P(i), { y: P(i).y - 120 }), 'ease-in'], [i * 90 + 420, Object.assign(P(i), { y: P(i).y - 150, s: .001 })]]); }); F.type('defmask', Math.max(1500, L(6, '@small', 0)), 230); },
      7: function (mv) { set(7, C); if (mv) F.type('maskcard', L(7, '@drill', 0), 260); }
    } };
  };
})();
