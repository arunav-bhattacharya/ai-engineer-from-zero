/* Step 1, the opening in three parts: a customer on her balcony, the phone with a late answer, and behind the scene an arc diagram: the words stand in one line on the AI model. Nine help pages come and become words, and each word sends an arc back to each word before it, until the arcs are a hill. No number stands there: the 20 blocks are only a sketch, the real prompt has 1091 tokens (step 2).
   At the title only the last word looks back, and takes most from three words. Then the words that do not help go away. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NO = { o: 0 }, sc;
  var pt = function (r, a) { return [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)]; }, f = function (v) { return v.toFixed(1); };
  // a round block for the other steps of this film. k.disc3(id, R, {n: words on its edge, marks: how many of 30 are lit, say: text in the middle}): id + 'l' + i = the lines of word i, id + 'k' + i = mark i
  k.disc3 = function (id, R, o) {
    var D = Math.round(R * .34), i, j, a, b, s = '<div class="a d3" id="' + id + '" style="left:' + -R + 'px;top:' + -R + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px">', q = '', n = o.n || 0, p = function (r, i, m) { return pt(r, i * 360 / m); };
    for (i = D; i > 0; i -= 3) s += '<div class="a" style="inset:0;border-radius:50%;background:' + (i > D - 4 ? '#9FB2D2' : '#B4C4DF') + ';transform:translateZ(' + -i + 'px)"></div>';
    s += '<div class="a" style="inset:0;border-radius:50%;background:linear-gradient(160deg,#FFFFFF 0%,#FFFFFF 50%,#F1F5FC 100%);box-shadow:inset 0 0 0 1.5px rgba(120,146,192,.7)"></div>';
    if (o.marks) for (i = 0; i < 30; i++) { a = pt(R * .8, i * 12 + 6); b = pt(R * .91, i * 12 + 6); a = 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); q += '<path d="' + a + '" stroke="#DCE5F3" stroke-width="' + R * .062 + '"/>' + (i < o.marks ? '<path id="' + id + 'k' + i + '" d="' + a + '" stroke="' + (i < 10 ? '#5B91E6' : i < 20 ? '#D98A77' : '#C15E4A') + '" stroke-width="' + R * .062 + '"/>' : ''); }
    for (i = 1; i < n; i++) { a = p(R * .84, i, n); b = ''; for (j = 0; j < i; j++) b += 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(p(R * .84, j, n)[0]) + ' ' + f(p(R * .84, j, n)[1]); q += '<path id="' + id + 'l' + i + '" d="' + b + '" stroke="' + ['#4680DB', '#7FA6EA', '#2F5FB3'][i % 3] + '" stroke-width="1.1" stroke-opacity=".62"/>'; }
    for (i = 0; i < n; i++) { a = p(R * .84, i, n); q += '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="4.6" fill="#5B91E6" stroke="#fff" stroke-width="1.4"/>'; }
    return s + '<div class="a" style="inset:0;transform:translateZ(1px)"><svg class="a" style="left:0;top:0;overflow:visible" width="' + 2 * R + '" height="' + 2 * R + '" viewBox="' + -R + ' ' + -R + ' ' + 2 * R + ' ' + 2 * R + '" fill="none" stroke-linecap="round">' + q + '</svg>' + (o.say ? '<div class="a" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;font-size:' + (o.fs || 26) + 'px;font-weight:700;color:#1B2438"><span class="t">' + o.say + '</span>' + (o.sub ? '<span class="t" style="font-size:20px;font-weight:500;color:#4A5876">' + o.sub + '</span>' : '') + '</div>' : '') + '</div></div>';
  };
  // the lines come word by word, or the marks come one after the other: from a to a + ms
  k.grow3 = function (id, c, from, n, mv, a, ms) { for (var i = from; i < n; i++) { var x = a + (i - from) * ms / Math.max(1, n - from); t.move(id + c + i, mv, mv ? [[0, { x: 0, y: 0, o: 0 }], [x, { x: 0, y: 0, o: 0 }], [x + 160, { x: 0, y: 0 }]] : [[0, { x: 0, y: 0 }]]); } };
  k.hide3 = function (id, c, from, n) { for (var i = from; i < n; i++) t.move(id + c + i, false, [[0, { x: 0, y: 0, o: 0 }]]); };
  // N small words, the last three are the question. BEST: the words that help
  var ASK3 = [['My', 0, 94], ['card', 106, 142], ['expired', 260, 188]], N = 20, STEP = 22.68, TW = 17, FLOOR = 470, TH = 50, BEST = [3, 8, 13], GOOD = function (i) { return i > 16 || BEST.indexOf(i) > -1; };
  var panel = function (B, T) {
    var x = B.x + 2, w = B.w - 4, y = B.y + 92, U = function (i) { return x + i * STEP + TW / 2; }, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; }, i, j, d, hot = '', last = '', s;
    var arc = function (i, j) { var a = U(i), b = U(j), v = y + FLOOR - TH - 6, h = 16 + (i - j) * 27.4; return 'M' + f(a) + ' ' + f(v) + 'C' + f(a) + ' ' + f(v - h) + ' ' + f(b) + ' ' + f(v - h) + ' ' + f(b) + ' ' + f(v); };
    var line = function (d, c, q, o) { return T.svg('<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + q + '" stroke-opacity="' + (o || 1) + '" stroke-linecap="round"/>'); };
    s = T.top('h1', '1', 'short question') + T.top('h2', '9', 'help pages too') + T.top('h3', '', 'Much more work', T.CLAY) + T.top('h4', '', 'Each word looks back') + T.top('h5', '', 'Only what helps', '#2F7D55') + T.bar('m', x, y + FLOOR + 4, w, 66, 'AI model', { fill: T.BLUE, c: '#fff', b: 1, z: 28, mid: 1, r: 6, sw: 1.5 });
    for (i = 1; i < N; i++) { d = ''; for (j = 0; j < i; j++) d += arc(i, j); s += lay('l' + i, line(d, T.BLUE, 1.6, .55)); hot += d; }
    for (j = 0; j < N - 1; j++) if (BEST.indexOf(j) < 0) last += arc(N - 1, j);
    s += lay('hot', line(hot, '#B24A31', 1.6, .6)) + lay('last', line(last, '#8FA9D6', 1.7)) + lay('best', BEST.map(function (j, n) { return line(arc(N - 1, j), T.BLUE, [5, 9, 5][n]); }).join(''));
    for (i = 0; i < 9; i++) s += T.g('p' + i, T.svg(T.d.sheet(x + i * 42.6, y + FLOOR - 62, 37, 60, '#fff', 11) + [18, 28, 38, 48].map(function (q) { return T.box(x + i * 42.6 + 7, y + FLOOR - 62 + q, q === 38 ? 15 : 23, 4, 2, '#A9BBD8', 0); }).join('')));
    for (i = 0; i < N; i++) s += T.g('o' + i, T.svg(T.box(U(i) - TW / 2, y + FLOOR - TH, TW, TH, 3, i > 16 ? T.BLUE : '#DCE5F2', 1.2)) + (BEST.indexOf(i) > -1 ? lay('g' + i, T.svg(T.box(U(i) - TW / 2, y + FLOOR - TH, TW, TH, 3, '#CFE8DF', 1.2))) : ''));
    return s + ASK3.map(function (q, i) { return T.bar('a' + i, x + q[1], y + FLOOR - 74, q[2], 72, q[0], { fill: '#C6D9F6', mid: 1, z: 32, b: 1, r: 5, sw: 1.5 }); }).join('');
  };
  sc = k.scr({ id: 'c5', open: 1, pair: 'cu9-balcony', clean: 1, tag: 'Customer', app: 'Support app', sad: [2, '@almost'], three: [4, '@question'], off: [6, '@attention'], cue: { want: ['An answer at once', [2, '@must']], got: ['Almost 3 seconds', [2, '@almost']] }, panel: panel,
    chat: [{ me: ['My card expired.', 'What can I', 'do now?'], on: [1, '@question'] }, { from: 'Support app', it: ['You ...'], think: [2, '@must'], on: [3, '@word'] }, { bad: 'After 2.8 s', on: [2, '@almost'] }, { bad: 'Too late', on: [3, '@looks'] }] });
  sc.play('h1', {}, [[4, '@nine', NO, 200, 100]]); sc.play('h2', NO, [[4, '@nine', { o: 1 }, 300, -150], [5, '@much', NO, 200, 100]]); sc.play('h3', NO, [[5, '@much', { o: 1 }, 300, -150], [6, '@looks', NO, 200, 100]]); sc.play('h4', NO, [[6, '@looks', { o: 1 }, 300, -150], [7, '@make', NO, 200, 100]]); sc.play('h5', NO, [[7, '@make', { o: 1 }, 300, -150]]);
  ASK3.forEach(function (q, i) { sc.play('a' + i, {}, [[4, '@sent', { x: (17 + i) * STEP + TW / 2 - q[1] - q[2] / 2, s: .3, o: 0 }, 420, 500]]); });
  var i; for (i = 0; i < 9; i++) sc.play('p' + i, { y: -330, o: 0 }, [[4, '@nine', { y: 0, o: 1 }, 420, 200 - i * 190], [5, '@understand', { y: 10, o: 0 }, 240, -i * 40]]);
  for (i = 0; i < N; i++) sc.play('o' + i, NO, [[i > 16 ? 4 : 5, i > 16 ? '@sent' : '@understand', { o: 1 }, 220, i > 16 ? 100 : -120 - i * 24]].concat(GOOD(i) ? [] : [[7, '@make', { y: 22, o: 0 }, 300, 100 - i * 18]]));
  for (i = 1; i < N; i++) sc.fade('l' + i, 0, [[5, '@compares', 1, 180, 200 - Math.pow((i - 1) / (N - 2), .7) * 2500], [6, '@attention', 0, 320]]);
  sc.fade('hot', 0, [[5, '@much', 1, 420], [6, '@attention', 0, 320]]); sc.fade('last', 0, [[6, '@looks', 1, 400], [7, '@why', 0, 300]]); sc.fade('best', 0, [[6, '@takes', 1, 380]]); BEST.forEach(function (j) { sc.fade('g' + j, 0, [[6, '@takes', 1, 380]]); });
  // the hill comes one more time at "why long text is slow" and goes at "make it fast": two changes in one sentence
  var hill = function (mv) { if (mv) k.ok.steps('c5hhot', [[0, 0], [k.when(7, '@long', 200), 0], [k.when(7, '@long', 200) + 320, 1], [k.when(7, '@make', 0), 1], [k.when(7, '@make', 0) + 320, 0]]); else k.ink.fade('c5hhot', 0, 0, 0, 0, 0); };
  S[1] = function () {
    var go = sc.all(7), g7 = go[7]; go[7] = function (mv) { g7(mv); hill(mv); };
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['Attention'], ['Each word looks back, and takes', 'what it needs from the words', 'before it'], { on: 6, wait: '@attention+700' }, '@looks', 104) + t.promise(92, 430, [['How attention works', '@works'], ['Why long text is slow', '@slow'], ['How to make it fast', '@make']], 7) };
  };
})();
