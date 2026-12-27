/* Step 1, the opening in three parts: a customer in the park, the phone with the same sentence for each question, and behind the scene a street with three houses, the app. The third one, for policy questions, is a stub: only the front of a house, held by a prop. The finished bot is a real house in the next street, the next folder.
   At the title the stub goes, and the real house moves up into its place. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var panel = function (B, T) {
    var d = T.d, X = [B.x + 2, B.x + 157, B.x + 312], W = 138, g1 = B.y + 324, g2 = B.y + 594, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; };
    var words = function (x, g, L, col, w) { return L.map(function (q, i) { return T.row(x, g - 142 + i * 27, 28, q, 22, { w: w || W, al: 'center', b: 1, c: col }); }).join(''); }, win = function (x, y) { return T.box(x, y, 24, 32, 1, '#fff', 1.3) + d.line('M' + (x + 12) + ' ' + y + 'v32M' + x + ' ' + (y + 16) + 'h24', 0, 1.1) + T.box(x - 3, y + 32, 30, 5, 0, d.c.mid, 1.1); };
    // a real house: chimney, roof, windows with panes, a door, steps
    var house = function (x, g, fill, roof, ok) { var m = x + W / 2; return T.box(x + 96, g - 208, 18, 44, 0, d.c.mid, 1.4) + T.box(x + 92, g - 214, 26, 8, 1, d.c.mid, 1.4) + T.box(x + 9, g - 152, W - 18, 152, 0, fill, 1.6) + d.shape('M' + x + ' ' + (g - 150) + 'L' + m + ' ' + (g - 214) + 'L' + (x + W) + ' ' + (g - 150) + 'Z', roof, 1.6) + (ok ? T.tick(m, g - 172, 14) : d.disc(m, g - 172, 9, '#fff', 1.3)) + win(x + 20, g - 70) + win(x + W - 44, g - 70) + T.box(m - 15, g - 62, 30, 62, 1, d.c.deep, 1.4) + d.disc(m + 9, g - 30, 2, '#fff', 0) + T.box(m - 21, g - 5, 42, 5, 0, d.c.mid, 1.2); };
    // only a front: a flat board with a painted door and painted windows, held by a prop
    var front = function (x, g, fill) { var w = 110, m = x + w / 2; return d.line('M' + (x + w) + ' ' + (g - 118) + 'L' + (x + W - 15) + ' ' + (g - 6), T.INK, 9) + d.line('M' + (x + w) + ' ' + (g - 118) + 'L' + (x + W - 15) + ' ' + (g - 6), d.c.mid, 6) + T.box(x + w, g - 40, 13, 8, 0, d.c.mid, 1.3) + T.box(x + W - 25, g - 8, 22, 8, 1, d.c.mid, 1.4) + d.shape('M' + x + ' ' + g + 'V' + (g - 152) + 'L' + m + ' ' + (g - 210) + 'L' + (x + w) + ' ' + (g - 152) + 'V' + g + 'Z', fill, 1.6) + d.line('M' + (x + 5) + ' ' + (g - 152) + 'H' + (x + w - 5) + 'M' + (m - 14) + ' ' + g + 'v-62h28v62M' + (x + 10) + ' ' + (g - 38) + 'v-32h22v32zM' + (x + w - 32) + ' ' + (g - 38) + 'v-32h22v32z', T.CLAY, 1.3, '4 5'); };
    var street = function (g, h, s) { return T.svg(T.box(B.x, g, B.w, h, 2, d.c.blue, 1.6)) + T.row(B.x + 16, g, h, s, 22, { b: 1 }); };
    return T.top('h1', '', 'A stub: one fixed text') + T.top('h2', '', 'Nobody connected it', T.CLAY) + T.top('h3', '', 'The bot is in the app')
      + street(g1, 38, 'Your app') + street(g2, 38, 'The next folder')
      + [['g1', X[0], 'Account'], ['g2', X[1], 'Other']].map(function (q) { return T.svg(house(q[1], g1, '#F4F7FC', d.c.mid)) + lay(q[0], T.svg(house(q[1], g1, '#CFE8DF', d.c.mid, 1))) + words(q[1], g1, [q[2], 'questions']); }).join('')
      + T.g('st', lay('s0', T.svg(front(X[2] + 4, g1, '#FFFFFF'))) + lay('s1', T.svg(front(X[2] + 4, g1, '#F6D5CB'))) + words(X[2] + 4, g1, ['Policy', 'questions'], 0, 110))
      + T.g('fn', T.t(B.x + 2, g2 - 118, 'Connected with<br>one function', 24, { b: 1, c: T.BLUE, lh: 1.35 }))
      + T.g('bot', lay('b0', T.svg(house(X[2], g2, '#F4F7FC', d.c.deep))) + lay('b1', T.svg(house(X[2], g2, '#CFE8DF', d.c.deep, 1))) + words(X[2], g2, ['RAG', 'bot']))
      + T.g('wd', T.t(B.x + 2, g2 - 128, 'The RAG bot', 28, { b: 2 }) + T.g('d1', T.t(B.x + 2, g2 - 82, 'Finished', 23, { c: '#2F7D55', b: 1 })) + T.g('d2', T.t(B.x + 2, g2 - 82, 'Finds text, then answers', 23, { c: T.MUT })));
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu7-park', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [2, '@no'], three: [3, '@because'], off: [6, '@add'], cue: { want: ['The late fee', [1, '@fee']], got: ['I cannot answer', [2, '@cannot']] }, panel: panel,
    chat: [{ me: ['How much is', 'the late fee?'], on: [1, '@how'] }, { from: 'AI helper', it: ['I cannot answer', 'questions about', 'our rules yet.'], think: [2, '@helper'], on: [2, '@cannot'] }, { me: ['Pay by card?'], on: [3, '@this'] }, { bad: 'Same answer', on: [3, '@each'] }] });
  sc.play('h1', {}, [[4, '@nobody', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@nobody', { o: 1 }, 260, -100], [6, '@rag', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@rag', { o: 1 }, 260, -100]]);
  sc.fade('s0', 1, []); sc.fade('s1', 0, [[3, '@stub', 1, 300]]); sc.fade('b0', 1, []); sc.fade('b1', 0, [[6, '@rag', 1, 300, -900]]);
  sc.play('st', {}, [[6, '@rag', { o: 0 }, 260, 60]]); sc.play('bot', { in: 1 }, [[4, '@bot', {}, 320], [6, '@rag', { y: -270 }, 800, -260]]); sc.play('wd', { in: 1 }, [[4, '@bot', {}, 320], [6, '@rag', { o: 0 }, 220, 60]]);
  sc.play('d1', {}, [[5, '@search', { o: 0 }, 140, 60]]); sc.play('d2', { o: 0 }, [[5, '@search', { o: 1 }, 240, -80]]);
  sc.fade('g1', 0, [[6, '@nothing', 1, 260]]); sc.fade('g2', 0, [[6, '@nothing', 1, 260, -220]]); sc.play('fn', { o: 0 }, [[7, '@function', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Add', 'RAG'], ['Your pages, and a model', 'that answers from them'], { on: 6, wait: '@add+800' }, '@rag+700', 116) + t.promise(92, 484, [['Connect it with one function', '@function'], ['See why an answer is wrong', '@why']], 7) };
  };
})();
