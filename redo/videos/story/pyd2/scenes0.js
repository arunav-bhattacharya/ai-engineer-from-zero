/* Step 1, the opening in three parts: Victor at his laptop, the page "Open bills" of his app, and behind the scene a bill spike, the list in the program, with five bills on it; the line of Python stands on its foot. He adds one line of Python, and the page says "You have no open bills". The line puts the bills in order, and then the spike is empty: None.
   At the title the line gets its repair, and the five bills come back in the right order. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, P = 67, H = 57, OFF = { o: 0 }, ON = { o: 1 };
  // the name, the amount, the place after the sort
  var BILL = [['Power Co', '$84.20', 2], ['Power Co', '$91.10', 1], ['Net Co', '$59.99', 3], ['Card Co', '$1,250.00', 0], ['Net Co', '$59.99', 4]];
  // the page of the app: five bills, the new button, and after the start an empty page
  var body = function (b, T) {
    var x = b.x, y = b.y - 6, w = b.w;
    return T.t(x, y, 'Open bills', 30, { b: 2 }) + T.g('li', BILL.map(function (q, i) { return T.line('w' + i, x, y + 54 + i * 66, w, q[0], q[1], { h: 56, z: 23 }); }).join('')) + T.g('rw', T.ring('ri', x + w / 2, y + 208, 26))
      + T.g('em', T.svg(T.dash(x, y + 54, w, 320, 14, '#CF8F7C')) + T.t(x + 14, y + 164, 'You have no<br>open bills.', 32, { b: 2, c: T.CLAY, w: w - 28, al: 'center', lh: 1.35 })) + T.btn('bn', x, y + 394, w, 'Largest first') + T.mark('wr', x, y + 464, 'Wrong: 5 are open');
  };
  var panel = function (B, T) {
    var d = T.d, x = B.x + 8, w = B.w - 16, m = x + w / 2, y = B.y + 122, cy = B.y + 490, CH = 124;
    // a bill: its lower edge is torn, and the needle goes through a hole in it
    var paper = function (v, fill, c) { var n = 40, g = w / n, q = 'M' + x + ' ' + v + 'V' + (v + H - 2); for (var i = 0; i < n; i++) q += 'l' + g.toFixed(3) + ' ' + (i % 2 ? 4 : -4); return T.svg(d.shape(q + 'V' + v + 'Z', fill, 1.4) + d.line('M' + m + ' ' + (v - 1) + 'v18', T.INK, 5) + d.disc(m, v + 19, 4.5, c || T.INK, 0)); };
    var code = function (id, c, a, col) { return T.g(id, T.svg(T.box(x, cy, w, CH, 5, c, 1.6) + d.line('M' + (x + 12) + ' ' + (cy + 40) + 'H' + (x + w - 12), col || '#8EA3C6', 1.1)) + T.row(x + 16, cy + 5, 32, 'The line of Python', 21, { c: col || T.MUT }) + T.row(x + 16, cy + 46, 34, T.mono('bills ='), 21.5, { b: 2, c: col }) + T.row(x + 16, cy + 80, 34, T.mono('&nbsp; ' + a), 21.5, { b: 2, c: col }), m, cy + CH / 2); };
    return T.top('h0', '5', 'open bills') + T.top('h1', '', 'The list is gone', T.CLAY) + T.top('h2', '', 'The new list stays')
      + T.svg(d.shape('M' + (m - 2.5) + ' ' + (cy - 14) + 'V' + (y - 14) + 'L' + m + ' ' + (y - 32) + 'L' + (m + 2.5) + ' ' + (y - 14) + 'V' + (cy - 14) + 'Z', T.INK, 1) + T.box(m - 15, cy - 20, 30, 10, 2, d.c.mid, 1.4) + T.box(m - 34, cy - 10, 68, 10, 2, d.c.mid, 1.4) + T.box(x, cy, w, CH, 5, d.c.blue, 1.6) + T.box(x + 20, cy + CH, 44, 10, 1, d.c.mid, 1.4) + T.box(x + w - 64, cy + CH, 44, 10, 1, d.c.mid, 1.4))
      + T.g('no', T.t(x, y + 118, 'None', 56, { b: 2, c: T.CLAY, w: w / 2 - 14, al: 'center' })) + T.g('ne', T.t(m + 22, y + 122, 'No value,<br>no error', 25, { c: T.CLAY, b: 1, lh: 1.32 }))
      + BILL.map(function (q, i) {
        var v = y + i * P, big = i === 3, two = function (id, c) { return T.g(id, T.row(x + 14, v, H - 6, q[0], 24, { c: c }) + T.row(x + w - 174, v, H - 6, q[1], 25, { b: big ? 2 : 1, w: 160, al: 'right', c: c })); }, lay = function (id, s) { return T.g(id, s); };
        return T.g('b' + i, lay('a' + i, paper(v, '#fff')) + (big ? lay('hb', paper(v, T.BLUE)) : '') + lay('g' + i, paper(v, '#CFE8DF')) + two('n' + i) + (big ? two('nb', '#fff') : ''), m, v + H / 2);
      }).join('')
      + code('c0', d.c.blue, 'bills.sort(…)') + code('c1', '#F6D5CB', 'bills.sort(…)', T.CLAY) + code('c2', '#CFE8DF', 'sorted(bills, …)', '#23614A');
  };
  sc = k.scr({ id: 'b1', open: 1, pair: 'victor-office', clean: 1, title: 'Bill app', tag: 'Victor, developer', sad: [2, '@no'], three: [0], off: [6, '@data'], cue: { want: ['5 open bills', [3, '@five']], got: ['No open bills', [2, '@no']] }, ray: [1, '@add'], x: 406, wide: 318, panelWidth: 334, shift: { x: 130 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  sc.play('bn', { in: 1 }, [[1, '@largest', {}, 320]]);
  sc.play('li', {}, [[2, '@start', OFF, 180]]); sc.play('rw', OFF, [[2, '@start', ON, 200, -180], [2, '@no', OFF, 160, 200]]); sc.turn('ri', [[2, '@start', 3]]); sc.play('em', OFF, [[2, '@no', ON, 260, 40]]); sc.play('wr', { in: 1 }, [[3, '@five', {}, 300]]);
  // the largest bill leads: it turns blue and goes to the top
  sc.fade('hb', 0, [[3, '@largest', 1, 300], [6, '@data', 0, 100]]); sc.play('n3', {}, [[3, '@largest', OFF, 140], [6, '@data', ON, 100]]); sc.play('nb', OFF, [[3, '@largest', ON, 240, -100], [6, '@data', OFF, 100]]);
  BILL.forEach(function (q, i) {
    var to = (q[2] - i) * P;
    sc.play('b' + i, {}, [[3, '@five', { s: 1.03 }, 160, -i * 110], [3, '@five', { s: 1 }, 200, -160 - i * 110], [4, '@order', { y: to }, 800, 200], [4, '@gone', { s: .88, o: 0 }, 260, 300 - q[2] * 70], [6, '@data', { s: 1 }, 20, -500], [6, '@data', { o: 1 }, 300, -560 - q[2] * 160]]);
    sc.fade('g' + i, 0, [[6, '@data', 1, 100]]);
  });
  sc.play('no', OFF, [[4, '@gone', { o: 1 }, 300, -420], [6, '@data', OFF, 200, -300]]); sc.play('ne', { in: 1 }, [[5, '@error', {}, 300], [6, '@data', OFF, 200, -300]]);
  sc.play('c0', { in: 1 }, [[1, '@line', {}, 320], [4, '@line', { s: 1.03 }, 180], [4, '@line', { s: 1 }, 220, -200], [4, '@gone', OFF, 160, -300]]); sc.play('c1', OFF, [[4, '@gone', ON, 160, -470], [6, '@data', OFF, 160, -300]]); sc.play('c2', OFF, [[6, '@data', ON, 260, -470]]);
  sc.play('h0', {}, [[4, '@gone', OFF, 160, -200]]); sc.play('h1', OFF, [[4, '@gone', ON, 260, -370], [6, '@data', OFF, 160]]); sc.play('h2', OFF, [[6, '@data', ON, 260, -300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Data in', 'Python'], ['Lists, dicts and', 'your own classes'], { on: 6, wait: '@data+750' }, '@lists', 104) + t.promise(92, 462, [['Find the lost list', '@lost'], ['Learn the tools of each day', '@tools'], ['See when a class is better', '@class']], 7) };
  };
})();
