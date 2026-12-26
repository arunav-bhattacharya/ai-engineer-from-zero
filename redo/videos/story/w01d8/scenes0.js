/* Step 1, the opening in three parts: a customer in the canteen, the phone with the chat, and behind the scene the sheet of paper that the model gets: one line stands on it, the rest is empty. The name, the rules and the fees lie in the folder "Your files" below it. At the word "context" they go up and fill the sheet. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var FILE = ['Name: Pay River', 'Rules for each fee', 'Late fee: $25'], RH = 50, ST = 58, SY = 202, FY = 452;
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y, w = B.w, sx = x + 18, sw = w - 36;
    return T.top('h1', '1', 'line of text') + T.top('h2', '', 'The full context')
      + T.svg(d.sheet(x, y + 92, w, 288, '#fff', 34) + d.many(3, function (i) { return d.line('M' + (sx + 4) + ' ' + (y + SY + i * ST + 42) + 'h' + (sw - 8), '#C3D1E8', 1.6); })
        + d.shape('M' + x + ' ' + (y + 418) + 'v-10a8 8 0 0 1 8-8h146a8 8 0 0 1 7 4l14 22h' + (w - 183) + 'a8 8 0 0 1 8 8v190a8 8 0 0 1-8 8h-436a8 8 0 0 1-8-8z', d.c.mid, 1.6) + d.box(x + 10, y + 444, w - 20, 178, 4, d.c.pale, 1.2))
      + T.row(x + 18, y + 102, 32, 'The model gets', 22, { c: T.MUT }) + T.row(x + 18, y + 401, 34, 'Your files', 22, { b: 1 })
      + T.bar('pr', sx, y + 140, sw, 52, 'Answer the customers', { fill: '#C6D9F6', z: 24, b: 1, r: 5 }) + T.g('pt', T.row(sx + sw - 118, y + 140, 52, 'Prompt', 22, { w: 100, al: 'right', b: 2, c: T.BLUE }))
      + T.g('hole', T.svg(FILE.map(function (_, i) { return '<rect x="' + sx + '" y="' + (y + SY + i * ST) + '" width="' + sw + '" height="' + RH + '" rx="5" fill="#FBEFEA" stroke="#B24A31" stroke-width="1.8" stroke-dasharray="8 7"/>'; }).join('')))
      + FILE.map(function (q, i) { var v = y + FY + i * ST; return T.g('f' + i, T.bar('a' + i, sx, v, sw, RH, '', { fill: '#fff', r: 5 }) + T.bar('c' + i, sx, v, sw, RH, '', { fill: d.c.clay, r: 5 }) + T.bar('g' + i, sx, v, sw, RH, '', { fill: d.c.green, r: 5 }) + T.row(sx + 18, v, RH, q, 23) + T.g('n' + i, T.row(sx + sw - 118, v, RH, 'Not sent', 21, { w: 100, al: 'right', c: T.CLAY, b: 1 }))); }).join('');
  };
  sc = k.scr({ id: 'a1', open: 1, pair: 'cu9-break', clean: 1, tag: 'Customer', app: 'Support bot', sad: [5, '@no'], three: [3, '@bot'], off: [6, '@context'], cue: { want: ['The reason for the fee', [1, '@late']], got: ['Which company?', [2, '@which']] }, panel: panel,
    chat: [{ me: ['Why must I', 'pay a late fee?'], on: [1, '@why'] }, { from: 'Support bot', it: ['Which company', 'do you mean?'], think: [2, '@model'], on: [2, '@which'] }] });
  sc.play('h1', {}, [[6, '@context', { o: 0 }, 200, -700]]); sc.play('h2', { o: 0 }, [[6, '@context', { o: 1 }, 300, -900]]);
  sc.play('hole', { o: 0 }, [[4, '@none', { o: 1 }, 300], [6, '@context', { o: 0 }, 300, -700]]);
  FILE.forEach(function (q, i) {
    var w = ['@name', '@rules', '@fees'][i]; sc.play('f' + i, {}, [[3, w, { x: 7 }, 220], [3, w, { x: 0 }, 300, -230], [6, '@context', { y: SY - FY }, 700, -700 - i * 260]]);
    sc.fade('c' + i, 0, [[4, '@none', 1, 300, -i * 120], [6, '@context', 0, 300, -900 - i * 260]]); sc.fade('g' + i, 0, [[6, '@context', 1, 300, -900 - i * 260]]);
    sc.play('n' + i, { o: 0 }, [[4, '@none', { o: 1 }, 300, -i * 120], [6, '@context', { o: 0 }, 160, -600 - i * 260]]);
  });
  sc.play('pt', { o: 0 }, [[6, '@prompt', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Prompt', 'and context'], ['All the text that the model gets,', 'with your instructions in it'], { on: 6, wait: '@context+750' }, '@instructions', 96) + t.promise(92, 440, [['What to write', '@write'], ['Which facts to send', '@facts'], ['How to check a reply', '@check']], 7) };
  };
})();
