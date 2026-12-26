/* Step 1, the opening in three parts: a customer at the post office, the phone with her message in the wrong queue, and behind the scene the test of the prompt: twenty green tiles. The next customer lands in the wrong queue below them.
   At the title the twenty tiles become the first of three sets, and the third set is sealed. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, CW = 74, CH = 58, PX = 84, PY = 68, GX = 0, SY = [168, 336, 504], SH = 156, SETS = [['Repair set', 'Read each failure'], ['Choice set', 'See only the score'], ['Sealed set', 'Open it one time']];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, g0 = GX = B.x + (B.w - (4 * PX + CW)) / 2;
    var tiles = function (X, y, z, tick, from, to) { var s = ''; for (var i = from || 0; i < (to || 20); i++) { var a = X + (i % 5) * PX * z, b = y + Math.floor(i / 5) * PY * z; s += T.box(a, b, CW * z, CH * z, 11 * z, tick ? '#CFE8DF' : '#C6D9F6', 1.2) + (tick ? T.tick(a + CW * z / 2, b + CH * z / 2, 14 * z) : ''); } return s; };
    var mx = x + w - 16 - (4 * PX + CW) * .42, lock = function (X, y) { return '<path d="M' + (X - 17) + ' ' + y + 'v-14a17 17 0 0 1 34 0v14" fill="none" stroke="#fff" stroke-width="7"/>' + T.box(X - 27, y - 2, 54, 42, 8, '#fff', 0); };
    return T.top('hh', '', 'The test of the prompt') + T.top('h0', '20', 'of 20 tests passed') + T.top('h1', '', 'It learned the test', T.CLAY) + T.top('h2', '', 'Three sets of messages')
      // the three sets, first not there
      + SETS.map(function (q, i) { var sealed = i === 2; return T.g('s' + i, T.svg(T.box(x, SY[i], w, SH, 14, sealed ? T.BLUE : '#F3F6FB', 1.4) + (i === 1 ? tiles(mx, SY[1] + 20, .42) : '') + (sealed ? lock(mx + (4 * PX + CW) * .21, SY[2] + 72) : '')) + T.t(x + 20, SY[i] + 42, q[0], 28, { b: 2, c: sealed ? '#fff' : '' }) + T.t(x + 20, SY[i] + 84, q[1], 21, { c: sealed ? '#fff' : T.MUT }), x + w / 2, SY[i] + SH / 2); }).join('')
      + T.g('em', T.svg(T.dash(x, 470, w, 190, 14)) + T.g('et', T.row(x + 80, 470, 190, 'The next customer?', 25, { c: T.MUT, w: w - 160, al: 'center' })))
      + T.g('gr', T.svg(tiles(g0, 172, 1)) + [0, 1, 2, 3].map(function (i) { return T.g('t' + i, T.svg(tiles(g0, 172, 1, 1, i * 5, i * 5 + 5))); }).join(''), g0, 172)
      + T.g('nx', T.svg(T.box(x, 470, w, 190, 14, '#F3F6FB', 1.4)) + T.t(x + 20, 482, 'The next customer', 22, { c: T.MUT }) + T.t(x + 20, 514, 'Overcharged for water', 29, { b: 1 }), x + w / 2, 565)
     
      + T.g('no', T.svg(T.box(x + 14, 576, w - 28, 68, 11, '#F6D5CB', 1.2) + T.cross(x + w - 48, 610, 15)) + T.row(x + 32, 576, 68, 'Wrong queue: Other', 25, { b: 1, c: T.CLAY }));
  };
  sc = k.scr({ id: 'e1', pair: 'cu11-post', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@other'], three: [3, '@zoe'], off: [5, '@need'], panel: panel,
    chat: [{ me: ['I think I was', 'overcharged', 'for water.'], on: [1, '@think'] }, { from: 'AI model', it: ['Your message goes', 'to the queue', '“Other”.'], think: [1, '@work'], on: [2, '@puts'] }, { bad: 'Wrong queue', on: [2, '@other'] }] });
  var z = .42, dx = function () { return (52 + 452 - 20 - 16 - (4 * PX + CW) * z) - GX; };
  sc.play('gr', {}, [[5, '@need', { o: 1 }, 10], [5, '@experiment', { x: dx(), y: SY[0] + 20 - 172, s: z }, 800, 500]]);
  sc.play('nx', { in: 1 }, [[4, '@next', {}, 320], [5, '@need', { o: 0 }, 260]]); sc.play('no', { in: 1 }, [[4, '@wrong', {}, 320], [5, '@need', { o: 0 }, 260]]);
  SETS.forEach(function (_, i) { sc.play('s' + i, { in: 1 }, [[5, i < 2 ? '@experiment' : '@sealed', {}, 360, i === 0 ? 100 : i === 1 ? -500 : 0]]); });
  sc.play('hh', {}, [[3, '@all', { o: 0 }, 160, 120]]); [0, 1, 2, 3].forEach(function (i) { sc.fade('t' + i, 0, [[3, '@tested', 1, 260, 100 - i * 420]]); });
  sc.play('em', {}, [[4, '@next', { o: 0 }, 10, -330]]); sc.fade('et', 1, [[4, '@next', 0, 160, 160]]);
  sc.play('h0', { o: 0 }, [[3, '@all', { o: 1 }, 260, -60], [5, '@learned', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@learned', { o: 1 }, 260, -170], [5, '@experiment', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@experiment', { o: 1 }, 300, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Prompt', 'experiments'], ['With a test that the prompt', 'never saw'], { on: 5, wait: '@need+800' }, '@sealed', 104) + t.promise(92, 462, [['Which messages can judge', '@judge'], ['When to stop', '@stop'], ['How to go back', '@back']], 6) };
  };
})();
