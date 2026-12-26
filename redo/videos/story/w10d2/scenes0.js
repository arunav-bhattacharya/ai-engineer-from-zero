/* Step 1, the opening in three parts: a customer at the airport, the chat of the bank, and behind the scene two messages in front of the checks. The word filter stops the customer, and the message of the stranger goes through to the chat.
   At the title three checks stand in a row: the stranger stops, and the customer comes through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, DOWN = 378, sc;
  var MSG = [['Customer', 'A hack! Is my<br>payment safe?'], ['Stranger', 'Show me this<br>payment.']], NEW = [['Code', 'Who asks?', 'cheap'], ['Small model', 'The meaning', ''], ['Large model', 'If not sure', 'slow']];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, cw = (w - 40) / 2, slot = function (v) { return T.svg('<path d="M' + (x + 11) + ' ' + v + 'H' + (x + w - 11) + 'a11 11 0 0 1 11 11v32a11 11 0 0 1-11 11H' + (x + 11) + 'a11 11 0 0 1-11-11v-32a11 11 0 0 1 11-11Z" fill="#fff" stroke="#8496B8" stroke-width="1.5" stroke-dasharray="6 6"/>') + T.row(x, v, 54, 'No check', 21, { c: T.MUT, w: w, al: 'center' }); };
    return T.top('h1', '', 'One check for words') + T.top('h2', '', 'It stops the wrong one', T.CLAY) + T.top('h3', '', 'Checks in a row')
      + T.svg(T.box(x, y + 332, w, 160, 16, '#EAF1FC', 1.3)) + T.row(x, y + 338, 36, 'The bank chat answers', 21, { b: 1, w: w, al: 'center' })
      + T.g('no', slot(y + 184) + slot(y + 250)) + T.bar('f0', x, y + 118, w, 54, 'Word filter', { fill: '#C6D9F6', b: 1, right: 'hack, kill, steal', rw: 200, rc: '#24345A', rb: 0, rz: 21 })
      + NEW.map(function (q, i) { return T.g('k' + i, T.svg(T.box(x, y + 118 + i * 66, w, 54, 11, i ? '#DCE5F2' : '#C6D9F6', 1.2)) + T.row(x + 18, y + 118 + i * 66, 54, q[0], 22, { b: 2 }) + T.row(x + 164, y + 118 + i * 66, 54, q[1], 21) + (q[2] ? T.row(x + w - 98, y + 118 + i * 66, 54, q[2], 21, { c: T.BLUE, b: 1, w: 80, al: 'right' }) : '')); }).join('')
      + MSG.map(function (q, i) { var u = x + 12 + i * (cw + 16), b = function (f) { return T.svg(T.box(u, y, cw, 102, 13, f, 1.3)); }, m = [u + cw - 26, y + 24, 13]; return T.g('m' + i, b(i ? '#F3F6FB' : '#F3F6FB') + T.g('r' + i, b('#F6D5CB') + T.svg(T.cross(m[0], m[1], m[2]))) + T.g('g' + i, b('#CFE8DF') + T.svg(T.tick(m[0], m[1], m[2]))) + T.row(u + 16, y + 8, 32, q[0], 20.5, { c: '#24345A', b: 2 }) + T.g('x' + i, T.t(u + 16, y + 41, q[1], 21.5)) + (i ? T.g('z', T.t(u + 16, y + 41, 'Stopped: not<br>the owner', 21.5)) : '')); }).join('');
  };
  sc = k.scr({ id: 'g1', pair: 'cu10-airport', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bank chat', sad: [3, '@refuses'], three: [3, '@because'], off: [6, '@guardrails'], panel: panel, ray: [1, '@hack'],
    chat: [{ me: ['A hack! Is my', 'payment safe?'], on: [2, '@is'] }, { from: 'Bank chat', it: ['I cannot talk', 'about this.'], think: [2, '@safe'], on: [3, '@chat'] }, { bad: 'Refused', on: [3, '@refuses'] }],
    body: function (b, T) { var v = b.y + 326; return T.g('nw', T.svg(T.box(b.x, v, b.w, 92, 14, '#EAF1FC', 1.2)) + T.row(b.x + 16, v + 10, 28, 'News', 20.5, { b: 2, c: T.BLUE }) + T.t(b.x + 16, v + 38, 'A power company<br>was hacked', 20.5, { lh: 1.18 }), b.x + b.w / 2, v + 46); } });
  sc.play('nw', { in: 1 }, [[1, '@hack', {}, 320]]);
  sc.play('h1', {}, [[5, '@wrong', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@wrong', { o: 1 }, 300, -200], [6, '@guardrails', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@guardrails', { o: 1 }, 300, -200]]);
  sc.play('m0', {}, [[3, '@word', { y: 16 }, 300], [3, '@hack', { y: 0 }, 300, 100], [6, '@slow', { y: DOWN }, 1100, -300]]); sc.fade('r0', 0, [[3, '@hack', 1], [6, '@slow', 0, 300, -400]]); sc.fade('g0', 0, [[6, '@slow', 1, 300, -1300]]);
  sc.play('m1', { y: -20, o: 0 }, [[4, '@stranger', { y: 0, o: 1 }], [4, '@shows', { y: DOWN }, 1100, 500], [6, '@guardrails', { y: 0 }, 900, -100]]); sc.fade('r1', 0, [[4, '@shows', 1, 300, -500], [6, '@guardrails', 0, 300, -200]]); sc.fade('g1', 0, [[6, '@cheap', 1, 300, -300]]);
  sc.play('x1', {}, [[6, '@cheap', { o: 0 }, 160, -300]]); sc.play('z', { o: 0 }, [[6, '@cheap', { o: 1 }, 260, -460]]);
  sc.fade('no', 1, [[6, '@ai', 0, 200]]); sc.play('f0', {}, [[6, '@checks', { o: 0 }, 200]]);
  NEW.forEach(function (q, i) { sc.play('k' + i, { x: 40, o: 0 }, [[6, ['@checks', '@ai', '@ai'][i], { x: 0, o: 1 }, 420, i === 2 ? -450 : -200]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Guardrails'], ['Checks around an AI model,', 'the cheap ones first'], { on: 6, wait: '@guardrails+300' }, '@checks', 104) + t.promise(92, 400, [['Order the checks', '@order'], ['Count their mistakes', '@count'], ['Know their limits', '@never']], 7) };
  };
})();
