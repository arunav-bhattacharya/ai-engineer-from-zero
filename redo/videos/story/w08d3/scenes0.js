/* Step 1, the opening in three parts: Max in the office at night, the dark terminal with a script that starts the agent again until the test is green, and behind the scene a running track seen from above. At the track are three stations: Read, Change, Test. The agent, a blue disc, goes around; the test comes back red, and it
   goes around again, faster and without end. The board in the middle counts turns and cost. At the title the disc is the AI model, the board says "Your code runs it", and a green barrier stops the disc: the limit. */
(function () {
  var k = KIT, S = k.S, t = k.studio, I = k.ink, O = k.ok, L = k.when, sc;
  var MONEY = ['$0', '$1', '$2', '$4', '$9', '$27', '$64', '$118', '$186'], TURNS = ['0', '1', '2', '4', '10', '31', '73', '134', '212'], END = 8, ROWS = 4, SCRIPT = ['until pytest -q; do', '&nbsp; claude -p "repair', '&nbsp; the red test"', 'done'], after = function (n, w, d) { return L(n, w, -(d || 0)); };
  // the track: upper left corner, width, height, width of the lane. go(a): the place of the disc at the angle a, 0 = the start line at the top, 120 = Change, 240 = Test, clockwise
  var TY = 134, TW = 350, TH = 542, LN = 44, RC = (TW - LN) / 2, ST = TH - TW, Q4 = Math.PI * RC / 2;
  var spot = function (a) {
    a = ((a % 360) + 360) % 360; var u = a <= 120 ? a / 120 * (Q4 + ST) : a <= 240 ? Q4 + ST + (a - 120) / 120 * 2 * Q4 : 3 * Q4 + ST + (a - 240) / 120 * (Q4 + ST), g;
    if (u < Q4) { g = u / RC; return { x: RC * Math.sin(g), y: RC - RC * Math.cos(g) }; } if (u < Q4 + ST) return { x: RC, y: RC + u - Q4 };
    if (u < 3 * Q4 + ST) { g = (u - Q4 - ST) / RC; return { x: RC * Math.cos(g), y: RC + ST + RC * Math.sin(g) }; } if (u < 3 * Q4 + 2 * ST) return { x: -RC, y: RC + ST - (u - 3 * Q4 - ST) };
    g = (u - 3 * Q4 - 2 * ST) / RC; return { x: -RC * Math.cos(g), y: RC - RC * Math.sin(g) };
  };
  // ---- the terminal: the red test, the script, its start, the first turn step by step, then one line for each turn, and the morning
  // the time of a turn: the first one starts at 20:00, and turn 212 ends at 07:00
  var clock = function (n) { var m = (1200 + Math.round(n * 660 / 212)) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); };
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, D = T.dark, row = function (i) { return y + 292 + i * 36; }, time = function (v, s) { return T.row(x + w - 70, v, 32, s, 20.5, { w: 70, al: 'right', c: D.dim }); }, code = function (i, s, c) { return T.t(x + 14, y + 90 + i * 28, T.mono(s), 20.5, { c: c || D.ink }); };
    return T.cmd('c0', x, y, '$ pytest -q') + T.did('c1', x, y + 34, 'The late fee test is red', { bad: 1 })
      + T.g('sc', T.svg(T.box(x, y + 80, w, 160, 9, '#2C3444', 0)) + code(0, 'until_green.sh', D.dim) + SCRIPT.map(function (q, i) { return code(i + 1, q, '#fff'); }).join(''))
      + T.g('go', T.cmd('go0', x, y + 250, '$ ./until_green.sh') + time(y + 250, '20:00'))
      + ['Reads fees.py', 'Changes 1 line', 'Runs the test'].map(function (q, i) { return T.did('l' + i, x, row(i), q); }).join('')
      + TURNS.map(function (q, i) { var n = +q, a = Math.max(1, n - ROWS + 1), h = ''; for (var j = a; j <= n; j++) h += T.did('g' + i + 'r' + j, x, row(j - a), 'Turn ' + j + ': test red', { bad: 1 }) + time(row(j - a), clock(j)); return T.g('g' + i, h); }).join('')
      + T.card2('am', x, y + 450, w, 'In the morning', 'The test is still red', 'bad');
  };
  // ---- the panel: the track, its stations, the board with turns, cost and limit
  var panel = function (B, T) {
    var d = T.d, x = B.x, cx = x + TW / 2, w = 226, bx = cx - w / 2, RH = 62, y0 = TY + 122, row = function (i) { return y0 + i * RH; }, sy = TY + RC + LN / 2 + ST, GR = '#CFE8DF', PALE = '#FFFFFF';
    var lay = function (id, i, f) { return T.g(id, T.svg(T.box(bx, row(i), w, RH, 0, f, 1.3))); }, lab = function (X, Y, W, s2, o) { return T.row(X, Y, 40, s2, 22, Object.assign({ w: W, al: 'center', b: 1 }, o)); }, big = function (id, i, v) { return T.g(id, T.row(bx + w - 126, row(i), RH, v, 30, { w: 112, al: 'right', b: 2 })); };
    var ring = function (m, c, sw, dash) { return '<path d="M' + (x + TW / 2) + ' ' + (TY + m) + 'A' + (TW / 2 - m) + ' ' + (TW / 2 - m) + ' 0 0 1 ' + (x + TW - m) + ' ' + (TY + TW / 2) + 'V' + (TY + TW / 2 + ST) + 'A' + (TW / 2 - m) + ' ' + (TW / 2 - m) + ' 0 0 1 ' + (x + m) + ' ' + (TY + TW / 2 + ST) + 'V' + (TY + TW / 2) + 'A' + (TW / 2 - m) + ' ' + (TW / 2 - m) + ' 0 0 1 ' + (x + TW / 2) + ' ' + (TY + m) + 'Z" fill="none" stroke="' + c + '" stroke-width="' + sw + '"/>'; };
    var band = function (X, f) { return T.box(X, sy - 5, LN, 10, 0, f, 1.2); }, L0 = x + LN + 12, R0 = x + TW - LN - 12 - 106;
    return T.top('h1', '', 'The agent at work') + T.top('h2', '', 'It never stops', T.CLAY) + T.top('h3', '', 'A loop with a limit')
      + T.svg(T.box(x, TY, TW, TH, TW / 2, d.c.mid, 1.8) + ring(LN / 3, '#fff', 1.6) + ring(LN * 2 / 3, '#fff', 1.6) + T.box(x + LN, TY + LN, TW - 2 * LN, TH - 2 * LN, TW / 2 - LN, d.c.pale, 1.6)
        + T.box(cx - 8, TY, 16, LN, 0, '#fff', 1.2) + d.many(12, function (i) { return (i + (i >> 1)) % 2 ? '' : d.box(cx - 8 + (i % 2) * 8, TY + (i >> 1) * LN / 6, 8, LN / 6, 0, T.INK, 0); }) + band(x + TW - LN, '#fff') + band(x, '#fff'))
      + T.g('tr', T.svg(band(x, d.c.red)))
      + lab(cx - 50, TY + LN + 14, 100, 'Read') + lab(R0, sy - 20, 106, 'Change', { al: 'right' }) + T.g('tt', lab(L0, sy - 20, 106, 'Test', { al: 'left' })) + T.g('tc', lab(L0, sy - 20, 106, 'Test: red', { al: 'left', c: T.CLAY }))
      + T.g('hub', T.svg(T.box(cx - 62, sy + 48, 124, 44, 22, T.BLUE, 0))) + T.g('ha', T.row(cx - 62, sy + 48, 44, 'AI agent', 22, { w: 124, al: 'center', c: '#fff', b: 1 })) + T.g('hm', T.row(cx - 62, sy + 48, 44, 'AI model', 22, { w: 124, al: 'center', c: '#fff', b: 1 }))
      + lay('u0', 0, PALE) + lay('u1', 0, '#C6D9F6') + lay('m0', 1, PALE) + lay('m1', 1, '#F6D5CB') + lay('m2', 1, GR) + lay('z0', 2, PALE) + lay('z1', 2, '#F6D5CB') + lay('z2', 2, GR)
      + T.g('cl', T.row(bx + 14, row(0), RH, 'Turns', 23)) + T.g('own', T.row(bx + 14, row(0), RH, 'Your code runs it', 23, { b: 1 })) + TURNS.map(function (q, i) { return big('v' + i, 0, q); }).join('')
      + T.t(bx + 14, row(1) + 6, 'Cost', 23) + T.t(bx + 14, row(1) + 32, 'example', 20.5, { c: T.MUT }) + MONEY.map(function (q, i) { return big('n' + i, 1, q); }).join('') + big('n9', 1, '$5')
      + T.row(bx + 14, row(2), RH, 'Limit', 23) + T.g('zn', T.row(bx + w - 126, row(2), RH, 'none', 23, { w: 112, al: 'right', b: 1 })) + T.g('zy', T.row(bx + w - 154, row(2), RH, 'at turn 6', 23, { w: 140, al: 'right', b: 1 }))
      + T.g('bar', T.svg(T.box(x - 7, sy - 108, LN + 14, 14, 3, d.c.ok, 1.5) + d.disc(x + 1, sy - 101, 2.4, '#fff', 0) + d.disc(x + LN - 1, sy - 101, 2.4, '#fff', 0)), x + LN / 2, sy - 101)
      + T.g('s', T.svg(d.disc(cx, TY + LN / 2, 17, T.BLUE, 1.6) + d.disc(cx, TY + LN / 2, 6, '#fff', 0)));
  };
  k.dir = '';
  sc = k.scr({ id: 'c1', open: 1, pair: 'max-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Max, developer', sad: [4, '@still'], three: [0], off: [6, '@agent'], cue: { want: ['Green, then it stops', [1, '@green']], got: ['Red all night', [4, '@red']] }, ray: [1, '@max'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, end: { x: -100, y: 0, s: 1 }, body: body, panel: panel });
  sc.play('sc', { in: 1 }, [[1, '@gives']]); sc.play('go', { in: 1 }, [[1, '@green']]);
  ['@reads', '@changes', '@runs'].forEach(function (q, i) { sc.play('l' + i, { in: 1 }, [[2, q], [3, '@red', { o: 0 }, 120, 160]]); }); sc.play('am', { in: 1 }, [[4, '@still']]);
  sc.play('h1', {}, [[5, '@nothing', { o: 0 }, 200], [6, '@agent', { o: 1 }, 300, -200], [7, '@stop', { o: 0 }, 160, 100]]); sc.play('h2', { o: 0 }, [[5, '@nothing', { o: 1 }, 300, -200], [6, '@agent', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[7, '@stop', { o: 1 }, 260, -80]]);
  sc.fade('tt', 1, [[3, '@red', 0, 200, 100]]); sc.fade('tr', 0, [[3, '@red', 1, 300, 100]]); sc.play('bar', { s: .3, o: 0 }, [[7, '@stop', { s: 1, o: 1 }, 260, 300]]); sc.fade('tc', 0, [[3, '@red', 1, 300, 100]]); sc.fade('ha', 1, [[6, '@model', 0, 240, 250]]); sc.fade('hm', 0, [[6, '@model', 1, 260]]);
  sc.fade('m1', 0, [[4, '@bill', 1, 300], [6, '@agent', 0, 200]]); sc.fade('m2', 0, [[7, '@stop', 1]]); sc.fade('n9', 0, [[7, '@stop', 1, 260, -120]]); sc.fade('u1', 0, [[6, '@code', 1, 300, 200]]); sc.fade('cl', 1, [[6, '@code', 0, 200, 300]]); sc.fade('own', 0, [[6, '@code', 1, 300, 50]]);
  sc.fade('z1', 0, [[5, '@limit', 1], [6, '@agent', 0, 200]]); sc.fade('z2', 0, [[7, '@stop', 1]]); sc.fade('zn', 1, [[7, '@stop', 0, 160, 100]]); sc.fade('zy', 0, [[7, '@stop', 1, 260, -80]]);
  // turn(mv, [[ms, angle, way], ...], sway): the disc on the track. A key each 8 degrees, so it follows the round ends
  function turn(mv, T, sway) {
    var A = [], i, j, n, last = T[T.length - 1];
    for (i = 0; i < T.length - 1; i++) { var p = T[i], q = T[i + 1]; n = Math.max(1, Math.round(Math.abs(q[1] - p[1]) / 8)); for (j = 0; j < n; j++) { var u = j / n; A.push([p[0] + (q[0] - p[0]) * (q[2] ? q[2](u) : u), p[1] + (q[1] - p[1]) * u]); } }
    A.push([last[0], last[1]]);
    var id = sc.p('s'), K = A.map(function (e) { return [e[0], spot(e[1])]; }); if (!mv) t.move(id, false, [K[K.length - 1]]); else if (sway) { var D = last[0]; t.sway(id, D, K.map(function (e) { return [e[0] / D, e[1]]; })); } else t.move(id, true, K);
  }
  var SOFT = function (u) { return Math.acos(1 - 2 * u) / Math.PI; }, OUT = function (u) { return 1 - Math.sqrt(1 - u); }, START = function (u) { return Math.sqrt(u); };
  // where the disc is at this moment, 0 to 360
  function now() { var m = new DOMMatrix(getComputedStyle(k.el(sc.p('s'))).transform), n = 0, v = 1e9; for (var a = 0; a < 360; a += 2) { var p = spot(a), e = Math.hypot(p.x - m.e, p.y - m.f); if (e < v) { v = e; n = a; } } return n; }
  // the sum on the sign. n: the number before, q = [[ms, which number], ...]
  function money(n, q) { ['n', 'v'].forEach(function (l) { count(l, n, q); }); if (n > 1) count('g', n, q); }
  function count(l, n, q) { q.forEach(function (e, j) { O.steps(sc.p(l + n), j ? [[0, 0], [q[j - 1][0] + 60, 0], [q[j - 1][0] + 160, 1], [e[0], 1], [e[0] + 80, 0]] : [[0, 1], [e[0], 1], [e[0] + 80, 0]]); n = e[1]; }); I.fade(sc.p(l + n), 1, q[q.length - 1][0] + 60, 160, 0, 1); }
  // j: the sentence. The disc stands at a (null: it turns on by itself), the sign shows the sum n (-1: none)
  var REST = [[-60, 0], [-60, 0], [360, 1], [40, 6], [200, END], [320, END], [360, END, 1], [256, -1, 1]];
  function draw(j, mv) {
    var free = mv && j > 2 && j < 6, a0 = mv && j === 6 ? now() : 0; if (!free) turn(false, [[0, REST[j][0]]]); MONEY.forEach(function (_, i) { I.fade(sc.p('n' + i), 0, 0, 0, 0, i === REST[j][1] ? 1 : 0); I.fade(sc.p('v' + i), 0, 0, 0, 0, i === REST[j][1] && !REST[j][2] ? 1 : 0); I.fade(sc.p('g' + i), 0, 0, 0, 0, j > 2 && i === REST[j][1] ? 1 : 0); }); if (!mv) return;
    if (j === 2) { var d = after(2, '@reads', -300), c = after(2, '@changes', -300), r = after(2, '@runs', -300), g = after(2, '@again', -100); turn(1, [[0, -60], [d, -60], [d + 550, 0, SOFT], [c, 0], [c + 640, 120, SOFT], [r, 120], [r + 640, 240, SOFT], [g, 240], [g + 720, 360, SOFT]]); money(0, [[g + 300, 1]]); }
    if (j === 3) {      // from here the disc goes around by itself, over the next two sentences too, and a little faster with each turn
      var s0 = after(3, '@so'), T = [[0, 0], [s0, 0]], m = s0, v = 2300, i, b = 0; for (i = 1; i <= 26; i++) { m += v; T.push([m, i * 360, i === 1 ? START : 0]); v = Math.max(1500, v - 200); } turn(1, T.map(function (q) { return [q[0] * k.RATE, q[1], q[2]]; }), 1);
      var q = [after(3, '@goes', 300), after(3, '@again', 300), after(3, '@again#2', 300), after(3, '@turn'), after(3, '@money')].map(function (x, i) { b = Math.max(x, b + 420); return [b, i + 2]; }); money(1, q); count('g', 0, [[after(3, '@red'), 1]].concat(q));
    }
    if (j === 4) { var e = Math.max(520, after(4, '@morning', 200)); money(6, [[80, 7], [e, 8]]); }
    if (j === 6) {      // it goes slower and comes to the top; then one slow turn: the model picks, your code does the step
      var p = after(6, '@picks'), q = after(6, '@code'), z = after(6, '@picks#2'); turn(1, [[0, a0 - 720], [after(6, '@loop', 200), 0, OUT], [p, 0], [p + 700, 120, SOFT], [q + 200, 120], [q + 900, 240, SOFT], [z, 240], [z + 700, 360, SOFT]]);
      O.steps(sc.p('v' + END), [[0, 1], [q - 300, 1], [q - 120, 0]]);
    }
    if (j === 7) { var w = after(7, '@stop'); O.steps(sc.p('n' + END), [[0, 1], [w, 1], [w + 120, 0]]); turn(1, [[0, 0], [w, 240], [w + 450, 256, OUT]]); }
  }
  S[1] = function () {
    var go = {}; for (var j = 0; j < 8; j++) (function (j) { go[j] = function (mv) { sc.go(j, mv); draw(j, mv); }; })(j);
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['The agent', 'loop'], ['A model picks a step,', 'your code does it, and again'], { on: 6, wait: '@agent+300' }, '@picks', 104) + t.promise(92, 462, [['Write the loop', '@write'], ['Stop it in time', '@stop'], ['Check its work', '@check']], 7) };
  };
})();
