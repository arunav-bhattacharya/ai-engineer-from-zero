/* Step 1, the opening in three parts: Kate at her high desk, the window with the chat of a customer, and behind the scene the panel of buttons that the model can press: forty-four, one of them is Refund. The model presses it, and money goes out.
   At the title twenty-eight buttons fall out, also Refund, and sixteen safe ones stay, turn green and stand in four rows. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, RE = 28, CELLS = [], KEEP = [0, 3, 5, 8, 11, 12, 14, 15, 18, 21, 24, 27, 33, 36, 39, 42], G = 8, BH = 34, P = 43, Y0 = 168, i;
  // 5 in a row, 9 rows. The button Refund (number 28 in the list) is two cells wide, so 44 buttons fill the 45 places
  for (i = 0; i < 45; i++) if (i !== RE + 1) CELLS.push(i);
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, bw = (w - 4 * G) / 5, X = function (c) { return x + (c % 5) * (bw + G); }, Y = function (c) { return Y0 + Math.floor(c / 5) * P; }, W = 2 * bw + G;
    return T.top('h0', '44', 'buttons for the model') + T.top('h1', '44', 'functions, 44 buttons', T.CLAY) + T.top('h2', '16', 'safe buttons', '#23614A')
      + CELLS.map(function (c, n) { if (c === RE) return ''; return T.g('b' + n, T.svg(T.box(X(c), Y(c), bw, BH, 9, '#DCE5F2', 1.3)) + '<div class="a" id="' + T.id('c' + n) + '" style="inset:0">' + T.svg(T.box(X(c), Y(c), bw, BH, 9, KEEP.indexOf(n) < 0 ? '#C6D9F6' : '#CFE8DF', 1.3) + (KEEP.indexOf(n) < 0 ? '' : T.tick(X(c) + bw / 2, Y(c) + BH / 2, 9))) + '</div>', X(c) + bw / 2, Y(c) + BH / 2); }).join('')
      + T.bar('r0', X(RE), Y(RE), W, BH, 'Refund', { fill: '#DCE5F2', mid: 1, z: 23, b: 1, r: 9 }) + T.bar('r1', X(RE), Y(RE), W, BH, 'Refund', { fill: '#B24A31', c: '#fff', mid: 1, z: 23, b: 1, r: 9 })
      + T.bar('mo', x, 574, w, 86, 'Money out: $84.20', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 27, mid: 1, r: 13 }) + T.bar('sf', x, 574, w, 86, 'No Refund button', { fill: '#CFE8DF', b: 1, z: 27, mid: 1, r: 13 })
      + T.g('wa', T.svg(T.dash(x, 574, w, 86, 13)) + T.g('wt', T.row(x, 574, 86, 'The model can press', 24, { c: T.MUT, w: w, al: 'center' })));
  };
  sc = k.scr({ id: 'i1', pair: 'kate-office', clean: 1, title: 'Support chat', tag: 'Kate, developer', sad: [4, '@nobody'], three: [0], off: [6, '@openapi'], ray: [1, '@customer'], x: 506, wide: 332, panelWidth: 350, shift: { x: -76 }, big: { x: 0 }, fade: 560, panel: panel,
    chat: [{ from: 'AI model', it: ['Hello. How can', 'I help?'], on: [0, ''] }, { me: ['I paid twice.', 'Send me the', 'money back.'], on: [1, '@paid'] }, { from: 'AI model', it: ['Done. I sent you', '$84.20.'], think: [3, '@buttons'], on: [4, '@money'] }, { bad: 'Nobody checked', on: [4, '@nobody'] }] });
  // the sixteen that stay go into four straight rows and get larger
  var out = 0, wd = 318, bw = (wd - 4 * G) / 5, Z = 1.32, to = function (n, c) { var j = KEEP.indexOf(n); return { x: bw * Z / 2 + (j % 4) * (wd - bw * Z) / 3 - ((c % 5) * (bw + G) + bw / 2), y: 34 + Math.floor(j / 4) * 98 - (Math.floor(c / 5) * P + BH / 2), s: Z }; };
  CELLS.forEach(function (c, n) {
    if (c === RE) return; var keep = KEEP.indexOf(n) >= 0, col = c % 5, a = -col * 160, r = -Math.floor(c / 5) * 60;
    sc.play('b' + n, {}, [[2, '@functions', { y: -5 }, 160, a + r], [2, '@functions', { y: 0 }, 220, a + r - 160]].concat(keep ? [[6, '@api', to(n, c), 700, 0]] : [[6, '@code', { y: 90, o: 0 }, 460, -(out++) * 45]]));
    sc.fade('c' + n, 0, keep ? [[6, '@code', 1, 300, -1500]] : []);
  });
  sc.play('r0', {}, [[2, '@buttons', { y: -5 }, 160], [2, '@buttons', { y: 0 }, 220], [3, '@presses', { o: 0 }, 60]]); sc.play('r1', { o: 0 }, [[3, '@presses', { o: 1, s: .9 }, 90], [3, '@presses', { s: 1.06 }, 220, -160], [3, '@presses', { s: 1 }, 200], [5, '@button', { s: 1.08 }, 200], [5, '@button', { s: 1 }, 220], [6, '@code', { y: 90, o: 0 }, 460, -500]]);
  sc.play('mo', { y: -110, s: .5, o: 0 }, [[4, '@money', { y: 0, s: 1, o: 1 }, 560, 100], [6, '@code', { o: 0 }, 220, -600]]); sc.fade('wt', 1, [[4, '@money', 0, 160, 300]]); sc.play('wa', {}, [[4, '@money', { o: 0 }, 260]]); sc.play('sf', { o: 0 }, [[6, '@code', { o: 1 }, 320, -800]]);
  sc.play('h0', {}, [[5, '@function', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@function', { o: 1 }, 260, -170], [6, '@openapi', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@code', { o: 1 }, 300, -1400]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['OpenAPI', 'tools'], ['Buttons that your code makes', 'from the API file'], { on: 6, wait: '@openapi+500' }, '@buttons', 104) + t.promise(92, 462, [['Make them from a file', '@make'], ['Keep the dangerous ones out', '@keep'], ['Test the choice', '@test']], 7) };
  };
})();
