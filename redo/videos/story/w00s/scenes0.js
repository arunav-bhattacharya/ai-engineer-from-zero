/* Step 1, the opening in three parts: Zoe at home in the evening, the terminal on her laptop with the real commands and the two errors of step 2, and behind the scene a large wall clock that goes from seven to midnight, over the four parts that her Mac needs. She sees only the next missing part, and two places stay open until midnight. At the title the hands go back to the start, and all four stand there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PART = ['Tools', 'Code folder', 'Model', 'Database'], sc;
  var body = function (b, T) {
    var x = b.x, y = b.y, D = T.dark, sp = '&nbsp;&nbsp;', ln = function (id, v, a, c) { return T.g('t' + id, a.map(function (q, i) { return T.cmd('t' + id + i, x, y + v + i * 32, q, { c: c }); }).join('')); }, RUN = ['$ uv run python \\', '  hello_model.py'];
    return ln('a', 0, RUN) + ln('b', 64, ['zsh: command not found: uv'], D.bad) + ln('c', 112, ['$ brew install uv']) + ln('d', 144, RUN) + ln('e', 208, ['openai.APIConnectionError:', sp + 'Connection error.'], D.bad)
      + T.card2('wh', x, y + 296, b.w, 'The error does not say', 'Which part is missing?', '') + T.card2('th', x, y + 390, b.w, 'After one evening', '0 lines of code', 'bad');
  };
  // a large wall clock: its hands go from seven to midnight, and the time that is gone fills its face. A mark stands on the ring at each hour with an error. Below it the four parts
  var AT = [7, 9], panel = function (B, T) {
    var d = T.d, w = B.w, x = B.x, R = 170, cx = x + w / 2, cy = B.y + 92 + R, gy = B.y + 456, cw = (w - 12) / 2, H = 82, on = function (h, q) { var u = h * Math.PI / 6; return [cx + q * Math.sin(u), cy - q * Math.cos(u)]; };
    var part = function (id, i, c, a, b, col, sign) { var v = gy + Math.floor(i / 2) * (H + 12), u = x + (i % 2) * (cw + 12); return T.g(id, T.svg(d.box(u, v, cw, H, 8, c, 1.4) + T[sign](u + cw - 26, v + 58, 12)) + T.t(u + 16, v + 12, a, 24, { b: 2, c: col }) + T.t(u + 16, v + 43, b, 21, { c: col || T.MUT }), u + cw / 2, v + H / 2); };
    var hand = function (id, len, back, wd, c) { return T.g(id, T.svg(d.shape('M' + (cx - wd / 2) + ' ' + (cy + back) + 'L' + (cx - wd / 2 - 1) + ' ' + (cy - len + 16) + 'L' + cx + ' ' + (cy - len) + 'L' + (cx + wd / 2 + 1) + ' ' + (cy - len + 16) + 'L' + (cx + wd / 2) + ' ' + (cy + back) + 'Z', c, 1.2)), cx, cy); };
    var lost = function (id, a, z, c) { return T.g(id, T.svg(d.wedge(cx, cy, 98, a / 12, z / 12, c)), cx, cy); };
    return T.top('h0', '7 PM', 'the start') + T.top('h1', '9 PM', 'the next try') + T.top('h2', '11 PM', 'how many more?') + T.top('h3', '12', 'midnight', T.CLAY) + T.top('h4', '', 'Four parts first')
      + T.svg(d.disc(cx, cy, R, d.c.mid, 1.8) + d.disc(cx, cy, R - 20, '#fff', 1.4) + d.dial(cx, cy, R - 25, 60, 5) + d.disc(cx, cy, 98, d.c.pale, 0)) + lost('w0', 7, 9, '#C9DAF5') + lost('w1', 9, 11, '#C9DAF5') + lost('w2', 11, 12, '#C9DAF5') + lost('wr', 7, 12, '#F6D5CB')
      + d.many(12, function (q) { var v = on(q + 1, R - 53); return T.row(v[0] - 30, v[1] - 17, 34, q + 1, 27, { b: 1, w: 60, al: 'center' }); })
      + AT.map(function (h, i) { var v = on(h, R - 10); return T.g('er' + i, T.svg(T.cross(v[0], v[1], 14)), v[0], v[1]) + (i < 1 ? T.g('do' + i, T.svg(T.tick(v[0], v[1], 14)), v[0], v[1]) : ''); }).join('')
      + hand('hh', 68, 18, 9, T.BLUE) + hand('mm', 100, 24, 5, T.INK) + T.svg(d.disc(cx, cy, 9, T.INK, 0) + d.disc(cx, cy, 3, '#fff', 0))
      + PART.map(function (q, i) { var v = gy + Math.floor(i / 2) * (H + 12), u = x + (i % 2) * (cw + 12); return T.g('q' + i, T.svg(T.dash(u + 1, v + 1, cw - 2, H - 2, 8)) + T.row(u, v, H, '?', 34, { b: 1, c: T.MUT, w: cw, al: 'center' })) + (i === 0 || i === 2 ? part('b' + i, i, '#F6D5CB', q, 'Missing', T.CLAY, 'cross') + (i < 1 ? part('g' + i, i, '#CFE8DF', q, 'Ready', '', 'tick') : '') : '') + (i > 0 ? part('a' + i, i, '#CFE8DF', q, 'Ready', '', 'tick') : ''); }).join('');
  };
  k.dir = '';      // this window is narrow: the arrow alone
  sc = k.scr({ id: 'e1', open: 1, pair: 'zoe-night', clean: 1, dark: 1, title: 'Terminal', tag: 'Zoe, developer', sad: [3, '@stops'], three: [0], off: [6, '@set'], cue: { want: ['Your first program', [5, '@evening']], got: ['0 lines of code', [5, '@line']] }, ray: [1, '@run'], x: 494, wide: 362, panelWidth: 350, shift: { x: -88 }, big: { x: 0 }, fade: 540, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  var HD = [[[3, '@install']], [[3, '@install'], [4, '@shows']], [[4, '@shows'], [5, '@evening']], [[5, '@evening'], [6, '@set']], [[6, '@set']]];
  HD.forEach(function (q, i) { var a = i ? q[0] : null, z = i ? q[1] : q[0]; sc.play('h' + i, i ? { o: 0 } : {}, (a ? [[a[0], a[1], { o: 1 }, 260, -180]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180]] : [])); });
  [['b', 2, '@stops'], ['c', 3, '@install'], ['d', 3, '@start'], ['e', 3, '@stops']].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('wh', { in: 1 }, [[4, '@error']]); sc.play('th', { in: 1 }, [[5, '@evening']]);
  // the hands go on with the hours, and at the title they go back to the start of the evening
  var T1 = [3, '@install'], T2 = [4, '@shows'], T3 = [5, '@evening'], T0 = [6, '@set'], go = function (q, st, ms, lead) { return [q[0], q[1], st, ms, lead || 0]; };
  sc.play('hh', { x: 0, rz: 210 }, [go(T1, { x: 0, rz: 270 }, 700), go(T2, { x: 0, rz: 330 }, 700), go(T3, { x: 0, rz: 360 }, 700), go(T0, { x: 0, rz: 210 }, 700)]); sc.play('mm', { x: 0, rz: 0 }, [go(T1, { x: 0, rz: 360 }, 700), go(T2, { x: 0, rz: 720 }, 700), go(T3, { x: 0, rz: 1080 }, 700), go(T0, { x: 0, rz: 0 }, 700)]);
  [T1, T2, T3].forEach(function (q, i) { sc.play('w' + i, { o: 0 }, [go(q, { o: 1 }, 260, -520), go(i === 2 ? T3 : T0, { o: 0 }, 60, i === 2 ? -1160 : 0)]); }); sc.play('wr', { o: 0 }, [go(T3, { o: 1 }, 300, -800), go(T0, { o: 0 }, 260)]);
  [[2, '@missing'], [3, '@missing']].forEach(function (q, i) { var fix = [T1][i]; sc.play('er' + i, { s: .4, o: 0 }, [go(q, { s: 1, o: 1 }, 240, -100), go(fix || T0, { o: 0 }, 160)]); if (fix) sc.play('do' + i, { o: 0 }, [go(fix, { o: 1 }, 240, -100), go(T0, { o: 0 }, 200)]); });
  var out = function (i) { return [6, ['', '@code', '@model', '@database'][i], { o: 0 }, 160]; };
  PART.forEach(function (q, i) {
    var bad = [[2, '@missing'], 0, [3, '@missing']][i], good = [[3, '@install']][i];
    sc.play('q' + i, {}, [bad ? [bad[0], bad[1], { o: 0 }, 160] : out(i)]);
    if (bad) { sc.play('b' + i, { o: 0 }, [[bad[0], bad[1], { o: 1 }, 240, -100], good ? [good[0], good[1], { o: 0 }, 160] : out(i)]); if (good) sc.play('g' + i, { o: 0 }, [[good[0], good[1], { o: 1 }, 240, -100]]); }
    if (i > 0) sc.play('a' + i, { o: 0 }, [[6, ['', '@code', '@model', '@database'][i], { o: 1 }, 260, -120]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Set up', 'your Mac'], ['Four parts, before', 'the first program'], { on: 6, wait: '@set+300' }, '@first', 104) + t.promise(92, 462, [['Set up all four', '@set'], ['One command checks them', '@check'], ['Find each fault fast', '@find']], 7) };
  };
})();
