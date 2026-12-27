/* Step 1, the opening in three parts: a customer in her kitchen at night, the phone with her call to the support team, and behind the scene a rope between two posts, on which the three payments hang. The second answer is an error, the script stops, and all three fall down, because nothing is below.
   At the title a net hangs there: the payment with the error falls into it, gets a second try, and all three answers are there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, ROW = [['Payment 1', 'Settled'], ['Payment 2', 'Pending'], ['Payment 3', 'Settled']];
  // the panel is a rope between two posts. The three payments hang on it. First nothing is below, and all of them fall down. Later a net is there: the payment with the error falls into it and goes up again
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y, RY = y + 122, cw = 128, X = function (i) { return x + 26 + i * (cw + 6); }, by = y + 540, NX = x + 21, NW = w - 42;
    var foot = function (id, c, s, col) { return T.bar(id, x + 40, by, w - 80, 56, s, { fill: c, c: col, b: 1, z: 24, mid: 1, r: 3, sw: 1.4 }); };
    var P = function (i, j) { var u = i / 24, a = y + 400 + 120 * u * (1 - u), z = y + 448 + 190 * u * (1 - u); return (NX + i * NW / 24).toFixed(1) + ' ' + (a + (z - a) * j / 4).toFixed(1); }, edge = function (j) { for (var o = 'M' + P(0, j), i = 1; i < 25; i++) o += 'L' + P(i, j); return o; };
    var net = d.many(96, function (q) { var i = q % 24, j = Math.floor(q / 24); return d.line('M' + P(i, j) + 'L' + P(i + 1, j + 1) + 'M' + P(i + 1, j) + 'L' + P(i, j + 1), T.BLUE, 1.1); }) + d.line(edge(0), T.INK, 3.4) + d.line(edge(4), T.INK, 2.2) + [NX, NX + NW].map(function (q) { return T.box(q - (q > NX ? 0 : 8), y + 394, 8, 12, 2, T.INK, 0) + T.box(q - (q > NX ? 0 : 8), y + 442, 8, 12, 2, T.INK, 0); }).join('');
    return T.top('h0', '', 'The support screen') + T.top('h1', '', 'The script stopped', T.CLAY) + T.top('h3', '', 'Catch the error') + T.top('h2', '3', 'answers together')
      + T.svg(d.line('M' + (x - 2) + ' ' + (y + 622) + 'h' + (w + 4), '#8EA3C6', 1.4) + [x + 7, x + w - 19].map(function (q) { return T.box(q, y + 100, 12, 514, 1, '#BFD0EE', 1.5) + d.disc(q + 6, y + 97, 7, '#BFD0EE', 1.5) + T.box(q - 7, y + 612, 26, 10, 1, '#BFD0EE', 1.5); }).join('') + d.line('M' + (x + 19) + ' ' + RY + 'H' + (x + w - 19), T.INK, 3) + [x + 19, x + w - 25].map(function (q) { return T.box(q, RY - 6, 6, 12, 1, T.INK, 0); }).join(''))
      + T.g('em', T.t(x, y + 250, 'Empty', 72, { b: 2, c: T.CLAY, w: w, al: 'center' }))
      + ROW.map(function (q, i) {
        var u = X(i), v = RY + 24, st = function (id, s, c, b) { return T.g(id + i, T.t(u, v + 47, s, 21.5, { b: b, c: c, w: cw, al: 'center', lh: 1.2 })); }, bg = function (id, c) { return '<div class="a" id="' + T.id(id + i) + '" style="inset:0">' + T.svg(T.box(u, v, cw, 156, 3, c, 1.5)) + '</div>'; };
        return T.g('r' + i, T.svg([26, cw - 26].map(function (a) { return d.line('M' + (u + a) + ' ' + (v + 6) + 'V' + (RY - 2) + 'a5 5 0 0 1 10 0v3', T.INK, 2.4); }).join('')) + bg('w', '#fff') + bg('g', '#CFE8DF') + (i === 1 ? bg('e', '#F6D5CB') : '') + T.t(u, v + 14, q[0], 21, { c: T.MUT, w: cw, al: 'center' })
          + st('n', 'No answer<br>yet', T.MUT, 0) + st('a', 'We ask the<br>partner', T.BLUE, 1) + st('o', q[1], '#23614A', 2) + T.g('ot' + i, T.svg(T.tick(u + cw / 2, v + 122, 17))) + (i === 1 ? st('x', '503: busy', T.CLAY, 2) + T.g('xt', T.svg(T.cross(u + cw / 2, v + 104, 17))) : ''));
      }).join('')
      + T.g('nt', T.svg(net)) + foot('f2', '#DCE6F6', 'One call after the other', '') + foot('f0', '#F6D5CB', 'Answer 1 is lost too', T.CLAY) + foot('f1', T.BLUE, 'A limit, and a second try', '#fff');
  };
  // a phone call: spoken words, no chat
  var body = function (b, T) {
    return T.call(b, 'Support', '00:05', { end: [5, '@later+450'] }) + T.wave(b.x, b.y + 2, b.w, [[1, '@asks', 1100, 1], [1, '@payments+350', 800], [5, '@please', 1300]])
      + T.says('s1', b.x, b.y + 64, b.w, 'Customer', ['Where are my', 'three payments?'], { me: 1 }) + T.says('s2', b.x, b.y + 180, b.w, 'Support', ['One moment,', 'please.']) + T.says('s3', b.x, b.y + 296, b.w, 'Support', ['Please call', 'again later.']);
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu12-night', clean: 1, tag: 'Customer', field: false, body: body, ray: [1, '@calls'], sad: [3, '@error'], three: [2, '@support'], off: [6, '@errors'], cue: { want: ['3 answers', [1, '@three']], got: ['An empty screen', [4, '@empty']] }, panel: panel });
  sc.play('s1', { in: 1 }, [[1, '@asks', {}, 300]]); sc.play('s2', { in: 1 }, [[1, '@payments+350', {}, 300]]); sc.play('s3', { in: 1 }, [[5, '@please', {}, 300]]);
  // the life of each row: asked, answered, lost, there again
  ROW.forEach(function (q, i) {
    sc.play('r' + i, {}, [[4, '@stops', { y: 330 }, 560, -i * 140], [4, '@stops', { o: 0 }, 160, -420 - i * 140], [6, '@errors', { y: 0 }, 20, -500], [6, '@errors', { o: 1 }, 300, -560 - i * 120]].concat(i === 1 ? [[6, '@async', { y: 154 }, 520, -350], [7, '@again', { y: 0 }, 560, 60]] : []));
  });
  sc.play('n0', {}, [[2, '@asks', { o: 0 }, 140]]); sc.play('a0', { o: 0 }, [[2, '@asks', { o: 1 }, 240, -150], [2, '@answer', { o: 0 }, 140], [6, '@errors', { o: 1 }, 20, -300], [6, '@async', { o: 0 }, 140, 0]]); sc.play('o0', { o: 0 }, [[2, '@answer', { o: 1 }, 260, -150], [4, '@stays', { o: 0 }, 20], [6, '@async', { o: 1 }, 260, -150]]); sc.play('ot0', { o: 0 }, [[2, '@answer', { o: 1 }, 260, -150], [4, '@stays', { o: 0 }, 20], [6, '@async', { o: 1 }, 260, -150]]);
  sc.fade('g0', 0, [[2, '@answer', 1, 300], [4, '@stays', 0, 20], [6, '@async', 1, 300]]);
  sc.play('n1', {}, [[3, '@asks', { o: 0 }, 140]]); sc.play('a1', { o: 0 }, [[3, '@asks', { o: 1 }, 240, -150], [3, '@busy', { o: 0 }, 140], [6, '@errors', { o: 1 }, 20, -300], [6, '@async', { o: 0 }, 140, -150]]);
  ['x1', 'xt'].forEach(function (id) { sc.play(id, { o: 0 }, [[3, '@busy', { o: 1 }, 260, -150], [4, '@stays', { o: 0 }, 20], [6, '@async', { o: 1 }, 260, -300], [7, '@again', { o: 0 }, 140]]); });
  sc.fade('e1', 0, [[3, '@busy', 1, 300], [4, '@stays', 0, 20], [6, '@async', 1, 300, -150], [7, '@again', 0, 200]]);
  ['o1', 'ot1'].forEach(function (id) { sc.play(id, { o: 0 }, [[7, '@again', { o: 1 }, 260, -150]]); }); sc.fade('g1', 0, [[7, '@again', 1, 300]]);
  sc.play('n2', {}, [[4, '@stays', { o: 0 }, 20]]); sc.play('a2', { o: 0 }, [[6, '@errors', { o: 1 }, 20, -300], [6, '@async', { o: 0 }, 140, -300]]); ['o2', 'ot2'].forEach(function (id) { sc.play(id, { o: 0 }, [[6, '@async', { o: 1 }, 260, -450]]); }); sc.fade('g2', 0, [[6, '@async', 1, 300, -300]]);
  sc.play('nt', { y: 12, o: 0 }, [[6, '@errors', { y: 0, o: 1 }, 320, -200]]);
  sc.play('em', { o: 0 }, [[4, '@screen', { o: 1 }, 300], [6, '@errors', { o: 0 }, 200, -200]]);
  sc.play('f2', {}, [[4, '@stops', { o: 0 }, 200]]); sc.play('f0', { in: 1 }, [[5, '@first', {}, 320], [6, '@errors', { o: 0 }, 200, -200]]); sc.play('f1', { in: 1 }, [[7, '@limit', {}, 320]]);
  sc.play('h0', {}, [[4, '@stops', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@stops', { o: 1 }, 260, -170], [6, '@errors', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@errors', { o: 1 }, 260, -170], [7, '@again', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[7, '@again', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Errors, web', 'calls, async'], ['Python code that', 'does not give up'], { on: 6, wait: '@errors+600' }, '@python', 92) + t.promise(92, 462, [['Catch each error by its name', '@catch'], ['Set a limit, and try again', '@limit'], ['Let three calls wait together', '@wait']], 7) };
  };
})();
