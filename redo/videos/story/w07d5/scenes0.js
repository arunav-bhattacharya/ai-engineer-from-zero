/* Step 1, the opening in three parts: a customer on the stairs of a house, the phone with the help bot, and behind the scene an envelope with a window. The answer of the bot is the letter in it: the test sees only the $30 in the window, and it says pass.
   The letter comes out, and its second sentence is red: no help page says it. At the title, the judge reads the whole letter, compares each sentence with the help page, and says fail. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, IN = 212;
  // the panel has the shape of its topic: an envelope with a window. The letter goes into it (IN = its way down) and comes out again
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, E = B.y + 274, EH = 234, lx = x + 18, lw = w - 36, ly = B.y + 96, r1 = ly + 8, r2 = ly + 92, R = B.y + 526, RH = 104, hole = function (a, b, c, e) { return 'M' + a + ' ' + b + 'H' + c + 'V' + e + 'H' + a + 'Z'; };
    var mark = function (id, y, c) { return T.g(id, T.svg(T.box(lx + 10, y, lw - 20, 76, 3, c, 0))); }, sent = function (y, a) { return T.t(lx + 24, y + 7, a, 27, { b: 1 }); };
    var res = function (id, f, a, s, m) { return T.g(id, T.svg(T.box(x, R, w, RH, 6, f, 1.6) + m(x + w - 46, R + RH / 2, 24)) + T.t(x + 24, R + 14, a, 22, { c: T.MUT }) + T.t(x + 24, R + 43, s, 36, { b: 2 })); };
    var env = T.svg('<path d="' + hole(x, E, x + w, E + EH) + hole(x + 28, E + 40, x + 330, E + 98) + '" fill="' + d.c.mid + '" fill-rule="evenodd"/>' + d.line(hole(x, E, x + w, E + EH), 0, 1.8) + d.line(hole(x + 28, E + 40, x + 330, E + 98), 0, 1.6)
      // the stamp with its small teeth, and the postmark
      + d.box(x + w - 82, E + 22, 60, 74, 0, '#fff', 1.3) + d.many(7, function (q) { return d.disc(x + w - 77 + q * 8.4, E + 22, 2.3, d.c.mid, 0) + d.disc(x + w - 77 + q * 8.4, E + 96, 2.3, d.c.mid, 0); }) + d.box(x + w - 73, E + 32, 42, 54, 0, d.c.deep, 0) + d.disc(x + w - 52, E + 59, 12, '#fff', 0) + d.many(3, function (q) { return d.line('M' + (x + w - 100) + ' ' + (E + 112 + q * 8) + 'h78', '#8EA3C6', 2); }));
    var say = function (id, a, b) { return T.g(id, T.t(x + 28, E + 138, a, 27, { b: 1 }) + T.t(x + 28, E + 178, b, 23)); };
    return T.top('h1', '', 'The answer of the bot') + T.top('h2', '', 'What your test sees') + T.top('h4', '', 'One sentence is invented', T.CLAY) + T.top('h3', '', 'What the judge sees')
      + T.g('eb', T.svg(d.box(x, E, w, EH, 0, d.c.pale, 1.8)))
      + T.g('le', T.svg(d.sheet(lx, ly, lw, 190, '#fff', 0)) + mark('ag', r1, '#CFE8DF') + mark('br', r2, '#F6D5CB') + sent(r1, 'The late fee is $30.') + T.g('bt', sent(r2, 'It doubles after 60 days.'))
        + T.g('a1', T.t(lx + 24, r1 + 43, 'On the help page', 22, { c: '#2F7D55', b: 1 }) + T.svg(T.tick(lx + lw - 36, r1 + 38, 16))) + T.g('b1', T.t(lx + 24, r2 + 43, 'On no help page: invented', 22, { c: T.CLAY, b: 1 }) + T.svg(T.cross(lx + lw - 36, r2 + 38, 16))))
      + T.g('c', env + say('c1', 'Your test looks for $30.', 'It sees nothing else.') + say('c2', 'The judge opens it', 'and reads each sentence.'))
      + res('p', '#CFE8DF', 'Your test', 'Pass', T.tick) + res('j', '#F6D5CB', 'LLM judge', 'Fail', T.cross);
  };
  sc = k.scr({ id: 'j1', open: 1, pair: 'cu4-stairs', clean: 1, tag: 'Customer', app: 'Help bot', sad: [5, '@afraid'], three: [3, '@test'], off: [6, '@llm'], cue: { want: ['$30, and no more', [4, '@no']], got: ['It doubles', [4, '@invented']] }, panel: panel,
    chat: [{ me: ['How much is', 'the late fee?'], on: [1, '@asks'] }, { from: 'Help bot', it: ['It is $30. It', 'doubles after', '60 days.'], think: [2, '@bot'], on: [2, '@thirty'] }] });
  sc.play('h1', {}, [[3, '@looks', { o: 0 }, 200, -1200]]); sc.play('h2', { o: 0 }, [[3, '@looks', { o: 1 }, 300, -1400], [4, '@page', { o: 0 }, 200, 100]]); sc.play('h4', { o: 0 }, [[4, '@invented', { o: 1 }, 300], [6, '@llm', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@llm', { o: 1 }, 300, -200]]);
  ['eb', 'c'].forEach(function (q) { sc.play(q, { y: 40, o: 0 }, [[3, '@looks', { y: 0, o: 1 }, 420, -400]]); });
  sc.play('le', {}, [[3, '@looks', { y: IN }, 700, -900], [4, '@page', { y: 0 }, 700, 500]]); sc.fade('bt', 1, [[3, '@looks', 0, 160, -900], [4, '@page', 1, 160, 240]]); sc.fade('c1', 1, [[6, '@second', 0, 200]]); sc.fade('c2', 0, [[6, '@reads', 1, 320]]);
  sc.play('p', { in: 1 }, [[3, '@pass', {}, 320, 100], [5, '@test', { y: -8 }, 200], [5, '@test', { y: 0 }, 260, -200], [6, '@second', { o: 0 }, 200]]);
  sc.fade('br', 0, [[4, '@invented', 1]]); sc.fade('b1', 0, [[4, '@invented', 1, 320, -150]]);
  sc.fade('ag', 0, [[6, '@compares', 1]]); sc.fade('a1', 0, [[6, '@compares', 1, 320, -100]]); sc.play('j', { in: 1 }, [[6, '@source', {}, 320, 0]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['LLM', 'as judge'], ['A second model compares', 'the answer with the source'], { on: 6, wait: '@llm+650' }, '@second+400', 104) + t.promise(92, 462, [['Write one clear rule', '@rule'], ['Test the judge itself', '@judge'], ['Compare two answers', '@compare']], 7) };
  };
})();
