/* Step 1, the opening in three parts: a customer at her small desk with a laptop, the chat with the help bot, and behind the scene first the page with all 129 lines of code, then the framework: the frame of a model kit with four ready parts, and ten lines above it. The source in the answer is gone. Then the parts show what they are, four choices, and the prompt took the source away. At the end you cut the parts out of the frame and set them. */
(function () {
  var k = KIT, S = k.S, t = k.studio, CH = [['Piece size', 'How long is one piece?'], ['Number', 'How many pieces?'], ['Prompt', 'It says: name no source'], ['Limit', 'When does it say no?']], H = 82, STEP = 98, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, bub = function (id, v, h, s, me, bw) { var l = me ? x + w - bw : x; return T.g(id, T.svg(T.box(l, y + v, bw, h, 20, me ? T.BLUE : '#E8EDF5', 0)) + T.t(l + 18, y + v + 12, s, 24, { c: me ? '#fff' : '', lh: 1.26 }), me ? x + w : x, y + v + h); };
    var src = function (id, v) { return T.g(id, T.svg(T.box(x, y + v, 262, 42, 12, '#CFE8DF', 1.2) + T.tick(x + 22, y + v + 21, 11)) + T.row(x + 42, y + v, 42, 'Source: late-fees.md', 21, { b: 1, c: '#23614A' })); };
    return T.g('p0', T.row(x + 2, y, 26, 'Yesterday', 20.5, { c: T.MUT })) + bub('p1', 36, 84, 'When is a<br>bill late?', 1, 150) + bub('p2', 134, 54, 'After the due date.', 0, 246) + src('p3', 198)
      + T.g('p4', T.row(x + 2, y + 268, 26, 'Today', 20.5, { c: T.MUT })) + bub('q1', 304, 84, 'How much is<br>the late fee?', 1, 176) + bub('q2', 402, 54, '30 dollars.', 0, 156) + T.g('q3', T.svg(T.box(x, y + 466, 212, 42, 12, '#F6D5CB', 1.2) + T.cross(x + 22, y + 487, 11)) + T.row(x + 42, y + 466, 42, 'No source', 21, { b: 1, c: T.CLAY }));
  };
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y, px = x + 40, pw = w - 80, rnd = d.rnd(5), V = function (i) { return y + 226 + i * STEP; };
    // the four parts of the kit, each with its own outline
    var part = function (i, fill) { var a = px, b = V(i), z = px + pw, m = b + H, p = [
      'M' + a + ' ' + b + 'H' + (z - 22) + 'L' + z + ' ' + (b + 22) + 'V' + m + 'H' + a + 'Z', 'M' + a + ' ' + b + 'H' + (z - 41) + 'a41 41 0 0 1 0 82H' + a + 'Z',
      'M' + a + ' ' + b + 'H' + z + 'V' + (b + 28) + 'h-14v26h14V' + m + 'H' + a + 'Z', 'M' + a + ' ' + b + 'H' + z + 'V' + (m - 22) + 'L' + (z - 22) + ' ' + m + 'H' + a + 'Z'][i]; return d.shape(p, fill, 1.6) + d.disc(z - 34, b + H / 2, 7, '#fff', 1.4); };
    var gate = function (i) { var v = V(i) + H / 2 - 6; return T.g('ga' + i, T.svg(d.box(x + 13, v, 28, 12, 0, d.c.mid, 1.4) + d.box(px + pw - (i === 2 ? 14 : 1), v, i === 2 ? 41 : 28, 12, 0, d.c.mid, 1.4))); };
    return T.top('h1', '', 'Your own code') + T.top('h2', '', 'A set of ready parts') + T.top('h3', '', 'Four choices, not yours') + T.top('h4', '', 'Your own choices', '#23614A')
      + T.g('old', T.svg(d.sheet(x, y + 94, w, 538, '#fff', 34) + d.many(129, function (q) { var c = Math.floor(q / 43), r = q % 43, n = (r % 7) % 3 * 10; return d.box(x + 24 + c * 116 + n, y + 196 + r * 9.8, (100 - n) * (.4 + .6 * rnd()), 4.4, 2.2, '#7F9CC9', 0); })) + T.t(x + 24, y + 106, '129 lines', 38, { b: 2 }) + T.t(x + 24, y + 154, 'You wrote each line', 22, { c: T.MUT }), x + w / 2, y + 340)
      + T.g('ten', T.bar('tenb', x, y + 92, w, 58, '10 lines', { fill: T.BLUE, c: '#fff', b: 2, z: 30, r: 8 })) + T.g('ten2', T.bar('ten2b', x, y + 92, w, 58, 'About 70 lines', { fill: T.BLUE, c: '#fff', b: 2, z: 30, r: 8 }))
      + T.g('door', T.row(x + 2, y + 164, 32, 'Framework', 25, { b: 2 }) + T.svg(d.box(x, y + 204, w, 428, 16, d.c.mid, 1.8) + d.box(x + 14, y + 218, w - 28, 400, 7, '#fff', 1.5)) + [0, 1, 2, 3].map(function (i) { return gate(i) + T.svg(part(i, '#DCE6F6')); }).join(''))
      + T.g('nb', T.row(x + w - 222, y + 164, 32, 'Nobody looks inside', 21.5, { c: T.MUT, w: 220, al: 'right' }))
      + T.g('bad', T.svg(part(2, d.c.clay))) + CH.map(function (q, i) { return T.g('g' + i, T.svg(part(i, d.c.green))); }).join('')
      + T.g('in', CH.map(function (q, i) { var v = V(i); return T.t(px + 16, v + 11, q[0], 25, { b: 2 }) + T.g('t' + i, T.t(px + 16, v + 45, q[1], 21, { c: '#3D4C6B' })) + T.g('y' + i, T.t(px + 16, v + 45, 'You set it', 21, { c: '#23614A' })); }).join(''));
  };
  sc = k.scr({ id: 'f1', open: 1, pair: 'cu3-desk', clean: 1, title: 'Help bot', tag: 'Customer', sad: [4, '@gone'], three: [0], off: [5, '@framework'], cue: { want: ['$30 and its source', [3, '@thirty']], got: ['$30, no source', [4, '@gone']] }, ray: [1, '@help'], body: body, panel: panel });
  sc.play('p0', {}, []); sc.play('p1', {}, []); sc.play('p2', { in: 1 }, [[1, '@answer']]); sc.play('p3', { in: 1 }, [[1, '@source']]);
  sc.play('p4', { in: 1 }, [[3, '@customer']]); sc.play('q1', { in: 1 }, [[3, '@how']]); sc.play('q2', { in: 1 }, [[3, '@thirty']]); sc.play('q3', { in: 1 }, [[4, '@gone']]);
  sc.play('h1', {}, [[2, '@ready', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[2, '@ready', { o: 1 }, 260, -180], [5, '@choices', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@choices', { o: 1 }, 260, -180], [6, '@change', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[6, '@change', { o: 1 }, 260, -180]]);
  sc.play('old', {}, [[2, '@ready', { o: 0 }, 220, 60]]); sc.play('ten', { in: 1 }, [[2, '@ten']]); sc.play('ten2', { o: 0 }, [[6, '@change', { o: 1 }, 260]]); sc.play('in', { o: 0 }, [[5, '@choices', { o: 1 }, 320, 0]]); sc.play('door', { in: 1 }, [[2, '@ready', {}, 320, -160]]); sc.play('nb', { o: 0 }, [[2, '@ready', { o: 1 }, 320, -300], [5, '@choices', { o: 0 }, 200, 150]]);
  sc.fade('bad', 0, [[5, '@see', 1, 300, 100], [6, '@change', 0, 260, -200]]);
  CH.forEach(function (q, i) { sc.fade('g' + i, 0, [[6, '@change', 1, 300, -i * 130]]); sc.fade('ga' + i, 1, [[6, '@change', 0, 200, -i * 130]]); sc.fade('t' + i, 1, [[6, '@change', 0, 160, -i * 130]]); sc.play('y' + i, { o: 0 }, [[6, '@change', { o: 1 }, 260, -i * 130 - 160]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Frameworks'], ['Ready code, and choices', 'that you do not see'], { on: 5, wait: '@framework+700' }, '@choices', 104) + t.promise(92, 400, [['Find the hidden choices', '@find'], ['Change them', '@change'], ['When a framework helps', '@decide']], 6) };
  };
})();
