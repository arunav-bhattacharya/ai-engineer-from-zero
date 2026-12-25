/* Step 1, the opening, in the studio look: a box of glass with all payments of the year. The bot takes four blocks out of it, and one of them is from last year. It adds the four, and the other eight stay in the box. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var CUSTOMER = { pose: 'phone', top: '#84749B', topD: '#6B5D80', hair: '#1F1B1A', cut: 'bun', skin: '#8A5F47', skinD: '#744D38', wears: 'blazer', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  // the payments of the year, and one of last year (the last one). TAKE: the four that the bot finds
  var AM = [38, 36, 39, 41, 42, 47, 52, 49, 44, 40, 38, 37], TAKE = [7, 8, 11, 3], W = 480, H = 330;
  var A0 = { x: 1010, y: 336, z: -200, ry: -58, rx: -6 }, A = { x: 966, y: 336, ry: -31, rx: -6 }, N = { x: 978, y: 350, ry: -31, rx: -6, s: .94 };
  S[1] = function () {
    var s = t.light(), i, B = { fs: 27, r: 14, d: 34 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 5, wait: '@right' }, HERE) + t.tag(96, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.says(296, 34, ['How much did I pay', 'for water this year?'], { on: 1, off: 5, wait: '@much' }, { size: 28, tail: 34 }) + t.sheet(362, 184, 322, 180, 'Help bot', { on: 2, off: 5, wait: '@help' }) + t.typing('c1d', 396, 284, { on: 2, off: '3@says', wait: '@help' }) + t.words(394, 246, 66, ['$171'], { on: 3, off: 5, wait: '@says' });
    s += t.scene(t.caustic('c1f', 660, 100) + t.glass('c1w', W, H, '', { d: 110, r: 40, e: 11 }) + AM.map(function (q, j) { return t.solid('c1b' + j, '$' + q, 92, 70, j === 11 ? 'sky' : 'blue', Object.assign({ sub: j === 11 ? '' : '' }, B)); }).join('') + t.solid('c1h', '$37', 92, 70, 'clay', B), { on: 0 }, 'c1c');
    s += t.note(964, 88, '11 payments this year', { on: 2, off: 5, wait: '@eleven' });
    s += t.sure(604, 200, { on: 3, off: 5, wait: '@says' }) + t.stamp(560, 306, 'Wrong', { on: 4, off: 5, wait: '@right' }, -4) + t.note(964, 540, 'Right: $466', { on: 4, off: 5, wait: '@four' }) + t.note(614, 484, 'Last year', { on: 3, off: 5, wait: '@adds' });
    s += t.name(84, 84, ['Text to SQL'], ['A model writes the query,', 'the database does the sum'], { on: 5, wait: '@query' }, '@request', 104);
    s += t.promise(92, 424, [['Let a model write the query', '@write'], ['Stop a bad one', '@stop'], ['Find a wrong one', '@find']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: P.x, y: P.y + 220, z: -300, s: 1.2 }; }, place = function (P, j) { return t.on(P, { x: -165 + j % 4 * 110, y: -92 + Math.floor(j / 4) * 92, z: -14 }); };
    var out = function (j) { return { x: 446 + j * 84, y: 434, z: 30, rx: -8, ry: -12, s: .8 }; };
    // n: 0 all in the box, 1 four of them are out
    function rest(P, n) { t.move('c1w', false, [[0, P]]); t.move('c1f', false, [[0, foot(P)]]); AM.forEach(function (q, j) { var p = n ? TAKE.indexOf(j) : -1; t.move('c1b' + j, false, [p >= 0 && (n > 1 && j === 11) ? hide : [0, p >= 0 ? out(p) : place(P, j)]]); }); t.move('c1h', false, [n > 1 ? [0, out(2)] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); if (!mv) return; t.move('c1w', true, [[0, A0, t.OUT], [1700, A]]); t.move('c1f', true, [[0, foot(A0), t.OUT], [1700, foot(A)]]); AM.forEach(function (q, j) { t.move('c1b' + j, true, [[0, place(A0, j), t.OUT], [1700, place(A, j)]]); });
        t.sway('c1c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.6, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 1); if (!mv) return; t.dots('c1d', mv, L(2, '@help', 0) * k.RATE, 3000); TAKE.forEach(function (j, p) { var a = L(2, '@finds', 100) + p * 330, q = place(A, j); t.move('c1b' + j, true, [[0, q], [a, q, t.IO], [a + 340, Object.assign({}, q, { y: q.y - 26, z: q.z + 170 }), t.IO], [a + 1150, out(p)]]); }); },
      3: function (mv) { rest(A, 2); if (!mv) return; var a = L(3, '@adds', 100); TAKE.forEach(function (j, p) { var q = out(p), b = a + p * 200, up = Object.assign({}, q, { y: q.y - 16, z: 80 }); if (j !== 11) t.move('c1b' + j, true, [[0, q], [b, q, t.IO], [b + 240, up, t.IO], [b + 600, q]]); else { t.move('c1b11', true, [[0, q], [b, q, t.IO], [b + 240, up], [b + 241, Object.assign({}, up, { s: .001 })]]); t.move('c1h', true, [[0, Object.assign({}, up, { s: .001 })], [b + 240, Object.assign({}, up, { s: .001 })], [b + 241, up, t.IO], [b + 600, q]]); } }); },
      4: function (mv) { rest(A, 2); if (!mv) return; var a = L(4, '@four', 200), m = 0; AM.forEach(function (q, j) { if (TAKE.indexOf(j) >= 0) return; var z = place(A, j), b = a + m++ * 90; t.move('c1b' + j, true, [[0, z], [b, z, t.IO], [b + 240, Object.assign({}, z, { y: z.y - 12, z: z.z + 50 }), t.IO], [b + 600, z]]); }); },
      5: function (mv) {
        // the four come back into the box: a query reads all of them, and the block of last year stays out
        var F = { x: 640, y: 590, z: 60, rx: -8, ry: -12, rz: -7, s: .95 }; function end() { rest(N, 0); t.move('c1b11', false, [hide]); t.move('c1h', false, [[0, F]]); } end(); if (!mv) return;
        t.move('c1w', true, [[0, A, t.IO], [900, N]]); t.move('c1f', true, [[0, foot(A), t.IO], [900, foot(N)]]); AM.forEach(function (q, j) { var p = TAKE.indexOf(j); if (j === 11) return; if (p < 0) t.move('c1b' + j, true, [[0, place(A, j), t.IO], [900, place(N, j)]]); else { var z = place(N, j); t.move('c1b' + j, true, [[0, out(p)], [500 + p * 160, out(p), t.IO], [1000 + p * 160, Object.assign({}, z, { y: z.y - 30, z: z.z + 150 }), t.IO], [1500 + p * 160, z]]); } });
        t.move('c1h', true, [[0, out(2)], [600, out(2), t.IO], [1250, F]]);
      },
      6: function (mv) { var F = { x: 640, y: 590, z: 60, rx: -8, ry: -12, rz: -7, s: .95 }; rest(N, 0); t.move('c1b11', false, [hide]); t.move('c1h', false, [[0, F]]); t.glow('c1wr', mv, L(6, '@query', 0), 1500); }
    } };
  };
})();
