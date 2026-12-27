/* Step 1, the opening in three parts: a customer in the hall of his home, the phone with his chat, and behind the scene the steel button panel of an elevator with the buttons that the model can press: forty-four, one of them is Refund. The model presses it, and money goes out.
   At the title twenty-eight buttons fall out, also Refund, and sixteen safe ones stay, turn green and stand in four rows. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, RE = 28, CELLS = [], KEEP = [0, 3, 5, 8, 11, 12, 14, 15, 18, 21, 24, 27, 33, 36, 39, 42], G = 8, BH = 36, P = 44, Y0 = 164, i;
  // 5 in a row, 9 rows. The button Refund (number 28 in the list) is two cells wide, so 44 buttons fill the 45 places
  for (i = 0; i < 45; i++) if (i !== RE + 1) CELLS.push(i);
  // the panel has the shape of its topic: the steel plate of an elevator with screws and round buttons, below it the opening for the money
  var panel = function (B, T) {
    var d = T.d, x = B.x + 26, w = B.w - 52, bw = (w - 4 * G) / 5, X = function (c) { return x + (c % 5) * (bw + G); }, Y = function (c) { return Y0 + Math.floor(c / 5) * P; }, W = 2 * bw + G, my = 576, mh = 78;
    var knob = function (c, f, st) { var u = X(c) + bw / 2 + 9, v = Y(c) + BH / 2; return d.box(u - 37, v - 9, 12, 18, 2, '#fff', 1.1, '#8EA3C6') + d.disc(u, v, 18, '#fff', 1.4, st) + d.disc(u, v, 13.5, f, 1.3, st); }, screw = function (u, v) { return d.disc(u, v, 6, '#fff', 1.3) + d.line('M' + (u - 3.6) + ' ' + v + 'h7.2', 0, 1.5); };
    var cap = function (id, f, c) { return T.g(id, T.svg(d.box(X(RE), Y(RE), W, BH, 18, '#fff', 1.4) + d.box(X(RE) + 4, Y(RE) + 4, W - 8, BH - 8, 14, f, 1.2)) + T.row(X(RE), Y(RE) - 1, BH, 'Refund', 22, { w: W, al: 'center', b: 1, c: c }), X(RE) + W / 2, Y(RE) + BH / 2); };
    var out1 = function (id, s, f, c) { return T.g(id, T.svg(d.box(x + 6, my + 6, w - 12, mh - 12, 3, f, 1.3, c === T.CLAY ? d.c.red : d.c.ok)) + T.row(x, my, mh, s, 27, { w: w, al: 'center', b: 1, c: c }), x + w / 2, my + mh / 2); };
    return T.top('h0', '44', 'buttons for the model') + T.top('h1', '44', 'functions, 44 buttons', T.CLAY) + T.top('h2', '16', 'safe buttons', '#23614A')
      + T.svg(d.box(B.x + 1, 144, B.w - 2, 532, 14, d.c.blue, 1.8) + d.box(B.x + 9, 152, B.w - 18, 516, 8, '#EDF2FB', 1.1, '#8EA3C6') + [B.x + 21, B.x + B.w - 21].map(function (u) { return screw(u, 164) + screw(u, 656); }).join('') + d.box(x, my, w, mh, 6, d.c.ink, 1.5) + d.box(x + 6, my + 6, w - 12, mh - 12, 3, '#F4F7FC', 0))
      + CELLS.map(function (c, n) { if (c === RE) return ''; var keep = KEEP.indexOf(n) >= 0; return T.g('b' + n, T.svg(knob(c, '#C6D9F6')) + (keep ? '<div class="a" id="' + T.id('c' + n) + '" style="inset:0">' + T.svg(knob(c, '#CFE8DF', d.c.ok) + d.line('m' + (X(c) + bw / 2 + 3) + ' ' + (Y(c) + BH / 2 + .5) + ' 4.200 4.200 8-8.800', d.c.ok, 2.6)) + '</div>' : ''), X(c) + bw / 2, Y(c) + BH / 2); }).join('')
      + cap('r0', '#C6D9F6') + cap('r1', '#B24A31', '#fff') + out1('mo', 'Money out: $84.20', '#F6D5CB', T.CLAY) + out1('sf', 'No Refund button', '#CFE8DF', '#1F5B3E')
      + T.g('wa', T.g('wt', T.row(x, my, mh, 'The model can press', 24, { c: T.MUT, w: w, al: 'center' })));
  };  sc = k.scr({ id: 'i1', pair: 'cu10-hallway', clean: 1, app: 'Bill app', open: 1, tag: 'Customer', sad: [4, '@nobody'], three: [2, '@model'], off: [6, '@openapi'], cue: { want: ['First check, then pay', [4, '@checked']], got: ['$84.20 goes out', [4, '@money']] }, ray: [1, '@customer'], big: { x: 0 }, panel: panel,
    chat: [{ from: 'AI model', it: ['Hello. How can', 'I help?'], on: [0, ''] }, { me: ['I paid twice.', 'Send me the', 'money back.'], on: [1, '@paid'] }, { from: 'AI model', it: ['Done. I sent you', '$84.20.'], think: [3, '@buttons'], on: [4, '@money'] }, { bad: 'Nobody checked', on: [4, '@nobody'] }] });
  // the sixteen that stay go into four straight rows and get larger
  var out = 0, wd = 400, bw = (wd - 4 * G) / 5, Z = 1.28, to = function (n, c) { var j = KEEP.indexOf(n); return { x: bw * Z / 2 + (j % 4) * (wd - bw * Z) / 3 - ((c % 5) * (bw + G) + bw / 2), y: 50 + Math.floor(j / 4) * 98 - (Math.floor(c / 5) * P + BH / 2), s: Z }; };
  CELLS.forEach(function (c, n) {
    if (c === RE) return; var keep = KEEP.indexOf(n) >= 0, col = c % 5, a = -col * 160, r = -Math.floor(c / 5) * 60;
    sc.play('b' + n, {}, [[2, '@functions', { y: -5 }, 160, a + r], [2, '@functions', { y: 0 }, 220, a + r - 160]].concat(keep ? [[6, '@api', to(n, c), 700, 0]] : [[6, '@code', { y: 90, o: 0 }, 460, -(out++) * 45]]));
    if (keep) sc.fade('c' + n, 0, [[6, '@code', 1, 300, -1500]]);
  });
  sc.play('r0', {}, [[2, '@buttons', { y: -5 }, 160], [2, '@buttons', { y: 0 }, 220], [3, '@presses', { o: 0 }, 60]]); sc.play('r1', { o: 0 }, [[3, '@presses', { o: 1, s: .9 }, 90], [3, '@presses', { s: 1.06 }, 220, -160], [3, '@presses', { s: 1 }, 200], [5, '@button', { s: 1.08 }, 200], [5, '@button', { s: 1 }, 220], [6, '@code', { y: 90, o: 0 }, 460, -500]]);
  sc.play('mo', { s: .8, o: 0 }, [[4, '@money', { s: 1, o: 1 }, 360, 100], [6, '@code', { o: 0 }, 220, -600]]); sc.fade('wt', 1, [[4, '@money', 0, 160, 300]]); sc.play('wa', {}, [[4, '@money', { o: 0 }, 260]]); sc.play('sf', { o: 0 }, [[6, '@code', { o: 1 }, 320, -800]]);
  sc.play('h0', {}, [[5, '@function', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@function', { o: 1 }, 260, -170], [6, '@openapi', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@code', { o: 1 }, 300, -1400]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['OpenAPI', 'tools'], ['Buttons that your code makes', 'from the API file'], { on: 6, wait: '@openapi+500' }, '@buttons', 104) + t.promise(92, 462, [['Make them from a file', '@make'], ['Keep the dangerous ones out', '@keep'], ['Test the choice', '@test']], 7) };
  };
})();
