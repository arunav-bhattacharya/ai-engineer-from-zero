/* Step 1, the opening in three parts: a customer at his car, the phone, and behind the scene a copy machine, the index of the bot: your page stands in it at the top, the copy hangs out of the slot, the pieces lie in three drawers. First the phone shows the help page: its late fee changes from 30 to 25 dollars. Then the customer asks the bot. The bot does not read the page, it takes its own copy, and this copy still says 30 dollars.
   At the title the page goes as small pieces into the drawers, and the copy gets the new fee too. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NO = { o: 0 }, sc, DR = ['Cards', 'Bills', 'Fees'], DW = 137.3;
  // the help page in the phone, before the chat
  var body = function (b, T) {
    var x = b.x, y = b.y + 6, w = b.w, H = 320, price = function (id, s, f, c) { return T.g(id, T.svg(T.box(x + 20, y + 132, w - 40, 96, 14, f, 1.3)) + T.row(x + 20, y + 132, 96, s, 58, { b: 2, c: c, w: w - 40, al: 'center' })); };
    return T.g('hp', T.svg(T.box(x, y, w, H, 16, '#F3F6FB', 1.3)) + T.t(x + 20, y + 20, 'Your help page', 21, { c: T.MUT }) + T.t(x + 20, y + 62, 'Late fee', 36, { b: 2 }) + price('hp0', '$30', '#FFFFFF', '#17233F') + price('hp1', '$25', '#CFE8DF', '#17233F') + T.g('hpn', T.svg(T.tick(x + 34, y + 272, 13)) + T.row(x + 58, y + 252, 40, 'New today', 23, { b: 1, c: '#2F7D55' })));
  };
  // the panel is a copy machine from the front: your page stands in the feeder at the top, the copy hangs out of the slot in the middle, and below are the three drawers with the pieces
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y, sx = x + 54, sw = w - 108, CB = y + 332, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; }, DX = function (i) { return x + 12 + i * (DW + 6); };
    var num = function (id, v, s, c) { return lay(id, T.row(sx + sw - 150, v, 76, s, 54, { b: 2, c: c, w: 130, al: 'right' })); }, slip = function (cx, v, ww, h) { return T.svg(T.box(cx - ww / 2, v, ww, h, 1, '#fff', 1.3) + T.box(cx - ww / 2 + 9, v + 9, ww - 18, 4.4, 2.2, '#9DB8E6', 0) + (h > 34 ? T.box(cx - ww / 2 + 9, v + 19, ww - 34, 4.4, 2.2, '#9DB8E6', 0) : '')); };
    return T.top('h1', '', 'Your page and a copy') + T.top('h2', '', 'The copy is old', T.CLAY) + T.top('h4', '', 'The copy is the index') + T.top('h3', '', 'The copy is up to date')
      + T.svg(T.box(x + 24, y + 616, 46, 15, 1, '#BFD0EE', 1.3) + T.box(x + w - 70, y + 616, 46, 15, 1, '#BFD0EE', 1.3) + T.box(x, y + 252, w, 366, 10, '#DCE6F6', 1.8) + T.box(x + 12, y + 300, w - 24, 160, 0, '#F4F7FC', 1.4))
      + T.g('cd', lay('c0', T.svg(T.box(sx, CB, sw, 118, 0, '#fff', 1.5))) + lay('c1', T.svg(T.box(sx, CB, sw, 118, 0, '#F6D5CB', 1.5))) + lay('c2', T.svg(T.box(sx, CB, sw, 118, 0, '#CFE8DF', 1.5))) + lay('ct', T.t(sx + 20, CB + 24, 'The copy', 21, { c: T.MUT }) + T.t(sx + 20, CB + 54, 'Late fee', 28, { b: 2 })) + num('n0', CB + 22, '$30', T.CLAY) + num('n2', CB + 22, '$30', '#17233F') + num('n1', CB + 22, '$25', '#17233F'))
      + T.svg(T.box(sx, y + 94, sw, 170, 0, '#CFE8DF', 1.5)) + T.g('pg', T.t(sx + 20, y + 108, 'Your page', 21, { c: T.MUT }) + T.t(sx + 20, y + 138, 'Late fee', 28, { b: 2 }) + num('pn', y + 106, '$25', '#17233F')) + T.g('nr', T.svg(T.cross(sx + 33, y + 212, 13)) + T.row(sx + 56, y + 194, 36, 'Not read', 23, { b: 1, c: T.CLAY }))
      + DR.map(function (q, i) { return T.g('s' + i, slip(sx + 68 + i * (sw - 136) / 2, y + 192, 82, 44)); }).join('')
      + T.svg([sx - 14, sx + sw].map(function (q) { return T.box(q, y + 220, 14, 34, 2, '#BFD0EE', 1.3); }).join('') + d.shape('M' + x + ' ' + (y + 314) + 'V' + (y + 262) + 'a10 10 0 0 1 10-10H' + (x + w - 10) + 'a10 10 0 0 1 10 10V' + (y + 314) + 'Z', '#DCE6F6', 1.8)
        + T.box(sx - 18, y + 318, sw + 36, 14, 2, '#24345A', 0) + d.many(3, function (i) { return d.disc(x + w - 82 + i * 26, y + 283, 8, i === 2 ? T.BLUE : '#fff', 1.3); })) + T.row(x + 22, y + 262, 42, 'The copy of the bot', 24, { b: 1 })
      + T.svg(T.box(x + 12, y + 468, w - 24, 140, 2, '#24345A', 0)) + DR.map(function (q, i) { return T.g('v' + i, slip(DX(i) + DW / 2, y + 474, 96, 34)); }).join('')
      + DR.map(function (q, i) { var X = DX(i), s = T.box(X, y + 496, DW, 112, 3, '#F4F7FC', 1.5); return T.svg(s) + (i === 2 ? lay('dr', T.svg(T.box(X + 1.5, y + 497.5, DW - 3, 109, 3, '#C6D9F6', 3, T.BLUE))) : '') + T.row(X, y + 508, 44, q, 25, { b: 1, w: DW, al: 'center' }) + T.svg(d.shape('M' + (X + 34) + ' ' + (y + 564) + 'h' + (DW - 68) + 'v9a10 10 0 0 1-10 10h-' + (DW - 88) + 'a10 10 0 0 1-10-10z', '#BFD0EE', 1.4)); }).join('');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu6-car', clean: 1, tag: 'Customer', app: 'Bill app', sad: [4, '@sure'], three: [3, '@the'], off: [5, '@index'], cue: { want: ['$25', [1, '@twenty']], got: ['$30', [4, '@thirty']] }, ray: [1, '@this'], body: body, panel: panel,
    chat: [{ me: ['How much is', 'the late fee?'], on: [2, '@how'] }, { from: 'Help bot', it: ['The late fee', 'is $30.'], think: [2, '@late'], on: [4, '@thirty'] }, { bad: 'Old fee', on: [4, '@sure'] }] });
  sc.play('hp', {}, [[2, '@how', { y: -10, o: 0 }, 260, 420]]); sc.play('hp0', {}, [[1, '@twenty', { y: 18, o: 0 }, 260, 150]]); sc.play('hp1', { y: -18, o: 0 }, [[1, '@twenty', { y: 0, o: 1 }, 320, 0]]); sc.play('hpn', { in: 1 }, [[1, '@five', {}, 300, -200]]);
  sc.play('h1', {}, [[3, '@old', NO, 200, 100]]); sc.play('h2', NO, [[3, '@old', { o: 1 }, 300, -150], [5, '@index', NO, 200]]); sc.play('h4', NO, [[5, '@index', { o: 1 }, 300, -160], [6, '@keep', NO, 200, 100]]); sc.play('h3', NO, [[6, '@keep', { o: 1 }, 300, -150]]);
  sc.play('pg', {}, []); sc.play('nr', NO, [[3, '@page', { o: 1 }, 300], [5, '@pages', NO, 160, 300]]); sc.fade('pn', 1, []);
  sc.play('cd', { y: -122 }, [[3, '@own', { y: 0 }, 700, 200]]); sc.fade('ct', 0, [[3, '@own', 1, 200, -200]]); sc.fade('dr', 0, [[3, '@looks', 1, 260]]);
  sc.fade('c0', 1, []); sc.fade('c1', 0, [[3, '@old', 1, 320, -50], [5, '@index', 0, 300, -160]]); sc.fade('c2', 0, [[6, '@keep', 1, 360, -100]]); sc.fade('n0', 0, [[3, '@own', 1, 200, -200], [5, '@index', 0, 200, -100]]); sc.fade('n2', 0, [[5, '@index', 1, 200, -160], [6, '@keep', 0, 200, 0]]); sc.fade('n1', 0, [[6, '@keep', 1, 300, -220]]);
  // the page goes as three pieces into the feeder, and each piece comes into its drawer
  DR.forEach(function (q, i) { sc.play('s' + i, NO, [[5, '@pages', { o: 1 }, 160, 60 - i * 120], [5, '@cut', { y: 66 }, 460, 150 - i * 140], [5, '@program', NO, 60, 0]]); sc.play('v' + i, { y: 26 }, [[5, '@pieces', { y: 0 }, 360, -100 - i * 160]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['The index'], ['Your pages, cut into pieces', 'that a program can search'], { on: 5, wait: '@index+600' }, '@cut', 104) + t.promise(92, 400, [['Build it', '@build'], ['Search it', '@search'], ['Keep it up to date', '@keep']], 6) };
  };
})();
