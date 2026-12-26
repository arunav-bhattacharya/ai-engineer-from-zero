/* Step 1, the opening in three parts: Alice, the window with the new button, her plan and the bill, and behind the scene the text of one ticket and of one reply. She counts four words. The model cuts them into eight pieces, and each piece costs money.
   The cuts are real, from o200k_base: Aut|op|ay| charge|back, and Over|payment| refunded. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // one token: a round solid piece. Also for the other steps: k.tok3(id, 'blue' | 'clay' | 'mint', RX, RY, height)
  var TC = { clay: ['#E39A86', '#CF6D57', '#A14B3A', '#EDB3A3'], blue: ['#8DB6F4', '#5B91E6', '#3767B8', '#B4CFF8'], mint: ['#A9DEC3', '#7CC29A', '#4F9E73', '#CDEBDB'] };
  k.tok3 = function (id, kind, RX, RY, H) {
    var c = TC[kind], g = id + 'g', e = H - 1.5;
    return '<div class="a" id="' + id + '" style="left:0;top:0"><svg class="a" style="left:' + (-RX - 4) + 'px;top:' + (-RY - 4) + 'px;overflow:visible" width="' + (2 * RX + 8) + '" height="' + (2 * RY + H + 12) + '"><defs><linearGradient id="' + g + '"><stop offset="0" stop-color="' + c[1] + '"/><stop offset=".28" stop-color="' + c[0] + '"/><stop offset=".7" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient><linearGradient id="' + g + 't" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[3] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs><g transform="translate(' + (RX + 4) + ' ' + (RY + 4) + ')"><path d="M' + -RX + ',0 V' + e + ' A' + RX + ',' + RY + ' 0 0 0 ' + RX + ',' + e + ' V0 Z" fill="url(#' + g + ')"/><ellipse rx="' + RX + '" ry="' + RY + '" fill="url(#' + g + 't)" stroke="rgba(255,255,255,.62)" stroke-width="1.6"/><ellipse rx="' + RX * .72 + '" ry="' + RY * .68 + '" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2"/></g></svg></div>';
  };
  /* the parts of the machine, in its own space: DV the display, SV the two slots, PC the pieces [u, width, text] */
  // the words in their rows, and the pieces of each word with their widths
  var ROWS = [['Autopay', [['Aut', 93], ['op', 92], ['ay', 93]]], ['chargeback', [['charge', 168], ['back', 118]]], ['Overpayment', [['Over', 114], ['payment', 172]]], ['refunded', [['refunded', 294]]]], RY = [32, 122, 282, 372], RH = 82, COST = ['$0', '$200', '$300', '$400', '$479'];
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.svg(T.box(x, y, w, 100, 13, '#F3F6FB', 1.2)) + T.t(x + 16, y + 14, 'Support ticket', 20.5, { c: T.MUT }) + T.t(x + 16, y + 48, 'Autopay chargeback', 23, { b: 1 })
      + T.svg(T.box(x, y + 114, w, 60, 13, '#FFFFFF', 1.2, '#AEBBD2')) + T.bar('btn', x, y + 114, w, 60, 'Summarize', { fill: T.BLUE, c: '#fff', b: 1, z: 25, mid: 1, sw: 0 })
      + T.t(x, y + 198, 'For 1 million clicks', 21, { c: T.MUT })
      + T.svg(T.box(x, y + 232, w, 92, 13, '#F3F6FB', 1.2)) + T.row(x + 16, y + 232, 92, 'Plan', 23) + T.g('plan', T.row(x + 76, y + 232, 92, '$100', 42, { b: 1, w: w - 94, al: 'right' }))
      + T.svg(T.box(x, y + 338, w, 122, 13, '#F3F6FB', 1.2)) + T.g('red', T.svg(T.box(x, y + 338, w, 122, 13, '#F6D5CB', 1.2))) + T.g('c0', T.row(x + 16, y + 338, 122, 'Cost', 23)) + T.g('c1', T.row(x + 16, y + 338, 122, 'Bill', 23, { b: 1 }))
      + COST.map(function (q, i) { return T.g('v' + i, T.row(x + 76, y + 338, 122, q, 56, { b: 2, w: w - 94, al: 'right', c: i === 4 ? T.CLAY : 0 }), x + w - 60, y + 400); }).join('')
      + T.g('not', T.svg(T.cross(x + 14, y + 492, 13)) + T.row(x + 38, y + 478, 28, 'Not $100', 23, { b: 2, c: T.CLAY }));
  };
  var panel = function (B, T) {
    var x = B.x + 28, y = B.y + 124, w = B.w - 56;
    return T.top('h1', '', 'The AI model') + T.top('h2', '4', 'words') + T.top('h3', '8', 'pieces') + T.top('h4', '8', 'tokens')
      + T.row(x, y - 2, 30, 'Goes in', 22, { c: T.MUT }) + T.row(x, y + 248, 30, 'Comes out', 22, { c: T.MUT }) + T.svg(RY.map(function (v) { return T.box(x, y + v, w, RH, 11, '#FFFFFF', 1.2, '#C3CFE3'); }).join(''))
      + ROWS.map(function (r, i) {
        var u = x; return T.g('r' + i, T.bar('w' + i, x, y + RY[i], w, RH, r[0], { z: 30, mid: 1 }) + r[1].map(function (q, j) { var s = T.bar('p' + i + j, u, y + RY[i], q[1], RH, q[0], { fill: '#C6D9F6', z: 30, mid: 1 }); u += q[1] + 8; return s; }).join(''));
      }).join('');
  };
  sc = k.scr({ id: 'a1', pair: 'alice-office', clean: 1, title: 'Ticket app', tag: 'Alice, developer', sad: [4, '@four'], three: [0], off: [7, '@tokens'], ray: [1, '@button'], x: 424, wide: 304, panelWidth: 350, shift: { x: 100 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  // the window
  sc.play('btn', { in: 1 }, [[1, '@button', {}, 300, 100], [1, '@click', { s: .94 }, 120], [1, '@click', { s: 1 }, 200, -130], [3, '@clicks', { s: .94 }, 120], [3, '@clicks', { s: 1 }, 200, -130], [3, '@two', { s: .94 }, 120, 300], [3, '@two', { s: 1 }, 200, 170], [3, '@three', { s: .94 }, 120, 300], [3, '@three', { s: 1 }, 200, 170], [3, '@four', { s: .94 }, 120, 300], [3, '@four', { s: 1 }, 200, 170]]);
  sc.play('plan', { in: 1 }, [[2, '@one#2', {}, 300, 200]]);
  var AT = [[3, '@two'], [3, '@three'], [3, '@four'], [4, '@four']];
  COST.forEach(function (q, i) { sc.play('v' + i, i ? { o: 0, y: 16 } : {}, (i ? [[AT[i - 1][0], AT[i - 1][1], { o: 1, y: 0 }, 220, -40]] : []).concat(i < 4 ? [[AT[i][0], AT[i][1], { o: 0, y: -16 }, 140, 100]] : [])); });
  sc.play('red', { o: 0 }, [[4, '@four', { o: 1 }, 300]]); sc.play('c0', {}, [[4, '@bill', { o: 0 }, 160]]); sc.play('c1', { o: 0 }, [[4, '@bill', { o: 1 }, 200, -160]]); sc.play('not', { in: 1 }, [[4, '@not', {}, 300]]);
  // the panel: the words come with the click, then each one is cut
  sc.play('h1', {}, [[2, '@words', { o: 0 }, 200, 200]]); sc.play('h2', { o: 0 }, [[2, '@words', { o: 1 }, 300], [5, '@small', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@small', { o: 1 }, 300, -200], [7, '@tokens', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[7, '@tokens', { o: 1 }, 300, -200]]);
  ROWS.forEach(function (r, i) {
    var a = -i * 200, one = r[1].length === 1;
    sc.play('r' + i, { x: 30, o: 0 }, [[1, '@sends', { x: 0, o: 1 }, 420, -i * 420]].concat([[2, '@count', { y: -7 }, 160, -i * 130], [2, '@count', { y: 0 }, 220, -i * 130 - 160]], i < 2 ? [[6, '@goes', { y: -7 }, 180, -i * 160], [6, '@goes', { y: 0 }, 260, -i * 160 - 180]] : [[6, '@comes', { y: -7 }, 180, -(i - 2) * 160], [6, '@comes', { y: 0 }, 260, -(i - 2) * 160 - 180]]));
    sc.play('w' + i, {}, [[5, '@cuts', { o: 0 }, 60, a]]);
    r[1].forEach(function (q, j) { var m = j - (r[1].length - 1) / 2; sc.play('p' + i + j, { x: -m * 8, o: 0 }, [[5, '@cuts', { o: 1 }, 60, a + 60], [5, '@cuts', one ? { y: 0 } : { x: 0, y: -4 }, 200, a - 60], [5, '@cuts', { y: 0 }, 260, a - 280]]); });
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Tokens'], ['The units in which a model', 'reads, writes and bills text'], { on: 7, wait: '@tokens+300' }, '@units', 104) + t.promise(92, 400, [['How text becomes tokens', '@becomes'], ['How to count them', '@count'], ['The cost before the bill', '@cost']], 8) };
  };
})();
