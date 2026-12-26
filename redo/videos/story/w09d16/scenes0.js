/* Step 1, the opening in three parts: a customer at the bus stop, the phone with an old rule, and behind the scene the six steps of the answer as a graph. One step used an old page. After the repair, the code runs all six again.
   At the title, only the three steps that the fault can reach run again, and the other three keep their result. */
(function () {
  var k = KIT, S = k.S, t = k.studio, NAME = { plan: 'Plan', yes: 'Source 1', no: 'Source 2', fee: 'Fees', memo: 'Memo', check: 'Check' }, ORD = ['plan', 'yes', 'no', 'fee', 'memo', 'check'], RUN = ['yes', 'memo', 'check'], sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, H = 66, ST = 96, bw = (w - 28) / 3, cx = x + w / 2, u = y + 4 * ST;
    var at = function (n) { return n === 'plan' ? [x, y, w] : n === 'memo' ? [x, y + 2 * ST, w] : n === 'check' ? [x, y + 3 * ST, w] : [x + { yes: 0, no: 1, fee: 2 }[n] * (bw + 14), y + ST, bw]; };
    var bus = function (v) { return 'M' + cx + ' ' + v + 'v30M' + (x + bw / 2) + ' ' + (v + 15) + 'H' + (x + w - bw / 2) + 'M' + (x + bw / 2) + ' ' + (v + 15) + 'v15M' + (x + w - bw / 2) + ' ' + (v + 15) + 'v15'; }, bus2 = 'M' + (x + bw / 2) + ' ' + (y + ST + H) + 'v15M' + cx + ' ' + (y + ST + H) + 'v30M' + (x + w - bw / 2) + ' ' + (y + ST + H) + 'v15M' + (x + bw / 2) + ' ' + (y + ST + H + 15) + 'H' + (x + w - bw / 2);
    var num = function (id, n, c) { return T.g(id, T.row(x + w - 66, u, 104, n, 56, { b: 2, w: 46, al: 'right', c: c })); };
    return T.top('h1', '6', 'steps made this answer') + T.top('h2', '6', 'steps run again', T.CLAY) + T.top('h3', '3', 'steps run again')
      + T.svg('<path d="' + bus(y + H) + bus2 + 'M' + cx + ' ' + (y + 2 * ST + H) + 'v30" stroke="' + T.BLUE + '" stroke-width="3.5" fill="none"/>')
      + ORD.map(function (n) { var a = at(n), lay = function (c, f) { return T.bar(c + n, a[0], a[1], a[2], H, '', { fill: f }); }; return T.g('s' + n, lay('w', '#F3F6FB') + lay('r', '#C6D9F6') + (n === 'yes' ? lay('b', '#F6D5CB') : '') + (RUN.indexOf(n) < 0 ? lay('g', '#CFE8DF') : '') + T.g('t' + n, T.row(a[0], a[1], H, NAME[n], 25, { b: 1, w: a[2], al: 'center' })) + (n === 'yes' ? T.g('old', T.row(a[0], a[1], H, 'Old page', 25, { b: 1, w: a[2], al: 'center', c: T.CLAY })) : ''), a[0] + a[2] / 2, a[1] + H / 2); }).join('')
      + T.bar('p0', x, u, w, 104, '', { fill: '#F3F6FB' }) + T.bar('p1', x, u, w, 104, '', { fill: '#F6D5CB' }) + T.bar('p2', x, u, w, 104, '', { fill: '#CFE8DF' }) + T.row(x + 22, u, 104, 'Steps that you pay for again', 22.5) + [0, 1, 2, 3, 4, 5, 6].map(function (n) { return num('n' + n, n, n ? T.CLAY : 0); }).join('') + num('nn', 3);
  };
  sc = k.scr({ id: 'g1', pair: 'cu4-bus', clean: 1, tag: 'Customer', app: 'Bill app', sad: [2, '@old'], three: [3, '@app'], off: [5, '@graph'], panel: panel,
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
  sc.play('h1', {}, [[4, '@runs', NO, 140]]); sc.play('h2', NO, [[4, '@runs', ON, 280, -160], [5, '@again', NO, 140, 300]]); sc.play('h3', NO, [[5, '@again', ON, 280, 140]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Graph', 'repair'], ['Run again only', 'what the fault can reach'], { on: 5, wait: '@graph+300' }, '@again', 104) + t.promise(92, 462, [['Find the steps', '@find'], ['Keep the good ones', '@keep'], ['When an old check counts', '@old']], 6) };
  };
})();
