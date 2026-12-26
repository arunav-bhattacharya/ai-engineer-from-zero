/* Step 1, the opening in three parts: Max in the office at night, the dark terminal with a script that starts the agent again until the test is green, and behind the scene a big wheel. In its middle: the AI agent. At its rim hang three steps: Read, Change, Test. The wheel turns, the test comes back red, and the wheel
   turns again, faster and without end. The terminal shows each turn with its time, and the cost grows. At the title the middle says "AI model", the sign says "Your code", and a limit stops the wheel. */
(function () {
  var k = KIT, S = k.S, t = k.studio, I = k.ink, O = k.ok, L = k.when, R = 112, RAD = Math.PI / 180, SW = 110, SH = 52, sc;
  var STEPS = [['r', 'Read', 0], ['e', 'Change', -120], ['t', 'Test', -240]], MONEY = ['$0', '$1', '$2', '$4', '$9', '$27', '$64', '$118', '$186'], TURNS = ['0', '1', '2', '4', '10', '31', '73', '134', '212'], END = 8, ROWS = 4, SCRIPT = ['until pytest -q; do', '&nbsp; claude -p "repair', '&nbsp; the red test"', 'done'], after = function (n, w, d) { return L(n, w, -(d || 0)); };
  // the place of a step when the wheel stands at the angle a. At the top a step is a little larger: it is its turn
  var hang = function (base, a) { var g = (base + a) * RAD; return { x: Math.sin(g) * R, y: R - Math.cos(g) * R, s: 1 + .13 * Math.pow(Math.max(0, Math.cos(g)), 6) }; };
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
  // ---- the panel: the wheel, the cost, the limit
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 122, cx = B.x + B.w / 2, cy = y + 30 + R, ty = cy - R, c1 = cy + R + 36, c2 = c1 + 66, big = function (id, s, c) { return T.g(id, T.row(x + w - 128, c2, 58, s, 30, { w: 110, al: 'right', b: 2, c: c })); };
    var ring = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + T.INK + '" stroke-width="19"/><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#C6D9F6" stroke-width="16"/>';
    var spokes = [0, 60, 120].map(function (a) { return '<rect x="-4" y="' + -(R - 9) + '" width="8" height="' + 2 * (R - 9) + '" transform="rotate(' + a + ')" fill="#DCE5F2" stroke="' + T.INK + '" stroke-width="1"/>'; }).join('');
    return T.top('h1', '', 'The agent at work') + T.top('h2', '', 'It never stops', T.CLAY) + T.top('h3', '', 'A loop with a limit')
      + T.svg(ring) + '<div class="a" style="left:' + cx + 'px;top:' + cy + 'px"><div class="a" id="' + T.id('s') + '" style="left:0;top:0;width:0;height:0"><svg style="position:absolute;left:-150px;top:-150px" width="300" height="300" viewBox="-150 -150 300 300">' + spokes + '</svg></div></div>'
      + T.bar('hub', cx - 53, cy - 27, 106, 54, '', { fill: T.BLUE }) + T.g('ha', T.row(cx - 53, cy - 27, 54, 'AI agent', 21.5, { w: 106, al: 'center', c: '#fff', b: 1 })) + T.g('hm', T.row(cx - 53, cy - 27, 54, 'AI model', 21.5, { w: 106, al: 'center', c: '#fff', b: 1 }))
      + STEPS.map(function (q) { var X = cx - SW / 2, Y = ty - SH / 2, bad = q[0] === 't'; return T.g(q[0], T.bar(q[0] + 'b', X, Y, SW, SH, '', { fill: bad ? '#F3F6FB' : '#F3F6FB' }) + (bad ? T.g('tt', T.row(X + 14, Y, SH, 'Test', 22, { w: SW - 28, al: 'center', b: 1 })) + T.g('tc', T.bar('td', X, Y, SW, SH, '', { fill: '#F6D5CB' }) + T.row(X + 8, Y, SH, 'Test: red', 21, { w: SW - 16, al: 'center', c: T.CLAY, b: 1 })) : T.row(X + 14, Y, SH, q[1], 22, { w: SW - 28, al: 'center', b: 1 })), cx, ty); }).join('')
      + T.bar('m0', x, c2, w, 58, '', { fill: '#F3F6FB' }) + T.bar('m1', x, c2, w, 58, '', { fill: '#F6D5CB' }) + T.bar('m2', x, c2, w, 58, '', { fill: '#CFE8DF' }) + T.row(x + 18, c2, 58, 'Cost', 23) + T.row(x + 76, c2 + 1, 58, 'example', 20.5, { c: T.MUT }) + MONEY.map(function (q, i) { return big('n' + i, q); }).join('') + big('n9', '$5')
      + T.bar('u0', x, c1, w, 58, '', { fill: '#F3F6FB' }) + T.bar('u1', x, c1, w, 58, '', { fill: '#C6D9F6' }) + T.g('cl', T.row(x + 18, c1, 58, 'Turns', 23)) + TURNS.map(function (q, i) { return T.g('v' + i, T.row(x + w - 168, c1, 58, q, 30, { w: 150, al: 'right', b: 2 })); }).join('') + T.g('own', T.row(x + 18, c1, 58, 'Your code runs it', 23, { b: 1 }))
      + T.bar('z0', x, c2 + 66, w, 58, '', { fill: '#F3F6FB' }) + T.bar('z1', x, c2 + 66, w, 58, '', { fill: '#F6D5CB' }) + T.bar('z2', x, c2 + 66, w, 58, '', { fill: '#CFE8DF' }) + T.row(x + 18, c2 + 66, 58, 'Limit', 23) + T.g('zn', T.row(x + w - 168, c2 + 66, 58, 'none', 23, { w: 150, al: 'right', b: 1 })) + T.g('zy', T.row(x + w - 178, c2 + 66, 58, 'stop at turn 6', 23, { w: 160, al: 'right', b: 1 }));
  };
  sc = k.scr({ id: 'c1', pair: 'max-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Max, developer', sad: [4, '@still'], three: [0], off: [6, '@agent'], ray: [1, '@max'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, end: { x: -100, y: 0, s: 1 }, body: body, panel: panel });
  sc.play('sc', { in: 1 }, [[1, '@gives']]); sc.play('go', { in: 1 }, [[1, '@green']]);
  ['@reads', '@changes', '@runs'].forEach(function (q, i) { sc.play('l' + i, { in: 1 }, [[2, q], [3, '@red', { o: 0 }, 120, 160]]); }); sc.play('am', { in: 1 }, [[4, '@still']]);
  sc.play('h1', {}, [[5, '@nothing', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@nothing', { o: 1 }, 300, -200], [6, '@agent', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@agent', { o: 1 }, 300, -200]]);
  sc.fade('tt', 1, [[3, '@red', 0, 200, 100]]); sc.fade('tc', 0, [[3, '@red', 1, 300, 100]]); sc.fade('ha', 1, [[6, '@model', 0, 240, 250]]); sc.fade('hm', 0, [[6, '@model', 1, 260]]);
  sc.fade('m1', 0, [[4, '@bill', 1, 300], [7, '@stop', 0]]); sc.fade('m2', 0, [[7, '@stop', 1]]); sc.fade('n9', 0, [[7, '@stop', 1, 260, -120]]); sc.fade('u1', 0, [[6, '@code', 1, 300, 200]]); sc.fade('cl', 1, [[6, '@code', 0, 200, 300]]); sc.fade('own', 0, [[6, '@code', 1, 300, 50]]);
  sc.fade('z1', 0, [[5, '@limit', 1], [7, '@stop', 0]]); sc.fade('z2', 0, [[7, '@stop', 1]]); sc.fade('zn', 1, [[7, '@stop', 0, 160, 100]]); sc.fade('zy', 0, [[7, '@stop', 1, 260, -80]]);
  // turn(mv, [[ms, angle, way], ...], sway): the whole wheel. A key each 10 degrees, so the steps go on a circle and stay level
  function turn(mv, T, sway) {
    var A = [], i, j, n, last = T[T.length - 1];
    for (i = 0; i < T.length - 1; i++) { var p = T[i], q = T[i + 1]; n = Math.max(1, Math.round(Math.abs(q[1] - p[1]) / 10)); for (j = 0; j < n; j++) { var u = j / n; A.push([p[0] + (q[0] - p[0]) * (q[2] ? q[2](u) : u), p[1] + (q[1] - p[1]) * u]); } }
    A.push([last[0], last[1]]);
    [['s', function (a) { return { rz: a }; }]].concat(STEPS.map(function (q) { return [q[0], function (a) { return hang(q[2], a); }]; })).forEach(function (q) {
      var id = sc.p(q[0]), K = A.map(function (e) { return [e[0], q[1](e[1])]; }); if (!mv) t.move(id, false, [K[K.length - 1]]); else if (sway) { var D = last[0]; t.sway(id, D, K.map(function (e) { return [e[0] / D, e[1]]; })); } else t.move(id, true, K);
    });
  }
  var SOFT = function (u) { return Math.acos(1 - 2 * u) / Math.PI; }, OUT = function (u) { return 1 - Math.sqrt(1 - u); }, START = function (u) { return Math.sqrt(u); };
  // where the wheel stands at this moment, 0 to 360
  function now() { var m = new DOMMatrix(getComputedStyle(k.el(sc.p('s'))).transform), a = Math.atan2(m.m12, m.m11) / RAD; return (a + 360) % 360; }
  // the sum on the sign. n: the number before, q = [[ms, which number], ...]
  function money(n, q) { ['n', 'v'].forEach(function (l) { count(l, n, q); }); if (n > 1) count('g', n, q); }
  function count(l, n, q) { q.forEach(function (e, j) { O.steps(sc.p(l + n), j ? [[0, 0], [q[j - 1][0] + 60, 0], [q[j - 1][0] + 160, 1], [e[0], 1], [e[0] + 80, 0]] : [[0, 1], [e[0], 1], [e[0] + 80, 0]]); n = e[1]; }); I.fade(sc.p(l + n), 1, q[q.length - 1][0] + 60, 160, 0, 1); }
  // j: the sentence. The wheel stands at a (null: it turns on by itself), the sign shows the sum n (-1: none)
  var REST = [[-60, 0], [-60, 0], [360, 1], [40, 6], [200, END], [320, END], [360, END, 1], [360, -1, 1]];
  function draw(j, mv) {
    var free = mv && j > 2 && j < 6, a0 = mv && j === 6 ? now() : 0; if (!free) turn(false, [[0, REST[j][0]]]); MONEY.forEach(function (_, i) { I.fade(sc.p('n' + i), 0, 0, 0, 0, i === REST[j][1] ? 1 : 0); I.fade(sc.p('v' + i), 0, 0, 0, 0, i === REST[j][1] && !REST[j][2] ? 1 : 0); I.fade(sc.p('g' + i), 0, 0, 0, 0, j > 2 && i === REST[j][1] ? 1 : 0); }); if (!mv) return;
    if (j === 2) { var d = after(2, '@reads', -300), c = after(2, '@changes', -300), r = after(2, '@runs', -300), g = after(2, '@again', -100); turn(1, [[0, -60], [d, -60], [d + 550, 0, SOFT], [c, 0], [c + 640, 120, SOFT], [r, 120], [r + 640, 240, SOFT], [g, 240], [g + 720, 360, SOFT]]); money(0, [[g + 300, 1]]); }
    if (j === 3) {      // from here the wheel turns by itself, over the next two sentences too, and a little faster with each turn
      var s0 = after(3, '@so'), T = [[0, 0], [s0, 0]], m = s0, v = 2300, i, b = 0; for (i = 1; i <= 26; i++) { m += v; T.push([m, i * 360, i === 1 ? START : 0]); v = Math.max(1500, v - 200); } turn(1, T.map(function (q) { return [q[0] * k.RATE, q[1], q[2]]; }), 1);
      var q = [after(3, '@goes', 300), after(3, '@again', 300), after(3, '@again#2', 300), after(3, '@turn'), after(3, '@money')].map(function (x, i) { b = Math.max(x, b + 420); return [b, i + 2]; }); money(1, q); count('g', 0, [[after(3, '@red'), 1]].concat(q));
    }
    if (j === 4) { var e = Math.max(520, after(4, '@morning', 200)); money(6, [[80, 7], [e, 8]]); }
    if (j === 6) {      // it goes slower and comes to the top; then one slow turn: the model picks, your code does the step
      var p = after(6, '@picks'), q = after(6, '@code'), z = after(6, '@picks#2'); turn(1, [[0, a0 - 720], [after(6, '@loop', 200), 0, OUT], [p, 0], [p + 700, 120, SOFT], [q + 200, 120], [q + 900, 240, SOFT], [z, 240], [z + 700, 360, SOFT]]);
      O.steps(sc.p('v' + END), [[0, 1], [q - 300, 1], [q - 120, 0]]);
    }
    if (j === 7) { var w = after(7, '@stop'); O.steps(sc.p('n' + END), [[0, 1], [w, 1], [w + 120, 0]]); turn(1, [[0, 0], [w, 300], [w + 450, 360, OUT]]); }
  }
  S[1] = function () {
    var go = {}; for (var j = 0; j < 8; j++) (function (j) { go[j] = function (mv) { sc.go(j, mv); draw(j, mv); }; })(j);
    return { bare: 1, go: go, s: t.light() + sc.html + t.name(84, 86, ['The agent', 'loop'], ['A model picks a step,', 'your code does it, and again'], { on: 6, wait: '@agent+300' }, '@picks', 104) + t.promise(92, 462, [['Write the loop', '@write'], ['Stop it in time', '@stop'], ['Check its work', '@check']], 7) };
  };
})();
