/* Step 1, the opening in three parts: a customer in his armchair, the phone with the chat, and behind the scene a log book with the four steps of the run, and two slots where the payments come out. The ticks are only in the memory of the program. A new version comes, and the ticks fall out of the book. The customer gets no answer and writes one more time, so the run starts from the first step: a second payment.
   At the title the ticks stay in the book, whichever program runs: the run goes on with the open step, and there is one payment. A blue frame shows the step that runs now. */
(function () {
  var k = KIT, S = k.S, t = k.studio, STEPS = ['Read the request', 'Find the bill', 'Ask the customer', 'Send the money'], RH = 60, ST = 68, G = '#CFE8DF', C = '#F6D5CB', GT = '#1F5F40', CL = '#A03E28', sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x + 52, w = B.w - 76, y = B.y + 148, bx = B.x, by = B.y + 92, bh = 342, PW = 212, py = B.y + 492, X = [B.x, B.x + B.w - PW];
    var pay = function (id, i, over, c) { return T.g(id, T.svg(d.slip(X[i] + 14, py + 7, PW - 28, 124, '#C6D9F6')) + T.g(over, T.svg(d.slip(X[i] + 14, py + 7, PW - 28, 124, c))) + T.t(X[i] + 14, py + 24, i ? 'Payment 2' : 'Payment 1', 21, { w: PW - 28, al: 'center', c: '#3D4C6B' }) + T.t(X[i] + 14, py + 56, '$96.50', 34, { w: PW - 28, al: 'center', b: 2 }), X[i] + PW / 2, py); };
    var note = function (id, s, c) { return T.g(id, T.row(B.x + 2, B.y + 446, 36, s, 22.5, { b: 2, c: c })); };
    return T.top('h1', '', 'The old program') + T.top('h5', '', 'A new version comes') + T.top('h6', '', 'The old program stops') + T.top('h2', '', 'The memory is empty') + T.top('h3', '', 'The new program') + T.top('h4', '', 'The steps are saved')
      // the book: cover, the edges of the pages, the page with its rings and its rules
      + T.svg(d.box(bx, by, B.w, bh, 10, d.c.deep, 1.6) + d.many(3, function (i) { return d.box(bx + 24, by + 8, B.w - 32 - i * 4, bh - 16, 3, '#fff', 1.1); }) + d.line('M' + (x + 60) + ' ' + (by + 8) + 'V' + (by + bh - 8), '#9DB0D0', 1.2) + d.line('M' + (bx + 44) + ' ' + (y - 5) + 'H' + (bx + B.w - 18), '#9DB0D0', 1.3)
        + d.many(9, function (i) { var v = by + 27 + i * 36; return d.disc(bx + 35, v, 4.2, d.c.deep, 0) + d.box(bx + 7, v - 3.5, 29, 7, 3.5, '#fff', 1.3); }))
      + T.row(x + 72, by + 10, 38, 'The steps', 22, { c: T.MUT })
      + STEPS.map(function (q, i) { var v = y + i * ST, m = v + RH / 2; return T.g('b' + i, T.svg(T.box(x, v, w, RH, 4, '#C6D9F6', 0))) + T.g('g' + i, T.svg(T.box(x, v, w, RH, 4, G, 0))) + T.svg(d.line('M' + (x + 60) + ' ' + v + 'v' + RH, '#9DB0D0', 1.2) + (i < 3 ? d.line('M' + (bx + 44) + ' ' + (v + RH + 4) + 'H' + (bx + B.w - 18), '#C3D1E8', 1.3) : '')) + T.row(x, v, RH, i + 1, 24, { b: 2, w: 60, al: 'center' }) + T.row(x + 72, v, RH, q, 25, { b: 1 }) + T.g('t' + i, T.svg(T.tick(x + w - 30, m, 16)), x + w - 30, m); }).join('')
      + T.g('run', T.svg('<rect x="' + (x - 1) + '" y="' + (y - 1) + '" width="' + (w + 2) + '" height="' + (RH + 2) + '" rx="5" fill="none" stroke="' + T.BLUE + '" stroke-width="4.5"/>'))
      + pay('p0', 0, 'p0g', G) + pay('p1', 1, 'p1c', C) + T.svg([0, 1].map(function (i) { return d.box(X[i], py, PW, 14, 7, T.INK, 0); }).join('')) + note('n0', 'Money sent', '#17233F') + note('n1', 'Paid two times', CL) + note('n2', 'Paid one time', GT) + T.g('err', T.row(B.x + B.w - 152, B.y + 446, 36, '0 errors', 21.5, { b: 1, c: '#3D4C6B', w: 150, al: 'right' }));
  };
  // the chat: the first talk goes up when he writes for the second time
  var bub = function (b, T, id, y, s, me) { return '<div class="a" id="' + T.id(id) + '" style="inset:0;transform-origin:' + (me ? b.x + b.w : b.x) + 'px ' + (y + 50) + 'px"><div class="a" style="' + (me ? 'right:' + (1280 - b.x - b.w) : 'left:' + b.x) + 'px;top:' + y + 'px;padding:13px 17px 14px;border-radius:22px;border-bottom-' + (me ? 'right' : 'left') + '-radius:7px;background:' + (me ? T.BLUE : '#E8EDF5') + ';color:' + (me ? '#fff' : '#17233F') + ';font-size:calc(var(--hk)*22px);line-height:1.26;white-space:nowrap;font-weight:var(--h0)"><span class="t">' + s + '</span></div></div>'; };
  var dots = function (b, T, id, y) { return T.g(id, T.svg(T.box(b.x, y, 86, 50, 22, '#E8EDF5', 0)) + [0, 1, 2].map(function (j) { return '<div class="a" id="' + T.id(id + 'o' + j) + '" style="left:' + (b.x + 20 + j * 18) + 'px;top:' + (y + 20) + 'px;width:11px;height:11px;border-radius:50%;background:#8FA3C8"></div>'; }).join('')); };
  var mark = function (b, T, id, y, s) { return T.g(id, T.svg(T.cross(b.x + 14, y + 14, 13)) + T.row(b.x + 38, y, 28, s, 22.5, { c: T.CLAY, b: 2 })); };
  var body = function (b, T) {
    var y = b.y + 4, talk = function (n, v) { return bub(b, T, 'u' + n, v, 'Pay my bill.', 1) + dots(b, T, 'w' + n, v + 80) + bub(b, T, 'q' + n, v + 80, 'Pay $96.50?') + bub(b, T, 'y' + n, v + 146, 'Yes.', 1); };
    return T.g('old', talk(1, y) + dots(b, T, 'v1', y + 226)) + mark(b, T, 'na', y + 236, 'No answer') + talk(2, y + 50) + bub(b, T, 'pd', y + 276, 'Paid: $96.50.') + mark(b, T, 'tw', y + 342, 'Paid two times');
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'cu2-lamp', clean: 1, big: { x: 0 }, small: .8, tag: 'Customer', app: 'AI assistant', sad: [4, '@answer'], three: [2, 0], off: [7, '@called'], cue: { want: ['One payment', [1, '@pay']], got: ['Two payments', [6, '@two']] }, ray: [1, '@pay'], body: body, panel: panel });
  [['u1', 1, '@pay'], ['q1', 1, '@asks'], ['y1', 1, '@and'], ['u2', 4, '@more'], ['q2', 5, '@first'], ['y2', 5, '@step'], ['pd', 5, '@same'], ['tw', 6, '@paid']].forEach(function (q) { sc.play(q[0], { s: .82, o: 0 }, [[q[1], q[2], { s: 1, o: 1 }, 300]]); });
  [['w1', 1, '@finds', '@asks'], ['w2', 5, '@starts', '@first']].forEach(function (q) { sc.play(q[0], { o: 0 }, [[q[1], q[2], { o: 1 }, 180], [q[1], q[3], { o: 0 }, 60, 90]]); });
  sc.play('v1', { o: 0 }, [[1, '@sends', { o: 1 }, 180], [4, '@answer', { o: 0 }, 80, 90]]); sc.play('old', {}, [[4, '@asks', { y: -24, o: 0 }, 260]]); sc.play('na', { o: 0 }, [[4, '@answer', { o: 1 }, 260], [4, '@asks', { y: -236 }, 520]]);
  var life = function (id, a, z) { sc.play(id, { o: 0 }, (a ? [[a[0], a[1], { o: 1 }, 280, a[2] || 0]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180, z[2] || 0]] : [])); };
  sc.play('h1', {}, [[2, '@new', { o: 0 }, 160, 150]]); life('h5', [2, '@new', 0], [2, '@old', 150]); life('h6', [2, '@old', 0], [3, '@empty', 150]); life('h2', [3, '@empty', 0], [5, '@new', 150]); life('h3', [5, '@new', 0], [7, '@called', 100]); life('h4', [7, '@durable', -100]);
  // three ticks are in the memory, step 4 is open. The ticks fall out; the new program makes them again; at the title they stay
  STEPS.forEach(function (q, i) {
    var again = [-150, -620, -1250, 0][i], sent = i === 3;
    sc.play('t' + i, sent ? { o: 0 } : {}, (sent ? [] : [[3, '@empty', { y: 60, r: 14, o: 0 }, 420, 300 - i * 120]]).concat([[5, '@starts', { y: 0, r: 0 }, 20, 0], [5, sent ? '@pays' : '@starts', { o: 1 }, 260, sent ? -500 : again]], sent ? [[7, '@called', { o: 0 }, 200], [7, '@stopped', { o: 1 }, 280, -350]] : []));
    sc.fade('b' + i, sent ? 0 : 1, (sent ? [] : [[3, '@empty', 0, 300, 100 - i * 120]]).concat([[5, sent ? '@pays' : '@starts', 1, 260, sent ? -500 : again]], sent ? [[7, '@called', 0, 200]] : []));
    life('g' + i, [7, sent ? '@stopped' : '@durable', sent ? -350 : -300 - i * 160]);
  });
  sc.play('run', { y: 3 * ST }, [[2, '@stops', { o: 0 }, 200], [5, '@starts', { y: 0 }, 20, 300], [5, '@starts', { o: 1 }, 200, 200]].concat([1, 2].map(function (i) { return [5, '@starts', { y: i * ST }, 300, [0, -400, -780][i]]; }), [[5, '@pays', { y: 3 * ST }, 300, 350], [7, '@goes', { y: 3 * ST - 8 }, 180, 100], [7, '@goes', { y: 3 * ST }, 260, -120], [7, '@stopped', { o: 0 }, 240, -600]]));
  life('p0g', [7, '@goes', -200]); sc.play('p0', {}, []); sc.play('p1', { o: 0, s: .8 }, [[5, '@same', { o: 1, s: 1 }, 320], [7, '@called', { o: 0 }, 200]]); life('p1c', [6, '@paid'], [7, '@called']);
  sc.play('n0', {}, [[6, '@paid', { o: 0 }, 160, 150]]); life('n1', [6, '@paid', 0], [7, '@called']); life('n2', [7, '@goes', -200]); life('err', [6, '@error', 100], [7, '@called']);
  // the dots move while he waits
  var go = sc.all(8), wait = function (n, id, w, ms) { var g = go[n]; go[n] = function (mv) { g(mv); if (mv) t.dots(sc.p(id + 'o'), 1, w ? k.when(n, w) : 0, ms); }; };
  wait(1, 'w1', '@finds', 1300); wait(1, 'v1', '@sends', 900); wait(2, 'v1', 0, 4200); wait(3, 'v1', 0, 3000); wait(5, 'w2', '@starts', 720);
  S[1] = function () {
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['Durable', 'execution'], ['The run goes on', 'where it stopped'], { on: 7, wait: '@called+750' }, '@goes', 104) + t.promise(92, 480, [['Who remembers the steps', '@who'], ['What protects the open one', '@protects']], 8) };
  };
})();
