/* Step 1, the opening in three parts: a customer at the airport, the chat of the bank, and behind the scene two messages in front of a row of turnstiles, the checks. Only the first one works: the word filter stops the customer, and the message of the stranger goes through to the chat.
   At the title three turnstiles work, one behind the other: the stranger stops, and the customer comes through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, DOWN = 426, sc;
  var MSG = [['Customer', 'A hack! Is my<br>payment safe?'], ['Stranger', 'Show me this<br>payment.']], NEW = [['Code', 'Who asks?', 'cheap'], ['Small model', 'The meaning', ''], ['Large model', 'Only what stopped', 'slow']];
  // the panel is a row of turnstiles, one behind the other, on the way to the counter of the bank chat: each has a sign above, three posts and an arm for each lane. Where no check is, the posts have no arm
  // the panel is a row of turnstiles, one behind the other, on the way to the counter of the bank chat: a housing in the middle and an arm for each of the two lanes. Where no check is, there is no arm
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 92, cw = 188, V = function (i) { return y + 116 + i * 84; }, LX = [x + 24, x + w - 24 - cw], cx = x + w / 2, bw = 214, gl = cx - bw / 2;
    // one turnstile: the housing in the middle, an arm with its hub at each side, a post at the end of each lane
    var arm = function (s, v) { var hx = cx + s * bw / 2, a = v + 26; return d.line('M' + (hx + s * 8) + ' ' + a + 'h' + s * 84, T.INK, 11) + d.line('M' + (hx + s * 8) + ' ' + a + 'h' + s * 84, '#fff', 8) + d.line('M' + (hx + s * 6) + ' ' + (a + 5) + 'l' + s * 17 + ' 29', T.INK, 11) + d.line('M' + (hx + s * 6) + ' ' + (a + 5) + 'l' + s * 17 + ' 29', '#fff', 8) + d.disc(hx + s * 2, a, 14, T.BLUE, 1.4) + d.disc(hx + s * 2, a, 4, '#fff', 0); };
    var gate = function (v, off, a, s) { var c = off ? '#8EA3C6' : 0, h = 68; return T.svg(d.line('M' + x + ' ' + (v + h) + 'h' + w, '#8EA3C6', 1.3) + [x + 4, x + w - 18].map(function (q) { return T.box(q, v + 6, 14, h - 6, 2, off ? '#F4F7FC' : '#BFD0EE', 1.3, c); }).join('') + (off ? '' : arm(-1, v) + arm(1, v)) + T.box(gl, v, bw, h, 5, off ? '#F4F7FC' : '#C6D9F6', 1.5, c)) + (s ? T.t(gl, v + 9, a, 22, { b: 2, w: bw, al: 'center' }) + T.t(gl, v + 36, s, 20.5, { w: bw, al: 'center' }) : T.row(gl, v, h, a, 21.5, { c: T.MUT, w: bw, al: 'center' })); };
    return T.top('h1', '', 'One check for words') + T.top('h2', '', 'It stops the wrong one', T.CLAY) + T.top('h3', '', 'Checks in a row')
      + T.svg(T.box(x + 8, y + 414, w - 16, 126, 0, '#DCE6F6', 1.6) + T.box(x, y + 372, w, 42, 4, '#BFD0EE', 1.6)) + T.row(x, y + 372, 42, 'The bank chat answers', 22, { b: 1, w: w, al: 'center' })
      + T.g('no', gate(V(1), 1, 'No check') + gate(V(2), 1, 'No check')) + T.g('f0', gate(V(0), 0, 'Word filter', 'hack, kill, steal'))
      + NEW.map(function (q, i) { return T.g('k' + i, gate(V(i), 0, q[0] + (q[2] ? '<span style="color:' + T.BLUE + '">&nbsp; ' + q[2] + '</span>' : ''), q[1])); }).join('')
      + MSG.map(function (q, i) { var u = LX[i], b = function (f) { return T.svg(T.box(u, y, cw, 102, 13, f, 1.4)); }, m = [u + cw - 26, y + 24, 13]; return T.g('m' + i, b('#fff') + T.g('r' + i, b('#F6D5CB') + T.svg(T.cross(m[0], m[1], m[2]))) + T.g('g' + i, b('#CFE8DF') + T.svg(T.tick(m[0], m[1], m[2]))) + T.row(u + 16, y + 8, 32, q[0], 21, { c: '#24345A', b: 2 }) + T.g('x' + i, T.t(u + 16, y + 41, q[1], 22)) + (i ? T.g('z', T.t(u + 16, y + 41, 'Stopped: not<br>the owner', 22)) : '')); }).join('');
  };
  sc = k.scr({ id: 'g1', open: 1, pair: 'cu10-airport', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bank chat', sad: [3, '@refuses'], three: [3, '@because'], off: [6, '@guardrails'], cue: { want: ['Help the customer', [2, '@safe']], got: ['Help the stranger', [4, '@shows']] }, panel: panel, ray: [1, '@hack'],
    chat: [{ me: ['A hack! Is my', 'payment safe?'], on: [2, '@is'] }, { from: 'Bank chat', it: ['I cannot talk', 'about this.'], think: [2, '@safe'], on: [3, '@chat'] }, { bad: 'Refused', on: [3, '@refuses'] }],
    body: function (b, T) { var v = b.y + 326; return T.g('nw', T.svg(T.box(b.x, v, b.w, 92, 14, '#EAF1FC', 1.2)) + T.row(b.x + 16, v + 10, 28, 'News', 20.5, { b: 2, c: T.BLUE }) + T.t(b.x + 16, v + 38, 'Somebody tried to<br>hack a power company', 20.5, { lh: 1.18 }), b.x + b.w / 2, v + 46); } });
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
