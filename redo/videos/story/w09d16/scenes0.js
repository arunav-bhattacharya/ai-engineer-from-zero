/* Step 1, the opening in three parts: a customer at the bus stop, the phone with an old rule, and behind the scene the six steps of the answer as a tree: the trunk is the plan, three branches, and the crown is the memo and the check. One branch used an old page. After the repair, the code runs all six again.
   At the title, only the three parts that the fault can reach grow again, and the other three keep their result. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NAME = { plan: 'Plan', yes: 'Source 1', no: 'Source 2', fee: 'Fees', memo: 'Memo', check: 'Check' }, ORD = ['plan', 'yes', 'no', 'fee', 'memo', 'check'], RUN = ['yes', 'memo', 'check'], sc;
  // the panel is a tree in a tub: the trunk is the plan, three branches grow from it, and the crown above them is the memo and the check. A step that runs again is a part of the tree that grows again. The tub counts what you pay for
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, w = B.w, y = B.y, cx = x + w / 2, X = [cx - 153, cx, cx + 153], u = y + 574;
    // the leaves: a flat lower edge and n round bumps above it. at(n) = the middle, the upper edge, the width, the height, the bumps
    var at = { plan: [cx, y + 462, 110, 102], yes: [X[0], y + 334, 142, 78, 4], no: [X[1], y + 334, 142, 78, 4], fee: [X[2], y + 334, 142, 78, 4], memo: [cx, y + 208, 396, 94, 8], check: [cx, y + 92, 236, 86, 5] };
    var part = function (n, c) { var a = at[n], l = a[0] - a[2] / 2, r = l + a[2], v = a[1], b = v + a[3], m = a[4], s = '', i, q, X0, Y0, X1, Y1;
      if (n === 'plan') return d.shape('M' + (cx - 42) + ' ' + v + 'C' + (cx - 40) + ' ' + (v + 60) + ' ' + (cx - 46) + ' ' + (b - 22) + ' ' + (cx - 66) + ' ' + b + 'H' + (cx + 66) + 'C' + (cx + 46) + ' ' + (b - 22) + ' ' + (cx + 40) + ' ' + (v + 60) + ' ' + (cx + 42) + ' ' + v + 'Z', c, 1.6);
      X0 = l + 10; Y0 = v + 38; s = 'M' + (l + 20) + ' ' + b + 'A' + 21 + ' ' + 21 + ' 0 0 1 ' + X0 + ' ' + Y0;
      for (i = 1; i <= m; i++) { q = i / m; X1 = l + 10 + q * (a[2] - 20); Y1 = v + 38 - 22 * Math.sin(q * Math.PI); var g = Math.hypot(X1 - X0, Y1 - Y0) * .56; s += 'A' + g.toFixed(1) + ' ' + g.toFixed(1) + ' 0 0 1 ' + X1.toFixed(1) + ' ' + Y1.toFixed(1); X0 = X1; Y0 = Y1; }
      return d.shape(s + 'A21 21 0 0 1 ' + (r - 20) + ' ' + b + 'Z', c, 1.6); };
    var wood = ['M' + (cx - 27) + ' ' + (y + 480) + 'C' + (cx - 27) + ' ' + (y + 430) + ' ' + X[0] + ' ' + (y + 456) + ' ' + X[0] + ' ' + (y + 404) + 'V' + (y + 290), 'M' + (cx + 27) + ' ' + (y + 480) + 'C' + (cx + 27) + ' ' + (y + 430) + ' ' + X[2] + ' ' + (y + 456) + ' ' + X[2] + ' ' + (y + 404) + 'V' + (y + 290), 'M' + cx + ' ' + (y + 480) + 'V' + (y + 160)];
    var num = function (id, n, c) { return T.g(id, T.row(x + w - 96, u, 58, n, 44, { b: 2, w: 60, al: 'right', c: c })); }, tub = function (id, c) { return T.g(id, T.svg(d.shape('M' + (x + 14) + ' ' + u + 'H' + (x + w - 14) + 'L' + (x + w - 24) + ' ' + (y + 632) + 'H' + (x + 24) + 'Z', c, 1.6))); };
    return T.top('h1', '6', 'steps made this answer') + T.top('h2', '6', 'steps run again', T.CLAY) + T.top('h2n', '6', 'steps run again') + T.top('h3', '3', 'steps run again')
      + T.svg(wood.map(function (q) { return d.line(q, T.INK, 19); }).join('') + wood.map(function (q) { return d.line(q, C.mid, 15.8); }).join(''))
      + ORD.map(function (n) { var a = at[n], z = n === 'plan' ? 8 : n === 'memo' || n === 'check' ? 14 : 16, lay = function (c, f) { return T.g(c + n, T.svg(part(n, f))); }, tx = function (s, c) { return T.row(a[0] - 70, a[1] + z, a[3] - z, s, 24, { b: 1, w: 140, al: 'center', c: c }); };
        return T.g('s' + n, lay('w', '#fff') + lay('r', '#C6D9F6') + (n === 'yes' ? lay('b', C.clay) : '') + (RUN.indexOf(n) < 0 ? lay('g', C.green) : '') + T.g('t' + n, tx(NAME[n])) + (n === 'yes' ? T.g('old', tx('Old page', T.CLAY)) : ''), a[0], a[1] + a[3]); }).join('')
      + tub('p0', '#fff') + tub('p1', C.clay) + tub('p2', C.green) + T.svg(d.box(x + 4, y + 562, w - 8, 14, 3, C.mid, 1.6)) + T.row(x + 40, u, 58, 'Steps that you pay for again', 22.5) + [0, 1, 2, 3, 4, 5, 6].map(function (n) { return num('n' + n, n, n ? T.CLAY : 0); }).join('') + num('nn', 3);
  };
  sc = k.scr({ open: 1, id: 'g1', pair: 'cu4-bus', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@old'], three: [3, '@app'], off: [5, '@graph'], cue: { want: ['Repair one step', [4, '@repair']], got: ['All 6 run again', [4, '@six']] }, panel: panel,
    chat: [{ me: ['I pay one day', 'late. Is there', 'a late fee?'], on: [1, '@do'] }, { from: 'Bill app', it: ['Yes, $5.'], think: [2, '@app'], on: [2, '@five'] }, { bad: 'An old rule', on: [2, '@old'] }, { ok: 'Now: 3 days free', on: [2, '@three'] }] });
  var NO = { o: 0 }, ON = { o: 1 };
  ORD.forEach(function (n, i) {
    var hop = [4, '@runs', { s: 1.05 }, 160, -i * 230], fix = n === 'yes' ? 0 : RUN.indexOf(n), again = fix < 0 ? [] : [[5, '@again', { s: 1.05 }, 180, -fix * 420], [5, '@again', { s: 1 }, 220]];
    sc.play('s' + n, { in: 1 }, [[3, '@six', {}, 280, 500 - i * 110], hop, [4, '@runs', { s: 1 }, 200]].concat(again));
    // blue = this step runs again, green = its result stays
    sc.fade('r' + n, 0, [[4, '@runs', 1, 220, -i * 230], [5, '@again', RUN.indexOf(n) < 0 ? 0 : 1, 260, 300]]); if (RUN.indexOf(n) < 0) sc.fade('g' + n, 0, [[5, '@again', 1, 300, 500]]);
  });
  sc.fade('byes', 0, [[3, '@one', 1], [4, '@repair', 0]]);
  sc.play('tyes', {}, [[3, '@one', NO, 140], [4, '@repair', ON, 260, -160]]); sc.play('old', NO, [[3, '@one', ON, 260, -160], [4, '@repair', NO, 140]]);
  for (var i = 0; i < 7; i++) sc.play('n' + i, i ? NO : {}, (i ? [[4, '@runs', ON, 10, -(i - 1) * 230]] : []).concat([i < 6 ? [4, '@runs', NO, 10, -i * 230] : [5, '@again', NO, 140, 300]]));
  sc.play('nn', NO, [[5, '@again', ON, 260, 140]]); sc.fade('p1', 0, [[4, '@pay', 1], [5, '@again', 0, 260, 300]]); sc.fade('p2', 0, [[5, '@again', 1, 300, 300]]);
  sc.play('h1', {}, [[4, '@runs', NO, 140]]); sc.play('h2', NO, [[4, '@runs', ON, 280, -160], [5, '@graph', NO, 180]]); sc.play('h2n', NO, [[5, '@graph', ON, 180], [5, '@again', NO, 140, 300]]); sc.play('h3', NO, [[5, '@again', ON, 280, 140]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Graph', 'repair'], ['Run again only', 'what the fault can reach'], { on: 5, wait: '@graph+300' }, '@again', 104) + t.promise(92, 462, [['Find the steps', '@find'], ['Keep the good ones', '@keep'], ['When an old check counts', '@old']], 6) };
  };
})();
