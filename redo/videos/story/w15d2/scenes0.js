/* Step 1, the opening in three parts: a customer on the street, the phone with the AI helper, and behind the scene the 36 runs of the test, one cell for each run. Before the repair 14 cells stay empty. After it all cells are full, and the number looks perfect.
   Then the wrong answers get counted: 15 before, 27 now. The harness, a frame around all runs, does not read the answers. */
(function () {
  var k = KIT, S = k.S, t = k.studio, C = 68, ALL = [], i, sc;
  // the runs with no answer before the repair (14), the wrong answers before it (15), and the new wrong ones after it (12, all of them runs that had no answer)
  var NONE = [1, 4, 6, 9, 13, 15, 18, 20, 23, 26, 28, 31, 33, 35], OLD = [0, 3, 5, 7, 8, 11, 12, 16, 17, 21, 22, 24, 27, 30, 34], NEW = NONE.slice(0, 12);
  for (i = 0; i < 36; i++) ALL.push(i);
  var panel = function (B, T) {
    var x = B.x + 24, y = B.y + 126, c2 = 197, fy = y + 6 * C + 6, X = function (i) { return x + i % 6 * C; }, Y = function (i) { return y + Math.floor(i / 6) * C; };
    var cell = function (id, i, fill, mark) { return T.g(id + i, T.svg(T.box(X(i), Y(i), C - 8, C - 8, 11, fill, 1.2) + (mark || ''))); };
    var sum = function (id, u, a, b, c, fill) { return T.svg('<rect x="' + u + '" y="' + fy + '" width="' + c2 + '" height="80" rx="12" fill="#FBFCFE" stroke="#8496B8" stroke-width="1.4"/>') + T.row(u + 18, fy + 8, 28, a, 21, { c: T.MUT }) + T.g(id, T.row(u + 18, fy + 36, 38, b, 27, { b: 2, c: c })); };
    return T.top('h1', '22', 'of 36 runs end') + T.top('h2', '36', 'of 36 runs end', '#2F7D55') + T.top('h3', '15', 'wrong answers before', T.CLAY) + T.top('h4', '27', 'wrong answers now', T.CLAY) + T.top('h5', '27', 'wrong: nobody reads them', T.CLAY)
      + ALL.map(function (i) { var cx = X(i) + 30, cy = Y(i) + 30, no = NONE.indexOf(i) >= 0; return T.svg('<rect x="' + X(i) + '" y="' + Y(i) + '" width="' + (C - 8) + '" height="' + (C - 8) + '" rx="11" fill="#FBFCFE" stroke="#8496B8" stroke-width="1.4" stroke-dasharray="5 5"/>') + cell(no ? 'n' : 'a', i, '#C6D9F6', '<path d="M' + (cx - 14) + ' ' + (cy - 7) + 'h28M' + (cx - 14) + ' ' + (cy + 7) + 'h18" stroke="' + T.BLUE + '" stroke-width="4" stroke-linecap="round"/>') + (OLD.indexOf(i) >= 0 || NEW.indexOf(i) >= 0 ? cell('w', i, '#F6D5CB', T.cross(cx, cy, 14)) : ''); }).join('')
      + sum('s1', x, 'Before the repair', '15 wrong', T.CLAY) + sum('s2', x + 6 * C - 8 - c2, 'After the repair', '27 wrong', T.CLAY)
      + T.g('ring', T.svg(T.box(x - 9, y - 9, 6 * C + 10, 6 * C + 10, 17, 'none', 5, T.BLUE)));
  };
  sc = k.scr({ id: 'c1', pair: 'customer-street', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your bank', sad: [3, '@no'], three: [1, '@test'], off: [6, '@harness'], ray: [1, '@writes'], small: .9, gap: 34, panel: panel,
    chat: [{ from: 'AI helper', it: ['Hello! How', 'can I help?'], on: [0, ''] }, { me: ['I paid my bill.'], on: [3, '@paid'] }, { from: 'AI helper', it: ['We have no', 'payment.'], think: [3, '@say'], on: [3, '@have'] }, { bad: 'Wrong', on: [4, '@wrong'] }] });
  var OFF = { o: 0 }, ON = { o: 1 };
  ALL.forEach(function (i) {
    var n = NONE.indexOf(i), a = OLD.indexOf(i), b = NEW.indexOf(i);
    sc.play((n >= 0 ? 'n' : 'a') + i, {}, []);
    if (n >= 0) sc.fade('n' + i, 0, [[2, '@all', 1, 240, -n * 70], [4, '@before', 0, 240], [5, '@now', 1, 240]]);
    if (a >= 0) sc.fade('w' + i, 0, [[4, '@fifteen', 1, 220, 300 - a * 60]]);
    if (b >= 0) sc.fade('w' + i, 0, [[5, '@twenty', 1, 220, 100 - b * 70]]);
  });
  var h = [['h1', 0, [2, '@all']], ['h2', [2, '@all'], [4, '@before']], ['h3', [4, '@before'], [5, '@twenty']], ['h4', [5, '@twenty'], [5, '@nobody']], ['h5', [5, '@nobody'], 0]];
  h.forEach(function (q) { var K = []; if (q[1]) K.push([q[1][0], q[1][1], ON, 260]); if (q[2]) K.push([q[2][0], q[2][1], OFF, 160, 160]); sc.play(q[0], q[1] ? OFF : {}, K); });
  sc.play('s1', { in: 1 }, [[4, '@fifteen', {}]]); sc.play('s2', { in: 1 }, [[5, '@twenty', {}]]); sc.play('ring', OFF, [[6, '@code', ON, 400]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Put the helper', 'in a harness'], ['All the code around the model'], { on: 6, wait: '@harness+300' }, '@code', 92) + t.promise(92, 400, [['Build a harness', '@build'], ['Test it with a crash', '@crash'], ['See what it cannot do', '@cannot']], 7) };
  };
})();
