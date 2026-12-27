/* Step 1, the opening in three parts: a customer on the street, the phone with the AI helper, and behind the scene a running track with a finish line and the 36 runs of the test. Before the repair 14 runs stay on the track. After it all come over the line, and the number looks perfect.
   Then the wrong answers get counted: 15 before, 27 now. The harness, a frame around all runs, does not read the answers.
   At the end, at the words "what it cannot do", the part that is still missing is shown: a check. With it, the 27 wrong ones go to a person, and only the 9 right ones go to the customer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, ALL = [], i, sc;
  // the runs with no answer before the repair (14), the wrong answers before it (15), and the new wrong ones after it (12, all of them runs that had no answer)
  var NONE = [1, 4, 6, 9, 13, 15, 18, 20, 23, 26, 28, 31, 33, 35], OLD = [0, 3, 5, 7, 8, 11, 12, 16, 17, 21, 22, 24, 27, 30, 34], NEW = NONE.slice(0, 12);
  for (i = 0; i < 36; i++) ALL.push(i);
  // the panel is a running track, seen from above: six lanes and the finish line. Each run is one runner. What has no answer stays on the track, what comes to an end stands behind the line. BACK = how far a runner with no answer is behind its place
  var LW = 72, PT = 45, COL = {}, BACK = {}, WIDE = 6 * LW, FIN = 6 * PT + 8;
  NONE.forEach(function (i) { var c = i % 6, n = COL[c] = (COL[c] || 0) + 1; BACK[i] = FIN + 22 + (n - 1) * 41 + [6, 0, 14, 2, 10, 4][c] - Math.floor(i / 6) * PT; });
  var WRONG = OLD.concat(NEW).sort(function (a, b) { return a - b; }), RIGHT = ALL.filter(function (i) { return WRONG.indexOf(i) < 0; });
  var AWAY = function (j) { var i = WRONG[j]; return { x: 28 + (j % 9) * 47 - (i % 6 + .5) * LW, y: FIN + 53 + Math.floor(j / 9) * 40 - 4 - (Math.floor(i / 6) + .5) * PT }; };
  var panel = function (B, T) {
    var d = T.d, x = B.x + (B.w - WIDE) / 2, y = B.y + 96, X = function (i) { return x + (i % 6 + .5) * LW; }, Y = function (i) { return y + 4 + (Math.floor(i / 6) + .5) * PT; }, tr = y + FIN + 22, low = tr + 170, fy = B.y + 590;
    var says = function (i) { return d.line('M' + (X(i) - 9) + ' ' + (Y(i) - 4.5) + 'h18M' + (X(i) - 9) + ' ' + (Y(i) + 4.5) + 'h11', '#fff', 3); };
    var sum = function (id, u, a, b) { return T.svg(T.box(u, fy, 208, 42, 5, '#fff', 1.4)) + T.row(u + 16, fy, 42, a, 23, { c: T.MUT }) + T.g(id, T.row(u + 100, fy, 42, b, 23, { b: 2, c: T.CLAY, w: 94, al: 'right' })); };
    return T.top('h1', '22', 'of 36 runs end') + T.top('h2', '36', 'of 36 runs end', '#2F7D55') + T.top('h3', '15', 'wrong answers before', T.CLAY) + T.top('h4', '27', 'wrong answers now', T.CLAY) + T.top('h5', '27', 'wrong: nobody reads them', T.CLAY) + T.top('h7', '', 'The harness: all runs end') + T.top('h6', '', 'Still missing: a check')
      + T.svg(T.box(x, y, WIDE, FIN, 0, '#fff', 0) + T.box(x, tr, WIDE, low - tr, 0, d.c.mid, 0) + d.many(5, function (i) { return d.line('M' + (x + (i + 1) * LW) + ' ' + y + 'v' + FIN, '#DCE6F6', 2) + d.line('M' + (x + (i + 1) * LW) + ' ' + tr + 'V' + low, '#fff', 3); }) + d.line('M' + x + ' ' + (low - 34) + 'h' + WIDE, '#fff', 3)
        + T.box(x, y + FIN, WIDE, 22, 0, '#fff', 0) + d.many(72, function (i) { var r = i % 2, c = Math.floor(i / 2); return '<rect x="' + (x + c * 12) + '" y="' + (y + FIN + ((c + r) % 2) * 11) + '" width="12" height="11" fill="' + (r ? '#fff' : T.INK) + '"/>'; }) + T.box(x, y, WIDE, low - y, 0, 'none', 1.8) + d.line('M' + x + ' ' + (y + FIN) + 'h' + WIDE + 'm0 22h' + -WIDE, 0, 1.4)
        + ALL.map(function (i) { return d.disc(X(i), Y(i), 4, '#DCE6F6', 0); }).join(''))
      + T.g('ln', d.many(6, function (i) { return T.row(x + i * LW, low - 33, 32, '' + (i + 1), 21, { b: 2, w: LW, al: 'center' }); }))
      + T.g('tray', T.svg(T.box(x, y + FIN, WIDE, low - y - FIN, 0, d.c.blue, 1.8)) + T.row(x, low - 35, 32, 'A person reads these', 21, { b: 1, w: WIDE, al: 'center' }))
      + ALL.map(function (i) { var no = NONE.indexOf(i) >= 0, wr = OLD.indexOf(i) >= 0 || NEW.indexOf(i) >= 0; return T.g((no ? 'n' : 'a') + i, T.svg(d.disc(X(i), Y(i), 18, no ? '#fff' : T.BLUE, 1.5)) + (no ? T.g('e' + i, T.svg(d.disc(X(i), Y(i), 18, T.BLUE, 1.5) + says(i))) : T.svg(says(i)))) + (wr ? T.g('v' + i, T.g('w' + i, T.svg(d.disc(X(i), Y(i), 18, d.c.clay, 1.5) + T.cross(X(i), Y(i), 11.5)))) : T.g('g' + i, T.svg(d.disc(X(i), Y(i), 18, d.c.green, 1.5) + T.tick(X(i), Y(i), 12)))); }).join('')
      + T.g('ck', T.svg(T.box(x - 1, y + FIN - 3, WIDE + 2, 34, 0, d.c.ok, 1.6)) + T.row(x, y + FIN - 3, 34, 'Check', 22, { b: 2, c: '#fff', w: WIDE, al: 'center' }))
      + T.g('sb', sum('s1', x, 'Before', '15 wrong') + sum('s2', x + WIDE - 208, 'Now', '27 wrong')) + T.g('out', T.svg(T.box(x, fy, WIDE, 42, 5, d.c.green, 1.4)) + T.row(x, fy, 42, 'With it, only the 9 right go out', 23, { b: 2, c: '#1F5B3E', w: WIDE, al: 'center' }))
      + T.g('ring', T.svg(T.box(x - 9, y - 9, WIDE + 18, low - y + 18, 9, 'none', 5, T.BLUE)));
  };

  sc = k.scr({ id: 'c1', open: 1, pair: 'customer-street', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your bank', sad: [3, '@no'], three: [1, '@test'], off: [6, '@harness'], cue: { want: ['Payment found', [3, '@paid']], got: ['No payment', [3, '@no']] }, ray: [1, '@writes'], small: .9, gap: 34, panel: panel,
    chat: [{ from: 'AI helper', it: ['Hello! How', 'can I help?'], on: [0, ''] }, { me: ['I paid my bill.'], on: [3, '@paid'] }, { from: 'AI helper', it: ['We have no', 'payment.'], think: [3, '@say'], on: [3, '@have'] }, { bad: 'Wrong', on: [4, '@wrong'] }] });
  var OFF = { o: 0 }, ON = { o: 1 };
  ALL.forEach(function (i) {
    var n = NONE.indexOf(i), a = OLD.indexOf(i), b = NEW.indexOf(i);
    if (n >= 0) { sc.play('n' + i, { y: BACK[i] }, [[2, '@all', { y: 0 }, 620, 200 - n * 70], [4, '@before', { y: BACK[i] }, 420], [5, '@now', { y: 0 }, 420, 100]].concat(b >= 0 ? [[7, '@cannot', { o: 0 }, 20, -200]] : [])); sc.fade('e' + i, 0, [[2, '@all', 1, 200, -380 - n * 70], [4, '@before', 0, 200], [5, '@now', 1, 200, -220]]); }
    if (a >= 0) sc.fade('w' + i, 0, [[4, '@fifteen', 1, 220, 300 - a * 60]]);
    if (b >= 0) sc.fade('w' + i, 0, [[5, '@twenty', 1, 220, 100 - b * 70]]);
  });
  var h = [['h1', 0, [2, '@all']], ['h2', [2, '@all'], [4, '@before']], ['h3', [4, '@before'], [5, '@twenty']], ['h4', [5, '@twenty'], [5, '@nobody']], ['h5', [5, '@nobody'], [6, '@harness']], ['h7', [6, '@harness'], [7, '@cannot']], ['h6', [7, '@cannot'], 0]];
  h.forEach(function (q) { var K = []; if (q[1]) K.push([q[1][0], q[1][1], ON, 260]); if (q[2]) K.push([q[2][0], q[2][1], OFF, 160, 160]); sc.play(q[0], q[1] ? OFF : {}, K); });
  sc.play('s1', { in: 1 }, [[4, '@fifteen', {}]]); sc.play('s2', { in: 1 }, [[5, '@twenty', {}]]); sc.play('ring', OFF, [[6, '@code', ON, 400]]);
  // the cure: the check comes in, the wrong ones go under it to a person, the right ones get green
  sc.play('ck', OFF, [[7, '@cannot', ON, 260]]); ['ln', 'sb'].forEach(function (id) { sc.play(id, {}, [[7, '@cannot', OFF, 160]]); }); sc.play('tray', OFF, [[7, '@cannot', ON, 200, 60]]); sc.play('out', OFF, [[7, '@cannot', ON, 300, -1100]]);
  WRONG.forEach(function (i, j) { sc.play('v' + i, {}, [[7, '@cannot', AWAY(j), 560, -240 - j * 16]]); });
  OLD.forEach(function (i) { sc.play('a' + i, {}, [[7, '@cannot', OFF, 20, -200]]); });
  RIGHT.forEach(function (i, j) { sc.fade('g' + i, 0, [[7, '@cannot', 1, 220, -700 - j * 40]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Put the helper', 'in a harness'], ['All the code around the model'], { on: 6, wait: '@harness+300' }, '@code', 92) + t.promise(92, 400, [['Build a harness', '@build'], ['Test it with a crash', '@crash'], ['See what it cannot do', '@cannot']], 7) };
  };
})();
