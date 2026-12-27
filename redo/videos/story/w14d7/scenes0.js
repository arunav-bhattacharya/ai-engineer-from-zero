/* Step 1, the opening in three parts: Zoe at her desk at night, the window with her calendar and then the mail, and behind the scene a steel box with four shelves, the scores of the company. Each round looks good to Zoe, but the design gets one point of four: no word about cost or failures.
   The mail says no with no reason, and a door with a lock closes the box. At the title the test interview at home gives the same scores, and Zoe can see them. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, N = ['Call', 'Design', 'Code', 'Project'], P = [3, 1, 3, 4], Y = 104, STEP = 124, H = 116, W = ['@call', '@design', '@code', '@project'];
  // the window: the week at home, the day of the interview, the mail
  var body = function (b, T) {
    var RY = b.y + 48, RS = 104, RH = 94, F = b.y + 472;
    var page = function (p, head, day, name) {
      return T.t(b.x, b.y - 2, head, 25, { b: 1 }) + day.map(function (q, i) { var y = RY + i * RS;
        return T.svg(T.dash(b.x + 1, y + 1, b.w - 2, RH - 2, 12)) + T.g(p + 'r' + i, T.bar(p + 'a' + i, b.x, y, b.w, RH, '', { r: 12 }) + T.bar(p + 'g' + i, b.x, y, b.w, RH, '', { r: 12, fill: '#CFE8DF' }) + T.row(b.x + 18, y, RH, q, 21, { c: T.MUT }) + T.g(p + 'n' + i, T.row(b.x + 88, y, RH, name[i], 26, { b: 1 }))
          + T.g(p + 'k' + i, T.t(b.x + 88, y + 14, name[i], 26, { b: 1 }) + T.t(b.x + 88, y + 50, 'Went well', 21, { c: '#1F5B3E', b: 1 }) + T.svg(T.tick(b.x + b.w - 32, y + RH / 2, 14)))); }).join(''); };
    return T.ttl('t0', b, 'Calendar') + T.ttl('t1', b, 'Mail') + T.g('pa', page('a', 'Training at home', ['Mon', 'Tue', 'Wed', 'Thu'], ['Design', 'Code', 'Project', 'Call']) + T.line('af', b.x, F, b.w, 'Job interview', 'Friday', { h: 60, hot: 1, z: 23 }))
      + T.g('pb', page('b', 'Friday: job interview', ['9:00', '10:00', '11:00', '12:00'], N) + T.svg(T.dash(b.x + 1, F + 1, b.w - 2, 58, 11)) + T.line('bf', b.x, F, b.w, 'You think: all good', '', { h: 60, ok: 1, z: 23 }))
      + T.g('pm', T.mail(b, 'From', 'The company', 'Your interview') + T.t(b.x, b.y + 122, 'Dear Zoe,', 23) + T.t(b.x, b.y + 154, 'thank you for your time.', 23) + T.g('no', T.t(b.x, b.y + 200, 'We go on with', 23, { b: 1 }) + T.t(b.x, b.y + 232, 'another person.', 23, { b: 1 }))
        + T.svg('<path d="M' + b.x + ' ' + (b.y + 284) + 'h' + b.w + '" stroke="#C6D1E4" stroke-width="1.4"/>') + T.row(b.x, b.y + 294, 40, 'Your reply', 22, { c: T.MUT }) + T.svg(T.box(b.x, b.y + 338, b.w, 110, 12, '#FFFFFF', 1.4, '#8EA3C6')) + T.g('wy', T.t(b.x + 16, b.y + 350, 'Why?', 24)) + T.g('cu', T.svg('<path d="M' + (b.x + 80) + ' ' + (b.y + 354) + 'v24" stroke="' + T.INK + '" stroke-width="2.4" stroke-linecap="round"/>'))
        + T.svg(T.dash(b.x + 1, F + 1, b.w - 2, 58, 11)) + T.line('nx', b.x, F, b.w, 'Next interview', '3 weeks', { h: 60, hot: 1, z: 23 }));
  };
  // behind the scene: the scores of the company, and the lock
  var panel = function (B, T) {
    var d = T.d, X0 = B.x + 6, W0 = B.w - 12, y0 = B.y + Y - 12, x = X0 + 12, w = W0 - 24, y = B.y + Y, one = function (id, s, c) { return T.top(id, '', s, c); }, HH = 3 * STEP + H, H0 = HH + 24, cx = x + w / 2, ly = y + HH / 2 - 44, lay = function (id, i, c) { return T.g(id, T.svg(T.box(x, y + i * STEP, w, H, 0, c, 1.3))); };
    var dots = function (i, X, v, c) { return [0, 1, 2, 3].map(function (n) { return d.disc(X + n * 30, v, 10.5, n < P[i] ? c : 'none', 2, c); }).join(''); };
    var rivets = d.many(8, function (i) { var v = y0 + 26 + i * (H0 - 52) / 7; return d.disc(X0 + 20, v, 3.2, '#fff', 1.1) + d.disc(X0 + W0 - 20, v, 3.2, '#fff', 1.1); }) + d.many(4, function (i) { var u = X0 + 20 + (i + 1) * (W0 - 40) / 5; return d.disc(u, y0 + 26, 3.2, '#fff', 1.1) + d.disc(u, y0 + H0 - 26, 3.2, '#fff', 1.1); });
    var hinge = function (v) { return T.box(X0 - 7, v, 14, 54, 3, d.c.pale, 1.4) + d.line('M' + (X0 - 7) + ' ' + (v + 18) + 'h14m-14 18h14', 0, 1.1); };
    return one('h1', 'The company’s scores') + one('h3', 'They do not say why', T.CLAY) + one('h4', 'Now you can see it')
      + T.svg(T.box(X0 + 26, y0 + H0, 46, 14, 0, d.c.mid, 1.5) + T.box(X0 + W0 - 72, y0 + H0, 46, 14, 0, d.c.mid, 1.5) + T.box(X0, y0, W0, H0, 6, d.c.mid, 1.8))
      + N.map(function (q, i) { return T.svg(T.box(x, y + i * STEP, w, H, 0, '#fff', 1.3)); }).join('')
      + T.g('sa', N.map(function (q, i) { var v = y + i * STEP; return lay('g' + i, i, '#EAF1FC') + (i === 1 ? lay('b1', i, '#F6D5CB') : '') + T.t(x + 18, v + 15, q, 27, { b: 1 })
          + T.g('d' + i, T.svg(dots(i, x + w - 118, v + 33, i === 1 ? '#B24A31' : T.BLUE)) + (i === 1 ? '' : T.t(x + 18, v + 64, ['Clear and short', '', 'It works', 'A good story'][i], 22, { c: T.MUT }))) + (i === 1 ? T.g('nt', T.t(x + 18, v + 51, 'No word about cost', 22, { c: T.CLAY, b: 1 }) + T.t(x + 18, v + 78, 'or failures', 22, { c: T.CLAY, b: 1 })) : ''); }).join(''))
      + N.map(function (q, i) { var v = y + i * STEP, r = i === 1; return T.g('o' + i, T.svg(T.box(x, v, w, H, 0, r ? T.BLUE : '#CFE8DF', 1.3)) + T.t(x + 18, v + 20, q, 28, { b: 2, c: r ? '#fff' : 0 }) + T.svg(dots(i, x + 29, v + 80, r ? '#FFFFFF' : '#2F7D55')) + (r ? T.g('re', T.row(x + w - 168, v, H, 'Repair this', 24, { b: 1, c: '#fff', w: 150, al: 'right' })) : ''), cx, v + H / 2); }).join('')
      + T.g('lk', T.svg(T.box(X0, y0, W0, H0, 6, d.c.blue, 1.8) + T.box(X0 + 38, y0 + 44, W0 - 76, H0 - 88, 3, d.c.pale, 1.4) + rivets + hinge(y0 + 70) + hinge(y0 + H0 - 124) + d.line('M' + (cx - 33) + ' ' + ly + 'v-32a33 33 0 0 1 66 0v32', T.INK, 11) + T.box(cx - 60, ly, 120, 92, 8, T.INK, 0) + d.disc(cx, ly + 40, 10, d.c.blue, 0) + d.line('M' + cx + ' ' + (ly + 44) + 'v22', d.c.blue, 7)) + T.t(x, ly + 116, 'Zoe cannot see', 26, { b: 1, w: w, al: 'center' }) + T.t(x, ly + 150, 'the scores', 26, { b: 1, w: w, al: 'center' }), cx, y + HH / 2);
  };
  sc = k.scr({ id: 'g1', open: 1, pair: 'zoe-night', clean: 1, title: ' ', tag: 'Zoe, developer', sad: [4, '@no'], three: [0], off: [6, '@this'], cue: { want: ['Yes, or a reason', [4, '@mail']], got: ['No, and no reason', [4, '@no']] }, x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, ray: [0, ''], body: body, panel: panel });
  // the pages of the window
  sc.play('t0', {}, [[4, '@mail', { o: 0 }, 160]]); sc.play('t1', { o: 0 }, [[4, '@mail', { o: 1 }, 220, -140]]); sc.play('pa', {}, [[2, '@today', { o: 0 }, 200]]); sc.play('pb', { o: 0 }, [[2, '@today', { o: 1 }, 260, -180], [4, '@mail', { o: 0 }, 160]]); sc.play('pm', { o: 0 }, [[4, '@mail', { o: 1 }, 260, -140]]);
  var ok = function (p, i, j, word, lead) { sc.fade(p + 'g' + i, 0, [[j, word, 1, 240, lead]]); sc.play(p + 'k' + i, { o: 0 }, [[j, word, { o: 1 }, 220, lead - 100]]); sc.play(p + 'n' + i, {}, [[j, word, { o: 0 }, 100, lead]]); };
  N.forEach(function (_, i) { ok('a', i, 1, '@each', -i * 300); ok('b', i, 3, '@day', -i * 420); sc.play('br' + i, { in: 1 }, [[2, W[i]]]); });
  sc.play('af', { in: 1 }, [[1, '@interview']]); sc.play('bf', { in: 1 }, [[3, '@think']]); sc.play('no', { in: 1 }, [[4, '@no']]); sc.play('nx', { in: 1 }, [[5, '@next']]);
  sc.play('wy', { o: 0 }, [[4, '@why', { o: 1 }, 120]]); sc.play('cu', { x: -64 }, [[4, '@why', { x: 0 }, 10]].concat([0, 1, 2, 3, 4, 5].map(function (n) { return [5, '@you', { o: n % 2 }, 10, -n * 460]; })));
  // the scores come while the rounds go on; the design gets one point
  N.forEach(function (_, i) { sc.fade('g' + i, 0, [[2, W[i], 1, 260, -300]]); sc.play('d' + i, { o: 0 }, [[2, W[i], { o: 1 }, 260, -360]]); sc.play('o' + i, { in: 1 }, [[6, '@test', {}, 340, -160 - i * 280]]); });
  sc.fade('b1', 0, [[3, '@fast', 1, 260]]); sc.play('nt', { in: 1 }, [[3, '@fast', {}, 300]]); sc.play('re', { o: 0 }, [[6, '@find', { o: 1 }, 300]]);
  sc.play('lk', { y: -30, o: 0 }, [[4, '@does', { y: 0, o: 1 }, 380, 60], [6, '@test', { y: -30, o: 0 }, 300]]); sc.play('sa', {}, [[4, '@does', { o: 0 }, 180, 260]]);
  sc.play('h1', {}, [[4, '@does', { o: 0 }, 160], [6, '@this', { o: 1 }, 240, -180], [6, '@test', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[4, '@does', { o: 1 }, 240, -180], [6, '@this', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@test', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Final', 'mock'], ['A test interview', 'at home'], { on: 6, wait: '@this+600' }, '@test', 104) + t.promise(92, 462, [['Run all the rounds', '@home'], ['Find what to repair', '@find']], 6) };
  };
})();
