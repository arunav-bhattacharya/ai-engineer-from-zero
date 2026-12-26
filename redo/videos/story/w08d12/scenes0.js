/* Step 1, the opening in three parts: a customer on a station platform, the phone with a chat that stays empty, and behind the scene a test bench with the AI model, a stopwatch and the payment service. The question goes down into the service, and nothing comes back: the stopwatch goes from 0 to 10 minutes.
   Then the code stands around the model as the frame of the bench. It is the harness: its clamp closes, it says stop, and a clear answer comes back. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var MIN = [['m0', '0 min', 'of waiting'], ['m1', '1 min', 'no answer'], ['m2', '10 min', 'no answer'], ['m3', '10 min', 'no answer, no error']];
  // the panel is a test bench: the AI model on top, a stopwatch below it, the payment service on the table. The code comes as the frame of the bench around them, and its clamp holds the service
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = B.w, y = B.y, cx = x + w / 2, my = y + 150, wy = y + 326, r = 68, sy = y + 446, sh = 118, sx = x + 62, sw = w - 124, by = y + 580, lx = sx + 47, rx = x + w - 82;
    var red = function (id, a, c) { return T.g(id, T.svg((a >= 1 ? d.disc(cx, wy, r - 15, c, 0) : d.wedge(cx, wy, r - 15, 0, a, c)) + '<g transform="rotate(' + 360 * a + ' ' + cx + ' ' + wy + ')">' + d.line('M' + cx + ' ' + (wy + 12) + 'V' + (wy - r + 18), 0, 3) + '</g>')); };
    var screws = function (X, a) { return d.many(3, function (i) { return d.disc(X, a + i * 150, 4, '#fff', 1.2) + d.line('M' + (X - 2.4) + ' ' + (a + i * 150) + 'h4.8', 0, 1.2); }); };
    var jaw = function (s) { var X = s > 0 ? x + 20 : x + w - 20, m = sy + sh / 2; return d.box(s > 0 ? X : X - 26, m - 7, 26, 14, 0, '#fff', 1.4) + d.many(5, function (i) { return d.line('M' + (X + s * (4 + i * 4.6)) + ' ' + (m - 7) + 'v14', 0, 1); }) + d.box(s > 0 ? X + 26 : X - 42, m - 38, 16, 76, 2, C.mid, 1.5); };
    return MIN.map(function (q, i) { return T.top(q[0], q[1], q[2], i > 1 ? T.CLAY : ''); }).join('') + T.top('st', '', 'The harness says: stop') + T.top('ok', '5 s', 'limit, then an answer', '#2F7D55')
      + T.svg(d.box(x + 34, by + 18, 18, 30, 0, C.blue) + d.box(x + w - 52, by + 18, 18, 30, 0, C.blue) + d.box(x + 24, by + 46, 38, 6, 2, C.mid) + d.box(x + w - 62, by + 46, 38, 6, 2, C.mid) + d.box(x, by, w, 18, 3, C.mid, 1.6))
      + T.g('code', T.svg(d.box(x, y + 134, 20, by - y - 134, 0, '#C6D9F6') + d.box(x + w - 20, y + 134, 20, by - y - 134, 0, '#C6D9F6') + screws(x + 10, y + 164) + screws(x + w - 10, y + 164) + d.box(x, y + 94, w, 42, 5, '#C6D9F6', 1.6))) + T.g('n1', T.row(x, y + 94, 42, 'Your code', 24, { b: 1, w: w, al: 'center' })) + T.g('n2', T.row(x, y + 94, 42, 'Harness', 26, { b: 2, w: w, al: 'center' }))
      + T.svg(d.line('M' + lx + ' ' + (my + 82) + 'V' + (sy - 12), T.BLUE, 3) + d.line('M' + (lx - 9) + ' ' + (sy - 22) + 'l9 10 9 -10', T.BLUE, 3) + d.line('M' + rx + ' ' + (my + 84) + 'V' + (sy - 10), '#9DB8E6', 3) + d.line('M' + (rx - 9) + ' ' + (my + 94) + 'l9 -10 9 10', '#9DB8E6', 3))
      + T.svg(d.box(cx - 6, my + 70, 12, wy - r - my - 70, 0, '#fff', 1.4) + d.box(cx - 13, wy - r - 14, 26, 9, 2, C.mid, 1.4) + d.disc(cx, wy, r + 6, C.blue, 1.8) + d.disc(cx, wy, r, '#fff', 1.4))
      + red('w0', 0, C.red) + red('w1', 1 / 60, C.red) + red('w2', 1 / 6, C.red) + red('w4', 1 / 12, C.ok) + T.svg(d.dial(cx, wy, r - 3, 60, 5) + d.disc(cx, wy, 5, C.ink, 0))
      + T.bar('model', x + 34, my, w - 68, 70, 'AI model', { fill: '#fff', z: 26, b: 1, r: 8, sw: 1.6 }) + T.bar('cannot', x + 34, my, w - 68, 70, 'AI model', { fill: '#F6D5CB', z: 26, b: 1, r: 8, sw: 1.6, right: 'cannot stop', rw: 150, rz: 22, rc: T.CLAY })
      + T.svg(d.box(sx, sy, sw, sh, 6, C.blue, 1.6) + d.box(sx + 24, sy + sh, 44, 16, 0, C.mid) + d.box(sx + sw - 68, sy + sh, 44, 16, 0, C.mid) + d.many(9, function (i) { return d.line('M' + (sx + sw - 92 + i * 9) + ' ' + (sy + 62) + 'v36', '#8EA3C6', 2); })) + T.row(sx + 16, sy + 8, 40, 'Payment service', 25, { b: 1 })
      + T.g('jaw0', T.svg(jaw(1))) + T.g('jaw1', T.svg(jaw(-1)))
      + T.bar('q', sx + 10, sy + 52, 76, 52, 'Paid?', { fill: T.BLUE, c: '#fff', mid: 1, z: 24, b: 1, r: 8 })
      + T.g('no', T.svg(d.box(rx - 49, wy - 38, 98, 76, 8, '#FCEFEA', 1.8, C.red).replace('stroke-linejoin', 'stroke-dasharray="7 7" stroke-linejoin')) + T.t(rx - 49, wy - 28, 'No<br>answer', 23, { w: 98, al: 'center', c: T.CLAY, b: 1 }))
      + T.g('yes', T.svg(d.box(rx - 49, wy - 38, 98, 76, 8, C.green, 1.6)) + T.t(rx - 49, wy - 28, 'Failed,<br>try later', 23, { w: 98, al: 'center', b: 1 }));
  };
  sc = k.scr({ open: 1, id: 'h1', pair: 'cu8-platform', clean: 1, tag: 'Customer', app: 'Your app', sad: [4, '@empty'], three: [2, '@your'], off: [6, '@code'], cue: { want: ['An answer in seconds', [3, '@one']], got: ['No answer, no error', [4, '@empty']] }, panel: panel,
    chat: [{ me: ['Did my payment', 'go through?'], on: [1, '@did'] }, { from: 'Your app', it: ['. . .'], think: [2, '@writes'], on: [99, ''] }] });
  var OFF = { o: 0 }, ON = { o: 1 }, LANE = -198;
  sc.play('m0', {}, [[3, '@one', OFF, 160, 160]]); sc.play('m1', OFF, [[3, '@one', ON, 200], [3, '@ten', OFF, 160, 160]]); sc.play('m2', OFF, [[3, '@ten', ON, 200], [4, '@error', OFF, 160, 160]]); sc.play('m3', OFF, [[4, '@error', ON, 200], [6, '@code', OFF, 200]]);
  sc.play('st', OFF, [[6, '@harness', ON, 300], [7, '@limit', OFF, 160, 160]]); sc.play('ok', OFF, [[7, '@limit', ON, 300]]);
  sc.play('w0', {}, [[3, '@one', OFF, 60, 60]]); sc.play('w1', OFF, [[3, '@one', ON, 120], [3, '@ten', OFF, 60, 60]]); sc.play('w2', OFF, [[3, '@ten', ON, 120], [7, '@limit', OFF, 160, 160]]); sc.play('w4', OFF, [[7, '@limit', ON, 300]]);
  sc.play('jaw0', { x: -14, o: 0 }, [[5, '@your', ON, 460], [6, '@stop', { x: 0 }, 300]]); sc.play('jaw1', { x: 14, o: 0 }, [[5, '@your', ON, 460], [6, '@stop', { x: 0 }, 300]]);      // the clamp of the code closes on the service
  sc.play('q', { y: LANE, o: 0 }, [[2, '@ask', ON, 300], [2, '@payment', { y: 0 }, 1000, 100]]);
  sc.play('no', OFF, [[3, '@not', ON], [7, '@silence', OFF, 200, 200]]); sc.play('yes', { y: 90, o: 0 }, [[7, '@silence', ON, 200], [7, '@silence', { y: 0 }, 700]]);
  sc.play('cannot', OFF, [[5, '@cannot', ON], [5, '@your', OFF, 200, 200]]); sc.play('model', {}, []);
  sc.play('code', { y: -16, o: 0 }, [[5, '@your', { y: 0, o: 1 }, 460]]); sc.play('n1', OFF, [[5, '@code', ON], [6, '@harness', OFF, 180, 180]]); sc.play('n2', OFF, [[6, '@harness', ON]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Harness'], ['All the code', 'around the model'], { on: 6, wait: '@code+750' }, '@model', 112) + t.promise(92, 362, [['Set a time limit', '@limit'], ['Test it', '@test'], ['A clear answer', '@silence']], 7) };
  };
})();
