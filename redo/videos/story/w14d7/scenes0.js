/* Step 1, the opening in three parts: Zoe at her desk at night, the window with her calendar and then the mail, and behind the scene the scores of the company. Each round looks good to Zoe, but the design gets one point of four: no word about cost or failures.
   The mail says no with no reason, and a lock closes the sheet. At the title the test interview at home gives the same scores, and Zoe can see them. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, N = ['Call', 'Design', 'Code', 'Project'], P = [3, 1, 3, 4], Y = 124, STEP = 124, H = 112, W = ['@call', '@design', '@code', '@project'];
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
    var x = B.x + 16, w = B.w - 32, y = B.y + Y, one = function (id, s, c) { return T.top(id, '', s, c); }, HH = 3 * STEP + H, cx = x + w / 2, ly = y + HH / 2 - 40;
    var dots = function (i, X, v, c) { return [0, 1, 2, 3].map(function (n) { return '<circle cx="' + (X + n * 30) + '" cy="' + v + '" r="10.5" fill="' + (n < P[i] ? c : 'none') + '" stroke="' + c + '" stroke-width="2"/>'; }).join(''); };
    return one('h1', 'The company’s scores') + one('h3', 'They do not say why', T.CLAY) + one('h4', 'Now you can see it')
      + T.g('sa', N.map(function (q, i) { var v = y + i * STEP; return T.bar('a' + i, x, v, w, H, '', { r: 14, fill: '#F3F6FB' }) + T.bar('g' + i, x, v, w, H, '', { r: 14, fill: '#DCE5F2' }) + (i === 1 ? T.bar('b1', x, v, w, H, '', { r: 14, fill: '#F6D5CB' }) : '') + T.t(x + 20, v + 14, q, 27, { b: 1 })
          + T.g('d' + i, T.svg(dots(i, x + w - 122, v + 31, i === 1 ? '#B24A31' : T.BLUE)) + (i === 1 ? '' : T.t(x + 20, v + 62, ['Clear and short', '', 'It works', 'A good story'][i], 22, { c: T.MUT }))) + (i === 1 ? T.g('nt', T.t(x + 20, v + 49, 'No word about cost', 22, { c: T.CLAY, b: 1 }) + T.t(x + 20, v + 76, 'or failures', 22, { c: T.CLAY, b: 1 })) : ''); }).join(''))
      + N.map(function (q, i) { var v = y + i * STEP, r = i === 1; return T.g('o' + i, T.svg(T.box(x, v, w, H, 14, r ? T.BLUE : '#CFE8DF', 1.2)) + T.t(x + 20, v + 18, q, 28, { b: 2, c: r ? '#fff' : 0 }) + T.svg(dots(i, x + 31, v + 77, r ? '#FFFFFF' : '#2F7D55')) + (r ? T.g('re', T.row(x + w - 170, v, H, 'Repair this', 24, { b: 1, c: '#fff', w: 150, al: 'right' })) : ''), cx, v + H / 2); }).join('')
      + T.g('lk', T.svg(T.box(x, y, w, HH, 16, '#DCE5F2', 1.5) + '<path d="M' + (cx - 34) + ' ' + ly + 'v-32a34 34 0 0 1 68 0v32" fill="none" stroke="' + T.INK + '" stroke-width="11"/>' + T.box(cx - 60, ly, 120, 92, 16, T.INK, 0) + '<circle cx="' + cx + '" cy="' + (ly + 40) + '" r="10" fill="#DCE5F2"/><path d="M' + cx + ' ' + (ly + 44) + 'v22" stroke="#DCE5F2" stroke-width="7" stroke-linecap="round"/>') + T.t(x, ly + 116, 'Zoe cannot see', 26, { b: 1, w: w, al: 'center' }) + T.t(x, ly + 150, 'the scores', 26, { b: 1, w: w, al: 'center' }), cx, y + HH / 2);
  };
  sc = k.scr({ id: 'g1', pair: 'zoe-night', clean: 1, title: ' ', tag: 'Zoe, developer', sad: [4, '@no'], three: [0], off: [6, '@this'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, ray: [0, ''], body: body, panel: panel });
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
  sc.play('h1', {}, [[4, '@does', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[4, '@does', { o: 1 }, 240, -180], [6, '@test', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[6, '@test', { o: 1 }, 240, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Final', 'mock'], ['A test interview', 'at home'], { on: 6, wait: '@this+600' }, '@test', 104) + t.promise(92, 462, [['Run all the rounds', '@home'], ['Find what to repair', '@find']], 6) };
  };
})();
