/* Step 1, the opening in three parts: a customer at his kitchen table, the phone with the question, his yes and the payment, and behind the scene his yes as a contract with a signature, and the payment as a slip with a stamp. The contract has no amount, and the payment is ten times too large.
   At the title code stops the payment, puts the exact amount on the contract, compares the two, and pays only that. */
(function () {
  var k = KIT, S = k.S, t = k.studio, G = '#CFE8DF', GT = '#1F5F40', CL = '#A03E28', sc;
  // the panel has the shape of its topic: the yes is a contract with a line for the signature, the payment is a slip with a stamp. The two amounts stand one above the other, so that they can be compared
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, y = B.y, w = 452, ax = x + 226, aw = 202, mx = ax + aw / 2, a1 = y + 222, a2 = y + 464, sy = y + 411, py = y + 430;
    var amt = function (id, v, fill, c, q, z, dash) { return T.g(id, T.svg(dash ? T.dash(ax, v, aw, 54, 4, C.red).replace('#F3F6FB', fill) : T.box(ax, v, aw, 54, 4, fill, 1.6, c)) + (q ? T.row(ax, v, 54, q, z, { w: aw, al: 'center', b: 2, c: c }) : ''), mx, v + 27); };
    var sign = function (id, c, q) { return T.g(id, T.svg('<circle cx="' + mx + '" cy="' + sy + '" r="26" fill="' + c + '" stroke="#fff" stroke-width="4"/><path d="M' + (mx - 11) + ' ' + (sy - 6) + 'h22M' + (mx - 11) + ' ' + (sy + 6) + 'h22' + (q ? 'M' + (mx + 8) + ' ' + (sy - 15) + 'l-16 30' : '') + '" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>'), mx, sy); };
    var link = function (id, c) { return T.g(id, T.svg(d.line('M' + mx + ' ' + (a1 + 56) + 'V' + (a2 - 2), c, 4))); };
    var stamp = function (id, q, c) { return T.g(id, T.svg(T.box(x + 24, y + 540, 172, 58, 6, 'none', 3.4, c) + T.box(x + 30, y + 546, 160, 46, 3, 'none', 1.4, c)) + T.row(x + 30, y + 546, 46, q, 26, { w: 160, al: 'center', b: 2, c: c }), x + 110, y + 569); };
    return T.top('h1', '', 'His yes and the payment') + T.top('h3', '', 'Nobody compared the two', T.CLAY) + T.top('h2', '', 'Stop, show, pay only that')
      // the contract
      + T.svg(d.sheet(x, y + 92, w, 300, '#fff', 30) + d.line('M' + (x + 24) + ' ' + (y + 154) + 'H' + (x + w - 24), 0, 1.4) + d.line('M' + (x + 24) + ' ' + (y + 351) + 'H' + (x + 204), 0, 1.6)) + T.row(x + 24, y + 104, 44, 'His yes', 29, { b: 2 }) + T.row(x + 24, y + 166, 44, 'To', 23, { c: T.MUT }) + T.row(ax, y + 166, 44, 'City Power', 26, { b: 1, w: aw, al: 'center' }) + T.row(x + 24, a1, 54, 'Amount', 23, { c: T.MUT }) + T.row(x + 24, y + 354, 30, 'Signature', 20.5, { c: T.MUT })
      + T.g('si', T.svg(d.line('M' + (x + 44) + ' ' + (y + 304) + 'c6 14 12 22 18 20c8-3 14-20 17-28c-4 20-10 44-20 52c-7 5-12-1-6-8c10-10 26-10 36-20c6-6 4-14-1-13c-7 1-9 16-2 19c8 3 16-8 21-17c0 6 6 10 5 15c-2 6-10 5-12 1c12 2 24-4 34-10c10-5 22-6 36-4', T.BLUE, 3)), x + 110, y + 322)
      // the payment
      + T.svg(d.slip(x, py, w, 194, '#fff') + d.line('M' + (x + 24) + ' ' + (y + 526) + 'H' + (x + 196), '#8EA3C6', 1.3, '2 7')) + T.row(x + 24, y + 446, 40, 'The payment', 26, { b: 2 }) + T.row(x + 24, y + 484, 34, 'To City Power', 22, { c: T.MUT })
      + link('l0', C.red) + link('l1', C.ok) + amt('lb', a1, C.pale, '#8EA3C6') + amt('lc', a1, '#FBEAE4', CL, 'No amount', 25, 1) + amt('lg', a1, G, GT, '', 0) + amt('rb', a2, C.pale, '#17233F', '$842.00', 32) + amt('rc', a2, C.clay, CL, '$842.00', 32) + amt('rg', a2, G, GT, '$84.20', 32)
      + T.g('ok0', T.row(ax, a2, 54, '$84.20', 32, { w: aw, al: 'center', b: 2, c: GT })) + T.g('ten', T.row(ax, y + 528, 36, '10 times too much', 22, { w: aw, al: 'center', b: 1, c: CL }))
      + sign('q', C.red, 1) + sign('e', C.ok) + stamp('s0', 'Paid', T.INK) + stamp('s1', 'Stopped', T.BLUE) + stamp('s2', 'Paid', C.ok);
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'cu6-table', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [3, '@eight'], three: [4, 0], off: [6, '@approval'], cue: { want: ['$84.20', [2, '@eighty']], got: ['$842.00', [3, '@eight']] }, panel: panel,
    chat: [{ it: ['Pay City Power?'], think: [1, '@agent'], on: [1, '@city'] }, { me: ['Yes.'], on: [1, '@yes'] }, { from: 'City Power', it: ['Bill: $84.20'], on: [2, '@eighty'] }, { from: 'Bill app', it: ['Paid: $842.00'], think: [3, 0], on: [3, '@eight'] }, { bad: '10 times too much', on: [3, '@dollars'] }] });
  var life = function (id, a, z) { sc.play(id, { o: 0 }, (a ? [[a[0], a[1], { o: 1 }, 280, a[2] || 0]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180, z[2] || 0]] : [])); };
  sc.play('h1', {}, [[5, '@nobody', { o: 0 }, 160, 100]]); life('h3', [5, '@nobody', -80], [6, '@approval', 100]); life('h2', [6, '@approval', -150]);
  life('lc', [4, '@amount', 100], [6, '@shows', -300]); sc.play('rb', {}, [[4, '@asked', { o: 0 }, 180, -200]]); life('rc', [4, '@asked', 0], [6, '@stops', -480]); life('ten', [4, '@asked', -300], [6, '@stops', -350]);
  // the yes made the payment go: the signature moves one time, then the stamp comes down
  sc.play('si', {}, [[5, '@yes', { s: 1.12 }, 200], [5, '@yes', { s: 1 }, 260, -220]]); sc.play('s0', {}, [[5, '@paid', { s: 1.14 }, 160], [5, '@paid', { s: 1 }, 220, -180], [6, '@stops', { o: 0 }, 160]]);
  sc.play('l0', { o: 0 }, [[5, '@nobody', { o: 1 }, 260], [6, '@stops', { o: 0 }, 180, 100]]); sc.play('q', { s: .4, o: 0 }, [[5, '@nobody', { s: 1, o: 1 }, 300, 0], [6, '@stops', { o: 0 }, 180, 100]]);
  sc.play('s1', { s: 1.3, o: 0 }, [[6, '@stops', { s: 1, o: 1 }, 240, -160], [6, '@pays', { o: 0 }, 160, 150]]); sc.play('s2', { s: 1.3, o: 0 }, [[6, '@pays', { s: 1, o: 1 }, 240, 0]]);
  // the exact amount stands on the payment, and a copy of it goes up to the contract
  life('rg', [6, '@stops', -480]); sc.play('ok0', { o: 0 }, [[6, '@shows', { o: 1 }, 40, 60], [6, '@shows', { y: -242 }, 640, -20]]); life('lg', [6, '@shows', -460]); sc.play('e', { s: .4, o: 0 }, [[6, '@pays', { s: 1, o: 1 }, 300, 350]]); life('l1', [6, '@pays', 350]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Human', 'approval'], ['Stop, show the exact request,', 'and run only that'], { on: 6, wait: '@approval+300' }, '@stops', 104) + t.promise(92, 480, [['What a yes must hold', '@hold'], ['What code checks', '@checks'], ['Where to add this stop', '@add']], 7) };
  };
})();
