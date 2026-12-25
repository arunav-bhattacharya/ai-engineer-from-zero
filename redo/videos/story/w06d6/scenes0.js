/* Step 1, the opening, in the studio look: the old bot and the new bot, each with its list of texts. Six pieces drop on the new bot. Then its right text slides from the first place to the second one and turns to clay. Then the name of the method and the promise. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.b6, L = k.when, HERE = { x: 190, y: 1000, z: 9.4 };
  S[1] = function () {
    var OL = Object.assign({}, k.CAST.Olivia), s = v.light(), h = '', G = { rx: 2, ry: -24 }, put = t.put, off = t.off;
    // a and b: the middle of the old and of the new bot, first next to the person, then at the right next to the name
    var X1 = [566, 884], X2 = [800, 1080], z1 = 1, z2 = .88;
    var P = function (n, side, dx, y, m) { var q = n >= 5 ? z2 : z1, cx = (n >= 5 ? X2 : X1)[side]; return Object.assign({ x: cx + dx * q, y: 330 + (y - 330) * q, z: 0, s: q }, G, m); };
    var bot = function (n, side) { return P(n, side, 0, side ? 246 : 246); }, pc = function (n, i) { return P(n, 1, (i % 2 ? 72 : -72), 158 - Math.floor(i / 2) * 44); }, row = function (n, side, i) { return P(n, side, 0, 380 + i * 58); };
    s += v.person('c1p', OL, { on: 0, off: 5 }, HERE) + v.person('c1q', Object.assign({}, OL, { mood: 'sad' }), { on: 3, off: 5, wait: '@wrong' }, HERE) + v.tag(122, 604, 'Olivia', '', { on: 1, off: 5, wait: 0 });
    h += t.bot('c1a', 210, 130, 'white') + t.bot('c1b', 270, 130, 'sky') + t.bot('c1bs', 270, 130, 'sky', 1);
    t.PC.forEach(function (p, i) { h += v.solid('c1p' + i, p[0], 138, 38, p[1], { d: 60, fs: 21, r: 11 }); });
    [0, 1].forEach(function (d) { [0, 1, 2, 3].forEach(function (i) { h += v.solid('c1r' + d + i, i ? 'Other text' : 'Right text', d ? 236 : 210, 48, i ? 'white' : 'blue', { d: 44, fs: 24, r: 14 }); }); }); h += v.solid('c1k', 'Right text', 236, 48, v.KIND.hot, { d: 44, fs: 24, r: 14 });
    s += v.scene(h, { on: 0 }, 'c1c');
    s += v.note(X1[0], 598, 'Old bot', { on: 1, off: 5, wait: '@help' }) + v.note(X1[1], 598, 'New bot', { on: 1, off: 5, wait: '@new' });
    s += v.stamp(1034, 416, 'Place 2', { on: 3, off: 5, wait: '@lower' }, 5);
    s += v.name(84, 110, ['One change', 'at a time'], ['The same questions,', 'before and after each change'], { on: 5, wait: '@one' }, '@same', 98);
    s += v.promise(92, 478, [['Compare two bots with two numbers', '@compare'], ['Find the bad change', '@find'], ['Read a wrong answer in the log', '@read']], 6);
    // moved: the right text of the new bot is in second place, and the text below it has moved up
    function base(n, pieces, lists, moved) {
      put('c1a', bot(n, 0)); put('c1b', moved ? off(bot(n, 1)) : bot(n, 1)); put('c1bs', moved ? bot(n, 1) : off(bot(n, 1)));
      t.PC.forEach(function (p, i) { put('c1p' + i, pieces === 1 || pieces === 2 && i === 0 ? pc(n, i) : off(pc(n, i))); });
      [0, 1, 2, 3].forEach(function (i) { put('c1r0' + i, lists ? row(n, 0, i) : off(row(n, 0, i))); var j = moved ? [1, 0, 2, 3][i] : i; put('c1r1' + i, lists && !(moved && !i) ? row(n, 1, j) : off(row(n, 1, j))); }); put('c1k', moved ? row(n, 1, 1) : off(row(n, 1, 1)));
    }
    return { s: s, bare: 1, go: {
      0: function () { base(1, 0, 0, 0); },
      1: function (mv) {
        base(1, 1, 0, 0); ['a', 'b'].forEach(function (q, d) { var B0 = bot(1, d); v.move('c1' + q, mv, [[0, Object.assign({}, B0, { ry: -62, z: -160 }), v.OUT], [1300, B0]]); });
        t.PC.forEach(function (p, i) { v.move('c1p' + i, mv, v.drop(pc(1, i), L(1, '@six', 200) + i * 260, 620, 150)); });
        if (mv) { v.sway('c1c', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { base(1, 1, 1, 0); var a = L(2, '@old', -100); t.PC.forEach(function (p, i) { t.up(mv, 'c1p' + i, pc(1, i), 200 + i * 60, 40); }); [0, 1].forEach(function (d) { [0, 1, 2, 3].forEach(function (i) { v.move('c1r' + d + i, mv, v.drop(row(1, d, i), a + d * 700 + (3 - i) * 210, 560, 90)); }); }); },
      3: function (mv) {      // the right text slides to the second place, and another text takes the first one
        base(1, 1, 1, 1); var a = L(3, '@puts', 0), R = row(1, 1, 0), Q = row(1, 1, 1), way = [[0, R], [a, R, v.IO], [a + 420, Object.assign({}, R, { x: R.x + 66, y: (R.y + Q.y) / 2, z: 130, rz: 3 }), v.IO], [a + 1000, Q]], up1 = [[0, Q], [a + 140, Q, v.IO], [a + 900, R]];
        if (mv) { v.move('c1r10', true, way); v.tint('c1r10', 'c1k', way, a + 420, 380); v.move('c1r11', true, up1); var w = L(3, '@wrong', -200); v.move('c1b', true, [[0, bot(1, 1)], [w, bot(1, 1)], [w + 200, off(bot(1, 1))]]); v.move('c1bs', true, [[0, off(bot(1, 1))], [w, off(bot(1, 1))], [w + 200, bot(1, 1)]]); }
      },
      4: function (mv) { base(1, 1, 1, 1); t.PC.forEach(function (p, i) { t.up(mv, 'c1p' + i, pc(1, i), L(4, '@six') + i * 330, 110); }); },
      5: function (mv) {      // five pieces go away, and one stays
        base(5, 2, 1, 1); if (!mv) return; var go2 = function (id, A, B0) { v.move(id, true, [[0, A], [250, A, v.IO], [1150, B0]]); }; go2('c1a', bot(1, 0), bot(5, 0)); go2('c1bs', bot(1, 1), bot(5, 1)); go2('c1k', row(1, 1, 1), row(5, 1, 1)); [0, 1, 2, 3].forEach(function (i) { go2('c1r0' + i, row(1, 0, i), row(5, 0, i)); if (i) { var j = [1, 0, 2, 3][i]; go2('c1r1' + i, row(1, 1, j), row(5, 1, j)); } });
        var a = Math.max(1300, L(5, '@one')); t.PC.forEach(function (p, i) { var A = pc(1, i), B0 = pc(5, i); if (!i) return go2('c1p0', A, B0); v.move('c1p' + i, true, [[0, A], [250, A, v.IO], [1150, B0], [a + i * 110, B0, v.IN], [a + i * 110 + 520, off(B0, { y: B0.y - 90, z: 120 })]]); });
      },
      6: function (mv) { base(5, 2, 1, 1); t.up(mv, 'c1k', row(5, 1, 1), L(6, '@bad', -100), 90); }
    } };
  };
})();
