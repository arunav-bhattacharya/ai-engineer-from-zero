/* Step 1, the opening in three parts: a customer in a greenhouse, the phone with the question, and behind the scene a printer that writes the answer word by word. The network drops, the paper tears, and the lower part is lost: but it costs $39. The app puts the upper part into its history, a bound book, as if it is complete.
   Then the customer asks for the extra cost: the model reads only the half answer, and its reply on the phone is wrong.
   At the title both parts stand in the book. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel has the shape of its topic: a printer (the model) with its paper that tears in the middle, and below it the history as a bound book with two pages
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, y = B.y, w = 452, px = x + 30, pw = 206, py = y + 96, ph = 96, cy = y + 292, by = y + 404, tear = [0, -7, 5, -4, 8, -6, 4, -8, 3, -5, 6, 0], stp = pw / (tear.length - 1);
    var zig = function (v, back) { var o = ''; for (var i = 0; i < tear.length; i++) { var j = back ? tear.length - 1 - i : i; o += 'L' + (px + j * stp).toFixed(1) + ' ' + (v + tear[j]); } return o; };
    var up = function (fill) { return d.shape('M' + px + ' ' + py + 'H' + (px + pw) + 'V' + (py + ph) + zig(py + ph, 1) + 'Z', fill, 1.5); }, low = function (fill) { return d.shape('M' + px + ' ' + (py + ph) + zig(py + ph) + 'V' + (py + 2 * ph + 2) + 'H' + px + 'Z', fill, 1.5); };
    var holes = function (v, n) { return d.many(n, function (i) { return d.disc(px + 11, v + i * 19, 3.6, C.blue, 1.1) + d.disc(px + pw - 11, v + i * 19, 3.6, C.blue, 1.1); }); }, tx = px + 28, word = function (id, dx, l, q) { return T.g(id, T.row(tx + dx, l, 34, q, 24, { b: 1 })); };
    // one half of the open book: q = 1 the left one, -1 the right one, n = how many leaves lie below it. The upper and the lower edge go down to the fold in the middle
    var leaf = function (q, n) { var m = x + 226, o = m - q * (212 + n * 4), v = by + 10; return d.shape('M' + o + ' ' + v + 'H' + (m - q * 96) + 'C' + (m - q * 44) + ' ' + v + ' ' + (m - q * 12) + ' ' + (v + 2) + ' ' + m + ' ' + (v + 13) + 'V' + (v + 185) + 'C' + (m - q * 12) + ' ' + (v + 174) + ' ' + (m - q * 44) + ' ' + (v + 172) + ' ' + (m - q * 96) + ' ' + (v + 172) + 'H' + o + 'Z', '#fff', n ? 1 : 1.4); };
    var page = function (q) { var X = x + (q > 0 ? 14 : 226); return leaf(q, 2) + leaf(q, 1) + leaf(q, 0) + d.many(3, function (i) { return d.line('M' + (X + 24) + ' ' + (by + 140 + i * 14) + 'h' + [166, 150, 110][i], '#C3D1E8', 3); }); };
    return T.top('h0', '', 'The answer, word by word') + T.top('h1', '', 'The network drops', T.CLAY) + T.top('h2', '', 'Half an answer is saved', T.CLAY) + T.top('h4', '', 'The model reads half of it', T.CLAY) + T.top('h3', '', 'Only complete answers')
      + T.g('full', T.svg(T.box(px, py, pw, 2 * ph + 4, 0, '#fff', 1.5) + holes(py + 12, 10)))
      + T.g('ck', T.svg(T.box(x + 60, py, w - 120, 2 * ph - 16, 0, '#fff', 1.5) + d.many(9, function (i) { return d.disc(x + 71, py + 12 + i * 19, 3.6, C.blue, 1.1) + d.disc(x + w - 71, py + 12 + i * 19, 3.6, C.blue, 1.1); }) + T.tick(x + 112, py + 98, 14) + T.cross(x + 112, py + 146, 14)) + T.row(x + 98, py + 26, 40, 'Your app: complete?', 27, { b: 1 }) + T.row(x + 138, py + 78, 40, 'Yes: save it', 24) + T.row(x + 138, py + 126, 40, 'No: ask again', 24))
      // the printer
      + T.svg([x, x + w - 14].map(function (q) { return T.box(q, cy + 14, 14, 26, 3, C.mid, 1.4) + d.many(3, function (i) { return d.line('M' + (q + 3) + ' ' + (cy + 20 + i * 7) + 'h8', 0, 1); }); }).join('') + [x + 44, x + w - 84].map(function (q) { return T.box(q, cy + 58, 40, 10, 2, C.mid, 1.4); }).join('') + T.box(x + 14, cy, w - 28, 60, 9, C.blue, 1.8) + T.box(x + 26, cy + 5, w - 52, 7, 3.5, C.ink, 0) + d.many(3, function (i) { return d.disc(x + w - 84 + i * 21, cy + 36, 6, i ? '#fff' : C.deep, 1.3); })) + T.row(x + 38, cy + 14, 44, 'AI model', 24, { b: 1 })
      // the book
      + T.svg(T.box(x, by, w, 228, 9, T.BLUE, 1.8) + page(1) + page(-1)) + T.row(x + 22, by + 187, 40, 'History of the chat', 23, { b: 1, c: '#fff' }) + T.g('sv', T.svg(T.tick(x + w - 100, by + 207, 12, '#6FBF93')) + T.row(x + w - 82, by + 187, 40, 'Saved', 22, { b: 1, c: '#fff' }))
      + T.g('ms', T.svg(T.dash(x + 240, by + 34, 186, 88, 3, C.red)) + T.t(x + 240, by + 46, 'The fee<br>is missing', 24, { w: 186, al: 'center', c: T.CLAY, b: 1, lh: 1.3 }))
      + T.g('nx', T.svg(d.arrow(x + 119, by - 7, x + 119, cy + 76, T.BLUE, 5)))
      + T.g('u', T.g('ut', T.svg(up('#fff') + holes(py + 12, 4))) + T.g('ug', T.svg(up(C.green) + holes(py + 12, 4))) + word('uw0', 0, py + 14, 'Yes,') + word('uw1', Math.round(k.tw2('Yes,', 24, 600)) + 6, py + 14, 'you can') + word('uw2', 0, py + 48, 'pay later'), px + pw / 2, py + ph / 2)
      + T.g('l', T.g('lr', T.svg(low(C.clay) + holes(py + ph + 21, 4))) + T.g('lg', T.svg(low(C.green) + holes(py + ph + 21, 4))) + T.g('lw0', T.t(tx, py + ph + 18, 'but it<br>costs $39', 24, { b: 1, lh: 1.42 })), px + pw / 2, py + ph * 1.5)
      + T.g('fr', T.svg(T.box(x + 6, by + 5, 222, 184, 5, 'none', 5, T.BLUE)));
  };
  sc = k.scr({ id: 'a1', open: 1, pair: 'cu11-greenhouse', clean: 1, tag: 'Customer', app: 'Bill app', small: .8, gap: 44, sad: [6, '@wrong'], three: [2, '@writes'], off: [7, '@build'], cue: { want: ['$39 extra', [3, '@thirty']], got: ['Nothing extra', [6, '@nothing']] }, panel: panel,
    chat: [{ me: ['Can I pay after', 'the due date?'], on: [1, '@asks'] }, { it: ['Yes, you can', 'pay later.'], think: [1, '@due'], on: [2, '@pay'] }, { me: ['Does it cost extra?'], on: [5, '@asks'] }, { it: ['No, nothing extra.'], think: [5, '@extra'], on: [6, '@answer'] }, { bad: 'Wrong', on: [6, '@wrong'] }] });
  sc.play('full', { y: 40, o: 0 }, [[2, '@writes', { y: 0, o: 1 }, 400, -900], [3, '@drops', { o: 0 }, 120]]);
  sc.play('u', {}, [[3, '@drops', { y: -4 }, 200], [4, '@saves', { x: -14, y: 334 }, 700, 200]]);
  sc.play('l', {}, [[3, '@drops', { y: 8 }, 160], [3, '@drops', { x: 214, y: 0 }, 460, -160], [7, '@stays', { x: 200, y: 238 }, 560, 100]]);
  [['uw0', '@yes', 0], ['uw1', '@you', 0], ['uw2', '@pay', 0]].forEach(function (q) { sc.play(q[0], { o: 0 }, [[2, q[1], { o: 1 }, 240, q[2]]]); }); sc.play('lw0', { o: 0 }, [[3, '@but', { o: 1 }, 240, 100]]);
  sc.fade('ug', 0, [[4, '@full', 1]]); sc.fade('ut', 0, [[3, '@drops', 1, 120]]); sc.fade('lr', 0, [[3, '@drops', 1, 160], [7, '@stays', 0, 300]]); sc.fade('lg', 0, [[7, '@stays', 1, 300]]);
  sc.play('sv', { in: 1 }, [[4, '@full', {}, 300]]); sc.play('nx', { in: 1 }, [[6, '@next', {}, 320], [7, '@build', { o: 0 }, 180]]); sc.play('fr', { o: 0 }, [[6, '@next', { o: 1 }, 260, -200], [7, '@build', { o: 0 }, 180]]); sc.play('ms', { o: 0 }, [[6, '@nothing', { o: 1 }], [7, '@build', { o: 0 }, 180]]); sc.play('ck', { in: 1 }, [[7, '@correct', {}, 340, -200]]);
  sc.play('h0', {}, [[3, '@network', { o: 0 }, 160, 100]]); sc.play('h1', { o: 0 }, [[3, '@network', { o: 1 }, 250, -80], [4, '@half', { o: 0 }, 160, 100]]); sc.play('h2', { o: 0 }, [[4, '@half', { o: 1 }, 250, -80], [6, '@next', { o: 0 }, 160, 100]]); sc.play('h4', { o: 0 }, [[6, '@next', { o: 1 }, 250, -80], [7, '@build', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[7, '@stays', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Build a', 'chat app'], ['It stays correct when', 'an answer breaks'], { on: 7, wait: '@build+300' }, '@stays', 104) + t.promise(92, 462, [['Two files', '@two'], ['Only complete answers', '@complete'], ['A line for each turn', '@write']], 8) };
  };
})();
