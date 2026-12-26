/* Step 1, the opening in three parts: a customer in the canteen, the phone with the chat, and behind the scene what the model gets: one line. The name, the rules and the fees stay in the files. At the word "context" they go up to the model. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var FILE = ['Name: Pay River', 'Rules for each fee', 'Late fee: $25'], RH = 50, ST = 58, SY = 98, FY = 316;
  var panel = function (B, T) {
    var x = B.x + 28, w = B.w - 56, y = B.y + 122, slot = function (v, c, f) { return '<path d="M' + (x + 12) + ' ' + v + 'h' + (w - 24) + 'a11 11 0 0 1 11 11v' + (RH - 22) + 'a11 11 0 0 1-11 11h-' + (w - 24) + 'a11 11 0 0 1-11-11v-' + (RH - 22) + 'a11 11 0 0 1 11-11z" fill="' + f + '" stroke="' + c + '" stroke-width="2" stroke-dasharray="8 7"/>'; }, all = function (v, c, f) { return T.svg(FILE.map(function (_, i) { return slot(v + i * ST, c, f); }).join('')); };
    return T.top('h1', '1', 'line of text') + T.top('h2', '', 'The full context')
      + T.t(x, y, 'The model gets', 22, { c: T.MUT }) + T.bar('pr', x, y + 36, w, 54, 'Answer the customers', { fill: '#C6D9F6', z: 24, b: 1 }) + T.g('pt', T.row(x + w - 118, y + 36, 54, 'Prompt', 22, { w: 100, al: 'right', b: 2, c: T.BLUE }))
      + all(y + SY, '#9FB2D3', '#FFFFFF') + T.g('hole', all(y + SY, '#B24A31', '#FBEFEA')) + T.t(x, y + FY - 38, 'Your files', 22, { c: T.MUT }) + all(y + FY, '#9FB2D3', '#FFFFFF')
      + FILE.map(function (q, i) { var v = y + FY + i * ST; return T.g('f' + i, T.bar('a' + i, x, v, w, RH, '', { fill: '#F3F6FB' }) + T.bar('c' + i, x, v, w, RH, '', { fill: '#F6D5CB' }) + T.bar('g' + i, x, v, w, RH, '', { fill: '#CFE8DF' }) + T.row(x + 18, v, RH, q, 23) + T.g('n' + i, T.row(x + w - 118, v, RH, 'Not sent', 21, { w: 100, al: 'right', c: T.CLAY, b: 1 }))); }).join('');
  };
  sc = k.scr({ id: 'a1', pair: 'cu9-break', clean: 1, tag: 'Customer', app: 'Support bot', sad: [5, '@no'], three: [3, '@bot'], off: [6, '@context'], panel: panel,
    chat: [{ me: ['Why must I', 'pay a late fee?'], on: [1, '@why'] }, { from: 'Support bot', it: ['Which company', 'do you mean?'], think: [2, '@model'], on: [2, '@which'] }] });
  sc.play('h1', {}, [[6, '@context', { o: 0 }, 200, -700]]); sc.play('h2', { o: 0 }, [[6, '@context', { o: 1 }, 300, -900]]);
  sc.play('hole', { o: 0 }, [[4, '@none', { o: 1 }, 300], [6, '@context', { o: 0 }, 300, -700]]);
  FILE.forEach(function (q, i) {
    var w = ['@name', '@rules', '@fees'][i]; sc.play('f' + i, {}, [[3, w, { x: 14 }, 220], [3, w, { x: 0 }, 300, -230], [6, '@context', { y: SY - FY }, 700, -700 - i * 260]]);
    sc.fade('c' + i, 0, [[4, '@none', 1, 300, -i * 120], [6, '@context', 0, 300, -900 - i * 260]]); sc.fade('g' + i, 0, [[6, '@context', 1, 300, -900 - i * 260]]);
    sc.play('n' + i, { o: 0 }, [[4, '@none', { o: 1 }, 300, -i * 120], [6, '@context', { o: 0 }, 160, -600 - i * 260]]);
  });
  sc.play('pt', { o: 0 }, [[6, '@prompt', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Prompt', 'and context'], ['All the text that the model gets,', 'with your instructions in it'], { on: 6, wait: '@context+300' }, '@instructions', 96) + t.promise(92, 440, [['What to write', '@write'], ['Which facts to send', '@facts'], ['How to check a reply', '@check']], 7) };
  };
})();
