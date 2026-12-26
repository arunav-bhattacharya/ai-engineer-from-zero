/* Step 1, the opening, in the studio look: ten rows go into one block, Script, and a total comes out, twelve dollars too low; it turns to clay, and a second copy falls beside it. Then the name, Command-line tool: the block opens into four blocks, and one right report lies there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var A0 = { x: 846, y: 356, z: -300, ry: -42, rx: 14 }, A = { x: 836, y: 360, ry: -20, rx: 14, s: .92 }, C = { x: 872, y: 424, ry: -22, rx: 14, s: .8 }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var s = t.light(), html = '', i, V = k.CAST.Victor;
    s += t.person('g1p', V, { on: 0, off: 4 }, HERE) + t.person('g1q', Object.assign({}, V, { mood: 'sad' }), { on: 3, off: 6, wait: '@low' }, HERE) + t.tag(100, 604, 'Victor', 'developer', { on: 0, off: 6 });
    html += t.solid('g1f', '', 760, 22, 'slate', { d: 300, r: 14 }) + t.solid('g1s', 'Script', 260, 170, 'blue', { d: 170, r: 22, fs: 52 });
    for (i = 0; i < 10; i++) html += t.solid('g1r' + i, i === 8 ? '-12.00' : '', 96, 26, i === 8 ? 'clay' : 'sand', { d: 60, r: 8, fs: 22 });
    ['Data', 'Sums', 'Send', 'Command'].forEach(function (q, j) { html += t.solid('g1b' + j, q, 170, 92, ['mint', 'sky', 'violet', 'sand'][j], { d: 130, r: 18, fs: 32 }); });
    html += t.solid('g1t', '$1,765.45', 210, 74, 'mint', { d: 100, r: 16, fs: 38 }) + t.solid('g1x', '$1,765.45', 210, 74, 'clay', { d: 100, r: 16, fs: 38 }) + t.solid('g1y', '$1,765.45', 210, 74, 'clay', { d: 100, r: 16, fs: 38 }) + t.solid('g1o', '$1,777.45', 210, 74, 'mint', { d: 100, r: 16, fs: 38 });
    s += t.scene(t.shade('g1h', 900, 130, .14) + '<div class="a d3" id="g1w" style="left:0;top:0">' + html + '</div>', { on: 0 }, 'g1z');
    s += t.sheet(398, 60, 330, 142, 'The terminal', { on: 3, off: 6, wait: '@total' }) + t.words(430, 124, 36, ['0 errors'], { on: 3, off: 4, wait: '@total' }) + t.words(430, 124, 34, ['Network failed'], { on: 4, off: 6, wait: '@network' }) + t.stamp(900, 84, '$12 too low', { on: 3, off: 6, wait: '@low' });
    s += t.words(700, 580, 34, ['Nobody can trust it'], { on: 5, off: 6, wait: '@nobody' });
    s += t.name(84, 66, ['Command-line', 'tool'], ['It checks, it reports,', 'and it repeats safely'], { on: 6, wait: '@command' }, '@checks', 92) + t.promise(84, 424, [['Split it into four files', '@split'], ['Test it with no server', '@test'], ['Send one report, not two', '@send']], 7);
    var foot = function (P) { return { x: P.x, y: P.y + 190 * (P.s || 1), z: -260, s: P.s || 1 }; }, NO = { x: 0, y: 0, o: 0 }, P = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, m); }, small = function (p) { return Object.assign({}, p, { s: .001 }); };
    var SC = P(-60, 0), T1 = P(230, 48, 60), T2 = P(230, -32, 60), row = function (i) { return P(-300, 72 - i * 28, 20); }, B = [P(-150, 44), P(36, 44), P(-150, -52), P(36, -52)];
    // n: 0 rows and script; 1 the total is there, good; 2 the total is clay; 3 two of them; 4 four blocks and the right report
    function rest(G, n) {
      t.move('g1w', false, [[0, G]]); t.move('g1h', false, [[0, foot(G)]]); t.move('g1f', false, [[0, P(0, 100, 0)]]); t.move('g1s', false, [[0, n < 4 ? SC : NO]]);
      for (var i = 0; i < 10; i++) t.move('g1r' + i, false, [[0, n === 0 ? row(i) : n > 0 && n < 4 && i === 8 ? NO : NO]]);
      for (i = 0; i < 4; i++) t.move('g1b' + i, false, [[0, n === 4 ? B[i] : NO]]);
      t.move('g1t', false, [[0, n === 1 ? T1 : NO]]); t.move('g1x', false, [[0, n === 2 || n === 3 ? T1 : NO]]); t.move('g1y', false, [[0, n === 3 ? T2 : NO]]); t.move('g1o', false, [[0, n === 4 ? T1 : NO]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('g1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('g1h', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); if (!mv) return;
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 1); if (!mv) return; for (var i = 0; i < 10; i++) t.move('g1r' + i, true, [[0, row(i)], [60 + i * 110, row(i), t.IN], [480 + i * 110, P(-120, 10, -10)], [520 + i * 110, small(P(-120, 10, -10))]]); var a = Math.max(1500, L(2, '@total', -200)), u = P(40, 20, 0); t.move('g1t', true, [[0, small(u)], [a, small(u), t.OUT], [a + 260, P(110, 20, 90), t.IO], [a + 800, T1]]); },
      3: function (mv) { rest(A, 2); if (!mv) return; var a = L(3, '@low', 0); t.move('g1t', true, [[0, T1], [a, T1], [a + 40, small(T1)]]); t.move('g1x', true, [[0, small(T1)], [a, small(T1)], [a + 40, T1, t.OUT], [a + 200, P(T1.x, T1.y - 16, 60), t.IN], [a + 420, T1]]); },
      4: function (mv) { rest(A, 3); if (!mv) return; var a = L(4, '@finance', -300), u = P(T2.x, T2.y - 160, 60); t.move('g1y', true, [[0, small(u)], [a, small(u), t.OUT], [a + 150, u, t.IN], [a + 520, T2, t.OUT], [a + 620, P(T2.x, T2.y - 10, 60), t.IN], [a + 730, T2]]); },
      5: function () { rest(A, 3); },
      6: function (mv) { rest(C, 4); if (!mv) return; t.move('g1w', true, [[0, A], [330, A, t.IO], [1300, C]]); t.move('g1h', true, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]); var a = Math.max(1200, L(6, '@checks', -200)), M = P(-60, 0); t.move('g1s', true, [[0, SC], [a, SC, t.IO], [a + 200, small(SC)]]); for (var i = 0; i < 4; i++) t.move('g1b' + i, true, [[0, small(M)], [a + 100, small(M), t.OUT], [a + 260, P(M.x + (B[i].x - M.x) * .4, M.y + (B[i].y - M.y) * .4), t.OUT], [a + 760, B[i]]]); t.move('g1y', true, [[0, T2], [700, T2, t.IO], [1000, small(T2)]]); t.move('g1x', true, [[0, T1], [850, T1, t.IO], [1150, small(T1)]]); t.move('g1o', true, [[0, small(T1)], [a + 700, small(T1), t.OUT], [a + 1100, T1]]); },
      7: function () { rest(C, 4); }
    } };
  };
})();
