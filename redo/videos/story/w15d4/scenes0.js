/* Step 1, the opening in three parts: a customer on the stairs, the phone where the app says "one moment" and gives no answer, and behind the scene the report, a list of eleven fields. A check finds one wrong fee. All eleven fields go away and are written again, and again, and the fee stays wrong.
   At the title only this one field goes out and comes back right, and the list opens into its four parts. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, F = ['Payment', 'Amount', 'Return code', 'Due date', 'Cause', 'Action', 'Pay date', 'Return fee', 'Late fee', 'Total', 'Letter'], G = [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3], BAD = 7, H = 41, RH = 37;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 120;
    return T.top('h0', '11', 'fields in the report') + T.top('h1', '11', 'fields, one is wrong') + T.top('h2', '2', 'calls to the model') + T.top('h3', '6', 'calls for one fee', T.CLAY) + T.top('h4', '1', 'field again, not 11')
      + F.map(function (q, i) { var v = y + i * H; return T.g('s' + i, T.svg(T.dash(x + 2, v + 2, w - 4, RH - 4, 9)) + T.g('r' + i, T.bar('a' + i, x, v, w, RH, '', { r: 10, fill: '#F3F6FB' }) + (i === BAD ? T.bar('bx', x, v, w, RH, '', { r: 10, fill: '#F6D5CB' }) : '') + T.bar('g' + i, x, v, w, RH, '', { r: 10, fill: '#CFE8DF' }) + T.row(x + 18, v, RH, q, 22)
        + (i === BAD ? T.g('no', T.row(x + w - 160, v, RH, '$0', 23, { b: 2, c: T.CLAY, w: 142, al: 'right' })) + T.g('yes', T.row(x + w - 160, v, RH, '$25', 23, { b: 2, w: 142, al: 'right' })) : T.g('t' + i, T.svg(T.tick(x + w - 30, v + RH / 2, 11)))))); }).join('')
      + T.bar('ck', x, y + 11 * H + 8, w, 36, 'The check: this fee is wrong', { r: 10, fill: '#F6D5CB', c: T.CLAY, b: 1 }) + T.g('cx', T.svg(T.cross(x + w - 28, y + 11 * H + 26, 12)));
  };
  // below the chat: the dots stay, and then the mark
  var body = function (b, T) { var y = b.y + 250; return T.g('w', T.svg(T.box(b.x, y, 86, 50, 22, '#E8EDF5', 0)) + [0, 1, 2].map(function (j) { return '<div class="a" id="' + T.id('wo' + j) + '" style="left:' + (b.x + 20 + j * 18) + 'px;top:' + (y + 20) + 'px;width:11px;height:11px;border-radius:50%;background:#8FA3C8"></div>'; }).join('')) + T.g('sn', T.svg(T.cross(b.x + 14, y + 80, 13)) + T.row(b.x + 38, y + 66, 28, 'Still no answer', 22.5, { c: T.CLAY, b: 2 })); };
  sc = k.scr({ id: 'g1', pair: 'cu4-stairs', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@waits'], three: [2, '@report'], off: [5, '@repair'], small: .8, body: body, panel: panel,
    chat: [{ me: ['My payment', 'came back. What', 'must I pay now?'], on: [1, '@asks'] }, { from: 'Bill app', it: ['One moment, please.'], think: [1, '@what'], on: [2, '@the'] }] });
  sc.play('w', { o: 0 }, [[2, '@writes', { o: 1 }, 200]]); sc.play('sn', { o: 0 }, [[3, '@waits', { o: 1 }, 280]]);
  F.forEach(function (q, i) {
    var again = [[2, '@eleven', { o: 1 }, 180, -400 - i * 110], [3, '@eleven', { o: 0 }, 160, -i * 40], [3, '@eleven', { o: 1 }, 180, -620 - i * 80], [3, '@again#2', { o: 0 }, 160, -i * 40], [3, '@again#2', { o: 1 }, 180, -620 - i * 80]];
    sc.play('r' + i, { o: 0 }, i === BAD ? again.concat([[5, '@wrong', { x: -70, o: 0 }, 320, -500], [5, '@idea', { x: 0, o: 1 }, 420, -600]]) : again);
    sc.play('s' + i, {}, [[6, '@split', { y: G[i] * 9 }, 600]]);
    if (i === BAD) return;
    sc.fade('g' + i, 0, [[4, '@right', 1, 260, 300 - i * 50]]); sc.play('t' + i, { o: 0 }, [[4, '@right', { o: 1 }, 260, 300 - i * 50]]);
  });
  sc.fade('g' + BAD, 0, [[5, '@idea', 1, 60, -540]]); sc.fade('bx', 0, [[2, '@wrong', 1, 260]]); sc.play('ck', { in: 1 }, [[2, '@wrong', {}, 300], [5, '@why', { o: 0 }, 200]]); sc.play('cx', { in: 1 }, [[2, '@wrong', {}, 300], [5, '@why', { o: 0 }, 200]]); sc.play('no', { o: 0 }, [[2, '@wrong', { o: 1 }, 260], [5, '@idea', { o: 0 }, 60, -420]]); sc.play('yes', { o: 0 }, [[5, '@idea', { o: 1 }, 60, -540]]);
  sc.play('h0', {}, [[2, '@wrong', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[2, '@wrong', { o: 1 }, 240, -180], [3, '@again#2', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@again#2', { o: 1 }, 240, -180], [4, '@six', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[4, '@six', { o: 1 }, 240, -180], [5, '@idea', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[5, '@idea', { o: 1 }, 240, -180]]);
  var go = sc.all(6), wait = function (n, w, ms) { var g = go[n]; go[n] = function (mv) { g(mv); if (mv) t.dots(sc.p('wo'), 1, w ? k.when(n, w) : 0, ms); }; };
  wait(2, '@writes', 4200); wait(3, 0, 5600); wait(4, 0, 4200);
  S[1] = function () {
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['Repair only', 'what failed'], ['Split the task,', 'and keep the rest'], { on: 5, wait: '@repair+500' }, '@idea', 104) + t.promise(92, 462, [['Split the task', '@split'], ['Repair only what failed', '@repair'], ['Take sums away from the model', '@sums']], 6) };
  };
})();
