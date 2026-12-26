/* Step 1, the opening in three parts: a customer at a car, the phone with the chat, and behind the scene the AI model of the help bot. Wrong answers fall out of the model as small notes and pile up on a shelf.
 A larger model comes only as an idea (a broken line):
   each answer costs more, and nobody can say if it helps. At the title the idea goes, and the notes go into three glass jars, each with its name and its count,
 and the largest one is the first repair.
   The blocks are twelve faults of the real run (qwen3.5:4b), as short words: 5 from a wrong help text, 4 invented, 3 from a right text that was read badly. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, NO = { o: 0 }, JW = 142, JP = 154, CW = 116, RH = 48, FL = 584, PX = [18, 28, 12, 24];      // a jar and its step, a note and its step, the floor, the first note of each row in the pile
  var A = [['14 days', 0], ['No wrap', 1], ['Saturday', 2], ['15 days', 0], ['No sale', 1], ['Size M', 2], ['Germany', 1], ['10 days', 0], ['Returns', 2], ['Not sure', 0], ['Change', 1], ['Refund', 0]], GROUP = ['Wrong text', 'Invented', 'Misread'], n = [0, 0, 0];
  // the place in the pile and in the jars: column, row from the floor
  var P = A.map(function (q, i) { return [i % 3, Math.floor(i / 3)]; }), G = A.map(function (q) { return [q[1], n[q[1]]++]; }), Y = function (r) { return FL - 8 - (r + 1) * RH; }, XP = function (i) { return PX[P[i][1]] + P[i][0] * 144; }, XG = function (i) { return 1 + G[i][0] * JP + (JW - CW) / 2; };
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y, cx = x + w / 2, J = function (c) { return x + 1 + c * JP; }, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; };
    // a glass jar: the rim, the neck, the shoulders, the body, one line of light
    var jar = function (c) { var a = J(c), b = a + JW, top = y + 312, z = y + FL; return d.line('M' + (a + 20) + ' ' + (top - 14) + 'v7c0 14 -20 12 -20 32V' + (z - 14) + 'q0 13 13 13H' + (b - 13) + 'q13 0 13 -13V' + (top + 25) + 'c0 -20 -20 -18 -20 -32v-7', T.INK, 2) + T.box(a + 13, top - 26, JW - 26, 13, 5, d.c.mid, 1.6) + d.line('M' + (b - 7) + ' ' + (top + 36) + 'v64m0 12v14', '#8FAEE2', 3); };
    return T.top('h1', '', 'The help bot') + T.top('h2', '', 'Wrong answers pile up', T.CLAY) + T.top('h3', '', 'Why? Nobody looked', T.CLAY) + T.top('h4', '', 'Groups with a count')
      + T.svg(T.box(x + 1, y + FL, w - 2, 10, 2, d.c.mid, 1.5))
      + A.map(function (q, i) { var X = x + XP(i), v = y + Y(P[i][1]); return T.g('a' + i, T.svg(d.sheet(X, v, CW, RH - 5, d.c.clay, 12)) + T.row(X, v, RH - 5, q[0], 22, { w: CW - 4, al: 'center' })); }).join('')
      + T.svg(T.box(cx - 74, y + 144, 148, 9, 2, d.c.deep, 1.4) + T.box(x + 1, y + 92, w - 2, 54, 5, '#C6D9F6', 1.6) + d.many(4, function (i) { return d.disc(x + 26 + i * 17, y + 119, 4, '#fff', 1.2) + d.disc(x + w - 26 - i * 17, y + 119, 4, '#fff', 1.2); })) + T.row(cx - 120, y + 92, 54, 'AI model', 25, { b: 1, w: 240, al: 'center' })
      + T.g('l', T.svg(T.dash(x + 1, y + 170, w - 2, 116, 5, T.BLUE)) + T.t(x + 24, y + 186, 'Larger model', 31, { c: T.BLUE, b: 1 }), cx, y + 228) + T.g('co', T.t(x + 24, y + 236, 'Each answer costs more', 22, { c: T.CLAY, b: 1 }))
      + T.g('qm', T.row(x + w - 96, y + 167, 122, '?', 84, { c: T.BLUE, b: 1, w: 72, al: 'center' }), x + w - 60, y + 228)
      + GROUP.map(function (q, i) { return T.g('n' + i, T.svg(jar(i)) + lay('nw' + i, T.row(J(i), y + 598, 34, q, 22, { b: 1, w: JW, al: 'center' })) + (i ? '' : lay('nb', T.svg(T.box(J(i), y + 599, JW, 34, 4, T.BLUE, 0)) + T.row(J(i), y + 599, 34, q, 22, { b: 1, c: '#fff', w: JW, al: 'center' }))))
        + T.g('q' + i, T.t(J(i), y + 228, String(n[i]), 44, { b: 2, w: JW, al: 'center' }), J(i) + JW / 2, y + 254); }).join('');
  };
  sc = k.scr({ id: 'e1', open: 1,
 pair: 'cu6-car', clean: 1, tag: 'Customer', app: 'Hat shop', sad: [3, '@wrong'], three: [4, '@more'], off: [7, '@error'], cue: { want: ['1 week at most', [3, '@week']], got: ['14 days', [3, '@wrong']] }, panel: panel,
    chat: [{ me: ['When does my', 'hat get here?'], on: [1, '@when'] }, { from: 'Help bot', it: ['In fourteen', 'days.'], think: [2, '@answers'], on: [2, '@fourteen'] }, { bad: 'Wrong', on: [3, '@wrong'] }, { ok: '1 week at most', on: [3, '@week'] }] });
  sc.play('h1', {}, [[4, '@pile', NO, 200, 300], [7, '@error', { o: 1 }, 260, -120], [7, '@count', NO, 200, 100]]); sc.play('h2', NO, [[4, '@pile', { o: 1 }, 300, 50], [6, '@looked', NO, 200, 200]]); sc.play('h3', NO, [[6, '@looked', { o: 1 }, 300, -50], [7, '@error', NO, 140]]); sc.play('h4', NO, [[7, '@count', { o: 1 }, 300, -150]]);
  A.forEach(function (q, i) {
    var up = { x: 226 - CW / 2 - XP(i), y: 98 - Y(P[i][1]), o: 0 }, b = 4, w = '@wrong', lead = 600 - i * 130, to = { x: XG(i) - XP(i), y: Y(G[i][1]) - Y(P[i][1]) };
    // out of the model, down to the pile; later into its jar
    sc.play('a' + i, up, [[b, w, { o: 1 }, 60, lead], [b, w, { x: 0, y: 0 }, 430, lead], [7, '@group', to, 700, 300 - i * 45]]);
  });
  // the idea of the team: it does not take the place of the model, and the pile stays
  sc.play('l', { y: -20, o: 0 }, [[5, '@take', { y: 0, o: 1 }, 420], [7, '@read', { o: 0 }, 260]]);
  sc.play('co', { in: 1 }, [[5, '@costs', {}, 320, 200], [7, '@read', { o: 0 }, 260]]);
  sc.play('qm', { s: .5, o: 0 }, [[6, '@say', { s: 1, o: 1 }, 340], [6, '@helps', { s: 1.12 }, 200], [6, '@helps', { s: 1 }, 260, -300], [7, '@read', { o: 0 }, 260]]);
  GROUP.forEach(function (q, i) { sc.play('n' + i, { in: 1 }, [[7, '@group', {}, 300, -700 - i * 100]]); sc.play('q' + i, { s: .7, o: 0 }, [[7, '@count', { s: 1, o: 1 }, 320, 50 - i * 160]]); });
  sc.fade('nb', 0, [[8, '@first', 1, 300, 100]]); sc.fade('nw0', 1, [[8, '@first', 0, 200, 150]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Error', 'analysis'], ['Read the wrong answers,', 'group them, and count'], { on: 7, wait: '@error+600' }, '@read', 104) + t.promise(92, 452, [['A note for each answer', '@notes'], ['Groups and a count', '@group'], ['The first repair', '@repair']], 8) };
  };
})();
