/* Step 1, the opening in three parts: a customer in the canteen, the phone with a total that is too low, and behind the scene the change in the code. Two people read it and see no fault. The place of a third reader is empty.
   At the title an event on GitHub starts the agent. It takes this place, and it marks the line. */
(function () {
  var k = KIT, S = k.S, t = k.studio, CODE = ['s = 0', 'for b in bills:', 's += b', 'for i in range(1, len(bills)):', 's += bills[i]'], R = ['Reader 1', 'Reader 2', 'Review agent'], H = 72, ST = 84, sc;
  var panel = function (B, T) {
    // a text in the middle keeps 14 units to both ends of its bar, so it stays inside the limits of the page
    var T0 = T; T = Object.assign({}, T0, { bar: function (id, x, y, w, h, s, o) { return o && o.mid ? T0.g(id, T0.bar(id + 'm', x, y, w, h, '', { fill: o.fill, sw: o.sw, r: o.r }) + T0.row(x + 14, y + h / 2 - 19, 38, s, o.z || 22, { b: o.b, c: o.c, w: w - 28, al: 'center' }), x + w / 2, y + h / 2) : T0.bar(id, x, y, w, h, s, o); } });
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, L = 42, ry = y + 5 * L + 30, line = function (id, i, s, sign, f, c) { return T.g(id, T.svg(T.box(x + 8, y + 8 + i * L, w - 16, L - 4, 8, f, 0)) + T.row(x + 20, y + 8 + i * L, L - 4, T.mono(sign), 20.5, { b: 2, c: c }) + T.row(x + 44 + (i === 2 || i === 4 ? 49 : 0), y + 8 + i * L, L - 4, T.mono(s), 20.5, { c: c })); };
    var rd = function (i, id, f, s, ok) { var v = ry + i * ST; return T.g(id, T.bar(id + 'b', x, v, w, H, '', { fill: f }) + T.row(x + 20, v, H, R[i], 25, { b: 1 }) + (ok ? T.svg(T.tick(x + w - 168, v + H / 2, 15)) : T.svg(T.cross(x + w - 168, v + H / 2, 15))) + T.row(x + w - 142, v, H, s, 23, { c: ok ? '#23614A' : T.CLAY, b: 1 }), x + w / 2, v + H / 2); };
    return T.top('h1', '1', 'small change') + T.top('h2', '2', 'people saw no fault', T.CLAY) + T.top('h3', '3', 'readers for each change')
      + T.svg(T.box(x, y, w, 5 * L + 12, 13, '#F3F6FB', 1.3)) + line('l0', 0, CODE[0], '', '#F3F6FB') + line('l1', 1, CODE[1], '−', '#E3E9F3', T.MUT) + line('l1b', 2, CODE[2], '−', '#E3E9F3', T.MUT) + line('l2', 3, CODE[3], '+', '#C6D9F6') + T.g('l2f', T.svg(T.box(x + 8, y + 8 + 3 * L, w - 16, L - 4, 8, '#F6D5CB', 0)) + T.row(x + 20, y + 8 + 3 * L, L - 4, T.mono('+'), 20.5, { b: 2, c: T.CLAY }) + T.row(x + 44, y + 8 + 3 * L, L - 4, T.mono(CODE[3]), 20.5, { c: T.CLAY })) + line('l3', 4, CODE[4], '+', '#C6D9F6')
      + [0, 1, 2].map(function (i) { return T.svg(T.dash(x, ry + i * ST, w, H, 11)); }).join('') + T.g('e2', T.row(x + 14, ry + 2 * ST, H, 'One more reader?', 24, { c: T.MUT, w: w - 28, al: 'center' }))
      + rd(0, 'r0', '#DCE5F2', 'Looks good', 1) + rd(1, 'r1', '#DCE5F2', 'Looks good', 1) + T.g('r2', T.bar('r2b', x, ry + 2 * ST, w, H, '', { fill: T.BLUE }) + T.row(x + 20, ry + 2 * ST, H, R[2], 25, { b: 1, c: '#fff' })) + T.g('st', T.row(x + w - 190, ry + 2 * ST, H, 'Starts now', 23, { c: '#fff', w: 170, al: 'right' })) + T.g('fo', T.row(x + w - 210, ry + 2 * ST, H, 'Skips a bill', 23, { c: '#fff', b: 1, w: 190, al: 'right' }));
  };
  // the page with the open bills: three names, one total, a button. After the payment the first bill is still open
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.t(x, y, 'Open bills', 30, { b: 2 }) + ['City Power', 'Metro Water', 'Internet'].map(function (q, i) { return T.line('b' + i, x, y + 52 + i * 56, w, q, 'Open') + T.line('p' + i, x, y + 52 + i * 56, w, q, i ? 'Paid' : 'Late', i ? { ok: 1 } : { bad: 1 }); }).join('')
      + T.sum('su', x, y + 228, w, '3 bills, total', '$62.40') + T.btn('bp', x, y + 342, w, 'Pay all') + T.btn('bd', x, y + 342, w, 'Paid', { ok: 1 }) + T.tap('tp', x + w - 44, y + 368) + T.mark('wr', x, y + 410, 'City Power: late');
  };
  sc = k.scr({ id: 'b1', pair: 'cu9-break', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@late'], three: [3, '@cause'], off: [5, '@code'], panel: panel, panelWidth: 476, gap: 52, field: false, ray: [1, '@customer'], big: { x: 0 }, body: body });
  [0, 1, 2].forEach(function (i) { sc.play('b' + i, {}, [[1, '@adds', { s: 1.05 }, 160, -i * 300], [1, '@adds', { s: 1 }, 200, -160 - i * 300]].concat([[2, i ? '@pays' : '@late', { o: 0 }, 140, i ? -520 : 160]])); sc.play('p' + i, { o: 0 }, [[2, i ? '@pays' : '@late', { o: 1 }, 220, i ? -660 : 20]]); });
  sc.play('suv', { x: -10, o: 0 }, [[1, '@total', { x: 0, o: 1 }, 280, 200]]);
  sc.play('tp', { s: 1.6, o: 0 }, [[2, '@pays', { s: 1, o: 1 }, 200, 120], [2, '@pays', { s: 1.5, o: 0 }, 260, -280]]); sc.play('bp', {}, [[2, '@pays', { s: .95 }, 120, -60], [2, '@pays', { s: 1 }, 120, -240], [2, '@pays', { o: 0 }, 160, -400]]); sc.play('bd', { o: 0 }, [[2, '@pays', { o: 1 }, 220, -540]]); sc.play('wr', { in: 1 }, [[2, '@late', {}, 300, -120]]);
  var NO = { o: 0 }, ON = { o: 1 };
  sc.play('r0', { in: 1 }, [[3, '@two', {}, 320]]); sc.play('r1', { in: 1 }, [[3, '@read', {}, 320, -200]]);
  sc.play('e2', NO, [[4, '@more', ON], [5, '@starts', NO, 140, 100]]); sc.play('r2', { x: 60, o: 0 }, [[5, '@starts', { x: 0, o: 1 }, 480]]); sc.play('st', NO, [[5, '@starts', ON, 260, -300], [6, '@build', NO, 140]]);
  sc.play('l2', {}, [[3, '@change', { x: 8 }, 180], [3, '@change', { x: 0 }, 220], [6, '@build', NO, 140]]); sc.play('l2f', NO, [[6, '@build', ON, 260, -160]]); sc.play('fo', NO, [[6, '@build', ON, 280, -160]]);
  sc.play('h1', {}, [[3, '@nobody', NO, 140]]); sc.play('h2', NO, [[3, '@nobody', ON, 280, -160], [5, '@starts', NO, 140]]); sc.play('h3', NO, [[5, '@starts', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Code review', 'agent'], ['An event starts it,', 'and it reads each change'], { on: 5, wait: '@code+800' }, '@event', 104) + t.promise(92, 462, [['Build its front door', '@build'], ['Make it safe in a crash', '@safe'], ['Measure its work', '@measure']], 6) };
  };
})();
