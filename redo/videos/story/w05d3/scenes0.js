/* Step 1, the opening in three parts: a customer at a river, the phone with the help bot, and behind the scene the search as a flat compass with three pages on its dial. The question is the needle, and it points to the right page, Late fees. Then a teammate puts "Model B" in the place of "Model A", but only for the questions:
   the needle swings to the page Debit card, and the answer is wrong. At the title model A comes back, and the needle points to the right page again. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PAGES = ['Late<br>fees', 'Debit<br>card', 'AutoPay'], UP = 0, DOWN = 120, sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, w = B.w - 8, y = B.y + 90, cx = x + w / 2, cy = y + 202, R = 176, my = y + 406, z = y + 464, ix = x + 34, iw = w - 68;
    var at = function (a, r) { a = a * Math.PI / 180; return [cx + r * Math.sin(a), cy - r * Math.cos(a)]; }, part = function (i, c) { return d.wedge(cx, cy, R, (i * 120 - 60) / 360, (i * 120 + 60) / 360, c, 1.3); };
    var half = function (a, c) { return d.shape('M' + (cx - 15) + ' ' + cy + 'L' + cx + ' ' + (cy + a) + 'L' + (cx + 15) + ' ' + cy + 'Z', c, 1.5); }, chip = function (id, s, c, f) { return T.bar(id, ix + iw - 132, my + 4, 128, 38, s, { fill: f, c: c, mid: 1, z: 22.5, b: 1, r: 5 }); };
    return T.top('h1', '', 'The question is an arrow') + T.top('h2', '', 'A new model') + T.top('h3', '', 'The same model again')
      // the flat plate of the compass with a scale at two edges, the ring with its marks, and the dial with three pages
      + T.svg(T.box(x, y, w, 542, 20, '#EAF0FA', 1.8) + d.ruler(x + 1, y + 24, 494, { up: 1, gap: 9.5 }) + d.ruler(x + w - 1, y + 24, 494, { up: 1, gap: 9.5, left: 1 }) + d.disc(cx, cy, R + 16, d.c.mid, 1.8) + d.dial(cx, cy, R + 13, 72, 6) + d.many(3, function (i) { return part(i, '#fff'); }))
      + '<div class="a" id="' + T.id('good') + '" style="inset:0">' + T.svg(part(0, d.c.green)) + '</div><div class="a" id="' + T.id('bad') + '" style="inset:0">' + T.svg(part(1, d.c.clay)) + '</div>'
      + PAGES.map(function (q, i) { var p = at(i * 120, [134, 130, 114][i]); return T.t(p[0] - 50, p[1] - (i === 2 ? 14 : 28), q, 23.5, { b: 2, w: 100, al: 'center', lh: 1.18 }); }).join('')
      + T.g('arr', T.svg(half(66, '#fff')) + T.g('blu', T.svg(half(-80, T.BLUE))) + T.g('red', T.svg(half(-80, d.c.red))), cx, cy) + T.svg(d.disc(cx, cy, 9, '#fff', 1.6) + d.disc(cx, cy, 2.6, d.c.ink, 0))
      + T.svg(T.box(ix, my, iw, 46, 7, '#fff', 1.3)) + T.row(ix + 14, my, 46, 'Model for questions', 22, { c: T.MUT }) + chip('ma', 'Model A', '#fff', T.BLUE) + chip('mb', 'Model B', 0, d.c.mid)
      + ['#fff', d.c.clay, d.c.green].map(function (c, i) { return T.bar('z' + i, ix, z, iw, 58, '', { fill: c, r: 7, sw: 1.3 }); }).join('') + T.row(ix + 14, z, 58, 'Answer', 22, { c: T.MUT }) + T.g('a1', T.row(ix + 100, z, 58, 'You pay $3 with a card', 23, { b: 1, c: T.CLAY })) + T.g('a2', T.row(ix + 100, z, 58, 'Yes, one time each year', 23, { b: 1 }));
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu12-bank', clean: 1, tag: 'Customer', app: 'Help bot', sad: [5, '@wrong#2'], three: [2, '@small'], off: [6, '@embedding'], cue: { want: ['Yes, one time a year', [5, '@gives']], got: ['$3 with a debit card', [5, '@answer']] }, panel: panel,
    chat: [{ me: ['Can I skip', 'the late fee?'], on: [1, '@can'] }, { from: 'Help bot', it: ['You pay $3', 'with a card.'], think: [1, '@fee'], on: [5, '@gives'] }, { bad: 'Wrong', on: [5, '@answer'] }] });
  sc.play('h1', {}, [[3, '@changes', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@changes', { o: 1 }, 300, -200], [7, '@keep', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[7, '@keep', { o: 1 }, 300, -200]]);
  // the needle: it comes from the middle, swings, goes a little too far and comes to rest, as a needle does
  sc.play('arr', { rz: UP - 38, s: .05, o: 0 }, [[2, '@question', { s: 1, o: 1 }, 420], [2, '@points', { rz: UP + 9 }, 480, 200], [2, '@points', { rz: UP }, 260], [4, '@arrow', { rz: DOWN + 12 }, 900], [4, '@arrow', { rz: DOWN }, 300], [7, '@same', { rz: UP - 10 }, 760, 200], [7, '@same', { rz: UP }, 260]]);
  sc.fade('red', 0, [[4, '@arrow', 1, 400, -500], [6, '@need', 0, 300]]);      // beside the title nothing is red any more
  sc.fade('good', 0, [[2, '@points', 1, 300, -300], [4, '@arrow', 0], [7, '@same', 1, 300, -500]]); sc.fade('bad', 0, [[4, '@points', 1, 300, 200], [6, '@need', 0, 300]]);
  sc.play('ma', {}, [[3, '@changes', { x: 22, o: 0 }, 300, 100], [7, '@keep', { x: 0, o: 1 }, 400, -300]]);
  sc.play('mb', { x: 22, o: 0 }, [[3, '@changes', { x: 0, o: 1 }, 400, -300], [7, '@keep', { x: 22, o: 0 }, 300, 100]]);
  sc.fade('z1', 0, [[5, '@gives', 1], [6, '@need', 0, 300]]); sc.fade('a1', 0, [[5, '@gives', 1], [6, '@need', 0, 300]]); sc.fade('z2', 0, [[7, '@same', 1, 300, -500]]); sc.fade('a2', 0, [[7, '@same', 1, 300, -600]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Embedding', 'models'], ['They turn a text into numbers', 'that stand for its meaning'], { on: 6, wait: '@embedding+300' }, '@numbers', 104) + t.promise(92, 462, [['Choose one', '@choose'], ['Call it in the right way', '@call'], ['Keep both sides the same', '@keep']], 7) };
  };
})();
