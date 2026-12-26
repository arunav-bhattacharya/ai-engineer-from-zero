/* Step 1, the opening in three parts: Nora speaks on the phone in her living room, the phone shows her call with the spoken words in quotes, and behind the scene the clean sentence of the agent comes in. Then one square is the money that she means, eighty dollars and thirty-three cents. The amount of the agent is a hundred such squares.
   At the title the agent reads the amount back, and one square stays. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Q = 32, P = 36, GY = 228, i;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, gx = B.x + (B.w - (9 * P + Q)) / 2, row = function (r) { var s = ''; for (var c = r ? 0 : 1; c < 10; c++) s += T.box(gx + c * P, GY + r * P, Q, Q, 6, '#F6D5CB', 1.2); return T.g('r' + r, T.svg(s)); }, rows = ''; for (i = 0; i < 10; i++) rows += row(i);
    var say = function (id, y, a, n, me) { return T.g(id, T.svg(T.box(x, y, w, 100, 14, me ? '#CFE8DF' : '#DCE5F2', 1.4) + (me ? T.tick(x + w - 36, y + 34, 15) : '')) + T.t(x + 20, y + 14, a, 22, { c: T.MUT }) + T.t(x + 20, y + 46, n, 31, { b: 1 }), x + w / 2, y + 50); };
    var good = function (id, y, a) { return T.g(id, T.svg(T.box(x, y, w, 88, 14, '#CFE8DF', 1.4) + T.tick(x + 40, y + 44, 17)) + T.row(x + 76, y, 88, a, 27, { b: 1, c: '#23614A' })); };
    return T.top('hw', '', 'The text of the agent') + T.top('h0', '', 'Which amount?') + T.top('h1', '100', 'times too much', T.CLAY) + T.top('h2', '', 'It reads the amount back')
      + T.g('cl', T.svg(T.box(x, 172, w, 268, 16, '#DCE5F2', 1.4)) + T.t(x + 26, 196, 'The agent writes', 24, { c: T.MUT }) + T.t(x + 26, 250, '“Pay the bill:', 44, { b: 1 }) + T.t(x + 26, 324, '$8,033.00”', 62, { b: 2 })) + good('c1', 460, 'A clean sentence') + good('c2', 568, 'It looks perfect')
      + T.g('nm', T.svg(T.box(x, 164, w, 54, 12, '#CFE8DF', 1.3)) + T.row(x + 18, 164, 54, 'Nora means', 23) + T.row(x + w - 178, 164, 54, '$80.33', 32, { b: 2, w: 160, al: 'right' }))
      + rows + T.g('one', T.svg(T.box(gx, GY, Q, Q, 6, '#8CC7AE', 1.4)), gx + Q / 2, GY + Q / 2)
      + T.g('lb', T.t(gx + 160, GY + 58, '1 ×', 44, { b: 2 }) + T.t(gx + 160, GY + 116, 'and not 100 ×', 23, { c: T.MUT }))
      + T.g('ag', T.svg(T.box(x, 598, w, 58, 12, '#F6D5CB', 1.3)) + T.row(x + 18, 598, 58, 'The agent writes', 23, { c: T.CLAY }) + T.row(x + w - 178, 598, 58, '$8,033', 32, { b: 2, w: 160, al: 'right', c: T.CLAY }), x + w / 2, 627)
      + say('q1', 438, 'Agent', '“$80.33, is this right?”') + say('q2', 554, 'Nora', '“Yes.”', 1);
  };
  // a phone call: her phone is at her ear, so no words of the agent stand there to read, and no amount
  var body = function (b, T) {
    return T.call(b, 'Voice agent', '00:21') + T.wave(b.x, b.y - 2, b.w, [[1, '@voice', 1000], [1, '@pay', 1100, 1], [2, '@eighty', 1300, 1], [5, '@quick', 1200]])
      + T.says('s1', b.x, b.y + 56, b.w, 'Agent', ['Hello, Nora.']) + T.says('s2', b.x, b.y + 135, b.w, 'Nora', ['I want to pay', 'a bill.'], { me: 1 }) + T.says('s3', b.x, b.y + 241, b.w, 'Nora', ['Eighty', 'thirty-three.'], { me: 1 }) + T.says('s4', b.x, b.y + 347, b.w, 'Agent', ['Do I pay it now?']);
  };
  sc = k.scr({ id: 'k1', pair: 'cu11-phone', clean: 1, tag: 'Nora, customer', field: false, body: body, ray: [1, '@calls'], sad: [4, '@but'], three: [3, '@writes'], off: [6, '@voice'], panel: panel });
  sc.play('s1', { in: 1 }, [[1, '@voice', {}, 300]]); sc.play('s2', { in: 1 }, [[1, '@pay', {}, 300]]); sc.play('s3', { in: 1 }, [[2, '@eighty', {}, 300]]); sc.play('s4', { in: 1 }, [[5, '@quick', {}, 300]]);
  // the clean sentence of the agent, before the amount is wrong
  ['cl', 'c1', 'c2'].forEach(function (q, i) { sc.play(q, i ? { in: 1 } : {}, (i ? [[3, i === 1 ? '@sentence' : '@perfect', {}, 320]] : []).concat([[4, '@but', { o: 0 }, 180]])); });
  sc.play('hw', {}, [[4, '@but', { o: 0 }, 160]]); sc.play('nm', { in: 1 }, [[4, '@but', {}, 320, -200]]); sc.play('ag', { in: 1 }, [[4, '@amount', {}, 320], [5, '@yes', { s: 1.03 }, 180], [5, '@yes', { s: 1 }, 220], [6, '@hears', { o: 0 }, 200]]);
  for (i = 0; i < 10; i++) sc.play('r' + i, { o: 0 }, [[4, '@eight', { o: 1 }, 200, -300 - i * 170], [6, '@hears', { o: 0 }, 200, -(9 - i) * 60]]);
  sc.play('one', { s: .4, o: 0 }, [[4, '@but', { s: 1, o: 1 }, 320, -500], [6, '@speaks', { x: 48, y: 98, s: 4 }, 600, 300]]); sc.play('lb', { in: 1 }, [[6, '@speaks', {}, 320, -500]]);
  sc.play('q1', { in: 1 }, [[6, '@speaks', {}, 340, -300]]); sc.play('q2', { in: 1 }, [[6, '@answer', {}, 340, -200]]);
  sc.play('h0', { o: 0 }, [[4, '@but', { o: 1 }, 260, -170], [5, '@hundred', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@hundred', { o: 1 }, 260, -170], [6, '@voice', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@speaks', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Voice', 'agent'], ['It hears a person', 'and speaks the answer'], { on: 6, wait: '@voice+800' }, '@hears', 116) + t.promise(92, 474, [['How it works', '@works'], ['Why numbers go wrong', '@why'], ['How to stop a wrong payment', '@stop']], 7) };
  };
})();
