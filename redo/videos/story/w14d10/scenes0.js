/* Step 1, the opening in three parts: a customer in the train, the phone with her payment, and behind the scene two versions of the app side by side, with what each one sends and the bill below. The new version sends one cent less, so the bill stays open
   and a late fee falls on it. At the title both versions send the same. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, Y = [168, 316, 464], H = [116, 116, 196];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, cw = (w - 16) / 2, X = [x, x + cw + 16];
    var blk = function (id, c, r, fill, a, n, o) { o = o || {}; var h = o.h || H[r]; return T.g(id, T.svg(T.box(X[c], Y[r], cw, h, 14, fill, 1.4) + (o.mark ? T[o.mark](X[c] + cw - 28, Y[r] + 28, 13) : '')) + T.t(X[c] + 18, Y[r] + 14, a, 21, { c: o.ac || o.c || T.MUT }) + T.t(X[c] + 18, Y[r] + 46, n, o.z || 34, { b: 2, c: o.c, lh: 1.2 }) + (o.sub || ''), X[c] + cw / 2, Y[r] + h / 2); };
    var line = function (id, c, r) { return T.g(id, T.svg('<path d="M' + (X[c] + cw / 2) + ' ' + (Y[r] + H[r]) + 'V' + Y[r + 1] + '" stroke="' + T.BLUE + '" stroke-width="5"/>')); };
    return T.top('h0', '', 'Your app') + T.top('h1', '', 'All tests are green') + T.top('h2', '', 'One cent is missing', T.CLAY) + T.top('h3', '', 'Both do the same')
      + T.g('em', T.svg([0, 1].map(function (c) { return T.dash(X[c], Y[1], cw, H[1], 14) + T.dash(X[c], Y[2], cw, H[2], 14); }).join('')))
      + line('l0', 0, 0) + line('l1', 1, 0) + line('m0', 0, 1) + line('m1', 1, 1)
      + blk('v0', 0, 0, '#C6D9F6', 'Old version', 'Python') + blk('v1', 1, 0, T.BLUE, 'New version', 'Kotlin', { c: '#fff' })
      + blk('s0', 0, 1, '#DCE5F2', 'It sends', '$19.99') + blk('g0', 0, 1, '#CFE8DF', 'It sends', '$19.99', { mark: 'tick' }) + blk('s1', 1, 1, '#F6D5CB', 'It sends', '$19.98', { c: T.CLAY, mark: 'cross' }) + blk('g1', 1, 1, '#CFE8DF', 'It sends', '$19.99', { mark: 'tick' })
      + blk('b0', 0, 2, '#DCE5F2', 'The bill', 'Paid') + blk('c0', 0, 2, '#CFE8DF', 'The bill', 'Paid', { mark: 'tick' }) + blk('b1', 1, 2, '#F6D5CB', 'The bill', '$0.01 open', { c: T.CLAY, z: 29 }) + blk('c1', 1, 2, '#CFE8DF', 'The bill', 'Paid', { mark: 'tick' })
      + T.g('fee', T.svg(T.box(X[1] + 12, Y[2] + 104, cw - 24, 80, 11, '#A03E28', 1.2)) + T.t(X[1] + 28, Y[2] + 110, 'Late fee', 21, { c: '#fff' }) + T.t(X[1] + 28, Y[2] + 137, '+ $30', 31, { c: '#fff', b: 2 }), X[1] + cw / 2, Y[2] + 144);
  };
  sc = k.scr({ id: 'h1', pair: 'cu3-train', clean: 1, tag: 'Customer', app: 'Bill app', sad: [4, '@late'], three: [2, '@last'], off: [6, '@video'], panel: panel,
    chat: [{ from: 'Bill app', it: ['The last part of', 'your bill: $19.99.'], on: [0, ''] }, { me: ['Pay it now.'], on: [1, '@pays'] }, { from: 'Bill app', it: ['Your payment', 'is on its way.'], think: [1, '@bill'], on: [1, '@nineteen'] }] });
  sc.play('v0', { in: 1 }, [[2, '@python', {}, 320, 200]]); sc.play('v1', { in: 1 }, [[2, '@kotlin', {}, 320]]);
  sc.play('em', {}, [[4, '@nobody', { o: 0 }, 200]]);
  ['l0', 'l1'].forEach(function (id) { sc.play(id, { o: 0 }, [[3, '@sends', { o: 1 }, 240, id === 'l0' ? 700 : 100]]); }); ['m0', 'm1'].forEach(function (id) { sc.play(id, { o: 0 }, [[3, '@bill', { o: 1 }, 240]]); });
  sc.play('s0', { in: 1 }, [[3, '@sends', {}, 320, 600], [5, '@old', { o: 0 }, 260]]); sc.play('g0', { o: 0 }, [[5, '@old', { o: 1 }, 260]]);
  sc.play('s1', { in: 1 }, [[3, '@sends', {}, 320], [6, '@test', { o: 0 }, 160]]); sc.play('g1', { o: 0 }, [[6, '@test', { o: 1 }, 260, -170]]);
  sc.play('b0', { in: 1 }, [[3, '@bill', {}, 320, -200], [5, '@old', { o: 0 }, 260]]); sc.play('c0', { o: 0 }, [[5, '@old', { o: 1 }, 260]]);
  sc.play('b1', { in: 1 }, [[3, '@bill', {}, 320, -200], [6, '@same', { o: 0 }, 160, 200]]); sc.play('c1', { o: 0 }, [[6, '@same', { o: 1 }, 260, 20]]);
  sc.play('fee', { y: -240, o: 0 }, [[4, '@late', { o: 1 }, 120, 200], [4, '@late', { y: 0 }, 460, 100], [6, '@test', { o: 0 }, 200]]);
  sc.play('h0', {}, [[2, '@tests', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[2, '@tests', { o: 1 }, 260, -170], [3, '@cent', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@cent', { o: 1 }, 260, -170], [6, '@video', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@test', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['From Python', 'to Kotlin'], ['Two versions,', 'one result'], { on: 6, wait: '@video+800' }, '@app', 92) + t.promise(92, 440, [['Put the app into Kotlin', '@kotlin'], ['Compare both versions', '@test'], ['Find the lost cent', '@same']], 6) };
  };
})();
