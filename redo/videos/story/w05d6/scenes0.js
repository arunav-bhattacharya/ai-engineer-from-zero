/* Step 1, the opening in three parts: a customer at his car, the phone, and behind the scene the help page and the cabinet of the bot. First the phone shows the help page: its late fee changes from 30 to 25 dollars. Then the customer asks the bot. The bot does not read the page: a card comes out of its cabinet, its own copy, and this card still says 30 dollars.
   At the title the page goes as small pieces into the drawers, and the card gets the new fee too. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NO = { o: 0 }, sc, DR = ['Cards', 'Bills', 'Fees'], PH = 222, DW = 120, DG = 16;
  // the help page in the phone, before the chat
  var body = function (b, T) {
    var x = b.x, y = b.y + 6, w = b.w, H = 320, price = function (id, s, f, c) { return T.g(id, T.svg(T.box(x + 20, y + 132, w - 40, 96, 14, f, 1.3)) + T.row(x + 20, y + 132, 96, s, 58, { b: 2, c: c, w: w - 40, al: 'center' })); };
    return T.g('hp', T.svg(T.box(x, y, w, H, 16, '#F3F6FB', 1.3)) + T.t(x + 20, y + 20, 'Your help page', 21, { c: T.MUT }) + T.t(x + 20, y + 62, 'Late fee', 36, { b: 2 }) + price('hp0', '$30', '#FFFFFF', '#17233F') + price('hp1', '$25', '#CFE8DF', '#17233F') + T.g('hpn', T.svg(T.tick(x + 34, y + 272, 13)) + T.row(x + 58, y + 252, 40, 'New today', 23, { b: 1, c: '#2F7D55' })));
  };
  var panel = function (B, T) {
    var x = B.x + 30, w = B.w - 60, y = B.y + 126, pw = 188, X2 = x + w - pw, V = y + PH + 20, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; };
    var num = function (id, X, s, c) { return lay(id, T.row(X, y + 98, 84, s, 54, { b: 2, c: c, w: pw, al: 'center' })); };
    return T.top('h1', '', 'Your page and a copy') + T.top('h2', '', 'The copy is old', T.CLAY) + T.top('h3', '', 'The copy is up to date')
      + T.g('pg', T.svg(T.box(x, y, pw, PH, 14, '#CFE8DF', 1.4)) + T.t(x + 18, y + 14, 'Your page', 21, { c: T.MUT }) + T.t(x + 18, y + 48, 'Late fee', 30, { b: 2 }) + num('pn', x, '$25', '#17233F')) + T.g('nr', T.svg(T.cross(x + 31, y + PH - 32, 12)) + T.row(x + 52, y + PH - 50, 36, 'Not read', 22, { b: 1, c: T.CLAY }))
      + T.g('cd', lay('c0', T.svg(T.box(X2, y, pw, PH, 14, '#F3F6FB', 1.4))) + lay('c1', T.svg(T.box(X2, y, pw, PH, 14, '#F6D5CB', 1.4))) + lay('c2', T.svg(T.box(X2, y, pw, PH, 14, '#CFE8DF', 1.4))) + T.t(X2 + 18, y + 14, 'The card', 21, { c: T.MUT }) + T.t(X2 + 18, y + 48, 'Late fee', 30, { b: 2 }) + num('n0', X2, '$30', T.CLAY) + num('n1', X2, '$25', '#17233F'))
      + T.svg(T.box(x, V, w, 242, 16, '#C6D9F6', 1.5)) + T.row(x + 18, V + 12, 44, 'The copy of the bot', 25, { b: 1 })
      + DR.map(function (q, i) { var X = x + 10 + i * (DW + 6); return T.svg(T.box(X, V + 72, DW, 152, 12, '#F3F6FB', 1.3)) + (i === 2 ? lay('dr', T.svg(T.box(X, V + 72, DW, 152, 12, '#FFFFFF', 3, T.BLUE))) : '') + T.row(X, V + 88, 44, q, 25, { b: 1, w: DW, al: 'center' }) + T.svg(T.box(X + 36, V + 176, DW - 72, 12, 6, T.INK, 0)); }).join('')
      + DR.map(function (q, i) { var X = x + 10 + i * (DW + 6) + 34; return T.g('s' + i, T.svg(T.box(X, V + 100, 52, 64, 8, '#FFFFFF', 1.3) + [16, 28, 40].map(function (v) { return T.box(X + 10, V + 100 + v, v === 28 ? 22 : 32, 5, 2.5, '#A9BBD8', 0); }).join('')), X + 26, V + 132); }).join('');
  };
  sc = k.scr({ id: 'c1', pair: 'cu6-car', clean: 1, tag: 'Customer', app: 'Bill app', sad: [4, '@no'], three: [3, '@the'], off: [5, '@index'], ray: [1, '@this'], body: body, panel: panel,
    chat: [{ me: ['How much is', 'the late fee?'], on: [2, '@how'] }, { from: 'Help bot', it: ['The late fee', 'is $30.'], think: [2, '@late'], on: [4, '@thirty'] }, { bad: 'Old fee', on: [4, '@no'] }] });
  sc.play('hp', {}, [[2, '@how', { y: -10, o: 0 }, 260, 420]]); sc.play('hp0', {}, [[1, '@twenty', { y: 18, o: 0 }, 260, 150]]); sc.play('hp1', { y: -18, o: 0 }, [[1, '@twenty', { y: 0, o: 1 }, 320, 0]]); sc.play('hpn', { in: 1 }, [[1, '@five', {}, 300, -200]]);
  sc.play('h1', {}, [[3, '@old', NO, 200, 100]]); sc.play('h2', NO, [[3, '@old', { o: 1 }, 300, -150], [6, '@keep', NO, 200, 100]]); sc.play('h3', NO, [[6, '@keep', { o: 1 }, 300, -150]]);
  sc.play('pg', {}, []); sc.play('nr', NO, [[3, '@page', { o: 1 }, 300], [6, '@build', NO, 240]]); sc.fade('pn', 1, []);
  sc.play('cd', { y: PH + 28 }, [[3, '@own', { y: 0 }, 760, 200]]); sc.fade('dr', 0, [[3, '@looks', 1, 260]]);
  sc.fade('c0', 1, []); sc.fade('c1', 0, [[3, '@old', 1, 320, -50]]); sc.fade('c2', 0, [[6, '@keep', 1, 360, -100]]); sc.fade('n0', 1, [[6, '@keep', 0, 200, 0]]); sc.fade('n1', 0, [[6, '@keep', 1, 300, -220]]);
  DR.forEach(function (q, i) { var F = { x: 68 - 34 - i * (DW + 6), y: -250 + 10 }; sc.play('s' + i, Object.assign({ o: 0 }, F), [[5, '@pages', Object.assign({}, F, { o: 1 }), 160, 100 - i * 260], [5, '@cut', { x: 0, y: 0 }, 620, 150 - i * 260], [5, '@program', { x: 0, y: 26, s: .7, o: 0 }, 260, 200 - i * 120]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['The index'], ['Your pages, cut into pieces', 'that a program can search'], { on: 5, wait: '@index+600' }, '@cut', 104) + t.promise(92, 400, [['Build it', '@build'], ['Search it', '@search'], ['Keep it up to date', '@keep']], 6) };
  };
})();
