/* Step 1, the opening in three parts: a customer on the platform, the phone with a wrong total, and behind the scene the list of the payments. The search takes four rows, and one of them is from last year. A query takes each row of this year.
   The amounts are the example data of step 7. */
(function () {
  var k = KIT, S = k.S, t = k.studio, ROW = ['$38', '$36', '$39', '$41', '$42', '$47', '$52', '$49', '$44', '$40', '$38'], PICK = [3, 7, 8], N = 12, H = 52, STEP = 60, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, cw = (w - 10) / 2, sum = function (id, c, a, n, col) { return T.g(id, T.svg(T.box(x, y + 372, w, 116, 15, c, 1.3)) + T.t(x + 24, y + 386, a, 22, { c: col || T.MUT }) + T.t(x + 24, y + 416, n, 50, { b: 2, c: col, lh: 1.15 })); };
    return T.top('h1', '11', 'water payments this year') + T.top('h2', '4', 'rows for the total', T.CLAY) + T.top('h3', '', 'A query takes each row')
      + Array.apply(0, Array(N)).map(function (_, i) { var old = i === N - 1, X = x + (i % 2) * (cw + 10), v = y + Math.floor(i / 2) * STEP, lay = function (id, c) { return '<div class="a" id="' + T.id(id + i) + '" style="inset:0">' + T.svg(T.box(X, v, cw, H, 11, c, 1.2)) + '</div>'; };
        return T.svg(T.box(X, v, cw, H, 11, '#F3F6FB', 1.2)) + (old ? lay('r', '#F6D5CB') : lay('b', '#C6D9F6') + lay('g', '#CFE8DF')) + T.row(X + 18, v, H, old ? 'Last year' : 'Water', 22, { c: T.MUT }) + T.row(X + cw - 88, v, H, old ? '$37' : ROW[i], 23, { b: 2, w: 70, al: 'right' }); }).join('')
      + sum('s0', '#F3F6FB', 'The total', '?') + sum('s1', '#F6D5CB', 'The total of 4 rows', '$171', T.CLAY) + sum('s2', '#CFE8DF', 'The total of 11 rows', '$466', '#23614A');
  };
  sc = k.scr({ id: 'q1', pair: 'cu8-platform', clean: 1, tag: 'Customer', app: 'Bill app', sad: [4, '@right'], three: [4, '@four'], off: [5, '@query'], panel: panel,
    chat: [{ me: ['How much did I', 'pay for water', 'this year?'], on: [1, '@how'] }, { from: 'Help bot', it: ['You paid', '$171.'], think: [2, '@help'], on: [3, '@one'] }, { bad: 'Wrong', on: [4, '@right'] }] });
  sc.play('h1', {}, [[4, '@sounds', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[4, '@sounds', { o: 1 }, 260, -180], [5, '@query', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@query', { o: 1 }, 260, -180]]);
  for (var i = 0; i < N; i++) { var p = PICK.indexOf(i); if (i === N - 1) sc.fade('r' + i, 0, [[4, '@sounds', 1, 240, -900], [5, '@query', 0, 240, 0]]); else { sc.fade('b' + i, 0, p > -1 ? [[4, '@sounds', 1, 240, -p * 300]] : []); sc.fade('g' + i, 0, [[5, '@query', 1, 220, -500 - i * 90]]); } }
  sc.play('s0', {}, [[4, '@no', { o: 0 }, 160]]); sc.play('s1', { o: 0 }, [[4, '@no', { o: 1 }, 280, -100], [5, '@request', { o: 0 }, 160, -700]]); sc.play('s2', { o: 0 }, [[5, '@request', { o: 1 }, 300, -820]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Text to SQL'], ['A model writes the query,', 'the database adds each row'], { on: 5, wait: '@query+300' }, '@request', 92) + t.promise(92, 400, [['Let a model write the query', '@let'], ['Stop a bad one', '@stop'], ['Find a wrong one', '@find']], 6) };
  };
})();
