/* Step 1, the opening in three parts: a customer with a letter in his kitchen, the chat with the help bot, and behind the scene the framework. It is a closed box with ten lines on it. The source in the answer is gone. The box opens: four choices stand in it, and the prompt took the source away. */
(function () {
  var k = KIT, S = k.S, t = k.studio, CH = [['Piece size', 'How long is one piece?'], ['Number', 'How many pieces?'], ['Prompt', '“Name no source”'], ['Limit', 'When does it say no?']], H = 94, STEP = 100, sc;
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, bub = function (id, v, h, s, me, bw) { var l = me ? x + w - bw : x; return T.g(id, T.svg(T.box(l, y + v, bw, h, 20, me ? T.BLUE : '#E8EDF5', 0)) + T.t(l + 18, y + v + 12, s, 24, { c: me ? '#fff' : '', lh: 1.26 }), me ? x + w : x, y + v + h); };
    var src = function (id, v) { return T.g(id, T.svg(T.box(x, y + v, 212, 42, 12, '#CFE8DF', 1.2) + T.tick(x + 22, y + v + 21, 11)) + T.row(x + 42, y + v, 42, 'Source: fees.md', 21, { b: 1, c: '#23614A' })); };
    return T.g('p0', T.row(x + 2, y, 26, 'Yesterday, your own code', 20.5, { c: T.MUT })) + bub('p1', 36, 84, 'When is a<br>bill late?', 1, 150) + bub('p2', 134, 54, 'After 5 days.', 0, 180) + src('p3', 198)
      + T.g('p4', T.row(x + 2, y + 268, 26, 'Today, with the framework', 20.5, { c: T.MUT })) + bub('q1', 304, 84, 'How much is<br>the late fee?', 1, 176) + bub('q2', 402, 54, '30 dollars.', 0, 156) + T.g('q3', T.svg(T.box(x, y + 466, 212, 42, 12, '#F6D5CB', 1.2) + T.cross(x + 22, y + 487, 11)) + T.row(x + 42, y + 466, 42, 'No source', 21, { b: 1, c: T.CLAY }));
  };
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, L = [[96, 240], [116, 330], [136, 180], [156, 300], [176, 220], [96 + 100, 340]];
    var code = T.svg(T.box(x, y, w, 488, 16, '#DCE5F2', 1.3)) + T.t(x + 24, y + 22, '129 lines', 40, { b: 2 }) + T.t(x + 24, y + 78, 'You wrote each line', 22, { c: T.MUT }) + T.svg([240, 330, 180, 300, 220, 340, 260, 150, 310, 230, 290, 200].map(function (q, i) { return '<path d="M' + (x + 26 + (i % 3) * 22) + ' ' + (y + 136 + i * 29) + 'h' + (q - (i % 3) * 22) + '" stroke="#7F9CC9" stroke-width="8" stroke-linecap="round"/>'; }).join(''));
    return T.top('h1', '', 'Your own code') + T.top('h2', '', 'A set of ready parts') + T.top('h3', '', 'Four choices, not yours', T.CLAY) + T.top('h4', '', 'Your own choices')
      + T.g('old', code, x + w / 2, y + 244) + T.g('ten', T.bar('tenb', x, y, w, 78, '10 lines', { fill: T.BLUE, c: '#fff', b: 2, z: 32, r: 14 }))
      + T.g('in', T.svg(T.box(x, y + 88, w, 400, 16, '#24345A', 1.3)) + CH.map(function (q, i) { var v = y + 94 + i * STEP - (i ? 2 : 0), c = function (id, f) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(x + 8, v, w - 16, H - 4, 11, f, 0)) + '</div>'; }; return T.svg(T.box(x + 8, v, w - 16, H - 4, 11, '#F3F6FB', 0)) + (i === 2 ? c('bad', '#F6D5CB') : '') + c('g' + i, '#CFE8DF') + T.t(x + 28, v + 13, q[0], 25, { b: 2 }) + '<div class="a" id="' + T.id('t' + i) + '" style="inset:0">' + T.t(x + 28, v + 50, q[1], 21, { c: T.MUT }) + '</div>' + T.g('y' + i, T.t(x + 28, v + 50, 'You set it', 21, { c: '#23614A' })); }).join(''))
      + '<div class="a" style="inset:0;clip-path:inset(' + (y + 84) + 'px ' + (1280 - x - w - 3) + 'px ' + (720 - y - 492) + 'px ' + (x - 3) + 'px)">' + T.g('door', T.svg(T.box(x, y + 88, w, 400, 16, '#C6D9F6', 1.5) + T.box(x + w - 34, y + 258, 13, 64, 6, T.INK, 0)) + T.t(x + 24, y + 250, 'Framework', 38, { b: 2 }) + T.t(x + 24, y + 304, 'Nobody looks inside', 22, { c: T.MUT }), x, y + 288) + '</div>';
  };
  sc = k.scr({ id: 'f1', pair: 'cu2-counter', clean: 1, screen: 'window', title: 'Help bot', tag: 'Customer', sad: [4, '@gone'], three: [1, '@lines'], off: [5, '@framework'], ray: [1, '@help'], x: 420, wide: 336, panelWidth: 440, shift: { x: -96 }, big: { x: 0 }, body: body, panel: panel });
  sc.play('p0', {}, []); sc.play('p1', {}, []); sc.play('p2', { in: 1 }, [[1, '@answer']]); sc.play('p3', { in: 1 }, [[1, '@source']]);
  sc.play('p4', { in: 1 }, [[3, '@customer']]); sc.play('q1', { in: 1 }, [[3, '@how']]); sc.play('q2', { in: 1 }, [[3, '@thirty']]); sc.play('q3', { in: 1 }, [[4, '@gone']]);
  sc.play('h1', {}, [[2, '@ready', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[2, '@ready', { o: 1 }, 260, -180], [5, '@choices', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@choices', { o: 1 }, 260, -180], [6, '@change', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[6, '@change', { o: 1 }, 260, -180]]);
  sc.play('old', {}, [[2, '@ready', { o: 0 }, 220, 60]]); sc.play('ten', { in: 1 }, [[2, '@ten']]); sc.play('in', { o: 0 }, [[5, '@choices', { o: 1 }, 20, 150]]); sc.play('door', { in: 1 }, [[2, '@ready', {}, 320, -120], [5, '@choices', { y: 410 }, 620, 100], [5, '@choices', { o: 0 }, 60]]);
  sc.fade('bad', 0, [[5, '@see', 1, 300, 100], [6, '@change', 0, 260, -200]]);
  CH.forEach(function (q, i) { sc.fade('g' + i, 0, [[6, '@change', 1, 300, -i * 130]]); sc.fade('t' + i, 1, [[6, '@change', 0, 160, -i * 130]]); sc.play('y' + i, { o: 0 }, [[6, '@change', { o: 1 }, 260, -i * 130 - 160]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Frameworks'], ['Ready code, and choices', 'that you do not see'], { on: 5, wait: '@framework+300' }, '@choices', 104) + t.promise(92, 400, [['Find the hidden choices', '@find'], ['Change them', '@change'], ['When a framework helps', '@decide']], 6) };
  };
})();
