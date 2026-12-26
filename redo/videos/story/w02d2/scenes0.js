/* Step 1, the opening in three parts: Emma at her desk, the terminal with the test of the menu app (test_menu.py, as in step 3), and behind the scene the wheel of the model: a wheel of chance with pegs and a pointer, on a stand with a foot. The results hang on the stand. Yesterday it stopped at "Start", today it stops at "Fresh": the same question, another line, and the test fails.
   At the title the wheel turns again. Then a slider comes, the temperature: at "High" the unlikely words get larger pieces.
   The pieces are the measured chances of qwen3.5:4b: 37, 20, 14 and 7 percent, and 22 for all other words. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, INK = '#24345A', R = 151, NO = { o: 0 }, sc;
  var WORD = ['Start', 'Fresh', 'Today', 'Warm', 'Others'], COL = [['#2E5FB4', '#fff', 30], ['#C6D9F6', '#17233F', 27], ['#DCE5F2', '#17233F', 22], ['#FFFFFF', '#17233F', 20.5], ['#F3F6FB', '#17233F', 24]], DAY = [37, 20, 14, 7, 22], HIGH = [19, 17, 16, 15, 33], MID = [];
  DAY.reduce(function (g, p) { MID.push((g + p / 2) * 3.6); return g + p; }, 0);
  var pt = function (g, r) { g = (g - 90) * Math.PI / 180; return (r * Math.cos(g)).toFixed(1) + ',' + (r * Math.sin(g)).toFixed(1); };
  var pie = function (a, b, c) { return '<path d="M0,0 L' + pt(a, R) + ' A' + R + ',' + R + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + pt(b, R) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"/>'; };
  // the words go round with the wheel, but they stay upright: each one turns back against it (class "up", see turn). They have the class "sign": they are a part of the picture
  var say = function (g, s, z, c, y, b, dy) { var q = pt(g, R - y).split(','); return '<g transform="translate(' + q[0] + ' ' + q[1] + ')"><g class="up"><text class="sign" text-anchor="middle" y="' + (z * .35 + (dy || 0)).toFixed(1) + '" style="font-family:inherit;font-size:calc(var(--hk)*' + z + 'px);font-weight:var(--h' + (b || 0) + ');fill:' + c + '">' + s + '</text></g></g>'; };
  // one face of the wheel: its pieces p (they make 100). The middle of "Fresh" is at the same place in each face, so a change of the face never moves the pointer to another word
  var face = function (T, id, p, pct) { var g = MID[1] - (p[0] + p[1] / 2) * 3.6, a = '', b = '', n = ''; p.forEach(function (v, i) { var h = g + v * 3.6, m = (g + h) / 2; a += pie(g, h, COL[i][0]); b += say(m, WORD[i], COL[i][2], COL[i][1], i === 3 ? 34 : i === 2 ? 46 : 54, 1, pct && i < 3 ? -11 : 0); if (pct && i < 3) n += say(m, v + '%', 21, COL[i][1], i === 2 ? 46 : 54, 0, 14); if (pct && i === 1) a += '<g id="' + T.id(id + 'c') + '">' + pie(g, h, '#F6D5CB') + '</g>'; g = h; }); return '<g id="' + T.id(id) + '">' + a + b + '<g id="' + T.id(id + 'n') + '">' + n + '</g></g>'; };
  var KX = 128, panel = function (B, T) {
    var d = T.d, x = B.x + 12, w = B.w - 24, cx = B.x + B.w / 2, cy = B.y + 106 + R + 17, V = B.y + 456, foot = B.y + 632, pegs = d.many(40, function (i) { var a = i * Math.PI / 20; return d.disc((R + 8) * Math.sin(a), (R + 8) * Math.cos(a), 3.2, '#fff', 1.1); });
    return T.top('h1', '', 'The next word') + T.top('h2', '', 'Chance decides') + T.top('h3', '', 'The temperature')
      + T.svg(T.box(cx - 13, cy, 26, foot - 26 - cy, 0, d.c.blue, 1.5) + d.line('M' + (cx - 5) + ' ' + (cy + R + 20) + 'V' + (foot - 30), '#fff', 3) + d.shape('M' + (cx - 34) + ' ' + (foot - 26) + 'h68l20 14h-108z', d.c.blue, 1.5) + T.box(cx - 128, foot - 13, 256, 13, 3, d.c.mid, 1.5) + d.disc(cx, cy, R + 17, d.c.mid, 1.8))
      + '<div class="a" id="' + T.id('z') + '" style="left:' + (cx - R) + 'px;top:' + (cy - R) + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px"><svg class="a" style="left:0;top:0;overflow:visible" width="' + 2 * R + '" height="' + 2 * R + '" viewBox="' + [-R, -R, 2 * R, 2 * R].join(' ') + '">' + pegs + face(T, 'f', DAY, 1) + face(T, 'g', HIGH) + '</svg></div>'
      + T.svg('<circle cx="' + cx + '" cy="' + cy + '" r="17" fill="' + INK + '"/>' + d.disc(cx, cy, 6, '#fff', 0) + '<path d="M' + (cx - 14) + ' ' + (cy - R - 28) + 'h28L' + cx + ' ' + (cy - R + 11) + 'Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>')
      + T.bar('d1', x, V, w, 58, 'Yesterday', { r: 6, fill: '#F4F7FC', right: 'Start', rz: 25, rb: 2 }) + T.g('d2', T.bar('d2b', x, V + 70, w, 58, '', { r: 6, fill: '#F4F7FC' }) + '<div class="a" id="' + T.id('d2c') + '" style="inset:0">' + T.bar('d2d', x, V + 70, w, 58, '', { r: 6, fill: '#F6D5CB' }) + T.row(x + w - 138, V + 70, 58, 'Fresh', 25, { b: 2, c: T.CLAY, w: 120, al: 'right' }) + '</div>' + T.row(x + 18, V + 70, 58, 'Today', 22))
      + T.g('sl', T.svg(T.box(x, V, w, 128, 6, '#F4F7FC', 1.3) + T.box(cx - KX / 2 - 26, V + 42, KX + 52, 12, 6, '#C6D9F6', 1.1)) + T.row(x + 18, V + 72, 44, 'Low', 25, { b: 1 }) + T.row(x + w - 118, V + 72, 44, 'High', 25, { b: 1, w: 100, al: 'right' })) + T.g('kn', T.svg('<circle cx="' + (cx - KX / 2) + '" cy="' + (V + 48) + '" r="19" fill="' + T.BLUE + '" stroke="#fff" stroke-width="3"/>'));
  };
  // the terminal: the same test yesterday and today. A row is 32 high
  var body = function (b, T) {
    var x = b.x, y = b.y, D = T.dark, ln = function (id, v, a, c) { return T.g('t' + id, a.map(function (q, i) { return T.cmd('t' + id + i, x, y + v + i * 32, q, { c: c, z: 21 }); }).join('')); }, RUN = ['$ pytest test_menu.py'];
    return ln('a', 0, ['# yesterday'], D.dim) + ln('b', 32, RUN) + ln('c', 64, ['Start your day with', 'our fresh tomato soup.'], '#fff') + ln('d', 128, ['1 passed'], D.ok)
      + ln('e', 184, ['# today'], D.dim) + ln('f', 216, RUN) + ln('g', 248, ['Fresh roasted tomato', 'soup ...'], '#fff') + ln('h', 336, ['$ git diff']) + ln('i', 368, ['no changes'], D.dim) + T.card2('tj', x, y + 426, b.w, 'assert line == SAVED', '1 test failed', 'bad');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'emma-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Emma, developer', sad: [3, '@red'], three: [0], off: [5, '@next'], cue: { want: ['The same line again', [2, '@same']], got: ['A different line', [2, '@different']] }, ray: [1, '@your'], x: 408, wide: 322, panelWidth: 340, shift: { x: 86 }, panel: panel, body: body });
  [['b', 1, '@asks'], ['c', 1, '@like', -100], ['d', 1, '@answer'], ['e', 2, '@next'], ['f', 2, '@asks'], ['g', 2, '@different'], ['h', 3, '@changed'], ['i', 3, '@nothing', -100], ['j', 3, '@red']].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2], {}, 320, q[3] || 0]]); });
  sc.play('h1', {}, [[4, '@spins', NO, 200, 100]]); sc.play('h2', NO, [[4, '@spins', { o: 1 }, 300, -150], [6, '@temperature', NO, 200, 200]]); sc.play('h3', NO, [[6, '@temperature', { o: 1 }, 300]]);
  sc.play('d1', { in: 1 }, [[1, '@like', {}, 320, -100], [6, '@setting', NO, 240]]); sc.play('d2', { in: 1 }, [[2, '@next', {}, 320], [6, '@setting', NO, 240]]); sc.fade('d2c', 0, [[2, '@different', 1, 320, -250]]);
  sc.play('sl', { in: 1 }, [[6, '@temperature', {}, 320, 250]]); sc.play('kn', NO, [[6, '@temperature', { o: 1 }, 300], [6, '@unlikely', { x: KX }, 700, 300]]);
  sc.fade('fc', 0, [[2, '@different', 1, 320, -250], [4, '@this', 0, 300]]); sc.fade('fn', 0, [[4, '@likely', 1, 320], [6, '@one', 0, 240]]); sc.fade('f', 1, [[6, '@unlikely', 0, 60, -480]]); sc.fade('g', 0, [[6, '@unlikely', 1, 180, -300]]);
  // it stops 20 degrees inside the piece "Start": there the word of the thin piece has its place too. The turns of the wheel in degrees: [sentence, from, to, start, end]
  var G0 = 24, G1 = 1080 - 20, G2 = 1800 - MID[1], G4 = 2520 - 20, G5 = 3240 - MID[1], TURN = [0, [G0, G1, '@asks', '@like', 0], [G1, G2, '@asks', '@different', 0], 0, [G2, G4, '@spins', '', 1900], [G4, G5, '@chance', '', 2000], 0, [G5, G5 + 360, '@wheel', '', 2000]];
  var turn = function (j, mv) {
    var e = document.getElementById('c1hz'), q = TURN[j], now = G0, i, up; for (i = 1; i <= j; i++) if (TURN[i]) now = TURN[i][1]; up = e.querySelectorAll('.up'); e.style.transform = 'rotate(' + now + 'deg)'; up.forEach(function (w) { w.style.transform = 'rotate(' + -now + 'deg)'; });
    if (mv && q) { var a = L(j, q[2], j === 5 ? 1000 : 150), ms = q[4] || L(j, q[3], 100) - a; var spin = function (w, d) { w.animate([{ transform: 'rotate(' + d * q[0] + 'deg)' }, { transform: 'rotate(' + d * q[1] + 'deg)' }], { duration: ms * k.RATE, delay: a * k.RATE, fill: 'backwards', easing: 'cubic-bezier(.3,.25,.15,1)' }); }; spin(e, 1); up.forEach(function (w) { spin(w, -1); }); }
  };
  S[1] = function () {
    var go = sc.all(7); Object.keys(go).forEach(function (j) { var f = go[j]; go[j] = function (mv) { f(mv); turn(+j, mv); }; });
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['Next-token', 'prediction'], ['A model picks one word after the other,', 'and chance decides'], { on: 5, wait: '@next+500' }, '@picks', 104) + t.promise(92, 452, [['How the wheel works', '@wheel'], ['What the temperature does', '@temperature'], ['How to test such an app', '@test']], 7) };
  };
})();
