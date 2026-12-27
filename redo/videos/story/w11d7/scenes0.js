/* Step 1, the opening in three parts: a customer at his car, the phone with a voice message that comes back as an error, and behind the scene a wall plate with a switch for the model of the vendor and three small windows below it. The vendor turns the switch off, on a date that nobody read.
   Then the second switch, for our own model, comes into the plate. At the title it goes on, and the three windows get their numbers. The numbers are those of steps 3, 7 and 11. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, WAVE = [8, 15, 10, 22, 13, 24, 9, 18, 26, 12, 20, 8];
  var voice = '<svg width="150" height="28" viewBox="0 0 150 28" style="vertical-align:-6px">' + WAVE.map(function (h, i) { return '<rect x="' + i * 12.4 + '" y="' + (14 - h / 2) + '" width="6" height="' + h + '" rx="3" fill="#fff"/>'; }).join('') + '</svg>';
  var OLD = [['How good is it?', 'Good', '#DCE5F2'], ['How fast is it?', 'Fast', '#DCE5F2'], ['How long does it stay?', 'Nobody read this', '#FFFFFF']], NEW = ['40 of 48 right', '0.09 seconds', 'No end date'];
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, w = B.w - 8, y = B.y + 90, R = y + 246, H = 80, STEP = 91, C = [x + 122, x + w - 122], SW = y + 62;
    // a switch: its frame with the slot, and the lever, which goes 54 down when it is off
    var frame = function (cx) { return T.svg(T.box(cx - 48, SW, 96, 136, 9, '#fff', 1.5) + d.disc(cx, SW + 10, 3.2, d.c.blue, 1) + d.disc(cx, SW + 126, 3.2, d.c.blue, 1) + T.box(cx - 24, SW + 19, 48, 98, 7, d.c.blue, 1.4)); };
    var lever = function (id, cx, c, line) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(cx - 19, SW + 23, 38, 36, 5, c, 1.5) + d.many(3, function (i) { return d.line('M' + (cx - 10) + ' ' + (SW + 34 + i * 7) + 'h20', line, 1.6); })) + '</div>'; };
    var name = function (cx, s) { return T.row(cx - 105, y + 22, 34, s, 23.5, { b: 2, w: 210, al: 'center' }); }, st = function (id, cx, s, c, b) { return T.g(id, T.row(cx - 105, y + 204, 32, s, 22, { b: b, c: c, w: 210, al: 'center' })); };
    var line = function (id, i, svg, v, col) { var u = R + i * STEP; return T.g(id + i, T.svg(svg(u)) + T.t(x + 42, u + 8, OLD[i][0], 21, { c: T.MUT }) + T.t(x + 42, u + 35, v, 28, { b: 2, c: col })); }, full = function (c) { return function (u) { return T.box(x + 24, u, w - 48, H, 6, c, 1.3); }; }, dash = full('#fff');
    return T.top('h1', '', 'The model of the vendor') + T.top('h2', '', 'Our own model?') + T.top('h3', '1 hour', 'for the answer') + T.top('h4', '', 'Answer with 3 numbers')
      + T.svg(T.box(x, y, w, 542, 16, d.c.blue, 1.8) + [[17, 17], [w - 17, 17], [17, 525], [w - 17, 525]].map(function (a) { return d.disc(x + a[0], y + a[1], 6.5, '#fff', 1.3) + d.line('M' + (x + a[0] - 4) + ' ' + (y + a[1]) + 'h8', 0, 1.3); }).join('') + d.line('M' + (x + w / 2) + ' ' + (y + 24) + 'v212', '#A9BCDD', 1.3))
      + name(C[0], 'Vendor model') + frame(C[0]) + T.g('lv', lever('v1', C[0], T.BLUE, '#fff') + lever('v2', C[0], d.c.clay, '#A03E28')) + st('l1', C[0], 'On', T.MUT, 1) + st('l2', C[0], 'Switched off', T.CLAY, 2)
      // a blind cover stands in the second place until the voice asks for our own model
      + T.g('bl', T.svg(T.box(C[1] - 48, SW, 96, 136, 9, d.c.pale, 1.3, '#8EA3C6') + d.disc(C[1], SW + 10, 3.2, '#fff', 1, '#8EA3C6') + d.disc(C[1], SW + 126, 3.2, '#fff', 1, '#8EA3C6')))
      + T.g('ow', name(C[1], 'Our own model') + frame(C[1]) + T.g('lo', lever('o1', C[1], '#fff', '#8EA3C6') + lever('o2', C[1], d.c.ok, '#fff')), C[1], SW + 68) + st('l3', C[1], 'Not decided', T.MUT, 1) + st('l4', C[1], 'With numbers', '#23614A', 2)
      + OLD.map(function (q, i) { return line('a', i, full(i < 2 ? d.c.pale : '#fff'), q[1]) + line('q', i, dash, '?') + line('n', i, full(d.c.green), NEW[i], '#23614A'); }).join('') + line('d', 2, full(d.c.clay), 'Until today', T.CLAY);
  };
  sc = k.scr({ id: 'v1', open: 1, pair: 'cu6-car', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your app', sad: [2, '@error'], three: [2, '@comes'], off: [5, '@review'], cue: { want: ['Text from the voice', [1, '@text']], got: ['Only an error', [2, '@error']] }, panel: panel,
    chat: [{ me: [voice], on: [1, '@voice'] }, { from: 'AI model', it: ['“Please pay', 'my water bill.”'], think: [1, '@yesterday'], on: [1, '@text'] }, { me: [voice], on: [2, '@today'] }, { bad: 'Error', on: [2, '@only'] }] });
  sc.play('h1', {}, [[3, '@own', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[3, '@own', { o: 1 }, 260, -100], [4, '@hour', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[4, '@hour', { o: 1 }, 260, -100], [6, '@three', { o: 0 }, 180, 100]]); sc.play('h4', { o: 0 }, [[6, '@three', { o: 1 }, 260, -100]]);
  sc.play('l1', {}, [[2, '@off', { o: 0 }, 160]]); sc.play('l2', { o: 0 }, [[2, '@off', { o: 1 }, 160]]); sc.play('lv', {}, [[2, '@off', { y: 54 }, 240, 80]]); sc.fade('v1', 1, [[2, '@off', 0, 200]]); sc.fade('v2', 0, [[2, '@off', 1, 200]]);
  sc.play('bl', {}, [[3, '@own', { o: 0 }, 160]]); sc.play('ow', { s: .94, o: 0 }, [[3, '@own', { s: 1, o: 1 }, 280, -60]]); sc.play('l3', { o: 0 }, [[3, '@own', { o: 1 }, 240, -120], [6, '@three', { o: 0 }, 160]]); sc.play('l4', { o: 0 }, [[6, '@three', { o: 1 }, 240, -120]]);
  sc.play('lo', { y: 54 }, [[6, '@three', { y: 0 }, 240]]); sc.fade('o1', 1, [[6, '@three', 0, 200]]); sc.fade('o2', 0, [[6, '@three', 1, 200]]);
  for (var i = 0; i < 3; i++) {
    sc.play('a' + i, {}, [i < 2 ? [3, '@own', { o: 0 }, 160, -i * 90] : [2, '@date', { o: 0 }, 160, -500]]); if (i === 2) sc.play('d2', { o: 0 }, [[2, '@date', { o: 1 }, 260, -620], [3, '@own', { o: 0 }, 160, -180]]);
    sc.play('q' + i, { o: 0 }, [[3, '@own', { o: 1 }, 240, -120 - i * 90], [6, ['@good', '@fast', '@long'][i], { o: 0 }, 160, 100]]); sc.play('n' + i, { o: 0 }, [[6, ['@good', '@fast', '@long'][i], { o: 1 }, 260, -40]]);
  }
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Your own', 'model'], ['The review: from the choice', 'to the crash'], { on: 5, wait: '@review+800' }, '@choice', 104) + t.promise(92, 462, [['How good it is', '@good'], ['How fast it is', '@fast'], ['How long it stays', '@long']], 6) };
  };
})();
