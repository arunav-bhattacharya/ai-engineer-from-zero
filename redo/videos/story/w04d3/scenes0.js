/* Step 1, the opening in three parts: a customer in a cafe, the phone with a wrong amount, and behind the scene an answer sheet: the answer stands directly below the question, with no space between them, and below it the marks of 100 tries. Then the sheet gets longer, three steps with a small result on each stand in the new space, and the answer is right.
   The counts are the runs of the lesson (qwen3.5:4b): 1 of 100 direct answers, 16 of 20 with steps. 975 is one of the direct answers. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, STEP = [['The bill', '$1,240'], ['Less two payments', '$760'], ['With the late fee', '$790']];
  // the panel is an answer sheet: the answer stands directly below the question, with no space between them. Below it the marks of the test. Later the sheet gets longer, and the steps stand in the new space
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = B.w, y = B.y, m = x + 48, top = y + 92, v = y + 188, D = 240, bx = x + w - 236, bw = 160;
    var side = function (a, b) { return d.box(x, a, w, b - a, 0, '#fff', 0) + d.line('M' + x + ' ' + a + 'V' + b + 'M' + (x + w) + ' ' + a + 'V' + b, 0, 1.6) + d.line('M' + (m - 12) + ' ' + a + 'V' + b, '#9DB8E6', 1.3); }, hole = function (Y) { return d.disc(x + 18, Y, 6, C.blue, 1.3); };
    var mark = function (X, Y, cw, ch, ok) { var p = X + cw / 2, q = Y + ch / 2; return d.box(X, Y, cw, ch, 3, ok ? C.green : C.clay, 1.2, ok ? C.ok : '#CF8F7C') + (ok ? d.line('M' + (p - 7) + ' ' + q + 'l5 5 9 -10', C.ok, 3) : d.line('M' + (p - 5) + ' ' + (q - 5) + 'l10 10M' + (p + 5) + ' ' + (q - 5) + 'l-10 10', C.red, 2.2)); };
    var gx = function (c) { return x + 1 + c * 45.4; }, gy = function (r) { return y + 294 + r * 34; }, amt = function (id, s, fill, c) { return T.g(id, T.svg(d.box(bx, 14, bw, 52, 4, fill, 1.5)) + T.row(bx, 14, 52, s, 30, { b: 2, c: c, w: bw, al: 'center' })); };
    return T.top('h0', '100', 'tries') + T.top('h1', '1', 'of 100 answers is right') + T.top('h2', '', 'No room for steps', T.CLAY) + T.top('h3', '16', 'of 20 answers are right')
      + T.g('hu', T.svg(d.many(100, function (i) { return d.box(gx(i % 10), gy(Math.floor(i / 10)), 41, 28, 3, '#fff', 1.2, '#8EA3C6'); }))) + d.many(10, function (r) { return T.g('x' + r, T.svg(d.many(10, function (c) { return r === 6 && c === 3 ? '' : mark(gx(c), gy(r), 41, 28); }))); })
      + T.g('one', T.svg(mark(gx(3), gy(6), 41, 28, 1)), gx(3) + 20, gy(6) + 14)
      // the lower part of the sheet hangs in a frame that hides what is above the question: so the sheet can get longer
      + '<div class="a" style="left:0;top:' + v + 'px;width:1280px;height:' + (720 - v) + 'px;overflow:hidden">' + T.g('lo', T.svg(side(-D, 80) + d.many(4, function (i) { return d.line('M' + (m - 12) + ' ' + (-i * 80) + 'H' + (x + w), '#C3D1E8', 1.4); }) + hole(-120) + hole(40) + d.line('M' + x + ' 80H' + (x + w), 0, 1.6)) + T.row(m + 4, 0, 80, 'Answer', 25, { b: 1 }) + T.svg(d.box(bx, 14, bw, 52, 4, '#fff', 1.5)) + amt('v1', '$975', C.clay, T.CLAY) + amt('v2', '$790', C.green, '#23614A')) + '</div>'
      + T.svg(side(top, v) + d.line('M' + x + ' ' + v + 'V' + top + 'H' + (x + w) + 'V' + v, 0, 1.6) + hole(top + 48) + d.line('M' + (m - 12) + ' ' + v + 'H' + (x + w), '#C3D1E8', 1.4)) + T.t(m + 4, top + 14, 'Question', 20.5, { c: T.MUT }) + T.t(m + 4, top + 43, 'How much do I still owe?', 26, { b: 1 })
      + T.g('nr', T.svg(d.box(x, v - 5, w, 10, 0, C.red, 0) + d.arrow(x + w - 38, v - 62, x + w - 38, v - 14, C.red, 4) + d.arrow(x + w - 38, v + 62, x + w - 38, v + 14, C.red, 4)))
      + STEP.map(function (q, i) { var Y = v + i * 80; return T.g('s' + (i + 1), T.row(m + 4, Y, 80, q[0], 25, { b: 1, c: T.BLUE }) + T.row(x + w - 176, Y, 80, q[1], 27, { b: 2, c: T.BLUE, w: 150, al: 'right' })); }).join('')
      + T.g('tw', T.svg(d.many(20, function (i) { return mark(gx(i % 10), y + 532 + Math.floor(i / 10) * 50, 41, 42, i < 16); })));
  };
  sc = k.scr({ open: 1, id: 'j1', pair: 'cu1-cafe', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@wrong'], three: [4, '@test'], off: [7, '@chain'], cue: { want: ['$790', [3, '@seven']], got: ['$975', [3, '@wrong']] }, panel: panel,
    chat: [{ me: ['How much do', 'I still owe?'], on: [1, '@how'] }, { from: 'Bill app', it: ['You owe $975.'], think: [2, '@model'], on: [2, '@nine'] }, { bad: 'Wrong', on: [3, '@wrong'] }, { ok: 'Right: $790', on: [3, '@seven'] }] });
  sc.play('h0', { o: 0 }, [[4, '@hundred', { o: 1 }, 260], [4, '@answer', { o: 0 }, 140]]); sc.play('h1', { o: 0 }, [[4, '@answer', { o: 1 }, 280, -140], [5, '@room', { o: 0 }, 160, 300]]); sc.play('h2', { o: 0 }, [[5, '@room', { o: 1 }, 260, 100], [6, '@wrote', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@most', { o: 1 }, 260, 100]]);
  // the results of the test: row after row gets its cross, and one answer of a hundred is right
  sc.play('hu', { o: 0 }, [[4, '@question', { o: 1 }], [6, '@wrote', { o: 0 }, 200, 100]]); for (var i = 0; i < 10; i++) sc.play('x' + i, { o: 0 }, [[4, '@hundred', { o: 1 }, 160, 100 - i * 90], [6, '@wrote', { o: 0 }, 200, 100]]); sc.play('one', { s: .5, o: 0 }, [[4, '@answer', { s: 1, o: 1 }, 300], [6, '@wrote', { o: 0 }, 200, 100]]);
  // no room between question and answer. Then the sheet gets longer, the steps come one after the other, and the answer stands below them
  sc.play('nr', { o: 0 }, [[5, '@room', { o: 1 }, 280, 100], [6, '@wrote', { o: 0 }, 160, 100]]); sc.play('lo', {}, [[6, '@wrote', { y: 240 }, 620]]);
  [1, 2, 3].forEach(function (n, i) { sc.play('s' + n, { o: 0 }, [[6, '@steps', { o: 1 }, 300, 200 - i * 300], [7, '@steps', { x: 8 }, 220, 100 - i * 180], [7, '@steps', { x: 0 }, 260]]); });
  sc.play('v1', {}, [[6, '@wrote', { o: 0 }, 160]]); sc.play('v2', { o: 0 }, [[6, '@right', { o: 1 }, 260]]); sc.play('tw', { in: 1 }, [[6, '@most', {}, 320]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Chain of', 'thought'], ['Steps that a model writes', 'before its answer'], { on: 7, wait: '@chain+800' }, '@steps', 104) + t.promise(92, 452, [['Why steps help', '@help'], ['What they cost', '@cost'], ['When not to trust them', '@trust']], 8) };
  };
})();
