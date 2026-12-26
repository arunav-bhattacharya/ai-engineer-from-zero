/* Step 1, the opening in three parts: Emma at her desk, the terminal with the test of the menu app (test_menu.py, as in step 3), and behind the scene the wheel of the model. Yesterday it stopped at "Start", today it stops at "Fresh": the same question, another line, and the test fails.
   At the title the wheel turns again. Then a slider comes, the temperature: at "High" the unlikely words get larger pieces.
   The pieces are the measured chances of qwen3.5:4b: 37, 20, 14 and 7 percent, and 22 for all other words. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, INK = '#24345A', R = 146, NO = { o: 0 }, sc;
  var WORD = ['Start', 'Fresh', 'Today', 'Warm', 'Others'], COL = [['#2E5FB4', '#fff', 30], ['#C6D9F6', '#17233F', 27], ['#DCE5F2', '#17233F', 24], ['#FFFFFF', '#17233F', 20.5], ['#F3F6FB', '#17233F', 24]], DAY = [37, 20, 14, 7, 22], HIGH = [19, 17, 16, 15, 33], MID = [];
  DAY.reduce(function (g, p) { MID.push((g + p / 2) * 3.6); return g + p; }, 0);
  var pt = function (g, r) { g = (g - 90) * Math.PI / 180; return (r * Math.cos(g)).toFixed(1) + ',' + (r * Math.sin(g)).toFixed(1); };
  var pie = function (a, b, c) { return '<path d="M0,0 L' + pt(a, R) + ' A' + R + ',' + R + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + pt(b, R) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"/>'; };
  // the words turn with the wheel, so they have the class "sign": they are a part of the picture
  var say = function (g, s, z, c, y, b) { return '<g transform="rotate(' + g.toFixed(1) + ')"><text class="sign" text-anchor="middle" y="' + (y - R) + '" style="font-family:inherit;font-size:calc(var(--hk)*' + z + 'px);font-weight:var(--h' + (b || 0) + ');fill:' + c + '">' + s + '</text></g>'; };
  // one face of the wheel: its pieces p (they make 100). The middle of "Fresh" is at the same place in each face, so a change of the face never moves the pointer to another word
  var face = function (T, id, p, pct) { var g = MID[1] - (p[0] + p[1] / 2) * 3.6, a = '', b = '', n = ''; p.forEach(function (v, i) { var h = g + v * 3.6, m = (g + h) / 2; a += pie(g, h, COL[i][0]); b += say(m, WORD[i], COL[i][2], COL[i][1], i === 3 ? 28 : 38, 1); if (pct && i < 3) n += say(m, v + '%', 21, COL[i][1], 64); if (pct && i === 1) a += '<g id="' + T.id(id + 'c') + '">' + pie(g, h, '#F6D5CB') + '</g>'; g = h; }); return '<g id="' + T.id(id) + '">' + a + b + '<g id="' + T.id(id + 'n') + '">' + n + '</g></g>'; };
  var KX = 128, panel = function (B, T) {
    var x = B.x + 30, w = B.w - 60, y = B.y + 126, cx = x + w / 2, cy = y + 28 + R, V = y + 340;
    return T.top('h1', '', 'The next word') + T.top('h2', '', 'Chance decides') + T.top('h3', '', 'The temperature')
      + T.svg('<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 9) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>')
      + '<div class="a" id="' + T.id('z') + '" style="left:' + (cx - R) + 'px;top:' + (cy - R) + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px"><svg class="a" style="left:0;top:0;overflow:visible" width="' + 2 * R + '" height="' + 2 * R + '" viewBox="' + [-R, -R, 2 * R, 2 * R].join(' ') + '">' + face(T, 'f', DAY, 1) + face(T, 'g', HIGH) + '</svg></div>'
      + T.svg('<circle cx="' + cx + '" cy="' + cy + '" r="15" fill="' + INK + '"/><path d="M' + (cx - 14) + ' ' + (cy - R - 26) + 'h28L' + cx + ' ' + (cy - R + 10) + 'Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>')
      + T.bar('d1', x, V, w, 64, 'Yesterday', { fill: '#DCE5F2', right: 'Start', rz: 25, rb: 2 }) + T.g('d2', T.bar('d2b', x, V + 76, w, 64, '', { fill: '#DCE5F2' }) + '<div class="a" id="' + T.id('d2c') + '" style="inset:0">' + T.bar('d2d', x, V + 76, w, 64, '', { fill: '#F6D5CB' }) + T.row(x + w - 138, V + 76, 64, 'Fresh', 25, { b: 2, c: T.CLAY, w: 120, al: 'right' }) + '</div>' + T.row(x + 18, V + 76, 64, 'Today', 22))
      + T.g('sl', T.svg(T.box(x, V + 6, w, 126, 14, '#F3F6FB', 1.3) + T.box(cx - KX / 2 - 26, V + 42, KX + 52, 12, 6, '#C6D9F6', 1.1)) + T.row(x + 18, V + 72, 44, 'Low', 25, { b: 1 }) + T.row(x + w - 118, V + 72, 44, 'High', 25, { b: 1, w: 100, al: 'right' })) + T.g('kn', T.svg('<circle cx="' + (cx - KX / 2) + '" cy="' + (V + 48) + '" r="19" fill="' + T.BLUE + '" stroke="#fff" stroke-width="3"/>'));
  };
  // the terminal: the same test yesterday and today. A row is 32 high
  var body = function (b, T) {
    var x = b.x, y = b.y, D = T.dark, ln = function (id, v, a, c) { return T.g('t' + id, a.map(function (q, i) { return T.cmd('t' + id + i, x, y + v + i * 32, q, { c: c, z: 21 }); }).join('')); }, RUN = ['$ pytest test_menu.py'];
    return ln('a', 0, ['# yesterday'], D.dim) + ln('b', 32, RUN) + ln('c', 64, ['Start your day with', 'our fresh tomato soup.'], '#fff') + ln('d', 128, ['1 passed'], D.ok)
      + ln('e', 184, ['# today'], D.dim) + ln('f', 216, RUN) + ln('g', 248, ['Fresh roasted tomato', 'soup ...'], '#fff') + ln('h', 336, ['$ git diff']) + ln('i', 368, ['no changes'], D.dim) + T.card2('tj', x, y + 426, b.w, 'assert line == SAVED', '1 test failed', 'bad');
  };
  sc = k.scr({ id: 'c1', pair: 'emma-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Emma, developer', sad: [3, '@red'], three: [0], off: [5, '@next'], ray: [1, '@your'], x: 408, wide: 322, panelWidth: 340, shift: { x: 86 }, panel: panel, body: body });
  [['b', 1, '@asks'], ['c', 1, '@like', -100], ['d', 1, '@answer'], ['e', 2, '@next'], ['f', 2, '@asks'], ['g', 2, '@different'], ['h', 3, '@changed'], ['i', 3, '@nothing', -100], ['j', 3, '@red']].forEach(function (q) { sc.play('t' + q[0], { in: 1 }, [[q[1], q[2], {}, 320, q[3] || 0]]); });
  sc.play('h1', {}, [[4, '@spins', NO, 200, 100]]); sc.play('h2', NO, [[4, '@spins', { o: 1 }, 300, -150], [6, '@temperature', NO, 200, 200]]); sc.play('h3', NO, [[6, '@temperature', { o: 1 }, 300]]);
  sc.play('d1', { in: 1 }, [[1, '@like', {}, 320, -100], [6, '@setting', NO, 240]]); sc.play('d2', { in: 1 }, [[2, '@next', {}, 320], [6, '@setting', NO, 240]]); sc.fade('d2c', 0, [[2, '@different', 1, 320, -250]]);
  sc.play('sl', { in: 1 }, [[6, '@temperature', {}, 320, 250]]); sc.play('kn', NO, [[6, '@temperature', { o: 1 }, 300], [6, '@unlikely', { x: KX }, 700, 300]]);
  sc.fade('fc', 0, [[2, '@different', 1, 320, -250], [4, '@this', 0, 300]]); sc.fade('fn', 0, [[4, '@likely', 1, 320], [6, '@one', 0, 240]]); sc.fade('f', 1, [[6, '@unlikely', 0, 360, -300]]); sc.fade('g', 0, [[6, '@unlikely', 1, 360, -200]]);
  // the turns of the wheel in degrees: [sentence, from, to, start, end]
  var G0 = 24, G1 = 1080 - MID[0], G2 = 1800 - MID[1], G4 = 2520 - MID[0], G5 = 3240 - MID[1], TURN = [0, [G0, G1, '@asks', '@like', 0], [G1, G2, '@asks', '@different', 0], 0, [G2, G4, '@spins', '', 1900], [G4, G5, '@chance', '', 2000], 0, [G5, G5 + 360, '@wheel', '', 2000]];
  var turn = function (j, mv) {
    var e = document.getElementById('c1hz'), q = TURN[j], now = G0, i; for (i = 1; i <= j; i++) if (TURN[i]) now = TURN[i][1]; e.style.transform = 'rotate(' + now + 'deg)';
    if (mv && q) { var a = L(j, q[2], j === 5 ? 1000 : 150), ms = q[4] || L(j, q[3], 100) - a; e.animate([{ transform: 'rotate(' + q[0] + 'deg)' }, { transform: 'rotate(' + q[1] + 'deg)' }], { duration: ms * k.RATE, delay: a * k.RATE, fill: 'backwards', easing: 'cubic-bezier(.3,.25,.15,1)' }); }
  };
  S[1] = function () {
    var go = sc.all(7); Object.keys(go).forEach(function (j) { var f = go[j]; go[j] = function (mv) { f(mv); turn(+j, mv); }; });
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['Next-token', 'prediction'], ['A model picks one word after the other,', 'and chance decides'], { on: 5, wait: '@next+500' }, '@picks', 104) + t.promise(92, 452, [['How the wheel works', '@wheel'], ['What the temperature does', '@temperature'], ['How to test such an app', '@test']], 7) };
  };
})();
