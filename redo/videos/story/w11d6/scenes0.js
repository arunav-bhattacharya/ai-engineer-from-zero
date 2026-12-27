/* Step 1, the opening in three parts: a customer at her window, the photo of a paper bill in the phone, and behind the scene the photo that the app makes very small, and a magnifying glass below it that shows what the model sees: a few large points. The last digit is no digit any more, and the model writes a 9. At the title the photo is large again, and the app compares the amount. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the digits as small squares, 5 x 7. The last one of the small photo is a grey something between 0 and 9
  var F = { $: '00100 01111 10100 01110 00101 11110 00100', 8: '01110 10001 10001 01110 10001 10001 01110', 4: '00010 00110 01010 10010 11111 00010 00010', '.': '0 0 0 0 0 0 1', 2: '01110 10001 00001 00110 01000 10000 11111', 0: '01110 10001 10001 10001 10001 10001 01110', '?': '02320 23133 32232 13322 02133 32331 02320' }, C = { 1: '#24345A', 2: '#C9D3E6', 3: '#8C9DBE' };
  var dots = function (T, s, x, y, z) { var o = '', X = x; s.split('').forEach(function (ch) { var R = F[ch].split(' '); R.forEach(function (row, r) { row.split('').forEach(function (v, c) { if (v !== '0') o += '<rect x="' + (X + c * z).toFixed(1) + '" y="' + (y + r * z).toFixed(1) + '" width="' + (z - 1) + '" height="' + (z - 1) + '" fill="' + C[v] + '"/>'; }); }); X += (R[0].length + 1) * z; }); return o; };
  var bill = function (T, x, y, w, h, z, r) { return T.svg(T.box(x, y, w, h, r || 12, '#FFFFFF', 1.4) + '<path d="M' + (x + 20) + ' ' + (y + z * 1.9) + 'H' + (x + w - 20) + 'M' + (x + 20) + ' ' + (y + h - 40) + 'H' + (x + w - 60) + 'M' + (x + 20) + ' ' + (y + h - 22) + 'H' + (x + w - 100) + '" stroke="#C6D1E4" stroke-width="3"/>') + T.t(x + 20, y + 12, 'City Power', Math.max(22, z * .8), { b: 1 }) + T.t(x + 20, y + h / 2 - z * .55, '$84.20', z * 1.5, { b: 2, lh: 1.1 }); };
  var body = function (b, T) {
    var y = b.y + 8;
    return T.g('ph', bill(T, b.x, y, b.w, 236, 34)) + T.g('mk', '<svg class="a" style="left:0;top:0;overflow:visible" width="1280" height="720">' + T.box(b.x + 10, y + 90, b.w - 20, 74, 12, 'none', 3.5, T.BLUE) + '</svg>')
      + T.bar('b1', b.x, y + 262, b.w, 60, 'Pay this bill', { fill: T.BLUE, c: '#FFFFFF', b: 1, mid: 1, z: 24, sw: 0, r: 20 }) + T.bar('b2', b.x, y + 262, b.w, 60, 'Paid: $84.29', { fill: '#F6D5CB', c: T.CLAY, b: 2, mid: 1, z: 25, r: 20 }) + T.g('no', T.svg(T.cross(b.x + 14, y + 356, 13)) + T.row(b.x + 38, y + 338, 36, 'Wrong amount', 23, { b: 2, c: T.CLAY }));
  };
  // the panel is a magnifying glass that lies below the photo. In its glass: the end of the amount as the model sees it, a few large points
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 90, ph = 160, cx = x + 130, cy = B.y + 395, R = 118, y3 = B.y + 540, z = 10, X0 = cx - 104, Y0 = cy - 35;
    var out = function (id, c, a, b, col, sg) { return T.g(id, T.svg(d.sheet(x, y3, w, 92, c, 22) + (sg ? T[sg](x + w - 58, y3 + 50, 21) : '')) + T.t(x + 20, y3 + 10, a, 21, { c: T.MUT }) + T.t(x + 20, y3 + 35, b, 42, { b: 2, c: col, lh: 1.15 })); };
    return T.top('h1', '', 'The way of the photo') + T.top('h2', '', 'Too small to read', T.CLAY) + T.top('h3', '', 'And no error comes', T.CLAY) + T.top('h3b', '', 'And no error comes') + T.top('h4', '', 'Large enough, and checked')
      + T.svg('<path d="M' + x + ' ' + y + 'h' + w + 'v' + ph + 'h' + -w + 'z" fill="none" stroke="#8EA3C6" stroke-width="1.8" stroke-dasharray="9 8"/>') + T.g('sm', T.t(x + 226, y + 70, 'very small', 26, { c: T.CLAY, b: 1 }))
      + T.svg(T.box(cx + R + 6, cy - 9, 26, 18, 0, d.c.mid, 1.5) + T.box(cx + R + 30, cy - 17, w - 130 - R - 30, 34, 10, d.c.blue, 1.6) + d.many(3, function (i) { return d.line('M' + (cx + R + 44 + i * 7) + ' ' + (cy - 17) + 'v34', 0, 1.2); }) + d.disc(cx, cy, R + 11, d.c.mid, 1.8) + d.disc(cx, cy, R, '#fff', 1.6)) + T.t(cx + R + 26, cy - 88, 'What the<br>model sees', 22, { c: T.MUT })
      + T.g('d1', T.svg(dots(T, '4.2', X0, Y0, z)))
      + T.g('d2', T.svg(T.box(X0 + 14 * z - 2, Y0 - 9, 5 * z + 13, 7 * z + 17, 4, d.c.clay, 1.2) + dots(T, '?', X0 + 14 * z + 5, Y0, z))) + T.g('d3', T.svg(dots(T, '0', X0 + 14 * z + 3, Y0, z)))
      + T.g('bl', bill(T, x, y, w, ph, 30, 4).replace(/class="a t"/g, 'class="a"'), x + 94, y + ph / 2)
      + out('o0', '#fff', 'The model writes', '…') + out('o1', d.c.clay, 'The model writes', '$84.29', T.CLAY) + out('o2', d.c.green, 'The same as in the record', '$84.20', '#23614A', 'tick');
  };
  sc = k.scr({ id: 'i1', open: 1, pair: 'cu5-window', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [5, '@wrong'], three: [3, '@app'], off: [6, '@model'], cue: { want: ['$84.20', [2, '@eighty']], got: ['$84.29', [4, '@twenty']] }, ray: [1, '@photo'], body: body, panel: panel });
  sc.play('ph', { in: 1 }, [[1, '@customer', {}]]); sc.play('b1', { in: 1 }, [[1, '@app', {}], [5, '@pays', { o: 0 }, 160]]); sc.play('mk', { o: 0 }, [[2, '@eighty', { o: 1 }]]); sc.play('b2', { o: 0 }, [[5, '@pays', { o: 1 }, 260, -120]]); sc.play('no', { in: 1 }, [[5, '@wrong', {}]]);
  sc.play('bl', {}, [[3, '@small', { s: .32 }, 900, 200], [7, '@sees', { s: 1 }, 800]]); sc.play('sm', { o: 0 }, [[3, '@small', { o: 1 }, 260, -700], [7, '@sees', { o: 0 }, 120]]);
  sc.play('d1', { in: 1 }, [[4, '@read', {}, 300, 300]]); sc.play('d2', { in: 1 }, [[4, '@last', {}], [7, '@sees', { o: 0 }, 200, -500]]); sc.play('d3', { o: 0 }, [[7, '@sees', { o: 1 }, 260, -600]]);
  sc.play('o0', {}, [[4, '@writes', { o: 0 }, 160], [7, '@sees', { o: 1 }, 200, -500], [7, '@check', { o: 0 }, 160]]); sc.play('o1', { o: 0 }, [[4, '@writes', { o: 1 }, 260, -160], [7, '@sees', { o: 0 }, 200, -500]]); sc.play('o2', { o: 0 }, [[7, '@check', { o: 1 }, 260, -160]]);
  sc.play('h1', {}, [[3, '@small', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@small', { o: 1 }, 260, -160], [5, '@error', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@error', { o: 1 }, 260, -160], [6, '@model', { o: 0 }, 200]]); sc.play('h3b', { o: 0 }, [[6, '@model', { o: 1 }, 200], [7, '@sees', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[7, '@sees', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Images', 'and audio'], ['A model that takes', 'more than text'], { on: 6, wait: '@model+300' }, '@images', 104) + t.promise(92, 462, [['How it sees a photo', '@sees'], ['How it hears a call', '@hears'], ['How to check what it says', '@check']], 7) };
  };
})();
