/* Step 1, the opening in three parts: Zoe in a meeting room, the video call of her job interview with a shared screen that stays empty, and behind the scene a microphone and the level of each of her four sentences, each above an empty place for its proof. The number has none: its level falls, and then the others fall too.
   At the title a proof slides under each sentence, and its level is full again. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Q = [['A hard decision', 'A record'], ['91% of the tests', 'The test results'], ['One failure', 'The failure log'], ['Its repair', 'A test']], STEP = 136;
  var panel = function (B, T) {
    var d = T.d, y = B.y + 92, mx = B.x + 46, x = B.x + 112, w = B.w - 114, LV = w - 6, one = function (id, s, c) { return T.top(id, '', s, c); };
    // the level of a sentence: a coloured strip in a frame with 14 parts. It goes to the left when the level falls
    var level = function (i, v) { var strip = function (id, c) { return '<div class="a" id="' + T.id(id + i) + '" style="inset:0">' + T.svg('<rect x="0" y="0" width="' + LV + '" height="20" fill="' + c + '"/>') + '</div>'; };
      return T.svg(T.box(x, v, w, 26, 4, '#fff', 1.4)) + '<div class="a" style="left:' + (x + 3) + 'px;top:' + (v + 3) + 'px;width:' + LV + 'px;height:20px;overflow:hidden">' + T.g('lv' + i, strip('a', '#7FA3DC') + strip('x', d.c.red) + strip('g', d.c.ok)) + '</div>' + T.svg(d.many(13, function (q) { return T.box(x + 3 + (q + 1) * LV / 14 - 1.5, v + 2, 3, 22, 0, '#fff', 0); })); };
    return one('h1', 'Her four sentences') + one('h2', 'No proof under it', T.CLAY) + one('h3', 'A proof under each')
      // the microphone on its stand: the head with its grille, the ring, the neck, the rod and the round foot from the side
      + T.svg(T.box(mx - 4, y + 220, 8, 302, 0, d.c.mid, 1.4) + T.box(mx - 11, y + 330, 22, 22, 4, d.c.blue, 1.4) + d.shape('M' + (mx - 44) + ' ' + (y + 540) + 'v-8a10 10 0 0 1 10-10h68a10 10 0 0 1 10 10v8z', d.c.mid, 1.6)
        + d.shape('M' + (mx - 20) + ' ' + (y + 126) + 'h40l-7 96h-26z', d.c.blue, 1.6) + T.box(mx - 5, y + 156, 10, 26, 5, '#fff', 1.2) + T.box(mx - 38, y, 76, 120, 38, '#fff', 1.8) + d.many(7, function (q) { return d.line('M' + (mx - [22, 32, 36.5, 37, 36.5, 32, 22][q]) + ' ' + (y + 15 + q * 15) + 'h' + 2 * [22, 32, 36.5, 37, 36.5, 32, 22][q], '#8EA3C6', 1.2); }) + d.many(4, function (q) { return d.line('M' + (mx - 22.5 + q * 15) + ' ' + (y + (q % 3 ? 3 : 7)) + 'V' + (y + (q % 3 ? 117 : 113)), '#8EA3C6', 1.2); }) + T.box(mx - 40, y + 104, 80, 24, 6, d.c.mid, 1.6))
      + Q.map(function (q, i) { var v = y + 2 + i * STEP; return T.svg(T.dash(x + 1, v + 72, w - 2, 42, 6)) + T.g('p' + i, T.svg(T.box(x, v + 71, w, 44, 6, d.c.green, 1.4) + T.tick(x + w - 24, v + 93, 12)) + T.row(x + 14, v + 71, 44, q[1], 22, { b: 1 }))
        + T.g('s' + i, T.row(x, v, 34, q[0], 24, { b: 2 }) + T.g('q' + i, T.row(x + w - 40, v, 34, '?', 28, { b: 2, c: T.CLAY, w: 38, al: 'right' })) + level(i, v + 38), x, v + 32); }).join('');
  };
  // the call: two places for the spoken words, and below them the shared screen. An older sentence goes up, the newest one stands in the second place
  var UP = 106, body = function (b, T) {
    var y = b.y + 118, v = y + 2 * UP, h = b.y + b.h - v, SAY = function (id, i, who, l) { return T.says(id, b.x, y + i * UP, b.w, who, l, { me: who === 'Zoe' }); };
    return T.run(b, '12:05') + T.video(b, ['cu2', 'Zoe'], ['Interviewer', 'Zoe'], { talk: 1 }) + SAY('w1', 0, 'Interviewer', ['Tell me about', 'your project.']) + SAY('w2', 1, 'Zoe', ['My helper passes', '91% of the tests.']) + SAY('w3', 1, 'Interviewer', ['Can I see', 'this?']) + SAY('w4', 1, 'Interviewer', ['And the rest? Can you', 'show me that?'])
      + T.svg(T.dash(b.x + 1, v + 1, b.w - 2, h - 2, 12)) + T.g('n0', T.row(b.x, v, h, 'No shared screen', 22, { c: T.MUT, w: b.w, al: 'center' }))
      + T.g('sh', T.svg(T.box(b.x, v, b.w, h, 12, '#FFFFFF', 1.4) + '<path d="M' + (b.x + 1) + ' ' + (v + 42) + 'V' + (v + 12) + 'a11 11 0 0 1 11-11H' + (b.x + b.w - 12) + 'a11 11 0 0 1 11 11V' + (v + 42) + 'Z" fill="#E4ECF9"/>') + T.row(b.x + 16, v + 2, 40, 'Shared screen', 21, { b: 1 })
        + T.svg('<g transform="translate(' + (b.x + b.w / 2) + ' ' + (v + 98) + ')" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="7 6"><path d="M-24-34H10L26-18V34H-24Z"/></g>') + T.g('nf', T.row(b.x, v + 148, 40, 'No file to show', 23, { b: 1, c: T.CLAY, w: b.w, al: 'center' })), b.x + b.w / 2, v + h / 2);
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'zoe-meeting', clean: 1, title: 'Video call', tag: 'Zoe, developer', sad: [3, '@cannot'], three: [0], off: [5, '@project'], cue: { want: ['A file to show', [2, '@see']], got: ['Only in her head', [3, '@head']] }, x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, ray: [0, ''], body: body, panel: panel });
  sc.play('talk0', {}, [[2, '@my', { o: 0 }, 200], [2, '@can', { o: 1 }, 200], [3, '@zoe', { o: 0 }, 200], [4, '@also', { o: 1 }, 200]]); sc.play('talk1', { o: 0 }, [[2, '@my', { o: 1 }, 200], [2, '@can', { o: 0 }, 200]]);
  sc.play('w1', {}, [[2, '@asks', { o: 0 }, 200]]); sc.play('w2', { in: 1 }, [[2, '@my'], [2, '@asks', { y: -UP }, 420, -200], [4, '@interviewer', { o: 0 }, 200]]); sc.play('w3', { in: 1 }, [[2, '@can'], [4, '@interviewer', { y: -UP }, 420, -200]]); sc.play('w4', { in: 1 }, [[4, '@also']]);
  sc.play('n0', {}, [[3, '@zoe', { o: 0 }, 160]]); sc.play('sh', { s: .94, o: 0 }, [[3, '@zoe', { s: 1, o: 1 }, 300, -100]]); sc.play('nf', { in: 1 }, [[3, '@show']]);
  Q.forEach(function (q, i) {
    var n = i === 1, a = n ? [3, '@number', 0, 420] : [4, '@other', 0, 420, 200 - i * 200], z = -i * 260;
    sc.play('s' + i, i ? { y: -14, o: 0 } : {}, (i ? [[1, ['', '@job', '@talks', '@project'][i], { y: 0, o: 1 }, 380]] : []).concat(n ? [[2, '@ninety', { s: 1.05 }, 240], [2, '@tests', { s: 1 }, 300]] : []));
    sc.play('lv' + i, i ? { x: -240 } : {}, (i ? [[1, ['', '@job', '@talks', '@project'][i], { x: [0, 0, -34, -17][i] }, 520, -200]] : []).concat([[a[0], a[1], { x: -200 }, 420, a[4]], [6, '@tell', { x: 0 }, 420, z - 160]]));
    sc.fade('x' + i, 0, [[a[0], a[1], 1, 260, a[4]], [6, '@tell', 0, 260, z - 160]]); sc.play('q' + i, { o: 0 }, [[a[0], a[1], { o: 1 }, 240, a[4]], [6, '@tell', { o: 0 }, 140, z]]);
    sc.fade('g' + i, 0, [[6, '@tell', 1, 260, z - 160]]); sc.play('p' + i, { x: 30, o: 0 }, [[6, '@tell', { x: 0, o: 1 }, 420, 40 + z]]);
  });
  sc.play('h1', {}, [[3, '@number', { o: 0 }, 160], [5, '@project', { o: 1 }, 240, -120], [6, '@tell', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@number', { o: 1 }, 240, -180], [5, '@project', { o: 0 }, 140]]); sc.play('h3', { o: 0 }, [[6, '@tell', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Project', 'deep dive'], ['One project, and a question', 'for each sentence'], { on: 5, wait: '@project+500' }, '@one', 104) + t.promise(92, 462, [['Tell it in two minutes', '@two'], ['Put a proof under each sentence', '@proof']], 6) };
  };
})();
