/* Step 1, the opening in three parts: a customer in the canteen, the phone with a total that is too low, and behind the scene the change in the code and a magnifying glass for each reader. Two people read it and see no fault. The place of a third glass is empty.
   At the title an event on GitHub starts the agent. It takes this place, and it marks the line. */
(function () {
  var k = KIT, S = k.S, t = k.studio, CODE = ['s = 0', 'for b in bills:', 's += b.cents', 'for i in range(1, len(bills)):', 's += bills[i].cents'], R = ['Reader 1', 'Reader 2', 'Review agent'], sc;
  // the change on its page, and below it one magnifying glass for each reader. All three show the same piece of the changed line, and only the third one marks the 1
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 94, L = 38, R0 = 71, cy = B.y + 394, C = [0, 1, 2].map(function (i) { return x + 74 + i * (w - 148) / 2; });
    var line = function (id, i, s, sign, f, c) { var v = y + 10 + i * L; return T.g(id, T.svg(d.box(x + 2, v, w - 4, L, 0, f, 0)) + T.row(x + 18, v, L, T.mono(sign), 20.5, { b: 2, c: c }) + T.row(x + 46 + (i === 2 || i === 4 ? 49 : 0), v, L, T.mono(s), 20.5, { c: c })); };
    var glass = function (i, ring, grip) { var c = C[i]; return d.box(c - 7, cy + R0 - 2, 14, 24, 0, d.c.mid, 1.4) + d.box(c - 12, cy + R0 + 20, 24, 62, 7, grip, 1.5) + d.many(3, function (q) { return d.line('M' + (c - 5) + ' ' + (cy + R0 + 38 + q * 10) + 'h10', '#fff', 1.6); }) + d.disc(c, cy, R0, ring, 1.6) + d.disc(c, cy, R0 - 10, '#fff', 1.3); };
    var see = function (i, one, bg) { var c = C[i]; return T.svg(d.shape('M' + (c - 58.500) + ' ' + (cy - 17) + 'H' + (c + 58.500) + 'A61 61 0 0 1 ' + (c + 58.500) + ' ' + (cy + 17) + 'H' + (c - 58.500) + 'A61 61 0 0 1 ' + (c - 58.500) + ' ' + (cy - 17) + 'Z', bg, 0) + d.box(c - 34, cy - 38, 68, 5, 2.5, '#C3D1E8', 0) + d.box(c - 34, cy + 33, 52, 5, 2.5, '#C3D1E8', 0)) + T.row(c - 60, cy - 17, 34, T.mono('range(' + one), 23, { b: 1, w: 120, al: 'center' }); };
    var name = function (i, c) { return T.row(C[i] - 74, cy + R0 + 92, 30, R[i], 22.5, { b: 2, c: c, w: 148, al: 'center' }); }, say = function (i, s, c) { return T.row(C[i] - 74, cy + R0 + 122, 30, s, 21, { b: 1, c: c, w: 148, al: 'center' }); };
    var rd = function (i) { return T.g('r' + i, T.svg(glass(i, d.c.mid, T.INK)) + see(i, '1', '#DCE6F6') + T.svg(T.tick(C[i] + 50, cy - 50, 15)) + name(i) + say(i, 'Looks good', '#23614A'), C[i], cy); };
    return T.top('h1', '1', 'small change') + T.top('h2', '2', 'people saw no fault', T.CLAY) + T.top('h4', '2', 'people saw no fault') + T.top('h3', '3', 'readers for each change')
      + T.svg(d.sheet(x, y, w, 5 * L + 20, '#fff', 30)) + line('l0', 0, CODE[0], '', 'none') + line('l1', 1, CODE[1], '−', '#EDF1F8', T.MUT) + line('l1b', 2, CODE[2], '−', '#EDF1F8', T.MUT) + line('l2', 3, CODE[3], '+', '#C6D9F6') + line('l2f', 3, CODE[3], '+', '#F6D5CB', T.CLAY) + line('l3', 4, CODE[4], '+', '#C6D9F6')
      + T.svg(C.map(function (c) { return '<circle cx="' + c + '" cy="' + cy + '" r="' + (R0 - 1) + '" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>'; }).join('')) + T.g('e2', T.t(C[2] - 60, cy - 27, 'One more<br>reader?', 22, { c: T.MUT, w: 120, al: 'center', lh: 1.24 }))
      + rd(0) + rd(1) + T.g('r2', T.svg(glass(2, T.BLUE, T.BLUE)) + T.g('se', see(2, '1', '#DCE6F6')) + name(2, T.BLUE), C[2], cy) + T.g('st', say(2, 'Starts now', T.BLUE))
      + T.g('fo', see(2, '<span style="color:#B24A31;font-weight:var(--h2)">1</span>', '#F6D5CB') + T.svg(T.cross(C[2] + 50, cy - 50, 15)) + say(2, 'Fault found', '#23614A'));
  };
  // the page with the open bills: three names, one total, a button. After the payment the first bill is still open
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.t(x, y, 'Open bills', 30, { b: 2 }) + ['City Power', 'Metro Water', 'Internet'].map(function (q, i) { return T.line('b' + i, x, y + 52 + i * 56, w, q, 'Open') + T.line('p' + i, x, y + 52 + i * 56, w, q, i ? 'Paid' : 'Late', i ? { ok: 1 } : { bad: 1 }); }).join('')
      + T.sum('su', x, y + 228, w, '3 bills, total', '$62.40') + T.btn('bp', x, y + 342, w, 'Pay all') + T.btn('bd', x, y + 342, w, 'Paid', { ok: 1 }) + T.tap('tp', x + w - 44, y + 368) + T.mark('wr', x, y + 410, 'City Power: late');
  };
  sc = k.scr({ id: 'b1', open: 1, pair: 'cu9-break', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@late'], three: [3, '@cause'], off: [5, '@code'], cue: { want: ['All 3 bills', [1, '@three']], got: ['Only 2 in the total', [2, '@not']] }, panel: panel, panelWidth: 476, gap: 52, field: false, ray: [1, '@customer'], big: { x: 0 }, body: body });
  [0, 1, 2].forEach(function (i) { sc.play('b' + i, {}, [[1, '@adds', { s: 1.05 }, 160, -i * 300], [1, '@adds', { s: 1 }, 200, -160 - i * 300]].concat([[2, i ? '@pays' : '@late', { o: 0 }, 140, i ? -520 : 160]])); sc.play('p' + i, { o: 0 }, [[2, i ? '@pays' : '@late', { o: 1 }, 220, i ? -660 : 20]]); });
  sc.play('suv', { x: -10, o: 0 }, [[1, '@total', { x: 0, o: 1 }, 280, 200]]);
  sc.play('tp', { s: 1.6, o: 0 }, [[2, '@pays', { s: 1, o: 1 }, 200, 120], [2, '@pays', { s: 1.5, o: 0 }, 260, -280]]); sc.play('bp', {}, [[2, '@pays', { s: .95 }, 120, -60], [2, '@pays', { s: 1 }, 120, -240], [2, '@pays', { o: 0 }, 160, -400]]); sc.play('bd', { o: 0 }, [[2, '@pays', { o: 1 }, 220, -540]]); sc.play('wr', { in: 1 }, [[2, '@late', {}, 300, -120]]);
  var NO = { o: 0 }, ON = { o: 1 };
  sc.play('r0', { in: 1 }, [[3, '@two', {}, 320]]); sc.play('r1', { in: 1 }, [[3, '@read', {}, 320, -200]]);
  sc.play('e2', NO, [[4, '@more', ON], [5, '@starts', NO, 140, 100]]); sc.play('r2', { x: 60, o: 0 }, [[5, '@starts', { x: 0, o: 1 }, 480]]); sc.play('st', NO, [[5, '@starts', ON, 260, -300], [6, '@build', NO, 140]]);
  sc.play('l2', {}, [[3, '@change', { x: 8 }, 180], [3, '@change', { x: 0 }, 220], [6, '@build', NO, 140]]); sc.play('l2f', NO, [[6, '@build', ON, 260, -160]]); sc.play('fo', NO, [[6, '@build', ON, 280, -160]]); sc.play('se', {}, [[6, '@build', NO, 120, -160]]);
  sc.play('h1', {}, [[3, '@nobody', NO, 140]]); sc.play('h2', NO, [[3, '@nobody', ON, 280, -160], [5, '@code', NO, 160]]); sc.play('h4', NO, [[5, '@code', ON, 160], [5, '@starts', NO, 140]]); sc.play('h3', NO, [[5, '@starts', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Code review', 'agent'], ['An event starts it,', 'and it reads each change'], { on: 5, wait: '@code+800' }, '@event', 104) + t.promise(92, 462, [['Build its front door', '@build'], ['Make it safe in a crash', '@safe'], ['Measure its work', '@measure']], 6) };
  };
})();
