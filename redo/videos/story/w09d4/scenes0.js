/* Step 1, the opening in three parts: a customer at his kitchen table, the phone with the question, his yes and the payment, and behind the scene two slips side by side: his yes and the payment. The yes has no amount, and the payment is ten times too large.
   At the title code stops the payment, puts the exact amount on the slip of the yes, compares the two, and pays only that. */
(function () {
  var k = KIT, S = k.S, t = k.studio, CW = 190, GAP = 32, TO = 68, TH = 112, AM = 194, AH = 178, FT = 388, FH = 98, G = '#CFE8DF', C = '#F6D5CB', GT = '#1F5F40', CL = '#A03E28', sc;
  var FOOT = [['f0', 'The app paid', '#DCE5F2', '#17233F'], ['f1', 'There was a yes, so it paid', '#DCE5F2', '#17233F'], ['f2', 'Nobody compared the two', C, CL], ['f3', 'Code stops the payment', '#2E5FB4', '#fff'], ['f4', 'The same amount: paid', G, GT]];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, X = [x, x + CW + GAP], cx = x + w / 2, cy = y + AM + AH / 2;
    var lay = function (id, i, c) { return T.g(id, T.svg(T.box(X[i], y + AM, CW, AH, 13, c, 1.3))); }, mid = function (id, i, s, z, c, v) { return T.g(id, T.row(X[i] + 10, y + AM + (v || 62), 60, s, z, { b: 2, c: c, w: CW - 20, al: 'center' })); };
    var sign = function (id, c, s) { return T.g(id, T.svg('<circle cx="' + cx + '" cy="' + cy + '" r="27" fill="' + c + '" stroke="#fff" stroke-width="4"/>' + s), cx, cy); }, bars = '<path d="M' + (cx - 11) + ' ' + (cy - 6) + 'h22M' + (cx - 11) + ' ' + (cy + 6) + 'h22" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>';
    return T.top('h1', '', 'His yes and the payment') + T.top('h2', '', 'Stop, show, pay only that')
      + ['His yes', 'The payment'].map(function (q, i) { return T.svg(T.box(X[i], y, CW, 56, 13, '#C6D9F6', 1.3) + T.box(X[i], y + TO, CW, TH, 13, '#F3F6FB', 1.3) + T.box(X[i], y + AM, CW, AH, 13, '#F3F6FB', 1.3)) + T.row(X[i] + 10, y, 56, q, 24, { b: 2, w: CW - 20, al: 'center' }) + T.t(X[i] + 10, y + TO + 18, 'To', 21, { c: T.MUT, w: CW - 20, al: 'center' }) + T.t(X[i] + 10, y + TO + 49, 'City Power', 26, { b: 2, w: CW - 20, al: 'center' }); }).join('')
      + lay('lc', 0, C) + lay('lg', 0, G) + lay('rc', 1, C) + lay('rg', 1, G) + [0, 1].map(function (i) { return T.t(X[i] + 10, y + AM + 20, 'Amount', 21, { c: '#3D4C6B', w: CW - 20, al: 'center' }); }).join('')
      + mid('none', 0, 'No amount', 24, CL) + mid('big', 1, '$842.00', 31, '#17233F') + mid('bigc', 1, '$842.00', 31, CL) + mid('ten', 1, '10 times', 22, CL, 108) + mid('ok1', 1, '$84.20', 31, GT) + mid('ok0', 1, '$84.20', 31, GT)
      + sign('q', '#B24A31', '<path d="M' + (cx - 11) + ' ' + (cy - 6) + 'h22M' + (cx - 11) + ' ' + (cy + 6) + 'h22M' + (cx + 8) + ' ' + (cy - 15) + 'l-16 30" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>') + sign('e', '#2F7D55', bars)
      + FOOT.map(function (q) { return T.g(q[0], T.svg(T.box(x, y + FT, w, FH, 14, q[2], 1.4)) + T.row(x + 12, y + FT, FH, q[1], 25, { b: 2, c: q[3], w: w - 24, al: 'center' })); }).join('');
  };
  sc = k.scr({ id: 'd1', pair: 'cu6-table', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [3, '@eight'], three: [4, 0], off: [6, '@approval'], panel: panel,
    chat: [{ it: ['Pay City Power?'], think: [1, '@agent'], on: [1, '@city'] }, { me: ['Yes.'], on: [1, '@yes'] }, { from: 'City Power', it: ['Bill: $84.20'], on: [2, '@eighty'] }, { from: 'Bill app', it: ['Paid: $842.00'], think: [3, 0], on: [3, '@eight'] }, { bad: '10 times too much', on: [3, '@dollars'] }] });
  var life = function (id, a, z) { sc.play(id, { o: 0 }, (a ? [[a[0], a[1], { o: 1 }, 280, a[2] || 0]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180, z[2] || 0]] : [])); };
  sc.play('h1', {}, [[6, '@approval', { o: 0 }, 180, 100]]); life('h2', [6, '@approval', -150]);
  ['none', 'lc'].forEach(function (q) { life(q, [4, '@amount', 100], [6, '@shows', 0]); });
  sc.play('big', {}, [[4, '@asked', { o: 0 }, 180]]); ['bigc', 'rc', 'ten'].forEach(function (q) { life(q, [4, '@asked', q === 'ten' ? -300 : 0], [6, '@stops', -350]); });
  sc.play('q', { s: .4, o: 0 }, [[5, '@nobody', { s: 1, o: 1 }, 300, 0], [6, '@stops', { o: 0 }, 180, 100]]); sc.play('e', { s: .4, o: 0 }, [[6, '@pays', { s: 1, o: 1 }, 300, 350]]);
  // the exact amount stands on the payment, and a copy of it goes to the slip of the yes
  life('ok1', [6, '@stops', -560]); sc.play('ok0', { o: 0 }, [[6, '@shows', { o: 1 }, 40, 60], [6, '@shows', { x: -CW - GAP }, 640, -20]]); life('lg', [6, '@shows', -460]); life('rg', [6, '@stops', -480]);
  sc.play('f0', {}, [[5, '@yes', { o: 0 }, 180, 150]]); life('f1', [5, '@yes', 0], [5, '@nobody', 150]); life('f2', [5, '@nobody', 0], [6, '@stops', 150]); life('f3', [6, '@stops', 0], [6, '@pays', 150]); life('f4', [6, '@pays', 0]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Human', 'approval'], ['Stop, show the exact request,', 'and run only that'], { on: 6, wait: '@approval+300' }, '@stops', 104) + t.promise(92, 480, [['What a yes must hold', '@hold'], ['What code checks', '@checks'], ['Where to add this stop', '@add']], 7) };
  };
})();
