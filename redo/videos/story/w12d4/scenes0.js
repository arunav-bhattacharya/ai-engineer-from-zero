/* Step 1, the opening in three parts: a customer in the park, the phone with the same sentence for each question, and behind the scene two folders. In the app a stub stands in the place for policy questions; the finished bot lies in the next folder.
   At the title the stub goes, and the bot moves up into its place. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, ix = x + 14, iw = w - 28, P = y + 192, Q = y + 372, H = 100;
    var part = function (id, v, s) { return T.svg(T.box(ix, v, iw, 62, 11, '#C6D9F6', 1.2)) + '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(ix, v, iw, 62, 11, '#CFE8DF', 1.2) + T.tick(ix + iw - 30, v + 31, 12)) + '</div>' + T.row(ix + 18, v, 62, s, 24, { b: 1 }); };
    var two = function (v, a, b, col) { return T.t(ix + 18, v + 17, a, 26, { b: 2, c: col }) + T.t(ix + 18, v + 55, b, 22, { c: T.MUT }); }, lay = function (id, v, c) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(ix, v, iw, H, 12, c, 1.4)) + '</div>'; };
    return T.top('h1', '', 'A stub: one fixed text') + T.top('h2', '', 'Nobody connected it', T.CLAY) + T.top('h3', '', 'The bot is in the app')
      + T.svg(T.box(x, y, w, 306, 16, '#E4ECF9', 1.5) + T.box(x, y + 322, w, 164, 16, '#E4ECF9', 1.5)) + T.row(ix + 4, y + 6, 38, 'Your app', 22, { c: T.MUT, b: 1 }) + T.row(ix + 4, y + 328, 38, 'The next folder', 22, { c: T.MUT, b: 1 })
      + part('g1', y + 46, 'Account questions') + part('g2', y + 119, 'Bill questions') + T.svg(T.dash(ix, P, iw, H, 12) + T.dash(ix, Q, iw, H, 12))
      + T.g('st', lay('s0', P, '#FFFFFF') + lay('s1', P, '#F6D5CB') + two(P, 'Policy questions: a stub', 'One answer for all'), ix + iw / 2, P + H / 2)
      + T.g('fn', T.row(ix, Q, H, 'Connected with one function', 23, { b: 1, c: T.BLUE, w: iw, al: 'center' }))
      + T.g('bot', lay('b0', Q, '#C6D9F6') + lay('b1', Q, '#CFE8DF') + T.svg(T.tick(ix + iw - 34, Q + H / 2, 15)) + T.t(ix + 18, Q + 17, 'The RAG bot', 26, { b: 2 }) + T.g('d1', T.t(ix + 18, Q + 55, 'Finished', 22, { c: T.MUT })) + T.g('d2', T.t(ix + 18, Q + 55, 'Finds text, then answers', 22, { c: T.MUT })), ix + iw / 2, Q + H / 2);
  };
  sc = k.scr({ id: 'c1', pair: 'cu7-park', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [2, '@no'], three: [3, '@because'], off: [6, '@add'], panel: panel,
    chat: [{ me: ['How much is', 'the late fee?'], on: [1, '@how'] }, { from: 'AI helper', it: ['I cannot answer', 'questions about', 'our rules yet.'], think: [2, '@helper'], on: [2, '@cannot'] }, { me: ['Pay by card?'], on: [3, '@this'] }, { bad: 'Same answer', on: [3, '@each'] }] });
  sc.play('h1', {}, [[4, '@nobody', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@nobody', { o: 1 }, 260, -100], [6, '@rag', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@rag', { o: 1 }, 260, -100]]);
  sc.fade('s0', 1, []); sc.fade('s1', 0, [[3, '@stub', 1, 300]]); sc.fade('b0', 1, []); sc.fade('b1', 0, [[6, '@rag', 1, 300, -900]]);
  sc.play('st', {}, [[6, '@rag', { o: 0 }, 260, 60]]); sc.play('bot', { in: 1 }, [[4, '@bot', {}, 320], [6, '@rag', { y: -180 }, 800, -260]]);
  sc.play('d1', {}, [[5, '@search', { o: 0 }, 140, 60]]); sc.play('d2', { o: 0 }, [[5, '@search', { o: 1 }, 240, -80]]);
  sc.fade('g1', 0, [[6, '@nothing', 1, 260]]); sc.fade('g2', 0, [[6, '@nothing', 1, 260, -220]]); sc.play('fn', { o: 0 }, [[7, '@function', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Add', 'RAG'], ['Your pages, and a model', 'that answers from them'], { on: 6, wait: '@add+800' }, '@rag+700', 116) + t.promise(92, 484, [['Connect it with one function', '@function'], ['See why an answer is wrong', '@why']], 7) };
  };
})();
