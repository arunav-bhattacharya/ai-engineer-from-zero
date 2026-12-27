/* Step 1, the opening in three parts: a customer at her kitchen table in the evening, the phone with a wrong answer, and behind the scene a clipboard with the list of the check. Four rows get a tick, and the check says yes. The fifth line of the paper is empty: the company is
 not on the list, so she pays the wrong company, and the water bill stays open.
   At the title it comes onto the list, the wrong company turns to the right one, and only then the check says yes. */
(function () {
  var k = KIT, S = k.S, t = k.studio, ROW = [['Format', '@format'], ['Status', '@status'], ['Amount', '@amount'], ['Sources', '@sources']], ST = 64, sc;

  var panel = function (B, T) {
    var d = T.d, x = B.x + 1, w = B.w - 2, y = B.y + 112, cx = x + w / 2, px = x + 20, pw = w - 40, py = y + 24, r0 = py + 36, c = r0 + 4 * ST, v = r0 + 5 * ST + 22, u, bx = px + 24;
    var hook = function (X, Y, col) { return d.line('M' + (X - 7) + ' ' + (Y + 1) + 'l5 6 10 -13', col || '#fff', 3.6); };
    // the last field of the paper: a stamp with two lines. The company: one line that is written in later
    var end = function (id, s, fill, col, line) { return T.g(id, T.svg(T.box(px + 24, v, pw - 48, 80, 4, fill, 1.8, line) + T.box(px + 30, v + 6, pw - 60, 68, 2, 'none', 1.1, line)) + T.row(px + 24, v, 80, s, 27, { b: 1, c: col, w: pw - 48, al: 'center' }), cx, v + 40); };
    var firm = function (id, val, fill, col, mark) { return T.g(id, T.svg(T.box(px + 10, c + 6, pw - 20, ST - 12, 3, fill, 1.4, mark) + (id === 'e1' ? T.box(bx, c + 17, 30, 30, 3, '#fff', 1.8, mark) : T.box(bx, c + 17, 30, 30, 3, mark, 0) + hook(bx + 14, c + 32))) + T.row(bx + 46, c, ST, 'Company', 25, { c: col }) + T.row(px + pw - 204, c, ST, val, 24, { b: 1, c: col, w: 180, al: 'right' })); };
    return T.top('h1', '4', 'things on the list') + T.top('h2', '', 'Nobody checks the company', T.CLAY) + T.top('h2b', '', 'Nobody checks the company') + T.top('h3', '5', 'things on the list')
      + T.svg(T.box(x, y, w, 519, 12, d.c.mid, 1.8) + T.box(px, py, pw, 519 - 42, 2, '#fff', 1.4) + d.disc(cx, y - 6, 12, '#fff', 1.8) + d.disc(cx, y - 6, 5, d.c.blue, 1.4) + T.box(cx - 78, y + 2, 156, 36, 5, d.c.deep, 1.6) + d.line('M' + (cx - 66) + ' ' + (y + 28) + 'h132', '#8FAEE2', 1.6) + d.disc(cx - 62, y + 15, 3.6, '#fff', 1.1) + d.disc(cx + 62, y + 15, 3.6, '#fff', 1.1) + d.many(5, function (i) { return d.line('M' + (px + 24) + ' ' + (r0 + (i + 1) * ST) + 'H' + (px + pw - 24), '#BFD0EE', 1.4); }))
      + ROW.map(function (q, i) { u = r0 + i * ST; return T.svg(T.box(bx, u + 17, 30, 30, 3, '#fff', 1.8)) + T.g('g' + i, T.svg(T.box(bx, u + 17, 30, 30, 3, d.c.ok, 1.8, d.c.ok))) + T.row(bx + 46, u, ST, q[0], 25) + T.g('t' + i, T.svg(hook(bx + 14, u + 32)), bx + 15, u + 32); }).join('')
      + firm('e1', 'City Power', d.c.clay, T.CLAY, d.c.red) + firm('e2', 'Metro Water', d.c.green, 0, d.c.ok)
      + end('v0', 'The check reads', '#fff', T.MUT, '#8EA3C6') + end('v1', 'The check says yes', d.c.green, 0, d.c.ok) + end('v2', 'Yes, but it is wrong', d.c.clay, T.CLAY, d.c.red) + end('v3', 'No: do it again', T.BLUE, '#FFFFFF', T.INK) + end('v4', 'Now the yes is right', d.c.green, 0, d.c.ok);
  };
  // below the chat: the payment that she makes, and what stays open
  var body = function (b, T) { var y = b.y + 304; return T.g('pay', T.note('py', b.x, y, b.w, ['Paid: $41.75', 'to City Power'], 'ok') + T.svg(T.tick(b.x + b.w - 28, y + 38, 13)), b.x + b.w / 2, y + 38) + T.g('open', T.svg(T.cross(b.x + 14, y + 102, 13)) + T.row(b.x + 38, y + 88, 28, 'Water bill: open', 22.5, { c: T.CLAY, b: 2 })); };
  sc = k.scr({ id: 'c1', open: 1,
 pair: 'cu12-night', clean: 1, small: .8, tag: 'Customer', app: 'Bill app', sad: [6, '@wrong'], three: [3, '@check'], off: [7, '@harness'], cue: { want: ['Pay Metro Water', [5, '@metro']], got: ['Paid City Power', [5, '@city']] }, body: body, panel: panel,
    chat: [{ me: ['Did my payment', 'for the water', 'go through?'], on: [1, '@did'] }, { from: 'AI agent', it: ['It failed. Pay', '$41.75 to', 'City Power.'], think: [2, '@agent'], on: [2, '@failed'] }] });
  sc.play('pay', { s: .82, o: 0 }, [[5, '@pays', { s: 1, o: 1 }, 300]]); sc.play('open', { o: 0 }, [[6, '@open', { o: 1 }, 280]]);
  ROW.forEach(function (q, i) { sc.fade('g' + i, 0, [[3, q[1], 1, 260]]); sc.play('t' + i, { s: .5, o: 0 }, [[3, q[1], { s: 1, o: 1 }, 260]]); });
  var NO = { o: 0 }, ON = { o: 1 };
  sc.play('e1', NO, [[5, '@metro', ON, 300], [8, '@add', NO, 140]]); sc.play('e2', NO, [[8, '@add', ON, 280, -160]]);
  sc.play('v0', {}, [[4, '@yes', NO, 140]]); sc.play('v1', NO, [[4, '@yes', ON, 280, -160], [6, '@wrong', NO, 140]]); sc.play('v2', NO, [[6, '@wrong', ON, 280, -160], [8, '@write', NO, 140]]); sc.play('v3', NO, [[8, '@write', ON, 280, -160], [8, '@test', NO, 140]]); sc.play('v4', NO, [[8, '@test', ON, 280, -160]]);
  sc.play('h1', {}, [[5, '@metro', NO, 140]]); sc.play('h2', NO, [[5, '@metro', ON, 280, -160], [7, '@harness', NO, 200]]); sc.play('h2b', NO, [[7, '@harness', ON, 200], [8, '@write', NO, 140]]); sc.play('h3', NO, [[8, '@write', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Harness,', 'loop, graph'], ['Three parts around the model,', 'and a check that you test'], { on: 7, wait: '@harness+800' }, '@graph', 104) + t.promise(92, 462, [['Write what done means', '@done'], ['Add one part at a time', '@add'], ['Test the check itself', '@test']], 8) };
  };
})();
