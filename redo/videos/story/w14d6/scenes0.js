/* Step 1, the opening in three parts: Zoe in a meeting room, the video call of her job interview with a shared screen that stays empty, and behind the scene her four sentences, each above an empty place for its proof. The number has none: it falls down and turns to clay, and then the others fall too.
   At the title a proof slides under each sentence and lifts it up. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Q = [['A hard decision', 'A record'], ['91% of the tests', 'The test results'], ['One failure', 'The failure log'], ['Its repair', 'A test']], Y = 124, STEP = 125, SH = 68, PH = 44;
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + Y, one = function (id, s, c) { return T.top(id, '', s, c); };
    return one('h1', 'Her four sentences') + one('h2', 'No proof under it', T.CLAY) + one('h3', 'A proof under each')
      + Q.map(function (q, i) { var v = y + i * STEP; return T.svg(T.dash(x + 22, v + SH + 2, w - 44, PH - 4, 9)) + T.bar('p' + i, x + 20, v + SH, w - 40, PH, q[1], { fill: '#C6D9F6', b: 1, z: 22, mid: 1, r: 9 })
        + T.g('s' + i, T.bar('a' + i, x, v, w, SH, '', { fill: '#DCE5F2' }) + T.bar('x' + i, x, v, w, SH, '', { fill: '#F6D5CB' }) + T.bar('g' + i, x, v, w, SH, '', { fill: '#CFE8DF' }) + T.row(x + 20, v, SH, q[0], 26, { b: 1 }) + T.g('q' + i, T.row(x + w - 60, v, SH, '?', 30, { b: 2, c: T.CLAY, w: 40, al: 'right' })) + T.g('k' + i, T.svg(T.tick(x + w - 32, v + SH / 2, 13))), x + w / 2, v + SH / 2); }).join('');
  };
  // the call: two places for the spoken words, and below them the shared screen. An older sentence goes up, the newest one stands in the second place
  var UP = 106, body = function (b, T) {
    var y = b.y + 118, v = y + 2 * UP, h = b.y + b.h - v, SAY = function (id, i, who, l) { return T.says(id, b.x, y + i * UP, b.w, who, l, { me: who === 'Zoe' }); };
    return T.run(b, '12:05') + T.video(b, ['cu2', 'Zoe'], ['Interviewer', 'Zoe'], { talk: 1 }) + SAY('w1', 0, 'Interviewer', ['Tell me about', 'your project.']) + SAY('w2', 1, 'Zoe', ['My helper passes', '91% of the tests.']) + SAY('w3', 1, 'Interviewer', ['Can I see', 'this?']) + SAY('w4', 1, 'Interviewer', ['And the rest? Can you', 'show me that?'])
      + T.svg(T.dash(b.x + 1, v + 1, b.w - 2, h - 2, 12)) + T.g('n0', T.row(b.x, v, h, 'No shared screen', 22, { c: T.MUT, w: b.w, al: 'center' }))
      + T.g('sh', T.svg(T.box(b.x, v, b.w, h, 12, '#FFFFFF', 1.4) + '<path d="M' + (b.x + 1) + ' ' + (v + 42) + 'V' + (v + 12) + 'a11 11 0 0 1 11-11H' + (b.x + b.w - 12) + 'a11 11 0 0 1 11 11V' + (v + 42) + 'Z" fill="#E4ECF9"/>') + T.row(b.x + 16, v + 2, 40, 'Shared screen', 21, { b: 1 })
        + T.svg('<g transform="translate(' + (b.x + b.w / 2) + ' ' + (v + 98) + ')" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="7 6"><path d="M-24-34H10L26-18V34H-24Z"/></g>') + T.g('nf', T.row(b.x, v + 148, 40, 'No file to show', 23, { b: 1, c: T.CLAY, w: b.w, al: 'center' })), b.x + b.w / 2, v + h / 2);
  };
  sc = k.scr({ id: 'c1', pair: 'zoe-meeting', clean: 1, title: 'Video call', tag: 'Zoe, developer', sad: [3, '@cannot'], three: [0], off: [5, '@project'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, ray: [0, ''], body: body, panel: panel });
  sc.play('talk0', {}, [[2, '@my', { o: 0 }, 200], [2, '@can', { o: 1 }, 200], [3, '@zoe', { o: 0 }, 200], [4, '@also', { o: 1 }, 200]]); sc.play('talk1', { o: 0 }, [[2, '@my', { o: 1 }, 200], [2, '@can', { o: 0 }, 200]]);
  sc.play('w1', {}, [[2, '@asks', { o: 0 }, 200]]); sc.play('w2', { in: 1 }, [[2, '@my'], [2, '@asks', { y: -UP }, 420, -200], [4, '@interviewer', { o: 0 }, 200]]); sc.play('w3', { in: 1 }, [[2, '@can'], [4, '@interviewer', { y: -UP }, 420, -200]]); sc.play('w4', { in: 1 }, [[4, '@also']]);
  sc.play('n0', {}, [[3, '@zoe', { o: 0 }, 160]]); sc.play('sh', { s: .94, o: 0 }, [[3, '@zoe', { s: 1, o: 1 }, 300, -100]]); sc.play('nf', { in: 1 }, [[3, '@show']]);
  Q.forEach(function (q, i) {
    var n = i === 1, a = n ? [3, '@number', { y: PH }, 420] : [4, '@other', { y: PH }, 420, 200 - i * 200];
    sc.play('s' + i, i ? { y: -20, o: 0 } : {}, (i ? [[1, ['', '@job', '@talks', '@project'][i], { y: 0, o: 1 }, 380]] : []).concat(n ? [[2, '@ninety', { s: 1.05 }, 240], [2, '@tests', { s: 1 }, 300]] : []).concat([a, [6, '@tell', { y: 0 }, 420, -i * 260]]));
    sc.fade('x' + i, 0, [[a[0], a[1], 1, 260, a[4]], [6, '@tell', 0, 260, -200 - i * 260]]); sc.play('q' + i, { o: 0 }, [[a[0], a[1], { o: 1 }, 240, a[4]], [6, '@tell', { o: 0 }, 140, -i * 260]]);
    sc.fade('g' + i, 0, [[6, '@tell', 1, 260, -200 - i * 260]]); sc.play('k' + i, { o: 0 }, [[6, '@tell', { o: 1 }, 240, -260 - i * 260]]);
    sc.play('p' + i, { x: 40, o: 0 }, [[6, '@tell', { x: 0, o: 1 }, 420, 40 - i * 260]]);
  });
  sc.play('h1', {}, [[3, '@number', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@number', { o: 1 }, 240, -180], [6, '@tell', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@tell', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Project', 'deep dive'], ['One project, and a question', 'for each sentence'], { on: 5, wait: '@project+500' }, '@one', 104) + t.promise(92, 462, [['Tell it in two minutes', '@two'], ['Put a proof under each sentence', '@proof']], 6) };
  };
})();
