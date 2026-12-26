/* Step 1, the opening in three parts: Victor at his laptop, the page "Open bills" of his app, and behind the scene the list with five bills in the program. He adds one line of Python, and the page says "You have no open bills". The line puts the bills in order, and then the list is gone: None.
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
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, cy = y + 5 * P + 4;
    var code = function (id, c, a, col) { return T.g(id, T.svg(T.box(x, cy, w, 144, 13, c, 1.4)) + T.row(x + 18, cy + 10, 32, 'The line of Python', 22, { c: col || T.MUT }) + T.row(x + 18, cy + 50, 36, T.mono('bills ='), 22, { b: 2, c: col }) + T.row(x + 18, cy + 90, 36, T.mono('&nbsp; ' + a), 22, { b: 2, c: col }), x + w / 2, cy + 72); };
    return T.top('h0', '5', 'open bills') + T.top('h1', '', 'The list is gone', T.CLAY) + T.top('h2', '', 'The new list stays')
      + T.g('no', T.svg(T.dash(x, y, w, 4 * P + H, 15, '#A03E28')) + T.t(x + 12, y + 92, 'None', 78, { b: 2, c: T.CLAY, w: w - 24, al: 'center' })) + T.g('ne', T.t(x + 12, y + 200, 'No value, and no error', 23, { c: T.CLAY, w: w - 24, al: 'center' }))
      + BILL.map(function (q, i) {
        var v = y + i * P, big = i === 3, two = function (id, c) { return T.g(id, T.row(x + 18, v, H, q[0], 24, { c: c }) + T.row(x + w - 178, v, H, q[1], 25, { b: big ? 2 : 1, w: 160, al: 'right', c: c })); };
        return T.g('b' + i, T.bar('a' + i, x, v, w, H, '', { fill: '#C6D9F6' }) + (big ? T.bar('hb', x, v, w, H, '', { fill: T.BLUE }) : '') + T.bar('g' + i, x, v, w, H, '', { fill: '#CFE8DF' }) + two('n' + i) + (big ? two('nb', '#fff') : ''), x + w / 2, v + H / 2);
      }).join('')
      + code('c0', '#F3F6FB', 'bills.sort(…)') + code('c1', '#F6D5CB', 'bills.sort(…)', T.CLAY) + code('c2', '#CFE8DF', 'sorted(bills, …)', '#23614A');
  };
  sc = k.scr({ id: 'b1', pair: 'victor-office', clean: 1, title: 'Bill app', tag: 'Victor, developer', sad: [2, '@no'], three: [0], off: [6, '@data'], ray: [1, '@add'], x: 406, wide: 318, panelWidth: 334, shift: { x: 130 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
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
