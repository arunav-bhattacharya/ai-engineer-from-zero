/* Step 1, the opening in three parts: a customer at a car, the phone with the chat, and behind the scene the AI model of the help bot. Wrong answers fall out of the model and pile up. A larger model comes only as an idea (a broken line):
   each answer costs more, and nobody can say if it helps. At the title the idea goes, and the pile sorts itself into three columns, each with its name and its count, and the largest one is the first repair.
   The blocks are twelve faults of the real run (qwen3.5:4b), as short words: 5 from a wrong help text, 4 invented, 3 from a right text that was read badly. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, NO = { o: 0 }, CW = 124, CG = 10, RH = 56, FLOOR = 452;
  var A = [['14 days', 0], ['No wrap', 1], ['Saturday', 2], ['15 days', 0], ['No sale', 1], ['Size M', 2], ['Germany', 1], ['10 days', 0], ['Returns', 2], ['Not sure', 0], ['Change', 1], ['Refund', 0]], GROUP = ['Wrong text', 'Invented', 'Misread'], n = [0, 0, 0];
  // the place in the pile and in the sorted columns: column, row from the floor
  var P = A.map(function (q, i) { return [i % 3, Math.floor(i / 3)]; }), G = A.map(function (q) { return [q[1], n[q[1]]++]; }), Y = function (r) { return FLOOR - (r + 1) * RH; };
  var panel = function (B, T) {
    var x = B.x + 30, w = B.w - 60, y = B.y + 126, X = function (c) { return x + c * (CW + CG); }, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; };
    return T.top('h1', '', 'The help bot') + T.top('h2', '12', 'wrong answers', T.CLAY) + T.top('h3', '', 'Why? Nobody looked', T.CLAY) + T.top('h4', '3', 'kinds of faults')
      + A.map(function (q, i) { return T.bar('a' + i, X(P[i][0]), y + Y(P[i][1]), CW, RH - 8, q[0], { fill: '#F6D5CB', mid: 1, z: 22 }); }).join('')
      + T.bar('m', x, y, w, 62, 'AI model', { fill: '#C6D9F6', b: 1, z: 25, mid: 1 }) + T.g('l', T.svg(T.dash(x, y + 82, w, 122, 13, T.BLUE)) + T.t(x + 24, y + 102, 'Larger model', 31, { c: T.BLUE, b: 1 }), x + w / 2, y + 143) + T.g('co', T.t(x + 24, y + 153, 'Each answer costs more', 22, { c: T.CLAY, b: 1 }))
      + T.g('qm', T.row(x + w - 96, y + 82, 122, '?', 84, { c: T.BLUE, b: 1, w: 72, al: 'center' }), x + w - 60, y + 143)
      + GROUP.map(function (q, i) { return T.g('n' + i, lay('nw' + i, T.row(X(i), y + FLOOR, 34, q, 21, { b: 1, w: CW, al: 'center' })) + (i ? '' : lay('nb', T.svg(T.box(X(i), y + FLOOR, CW, 36, 11, T.BLUE, 0)) + T.row(X(i), y + FLOOR, 36, q, 21, { b: 1, c: '#fff', w: CW, al: 'center' }))))
        + T.g('q' + i, T.t(X(i), y + Y(n[i] - 1) - 50, String(n[i]), 38, { b: 2, w: CW, al: 'center' }), X(i) + CW / 2, y + Y(n[i] - 1) - 26); }).join('');
  };
  sc = k.scr({ id: 'e1', pair: 'cu6-car', clean: 1, tag: 'Customer', app: 'Hat shop', sad: [3, '@wrong'], three: [4, '@more'], off: [7, '@error'], panel: panel,
    chat: [{ me: ['When does my', 'hat get here?'], on: [1, '@when'] }, { from: 'Help bot', it: ['In fourteen', 'days.'], think: [2, '@answers'], on: [2, '@fourteen'] }, { bad: 'Wrong', on: [3, '@wrong'] }, { ok: '7 days at most', on: [3, '@week'] }] });
  sc.play('h1', {}, [[4, '@pile', NO, 200, 300]]); sc.play('h2', NO, [[4, '@pile', { o: 1 }, 300, 50], [6, '@looked', NO, 200, 200]]); sc.play('h3', NO, [[6, '@looked', { o: 1 }, 300, -50], [7, '@count', NO, 200, 100]]); sc.play('h4', NO, [[7, '@count', { o: 1 }, 300, -150]]);
  A.forEach(function (q, i) {
    var up = { y: 14 - Y(P[i][1]), o: 0 }, b = 4, w = '@wrong', lead = 600 - i * 130, to = { x: (G[i][0] - P[i][0]) * (CW + CG), y: Y(G[i][1]) - Y(P[i][1]) };
    // out of the model, down to the pile; later to its column: first aside, then to its row
    sc.play('a' + i, up, [[b, w, { o: 1 }, 60, lead], [b, w, { y: 0 }, 430, lead], [7, '@group', to, 700, 300 - i * 45]]);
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
