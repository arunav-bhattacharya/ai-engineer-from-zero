/* Step 1, the opening in three parts: a customer at her window, the photo of a paper bill in the phone, and behind the scene the photo that the app makes very small. The last digit is no digit any more, and the model writes a 9. At the title the photo is large again, and the app compares the amount. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the digits as small squares, 5 x 7. The last one of the small photo is a grey something between 0 and 9
  var F = { $: '00100 01111 10100 01110 00101 11110 00100', 8: '01110 10001 10001 01110 10001 10001 01110', 4: '00010 00110 01010 10010 11111 00010 00010', '.': '0 0 0 0 0 0 1', 2: '01110 10001 00001 00110 01000 10000 11111', 0: '01110 10001 10001 10001 10001 10001 01110', '?': '02320 23133 32232 13322 02133 32331 02320' }, C = { 1: '#24345A', 2: '#C9D3E6', 3: '#8C9DBE' };
  var dots = function (T, s, x, y, z) { var o = '', X = x; s.split('').forEach(function (ch) { var R = F[ch].split(' '); R.forEach(function (row, r) { row.split('').forEach(function (v, c) { if (v !== '0') o += '<rect x="' + (X + c * z).toFixed(1) + '" y="' + (y + r * z).toFixed(1) + '" width="' + (z - 1) + '" height="' + (z - 1) + '" fill="' + C[v] + '"/>'; }); }); X += (R[0].length + 1) * z; }); return o; };
  var bill = function (T, x, y, w, h, z) { return T.svg(T.box(x, y, w, h, 12, '#FFFFFF', 1.4) + '<path d="M' + (x + 20) + ' ' + (y + z * 1.9) + 'H' + (x + w - 20) + 'M' + (x + 20) + ' ' + (y + h - 40) + 'H' + (x + w - 60) + 'M' + (x + 20) + ' ' + (y + h - 22) + 'H' + (x + w - 100) + '" stroke="#C6D1E4" stroke-width="3"/>') + T.t(x + 20, y + 12, 'City Power', Math.max(22, z * .8), { b: 1 }) + T.t(x + 20, y + h / 2 - z * .55, '$84.20', z * 1.5, { b: 2, lh: 1.1 }); };
  var body = function (b, T) {
    var y = b.y + 8;
    return T.g('ph', bill(T, b.x, y, b.w, 236, 34)) + T.g('mk', '<svg class="a" style="left:0;top:0;overflow:visible" width="1280" height="720">' + T.box(b.x + 10, y + 90, b.w - 20, 74, 12, 'none', 3.5, T.BLUE) + '</svg>')
      + T.bar('b1', b.x, y + 262, b.w, 60, 'Pay this bill', { fill: T.BLUE, c: '#FFFFFF', b: 1, mid: 1, z: 24, sw: 0, r: 20 }) + T.bar('b2', b.x, y + 262, b.w, 60, 'Paid: $84.29', { fill: '#F6D5CB', c: T.CLAY, b: 2, mid: 1, z: 25, r: 20 }) + T.g('no', T.svg(T.cross(b.x + 14, y + 356, 13)) + T.row(b.x + 38, y + 338, 36, 'Wrong amount', 23, { b: 2, c: T.CLAY }));
  };
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 120, y2 = y + 222, y3 = y + 390, z = 11;
    var out = function (id, c, a, b, col, sg) { return T.g(id, T.svg(T.box(x, y3, w, 110, 14, c, 1.3) + (sg ? T[sg](x + w - 44, y3 + 55, 21) : '')) + T.t(x + 20, y3 + 12, a, 21, { c: T.MUT }) + T.t(x + 20, y3 + 38, b, 44, { b: 2, c: col, lh: 1.15 })); };
    return T.top('h1', '', 'The way of the photo') + T.top('h2', '', 'Too small to read', T.CLAY) + T.top('h3', '', 'And no error comes', T.CLAY) + T.top('h4', '', 'Large enough, and checked')
      + T.svg(T.dash(x + 2, y + 2, w - 4, 202, 13)) + T.g('sm', T.t(x + 170, y + 88, 'very small', 25, { c: T.CLAY, b: 1 })) + T.g('bl', bill(T, x, y, w, 206, 42).replace(/class="a t"/g, 'class="a"'), x + 30, y + 103)
      + T.svg(T.box(x, y2, w, 152, 14, '#EAF0FA', 1.3)) + T.t(x + 20, y2 + 10, 'What the model sees', 21, { c: T.MUT }) + T.g('d1', T.svg(dots(T, '$84.2', x + 34, y2 + 54, z)))
      + T.g('d2', T.svg(T.box(x + 34 + 26 * z + 1, y2 + 44, 5 * z + 19, 7 * z + 19, 10, '#F6D5CB', 1.2) + dots(T, '?', x + 45 + 26 * z, y2 + 54, z))) + T.g('d3', T.svg(dots(T, '0', x + 38 + 26 * z, y2 + 54, z)))
      + out('o0', '#F3F6FB', 'The model writes', '…') + out('o1', '#F6D5CB', 'The model writes', '$84.29', T.CLAY) + out('o2', '#CFE8DF', 'The same as in the record', '$84.20', '#23614A', 'tick');
  };
  sc = k.scr({ id: 'i1', pair: 'cu5-window', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [5, '@wrong'], three: [3, '@app'], off: [6, '@model'], ray: [1, '@photo'], body: body, panel: panel });
  sc.play('ph', { in: 1 }, [[1, '@customer', {}]]); sc.play('b1', { in: 1 }, [[1, '@app', {}], [5, '@pays', { o: 0 }, 160]]); sc.play('mk', { o: 0 }, [[2, '@eighty', { o: 1 }]]); sc.play('b2', { o: 0 }, [[5, '@pays', { o: 1 }, 260, -120]]); sc.play('no', { in: 1 }, [[5, '@wrong', {}]]);
  sc.play('bl', {}, [[3, '@small', { s: .32 }, 900, 200], [7, '@sees', { s: 1 }, 800]]); sc.play('sm', { o: 0 }, [[3, '@small', { o: 1 }, 260, -700], [7, '@sees', { o: 0 }, 120]]);
  sc.play('d1', { in: 1 }, [[4, '@read', {}, 300, 300]]); sc.play('d2', { in: 1 }, [[4, '@last', {}], [7, '@sees', { o: 0 }, 200, -500]]); sc.play('d3', { o: 0 }, [[7, '@sees', { o: 1 }, 260, -600]]);
  sc.play('o0', {}, [[4, '@writes', { o: 0 }, 160]]); sc.play('o1', { o: 0 }, [[4, '@writes', { o: 1 }, 260, -160], [7, '@check', { o: 0 }, 160]]); sc.play('o2', { o: 0 }, [[7, '@check', { o: 1 }, 260, -160]]);
  sc.play('h1', {}, [[3, '@small', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@small', { o: 1 }, 260, -160], [5, '@error', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[5, '@error', { o: 1 }, 260, -160], [7, '@sees', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[7, '@sees', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Images', 'and audio'], ['A model that takes', 'more than text'], { on: 6, wait: '@model+300' }, '@images', 104) + t.promise(92, 462, [['How it sees a photo', '@sees'], ['How it hears a call', '@hears'], ['How to check what it says', '@check']], 7) };
  };
})();
