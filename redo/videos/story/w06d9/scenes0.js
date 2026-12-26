/* Step 1, the opening in three parts: a customer on the platform, the phone with a wrong total, and behind the scene the open ledger of the payments. The search is a mask with four holes: it shows four rows, and one of them is from last year. A query takes each row of this year.
   The amounts are the example data of step 7. */
(function () {
  var k = KIT, S = k.S, t = k.studio, ROW = ['$38', '$36', '$39', '$41', '$42', '$47', '$52', '$49', '$44', '$40', '$38'], PICK = [3, 7, 8], N = 12, H = 64, sc;
  // the panel is an open ledger with six rows on each page. The search is a mask over it: it has four holes and shows only four rows
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 100, pw = (w - 20) / 2, X = function (i) { return x + 10 + (i % 2) * pw; }, V = function (i) { return y + 30 + Math.floor(i / 2) * H; }, h = 6 * H + 38, sy = B.y + 548;
    var hole = function (i) { return 'M' + (X(i) + 8) + ' ' + (V(i) + 5) + 'v' + (H - 10) + 'h' + (pw - 16) + 'v' + (10 - H) + 'Z'; };
    var sum = function (id, c, a, n, col) { return T.g(id, T.svg(d.box(x, sy, w, 84, 3, c, 1.4) + d.line('M' + (x + w - 128) + ' ' + (sy + 68) + 'h108M' + (x + w - 128) + ' ' + (sy + 73) + 'h108', col, 1.6)) + T.row(x + 22, sy, 82, a, 24, { c: col || T.MUT }) + T.row(x + w - 170, sy + 6, 60, n, 48, { b: 2, c: col, w: 150, al: 'right' })); };
    return T.top('h1', '11', 'water payments this year') + T.top('h2', '4', 'rows for the total', T.CLAY) + T.top('h3', '', 'A query takes each row')
      + T.svg(d.box(x, y, w, h + 8, 7, d.c.mid, 1.8) + d.box(x + 7, y + 6, w - 14, h, 2, '#fff', 1.1) + [[x + 10, 1], [x + w - 10, -1]].map(function (q) { var m = x + w / 2; return d.shape('M' + q[0] + ' ' + (y + 6) + 'H' + (m - q[1] * 44) + 'Q' + (m - q[1] * 8) + ' ' + (y + 6) + ' ' + m + ' ' + (y + 22) + 'V' + (y + h + 2) + 'H' + q[0] + 'Z', '#fff', 1.4); }).join(''))
      + Array.apply(0, Array(N)).map(function (_, i) { var old = i === N - 1, lay = function (id, c) { return '<div class="a" id="' + T.id(id + i) + '" style="inset:0">' + T.svg(d.box(X(i) + 1, V(i) + 1, pw - 2, H - 2, 0, c, 0)) + '</div>'; };
        return (old ? lay('r', d.c.clay) : lay('b', '#C6D9F6') + lay('g', d.c.green)) + T.g('k' + i, T.row(X(i) + 20, V(i), H, old ? 'Last year' : 'Water', 22, { c: T.MUT }) + T.row(X(i) + pw - 86, V(i), H, old ? '$37' : ROW[i], 24, { b: 2, w: 66, al: 'right' })); }).join('')
      + T.svg(d.many(7, function (q) { return d.line('M' + (x + 11) + ' ' + (y + 30 + q * H) + 'H' + (x + w - 11), '#AFC0DE', 1.2); }) + d.line('M' + (x + 10 + pw - 82) + ' ' + (y + 7) + 'v' + (h - 6) + 'M' + (x + 10 + 2 * pw - 82) + ' ' + (y + 7) + 'v' + (h - 6), '#AFC0DE', 1.2) + [-5, 5].map(function (q) { return d.line('M' + (x + w / 2 + q) + ' ' + (y + 21) + 'v' + (h - 20), '#D3DEF0', 1.4); }).join('') + d.line('M' + (x + w / 2) + ' ' + (y + 22) + 'v' + (h - 20), 0, 1.6))
      + T.g('mask', T.svg(d.shape('M' + (x + 13) + ' ' + (y + 28) + 'H' + (x + w - 13) + 'V' + (y + h - 3) + 'H' + (x + 13) + 'Z' + PICK.concat(N - 1).map(hole).join(''), d.c.deep, 1.6)) + T.t(x + 26, y + 44, 'The search', 27, { b: 2, c: '#fff' }), x + w / 2, y + h / 2)
      + sum('s0', '#fff', 'The total', '?') + sum('s1', d.c.clay, 'The total of 4 rows', '$171', T.CLAY) + sum('s2', d.c.green, 'The total of 11 rows', '$466', '#23614A');
  };
  sc = k.scr({ id: 'q1', open: 1, pair: 'cu8-platform', clean: 1, tag: 'Customer', app: 'Bill app', sad: [4, '@right'], three: [2, '@this'], off: [5, '@query'], cue: { want: ['$466', [4, '@four']], got: ['$171', [3, '@seventy']] }, panel: panel,
    chat: [{ me: ['How much did I', 'pay for water', 'this year?'], on: [1, '@how'] }, { from: 'Help bot', it: ['You paid', '$171.'], think: [2, '@help'], on: [3, '@one'] }, { bad: 'Wrong', on: [4, '@right'] }] });
  sc.play('h1', {}, [[2, '@finds', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[2, '@finds', { o: 1 }, 260, -180], [5, '@query', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@query', { o: 1 }, 260, -180]]);
  for (var i = 0; i < N; i++) { var p = PICK.indexOf(i); if (i === N - 1) sc.fade('r' + i, 0, [[2, '@finds', 1, 240, -900], [5, '@query', 0, 240, 0]]); else { sc.fade('b' + i, 0, p > -1 ? [[2, '@finds', 1, 240, -p * 300]] : []); sc.fade('g' + i, 0, [[5, '@query', 1, 220, -500 - i * 90]]); } }
  sc.play('mask', { y: 26, o: 0 }, [[2, '@finds', { y: 0, o: 1 }, 420, 200], [5, '@query', { y: 26, o: 0 }, 300, 100]]);
  sc.play('k0', {}, [[2, '@finds', { o: 0 }, 160, 260], [5, '@query', { o: 1 }, 200, -160]]);      // it lies below the words on the mask
  sc.play('s0', {}, [[3, '@one', { o: 0 }, 160]]); sc.play('s1', { o: 0 }, [[3, '@one', { o: 1 }, 280, -100], [5, '@request', { o: 0 }, 160, -700]]); sc.play('s2', { o: 0 }, [[5, '@request', { o: 1 }, 300, -820]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Text to SQL'], ['A model writes the query,', 'the database adds each row'], { on: 5, wait: '@query+600' }, '@request', 92) + t.promise(92, 400, [['Let a model write the query', '@let'], ['Stop a bad one', '@stop'], ['Find a wrong one', '@find']], 6) };
  };
})();
