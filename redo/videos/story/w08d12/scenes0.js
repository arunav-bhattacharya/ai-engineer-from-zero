/* Step 1, the opening in three parts: a customer on a station platform, the phone with a chat that stays empty, and behind the scene the AI model and the payment service. The question goes down into the service, and nothing comes back: the minutes in the head go from 0 to 60.
   Then the code stands around the model. It is the harness: it says stop, and a clear answer comes back. */
(function () {
  var k = KIT, S = k.S, t = k.studio, W = 194, sc;
  var MIN = [['m0', '0 min', 'of waiting'], ['m1', '1 min', 'no answer'], ['m2', '10 min', 'no answer'], ['m3', '60 min', 'no answer, no error']];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, X2 = x + w - W, my = y + 50, sy = y + 338, ay = y + 217;
    var way = function (cx, a, b, up, dash) { var e = up ? a : b, d = up ? 11 : -11; return '<path d="M' + cx + ' ' + a + 'V' + b + 'M' + (cx - 10) + ' ' + (e + d) + 'L' + cx + ' ' + e + 'L' + (cx + 10) + ' ' + (e + d) + '" fill="none" stroke="' + T.BLUE + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-opacity=".45"' : '') + '/>'; };
    return MIN.map(function (q, i) { return T.top(q[0], q[1], q[2], i > 1 ? T.CLAY : ''); }).join('') + T.top('st', '', 'The harness says: stop') + T.top('ok', '1 min', 'limit, then an answer', '#2F7D55')
      + T.g('code', T.svg(T.box(x, y, w, 146, 16, '#C6D9F6', 1.4))) + T.g('n1', T.row(x + 22, y + 7, 38, 'Your code', 24, { b: 1 })) + T.g('n2', T.row(x + 22, y + 7, 38, 'Harness', 26, { b: 2 }))
      + T.bar('model', x + 20, my, w - 40, 78, 'AI model', { fill: '#F3F6FB', z: 26, b: 1 }) + T.bar('cannot', x + 20, my, w - 40, 78, 'AI model', { fill: '#F6D5CB', z: 26, b: 1, right: 'cannot stop', rw: 150, rz: 22, rc: T.CLAY })
      + T.svg(way(x + W / 2, y + 158, sy - 12, 0) + way(X2 + W / 2, y + 158, sy - 12, 1, 1))
      + T.svg(T.box(x, sy, w, 158, 16, '#DCE5F2', 1.4)) + T.row(x + 22, sy + 14, 40, 'Payment service', 26, { b: 1 })
      + T.bar('q', x + 16, sy + 76, W - 8, 62, 'Paid?', { fill: T.BLUE, c: '#fff', mid: 1, z: 25, b: 1 })
      + T.g('no', T.svg('<rect x="' + X2 + '" y="' + ay + '" width="' + W + '" height="66" rx="11" fill="#FCEFEA" stroke="#B24A31" stroke-width="1.8" stroke-dasharray="7 7"/>') + T.row(X2, ay, 66, 'No answer', 23, { w: W, al: 'center', c: T.CLAY, b: 1 }))
      + T.bar('yes', X2, ay, W, 66, 'Failed, try later', { fill: '#CFE8DF', mid: 1, z: 22, b: 1 });
  };
  sc = k.scr({ id: 'h1', pair: 'cu8-platform', clean: 1, tag: 'Customer', app: 'Your app', sad: [4, '@empty'], three: [2, '@your'], off: [6, '@code'], panel: panel,
    chat: [{ me: ['Did my payment', 'go through?'], on: [1, '@did'] }, { from: 'Your app', it: ['. . .'], think: [2, '@writes'], on: [99, ''] }] });
  var OFF = { o: 0 }, ON = { o: 1 }, LANE = -218;
  sc.play('m0', {}, [[3, '@one', OFF, 160, 160]]); sc.play('m1', OFF, [[3, '@one', ON, 200], [3, '@ten', OFF, 160, 160]]); sc.play('m2', OFF, [[3, '@ten', ON, 200], [4, '@customer', OFF, 160, 160]]); sc.play('m3', OFF, [[4, '@customer', ON, 200], [6, '@harness', OFF, 160, 160]]);
  sc.play('st', OFF, [[6, '@harness', ON, 300], [7, '@limit', OFF, 160, 160]]); sc.play('ok', OFF, [[7, '@limit', ON, 300]]);
  sc.play('q', { y: LANE, o: 0 }, [[2, '@ask', ON, 300], [2, '@payment', { y: 0 }, 1000, 100]]);
  sc.play('no', OFF, [[3, '@not', ON], [7, '@silence', OFF, 200, 200]]); sc.play('yes', { y: 90, o: 0 }, [[7, '@silence', ON, 200], [7, '@silence', { y: 0 }, 700]]);
  sc.play('cannot', OFF, [[5, '@cannot', ON], [5, '@your', OFF, 200, 200]]); sc.play('model', {}, []);
  sc.play('code', { y: -16, o: 0 }, [[5, '@your', { y: 0, o: 1 }, 460]]); sc.play('n1', OFF, [[5, '@code', ON], [6, '@harness', OFF, 180, 180]]); sc.play('n2', OFF, [[6, '@harness', ON]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Harness'], ['All the code', 'around the model'], { on: 6, wait: '@code+300' }, '@model', 112) + t.promise(92, 362, [['Set a time limit', '@limit'], ['Test it', '@test'], ['A clear answer', '@silence']], 7) };
  };
})();
