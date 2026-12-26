/* Step 1, the opening in three parts: a customer on the stairs of a house, the phone with the help bot, and behind the scene the two sentences of the answer. The test is a cover with one window: it sees only the $30, and it says pass.
   The cover goes away, and the second sentence is red: no help page says it. At the title, the judge compares each sentence with the help page, and it says fail. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, A = 172, B2 = 326, H = 140, R = 492, RH = 164;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, sent = function (y, f) { return T.svg(T.box(x, y, w, H, 14, f, 1.4)); }, hole = function (a, b, c, d) { return 'M' + a + ' ' + b + 'H' + c + 'V' + d + 'H' + a + 'Z'; };
    var res = function (id, f, a, s, m) { return T.g(id, T.svg(T.box(x, R, w, RH, 14, f, 1.4) + m(x + w - 48, R + RH / 2, 25)) + T.t(x + 22, R + 34, a, 23, { c: T.MUT }) + T.t(x + 22, R + 68, s, 36, { b: 2 })); };
    return T.top('h1', '', 'The answer of the bot') + T.top('h2', '', 'What your test sees') + T.top('h3', '', 'What the judge sees')
      + sent(A, '#C6D9F6') + T.g('ag', sent(A, '#CFE8DF')) + T.t(x + 22, A + 30, 'The late fee is $30.', 28, { b: 1 }) + T.g('a1', T.t(x + 22, A + 80, 'On the help page', 23, { c: '#2F7D55', b: 1 }) + T.svg(T.tick(x + w - 40, A + H / 2, 18)))
      + sent(B2, '#C6D9F6') + T.g('br', sent(B2, '#F6D5CB')) + T.g('bt', T.t(x + 22, B2 + 30, 'It doubles after 60 days.', 28, { b: 1 })) + T.g('b1', T.t(x + 22, B2 + 80, 'On no help page: invented', 23, { c: T.CLAY, b: 1 }))
      + T.g('c', T.svg('<path d="' + hole(B.x + 10, A - 10, B.x + B.w - 10, B2 + H + 10) + hole(x + 12, A + 18, x + 300, A + 74) + '" fill="' + T.BLUE + '" fill-rule="evenodd" stroke="' + T.INK + '" stroke-width="1.6"/>') + T.t(x + 22, B2 + 28, 'Your test looks for $30.', 27, { c: '#fff', b: 1 }) + T.t(x + 22, B2 + 72, 'It sees nothing else.', 23, { c: '#fff' }))
      + res('p', '#CFE8DF', 'Your test', 'Pass', T.tick) + res('j', '#F6D5CB', 'LLM judge', 'Fail', T.cross);
  };
  sc = k.scr({ id: 'j1', pair: 'cu4-stairs', clean: 1, tag: 'Customer', app: 'Help bot', sad: [5, '@afraid'], three: [3, '@test'], off: [6, '@llm'], panel: panel,
    chat: [{ me: ['How much is', 'the late fee?'], on: [1, '@asks'] }, { from: 'Help bot', it: ['It is $30. It', 'doubles after', '60 days.'], think: [2, '@bot'], on: [2, '@thirty'] }] });
  sc.play('h1', {}, [[3, '@looks', { o: 0 }, 200, -1200]]); sc.play('h2', { o: 0 }, [[3, '@looks', { o: 1 }, 300, -1400], [6, '@llm', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@llm', { o: 1 }, 300, -200]]);
  sc.play('c', { y: -26, o: 0 }, [[3, '@looks', { y: 0, o: 1 }, 420, -1200], [4, '@page', { y: -26, o: 0 }, 420, 500]]); sc.fade('bt', 1, [[3, '@looks', 0, 160, -1200], [4, '@page', 1, 260, 200]]);
  sc.play('p', { in: 1 }, [[3, '@pass', {}, 320, 100], [5, '@test', { y: -8 }, 200], [5, '@test', { y: 0 }, 260, -200], [6, '@second', { o: 0 }, 200]]);
  sc.fade('br', 0, [[4, '@invented', 1]]); sc.fade('b1', 0, [[4, '@invented', 1, 320, -150]]);
  sc.fade('ag', 0, [[6, '@compares', 1]]); sc.fade('a1', 0, [[6, '@compares', 1, 320, -100]]); sc.play('j', { in: 1 }, [[6, '@source', {}, 320, 0]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['LLM', 'as judge'], ['A second model compares', 'the answer with the source'], { on: 6, wait: '@llm+650' }, '@second+400', 104) + t.promise(92, 462, [['Write one clear rule', '@rule'], ['Test the judge itself', '@judge'], ['Compare two answers', '@compare']], 7) };
  };
})();
