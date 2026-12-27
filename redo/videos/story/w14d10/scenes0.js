/* Step 1, the opening in three parts: a customer in the train, the phone with her payment, and behind the scene two versions of the app as two cash registers side by side: the display has what each one sends, the slip below is the bill. The new version sends one cent less, so the bill stays open
   and a late fee falls on it. At the title both versions send the same. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, SLOT = 466;
  // the panel has the shape of its topic: two cash registers from the front. The slips come out of the slot below the drawer (clipped there)
  var panel = function (B, T) {
    var d = T.d, cw = 216, X = [B.x, B.x + B.w - cw];
    var reg = function (x) { return d.box(x + cw / 2 - 26, 212, 52, 24, 0, d.c.mid, 1.4) + d.box(x + 14, 134, cw - 28, 80, 8, d.c.ink, 1.5) + d.box(x + 21, 141, cw - 42, 66, 3, '#fff', 0) + d.box(x + 8, 232, cw - 16, 174, 8, d.c.blue, 1.7)
      + d.many(15, function (q) { return d.box(x + 24 + q % 5 * 35, 326 + Math.floor(q / 5) * 25, 28, 18, 3, '#fff', 1.2); }) + d.box(x, 404, cw, 48, 4, d.c.mid, 1.7) + d.box(x + cw / 2 - 34, 422, 68, 11, 5, '#fff', 1.4) + d.disc(x + cw - 24, 428, 5.5, '#fff', 1.3) + d.line('M' + (x + cw - 24) + ' 425v6', 0, 1.6) + d.box(x + 4, 452, cw - 8, 22, 3, d.c.blue, 1.6) + d.box(x + 10, SLOT - 4, cw - 20, 7, 3, d.c.ink, 0); };
    var plate = function (id, c, fill, a, n, o) { var x = X[c]; o = o || {}; return T.g(id, T.svg(d.box(x + 22, 244, cw - 44, 70, 4, fill, 1.3)) + T.t(x + 36, 250, a, 21, { c: o.c || T.MUT }) + T.t(x + 36, 275, n, 27, { b: 2, c: o.c })); };
    var show = function (id, c, fill, n, o) { var x = X[c] + 21, w = cw - 42; o = o || {}; return T.g(id, T.svg(d.box(x, 141, w, 66, 3, fill, 0) + (o.mark ? T[o.mark](x + w - 23, 174, 13) : '')) + T.t(x + 13, 145, 'It sends', 20.5, { c: o.c || T.MUT }) + T.t(x + 13, 168, n, 30, { b: 2, c: o.c })); };
    var bill = function (id, c, fill, n, o) { var x = 14, w = cw - 28; o = o || {}; return T.g(id, T.svg(d.slip(x, -20, w, 216, fill) + (o.mark ? T[o.mark](x + w - 28, 35, 13) : '')) + T.t(x + 17, 20, 'The bill', 21, { c: o.c || T.MUT }) + T.t(x + 17, 46, n, o.z || 32, { b: 2, c: o.c, lh: 1.2 }) + (o.in || '')); };
    var clip = function (c, s) { return '<div class="a" style="left:' + X[c] + 'px;top:' + SLOT + 'px;width:' + cw + 'px;height:214px;overflow:hidden">' + s + '</div>'; };
    return T.top('h0', '', 'Your app') + T.top('h1', '', 'All tests are green') + T.top('h2', '', 'One cent is missing', T.CLAY) + T.top('h3', '', 'Both do the same')
      + T.svg(X.map(reg).join('')) + plate('v0', 0, '#fff', 'Old version', 'Python') + plate('v1', 1, T.BLUE, 'New version', 'Kotlin', { c: '#fff' })
      + show('s0', 0, '#E4ECF9', '$19.99') + show('g0', 0, '#CFE8DF', '$19.99', { mark: 'tick' }) + show('s1', 1, '#F6D5CB', '$19.98', { c: T.CLAY, mark: 'cross' }) + show('g1', 1, '#CFE8DF', '$19.99', { mark: 'tick' })
      + clip(0, bill('b0', 0, '#fff', 'Paid') + bill('c0', 0, '#CFE8DF', 'Paid', { mark: 'tick' })) + clip(1, bill('b1', 1, '#F6D5CB', '$0.01 open', { c: T.CLAY, z: 28, in: T.g('fee', T.svg(d.box(26, 96, cw - 52, 78, 5, '#A03E28', 0)) + T.t(40, 101, 'Late fee', 21, { c: '#fff' }) + T.t(40, 127, '+ $30', 31, { c: '#fff', b: 2 }), cw / 2, 135) }) + bill('c1', 1, '#CFE8DF', 'Paid', { mark: 'tick' }));
  };  sc = k.scr({ id: 'h1', pair: 'cu3-train', clean: 1, tag: 'Customer', app: 'Bill app', open: 1, sad: [4, '@late'], three: [2, '@last'], off: [6, '@video'], cue: { want: ['$19.99', [1, '@nineteen']], got: ['$19.98', [3, '@less']] }, panel: panel,
    chat: [{ from: 'Bill app', it: ['The last part of', 'your bill: $19.99.'], on: [0, ''] }, { me: ['Pay it now.'], on: [1, '@pays'] }, { from: 'Bill app', it: ['Your payment', 'is on its way.'], think: [1, '@bill'], on: [1, '@nineteen'] }] });
  sc.play('v0', { in: 1 }, [[2, '@python', {}, 320, 200]]); sc.play('v1', { in: 1 }, [[2, '@kotlin', {}, 320]]);
  sc.play('s0', { in: 1 }, [[3, '@sends', {}, 320, 600], [5, '@old', { o: 0 }, 260]]); sc.play('g0', { o: 0 }, [[5, '@old', { o: 1 }, 260]]);
  sc.play('s1', { in: 1 }, [[3, '@sends', {}, 320], [6, '@test', { o: 0 }, 160]]); sc.play('g1', { o: 0 }, [[6, '@test', { o: 1 }, 260, -170]]);
  sc.play('b0', { y: -216, o: 0 }, [[3, '@bill', { o: 1 }, 20, 140], [3, '@bill', { y: 0 }, 600, 100], [5, '@old', { o: 0 }, 260]]); sc.play('c0', { o: 0 }, [[5, '@old', { o: 1 }, 260]]);
  sc.play('b1', { y: -216, o: 0 }, [[3, '@bill', { o: 1 }, 20, 140], [3, '@bill', { y: 0 }, 600, 100], [6, '@same', { o: 0 }, 160, 200]]); sc.play('c1', { o: 0 }, [[6, '@same', { o: 1 }, 260, 20]]);
  sc.play('fee', { s: .8, o: 0 }, [[4, '@late', { s: 1, o: 1 }, 320, 100], [6, '@test', { o: 0 }, 200]]);
  sc.play('h0', {}, [[2, '@tests', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[2, '@tests', { o: 1 }, 260, -170], [3, '@cent', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@cent', { o: 1 }, 260, -170], [6, '@video', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@test', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['From Python', 'to Kotlin'], ['Two versions,', 'one result'], { on: 6, wait: '@video+800' }, '@app', 92) + t.promise(92, 440, [['Put the app into Kotlin', '@kotlin'], ['Compare both versions', '@test'], ['Find the lost cent', '@same']], 6) };
  };
})();
