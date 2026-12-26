/* Step 1, the opening in three parts: a customer in a greenhouse, the phone with the question, and behind the scene the answer as two strips. The network drops, and the lower strip falls down in red: but it costs $39. The app puts the upper strip into its history as if it is complete.
   Then the customer asks for the extra cost: the model reads only the half answer, and its reply on the phone is wrong.
   At the title both strips stand in the history. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, SH = 72, Y0 = 170, Y1 = 250, YL = 344, YH = 438;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, i = x + 14, iw = w - 28, strip = function (id, y, s) { return T.g(id, T.bar(id + 'a', i, y, iw, SH, '', { fill: '#C6D9F6' }) + T.bar(id + 'g', i, y, iw, SH, '', { fill: '#CFE8DF' }) + (id === 'l' ? T.bar('lr', i, y, iw, SH, '', { fill: '#F6D5CB' }) : '') + s.map(function (q, n) { return T.g(id + 'w' + n, T.row(i + 18 + q[1], y, SH, q[0], 28, { b: 1 })); }).join(''), i + iw / 2, y + SH / 2); };
    return T.top('h0', '', 'The answer, word by word') + T.top('h1', '', 'The network drops', T.CLAY) + T.top('h2', '', 'Half an answer is saved', T.CLAY) + T.top('h4', '', 'The model reads half of it', T.CLAY) + T.top('h3', '', 'Only complete answers')
      + T.svg(T.box(x, YH, w, 218, 14, '#DCE5F2', 1.4)) + T.row(x + 18, YH + 8, 40, 'History of the chat', 24, { b: 1 }) + T.g('sv', T.svg(T.tick(x + w - 100, YH + 28, 12)) + T.row(x + w - 82, YH + 8, 40, 'Saved', 22, { b: 1, c: '#2F7D55' }))
      + '<svg style="position:absolute;left:0;top:0;overflow:visible" width="1280" height="720">' + [YH + 52, YH + 132].map(function (v) { return '<rect x="' + i + '" y="' + v + '" width="' + iw + '" height="' + SH + '" rx="11" fill="#F3F6FB" stroke="#8FA3C8" stroke-width="1.6" stroke-dasharray="7 6"/>'; }).join('') + '</svg>'
      + strip('u', Y0, [['Yes,', 0], ['you can', 62], ['pay later', 168]]) + strip('l', Y1, [['but it costs $39', 0]])
      + T.g('nx', '<svg style="position:absolute;left:0;top:0;overflow:visible" width="1280" height="720"><path d="M' + (x + 262) + ' ' + (YH + 48) + 'V' + (Y0 + 134) + '" stroke="' + T.BLUE + '" stroke-width="5"/><path d="m' + (x + 248) + ' ' + (Y0 + 148) + ' 14-18 14 18z" fill="' + T.BLUE + '" stroke="' + T.BLUE + '" stroke-width="3" stroke-linejoin="round"/></svg>' + T.svg(T.box(i, Y0 + 8, iw, 116, 13, '#F3F6FB', 1.3)) + T.t(i + 18, Y0 + 24, 'The AI model', 22, { c: T.MUT }) + T.t(i + 18, Y0 + 62, 'It reads only this', 28, { b: 1 }))
      + T.g('ms', T.row(i + 18, YH + 132, SH, 'The fee is missing', 25, { c: T.CLAY, b: 1 })) + T.g('fr', T.svg(T.box(i - 5, YH + 47, iw + 10, SH + 10, 15, 'none', 5, T.BLUE)))
      + T.g('ck', T.svg(T.box(i, Y0, iw, 230, 13, '#F3F6FB', 1.3) + T.tick(i + 32, Y0 + 128, 14) + T.tick(i + 32, Y0 + 180, 14)) + T.t(i + 18, Y0 + 20, 'Is the answer complete?', 28, { b: 1 }) + T.row(i + 58, Y0 + 108, 40, 'Yes: save it', 25) + T.row(i + 58, Y0 + 160, 40, 'No: ask again', 25));
  };
  sc = k.scr({ id: 'a1', pair: 'cu11-greenhouse', clean: 1, tag: 'Customer', app: 'Bill app', small: .8, gap: 44, sad: [6, '@wrong'], three: [2, '@writes'], off: [7, '@build'], panel: panel,
    chat: [{ me: ['Can I pay after', 'the due date?'], on: [1, '@asks'] }, { it: ['Yes, you can', 'pay later.'], think: [1, '@due'], on: [2, '@model'] }, { me: ['Does it cost extra?'], on: [5, '@asks'] }, { it: ['No, nothing extra.'], think: [5, '@extra'], on: [6, '@answer'] }, { bad: 'Wrong', on: [6, '@wrong'] }] });
  var T0 = YH + 52 - Y0, T1 = YH + 132 - Y1;
  sc.play('u', {}, [[4, '@saves', { y: T0 }, 700, 200]]); sc.play('l', { o: 0 }, [[2, '@writes', { o: 1 }, 200, -900], [3, '@drops', { y: 6, r: 3 }, 160], [3, '@drops', { y: YL - Y1, r: 0 }, 420, -160], [5, '@asks', { o: 0 }, 300], [7, '@build', { y: T1, x: 70 }, 20], [7, '@stays', { x: 0, o: 1 }, 520, 100]]);
  [['uw0', '@yes', 0], ['uw1', '@you', 0], ['uw2', '@pay', 0]].forEach(function (q) { sc.play(q[0], { o: 0 }, [[2, q[1], { o: 1 }, 240, q[2]]]); }); sc.play('lw0', { o: 0 }, [[3, '@but', { o: 1 }, 240, 100]]);
  sc.fade('ug', 0, [[4, '@full', 1]]); sc.fade('lr', 0, [[3, '@drops', 1, 300, -300], [7, '@build', 0, 20]]); sc.fade('lg', 0, [[7, '@build', 1, 20]]);
  sc.play('sv', { in: 1 }, [[4, '@full', {}, 300]]); sc.play('nx', { in: 1 }, [[6, '@next', {}, 320], [7, '@build', { o: 0 }, 180]]); sc.play('fr', { o: 0 }, [[6, '@next', { o: 1 }, 260, -200], [7, '@build', { o: 0 }, 180]]); sc.play('ms', { o: 0 }, [[6, '@nothing', { o: 1 }], [7, '@build', { o: 0 }, 180]]); sc.play('ck', { in: 1 }, [[7, '@correct', {}, 340, -200]]);
  sc.play('h0', {}, [[3, '@network', { o: 0 }, 160, 100]]); sc.play('h1', { o: 0 }, [[3, '@network', { o: 1 }, 250, -80], [4, '@half', { o: 0 }, 160, 100]]); sc.play('h2', { o: 0 }, [[4, '@half', { o: 1 }, 250, -80], [6, '@next', { o: 0 }, 160, 100]]); sc.play('h4', { o: 0 }, [[6, '@next', { o: 1 }, 250, -80], [7, '@build', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[7, '@stays', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Build a', 'chat app'], ['It stays correct when', 'an answer breaks'], { on: 7, wait: '@build+300' }, '@stays', 104) + t.promise(92, 462, [['Two files', '@two'], ['Only complete answers', '@complete'], ['A line for each turn', '@write']], 8) };
  };
})();
