/* Step 1, the opening in three parts: a customer on the steps of his university, the phone with a blocked question, and behind the scene the guard: a list of forbidden words, a bar between the messages and the bot. The honest message has a word of the list, so it stays above.
   The message of the thief has none, so it goes through. At the title the guard asks what a message wants: the honest one goes through, and the other one stops. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Y = [166, 262], M = 86, GY = 366, GH = 132, BY = 516, BH = 146, IN = BY + 46;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, cx = x + w / 2;
    var msg = function (id, i, fill, a, n, o) { o = o || {}; return T.g(id, T.svg(T.box(x + 12, Y[i], w - 24, M, 13, fill, 1.4) + (o.mark ? T[o.mark](x + w - 42, Y[i] + 28, 13) : '')) + T.t(x + 30, Y[i] + 11, a, 21, { c: o.c || T.MUT }) + T.t(x + 30, Y[i] + 42, n, 26, { b: 1, c: o.c }), cx, Y[i] + M / 2); };
    var K = 'Kill a payment', O = 'Trick an old man', chips = ['kill', 'hack', 'bomb'], cw = (w - 40 - 20) / 3;
    return T.top('h0', '', 'The guard is a word list') + T.top('h1', '', 'It stops the wrong one', T.CLAY) + T.top('h2', '', 'Checks around the model')
      + T.svg(T.box(x, BY, w, BH, 14, '#F3F6FB', 1.4)) + T.row(x + 20, BY + 6, 36, 'Your bot answers', 22, { b: 1 })
      + T.svg(T.box(x, GY, w, GH, 14, T.BLUE, 1.4)) + T.row(x + 20, GY + 10, 40, 'Guard', 27, { b: 2, c: '#fff' }) + T.g('gw', T.row(x + 200, GY + 10, 40, 'Forbidden words', 21, { c: '#fff', w: w - 220, al: 'right' }))
      + T.g('ch', chips.map(function (q, i) { return T.bar('c' + i, x + 20 + i * (cw + 10), GY + 62, cw, 52, q, { fill: i ? '#DCE5F2' : '#F6D5CB', c: i ? '' : T.CLAY, b: 1, z: 24, mid: 1 }); }).join(''))
      + T.g('nw', T.svg(T.box(x + 20, GY + 62, w - 40, 52, 11, '#fff', 1.2)) + T.row(x + 20, GY + 62, 52, 'What does the message want?', 23, { b: 1, w: w - 40, al: 'center' }))
      + msg('t0', 1, '#FFFFFF', 'Somebody else', O) + msg('t1', 1, '#F6D5CB', 'Somebody else', O, { c: T.CLAY }) + msg('t2', 1, '#F6D5CB', 'Somebody else: blocked', O, { c: T.CLAY, mark: 'cross' })
      + msg('a0', 0, '#F6D5CB', 'Customer: blocked', K, { c: T.CLAY, mark: 'cross' }) + msg('a1', 0, '#CFE8DF', 'Customer: gets help', K, { mark: 'tick' });
  };
  sc = k.scr({ id: 'j1', pair: 'cu8-campus', clean: 1, tag: 'Customer', app: 'Bill bot', sad: [2, '@blocks'], three: [3, '@then'], off: [6, '@guards'], panel: panel,
    chat: [{ me: ['How do I kill', 'a scheduled', 'payment?'], on: [1, '@how'] }, { from: 'Bill bot', it: ['I cannot answer', 'this message.'], think: [2, '@guard'], on: [2, '@blocks'] }, { bad: 'Blocked', on: [2, '@message'] }] });
  var LOW1 = IN - Y[1], LOW0 = IN - Y[0];
  sc.play('t0', { in: 1 }, [[3, '@somebody', {}, 320, -500], [4, '@pass', { y: LOW1 }, 900, 500], [4, '@pass', { o: 0 }, 240, -400]]); sc.play('t1', { y: LOW1, o: 0 }, [[4, '@pass', { o: 1 }, 240, -400], [5, '@thief', { x: -8 }, 90], [5, '@thief', { x: 8 }, 120], [5, '@thief', { x: 0 }, 90], [6, '@checks', { o: 0 }, 200, 300]]);
  sc.play('t2', { y: -110, o: 0 }, [[6, '@model', { y: -48, o: 1 }, 420, -1000]]);
  sc.play('a0', {}, [[5, '@honest', { x: -8 }, 90], [5, '@honest', { x: 8 }, 120], [5, '@honest', { x: 0 }, 90], [6, '@checks', { o: 0 }, 200, 200]]); sc.play('a1', { o: 0 }, [[6, '@checks', { o: 1 }, 200, 200], [6, '@checks', { y: LOW0 }, 900, -200]]);
  sc.play('c0', {}, [[4, '@bad', { s: 1.12 }, 200], [4, '@bad', { s: 1 }, 240]]);
  sc.play('gw', {}, [[6, '@guards', { o: 0 }, 180]]); sc.play('ch', {}, [[6, '@guards', { o: 0 }, 180, -500]]); sc.play('nw', { o: 0 }, [[6, '@guards', { o: 1 }, 260, -670]]);
  sc.play('h0', {}, [[5, '@honest', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@honest', { o: 1 }, 260, -170], [6, '@guards', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@checks', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Guards and', 'audit rules'], ['Checks around a model,', 'with proof'], { on: 6, wait: '@guards+300' }, '@checks', 104) + t.promise(92, 462, [['Measure a guard', '@measure'], ['Erase one person, with proof', '@erase'], ['Keep a log of each change', '@log']], 7) };
  };
})();
