/* Step 1, the opening in three parts: a customer on the stairs, the phone where the app says "one moment" and gives no answer, and behind the scene the report as a chain of eleven lamps, one for each field. A check finds one wrong fee: its lamp is red. All eleven go out and are written again, and again, and the fee stays wrong.
   At the title only this one lamp goes out and comes back right, and the chain opens into its four parts, one row for each. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, F = ['Payment', 'Amount', 'Return code', 'Due date', 'Cause', 'Action', 'Pay date', 'Return fee', 'Late fee', 'Total', 'Letter'], G = [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3], C0 = [0, 4, 7, 10], BAD = 7, ROW = 132;
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 98, L0 = x + 12, R0 = x + w - 12, X = function (i) { var c = i - C0[G[i]]; return G[i] ? x + 80 + c * 146 : x + [56, 166, 276, 392][c]; }, V = function (g) { return y + g * ROW; };
    var cord = function (s) { return d.line(s, T.INK, 4.4) + d.line(s, d.c.mid, 2); }, bend = function (g) { var a = V(g), r = g % 2 === 0, q = r ? R0 : L0, e = r ? 12 : -12; return cord('M' + q + ' ' + a + 'q' + e + ' 0 ' + e + ' 12V' + (a + ROW - 12) + 'q0 12 ' + -e + ' 12'); };
    var bulb = function (i, fill, st) { return d.disc(X(i), V(G[i]) + 45, 28, fill, 1.6, st); }, rays = function (i) { return [-135, -90, 90, 135].map(function (a) { var u = a * Math.PI / 180, s = Math.sin(u), c = -Math.cos(u); return d.line('M' + (X(i) + s * 34) + ' ' + (V(G[i]) + 45 + c * 34) + 'l' + s * 7 + ' ' + c * 7, d.c.ok, 2.4); }).join(''); };
    var val = function (id, s, c) { return T.g(id, T.row(X(BAD) - 28, V(2) + 17, 56, s, 22, { b: 2, c: c, w: 56, al: 'center' })); };
    return T.top('h0', '11', 'fields in the report') + T.top('h1', '11', 'fields, one is wrong') + T.top('h2', '3', 'calls to the model') + T.top('h3', '6', 'calls for one fee', T.CLAY) + T.top('h5', '6', 'calls for one fee') + T.top('h4', '', 'Only the wrong part again')
      + [0, 1, 2].map(function (g) { return T.g('j' + g, T.svg(bend(g))); }).join('') + [0, 1, 2, 3].map(function (g) { return T.g('c' + g, T.svg(cord('M' + (g === 3 ? X(10) - 30 : L0) + ' ' + V(g) + 'H' + R0) + (g === 3 ? d.disc(X(10) - 30, V(g), 4, T.INK, 0) : ''))); }).join('')
      + F.map(function (q, i) { var v = V(G[i]), c = X(i); return T.g('s' + i, T.svg(bulb(i, '#fff', '#8EA3C6')) + T.g('r' + i, T.svg(bulb(i, '#C6D9F6')) + (i === BAD ? T.g('bx', T.svg(bulb(i, d.c.clay))) : '') + T.g('g' + i, T.svg(bulb(i, d.c.green) + rays(i))) + T.row(c - 75, v + 79, 28, q, 20.5, { w: 150, al: 'center', b: 1 })
        + (i === BAD ? val('no', '$0', T.CLAY) + val('yes', '$25') : T.g('t' + i, T.svg(d.line('M' + (c - 11) + ' ' + (v + 46) + 'l8 8 14-16', d.c.ok, 4)))), c, v + 45) + T.svg(d.box(c - 10, v - 5, 20, 25, 3, T.INK, 0) + d.line('M' + (c - 10) + ' ' + (v + 9) + 'h20M' + (c - 10) + ' ' + (v + 14) + 'h20', d.c.mid, 1.3))); }).join('')
      + T.g('ck', T.svg(d.box(x + 160, V(3) + 26, 258, 78, 8, d.c.clay, 1.5) + T.cross(x + 188, V(3) + 65, 14)) + T.t(x + 216, V(3) + 37, 'The check:<br>this fee is wrong', 22, { b: 1, c: T.CLAY, lh: 1.28 }));
  };
  // below the chat: the dots stay, and then the mark
  var body = function (b, T) { var y = b.y + 250; return T.g('w', T.svg(T.box(b.x, y, 86, 50, 22, '#E8EDF5', 0)) + [0, 1, 2].map(function (j) { return '<div class="a" id="' + T.id('wo' + j) + '" style="left:' + (b.x + 20 + j * 18) + 'px;top:' + (y + 20) + 'px;width:11px;height:11px;border-radius:50%;background:#8FA3C8"></div>'; }).join('')) + T.g('sn', T.svg(T.cross(b.x + 14, y + 80, 13)) + T.row(b.x + 38, y + 66, 28, 'Still no answer', 22.5, { c: T.CLAY, b: 2 })); };
  sc = k.scr({ id: 'g1', open: 1, pair: 'cu4-stairs', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@waits'], three: [2, '@report'], off: [5, '@repair'], cue: { want: ['1 field repaired', [2, '@one']], got: ['11 fields, 6 calls', [4, '@six']] }, small: .8, body: body, panel: panel,
    chat: [{ me: ['My payment', 'came back. What', 'must I pay now?'], on: [1, '@asks'] }, { from: 'Bill app', it: ['One moment, please.'], think: [1, '@what'], on: [2, '@the'] }] });
  sc.play('w', { o: 0 }, [[2, '@writes', { o: 1 }, 200]]); sc.play('sn', { o: 0 }, [[3, '@waits', { o: 1 }, 280]]);
  F.forEach(function (q, i) {
    var again = [[2, '@eleven', { o: 1 }, 180, -400 - i * 110], [3, '@eleven', { o: 0 }, 160, -i * 40], [3, '@eleven', { o: 1 }, 180, -620 - i * 80], [3, '@again#2', { o: 0 }, 160, -i * 40], [3, '@again#2', { o: 1 }, 180, -620 - i * 80]];
    sc.play('r' + i, { o: 0 }, i === BAD ? again.concat([[5, '@wrong', { x: -70, o: 0 }, 320, -500], [5, '@idea', { x: 0, o: 1 }, 420, -600]]) : again);
    sc.play('s' + i, {}, [[6, '@split', { y: G[i] * 8 }, 600]]);
    if (i === BAD) return;
    sc.fade('g' + i, 0, [[4, '@right', 1, 260, 300 - i * 50]]); sc.play('t' + i, { o: 0 }, [[4, '@right', { o: 1 }, 260, 300 - i * 50]]);
  });
  sc.fade('g' + BAD, 0, [[5, '@idea', 1, 60, -540]]); sc.fade('bx', 0, [[2, '@wrong', 1, 260]]); sc.play('ck', { in: 1 }, [[2, '@wrong', {}, 300], [5, '@why', { o: 0 }, 200]]); sc.play('no', { o: 0 }, [[2, '@wrong', { o: 1 }, 260], [5, '@idea', { o: 0 }, 60, -420]]); sc.play('yes', { o: 0 }, [[5, '@idea', { o: 1 }, 60, -540]]);
  [0, 1, 2, 3].forEach(function (g) { sc.play('c' + g, {}, [[6, '@split', { y: g * 8 }, 600]]); if (g < 3) sc.play('j' + g, {}, [[6, '@split', { o: 0 }, 260]]); });
  sc.play('h0', {}, [[2, '@wrong', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[2, '@wrong', { o: 1 }, 240, -180], [3, '@again#2', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@again#2', { o: 1 }, 240, -180], [4, '@six', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[4, '@six', { o: 1 }, 240, -180], [5, '@repair', { o: 0 }, 160]]); sc.play('h5', { o: 0 }, [[5, '@repair', { o: 1 }, 160, -40], [5, '@idea', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[5, '@idea', { o: 1 }, 240, -180]]);
  var go = sc.all(6), wait = function (n, w, ms) { var g = go[n]; go[n] = function (mv) { g(mv); if (mv) t.dots(sc.p('wo'), 1, w ? k.when(n, w) : 0, ms); }; };
  wait(2, '@writes', 4200); wait(3, 0, 5600); wait(4, 0, 4200);
  S[1] = function () {
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['Repair only', 'what failed'], ['Split the task,', 'and keep the rest'], { on: 5, wait: '@repair+500' }, '@idea', 104) + t.promise(92, 462, [['Split the task', '@split'], ['Repair only what failed', '@repair'], ['Take sums away from the model', '@sums']], 6) };
  };
})();
