/* Step 1, the opening in three parts: a customer on the steps of his university, the phone with a blocked question, and behind the scene the guard: the desk of a gatekeeper with a list of forbidden words and a stamp. The honest message has a word of the list, so it is stamped and stays above.
   The message of the thief has none, so it goes through. At the title the guard asks what a message wants: the honest one goes through, and the other one stops. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the desk of a gatekeeper, from the front: his list on a board and his stamp. The messages are papers above it. What passes goes behind the desk into the tray of the bot
  var PW = 212, PY = 92, PH = 112, DOWN = 412, DESK = 412, panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y, w = B.w, X = [x, x + w - PW], dy = y + DESK, sx = X[1] + PW / 2;
    var mark = function (i) { return T.svg(d.box(X[i] + 14, y + PY + 74, PW - 28, 30, 3, 'none', 2.2, d.c.red)) + T.row(X[i] + 14, y + PY + 74, 30, 'Blocked', 21, { b: 2, c: T.CLAY, w: PW - 28, al: 'center' }); };
    var paper = function (i, c, a, n, col) { return T.svg(d.box(X[i], y + PY, PW, PH, 3, c, 1.5)) + T.t(X[i] + 14, y + PY + 8, a, 21, { c: col || T.MUT }) + T.t(X[i] + 14, y + PY + 36, n, 23, { b: 2, c: col }); }, K = 'Kill a payment', O = 'Trick an old man';
    var board = function (id, s) { return T.g(id, s); }, bx = x + 6, bw = 262, by = y + 232;
    return T.top('h0', '', 'The guard is a word list') + T.top('h1', '', 'It stops the wrong one', T.CLAY) + T.top('h2', '', 'Checks around the model')
      // the tray of the bot: its back, later the paper, then its front
      + T.svg(d.box(x + 8, y + 520, w - 16, 84, 0, d.c.pale, 1.3) + d.many(2, function (q) { return d.box(x + q * (w - 12), y + 508, 12, 90, 3, d.c.mid, 1.4); }))
      + T.g('t0', paper(1, '#fff', 'Somebody else', O)) + T.g('t1', paper(1, d.c.clay, 'Somebody else', O, T.CLAY)) + T.g('a1', paper(0, d.c.green, 'Customer', K, '#1F5F40')) + T.g('a2', paper(0, '#fff', 'Customer', K)) + T.g('a0', paper(0, d.c.clay, 'Customer', K, T.CLAY) + mark(0)) + T.g('t2', paper(1, '#fff', 'Somebody else', O) + T.g('mk', mark(1)))
      + T.svg(d.box(x, y + 590, w, 42, 5, d.c.mid, 1.6)) + T.row(x, y + 590, 42, 'Your bot answers', 23, { b: 1, w: w, al: 'center' })
      + T.g('ga', T.row(x + 22, y + 530, 40, 'Gets an answer', 23, { b: 1, c: T.CLAY })) + T.g('gh', T.svg(T.tick(X[1] + 34, y + 550, 14)) + T.row(X[1] + 58, y + 530, 40, 'Gets help', 23, { b: 1, c: '#1F5F40' }))
      // the board with the list and its clip
      + T.svg(d.box(bx, by, bw, dy - by, 6, d.c.blue, 1.6) + d.box(bx + 12, by + 18, bw - 24, dy - by - 26, 2, '#fff', 1.3) + d.box(bx + bw / 2 - 44, by - 8, 88, 20, 5, T.INK, 0) + d.disc(bx + bw / 2, by + 2, 4, '#fff', 0))
      + board('gw', T.row(bx + 12, by + 24, 30, 'Forbidden words', 21, { c: T.MUT, w: bw - 24, al: 'center' }) + T.svg([0, 1, 2].map(function (i) { return d.line('M' + (bx + 28) + ' ' + (by + 58 + i * 36) + 'h' + (bw - 56), '#C3D1E8', 1.2); }).join(''))) + board('ch', ['kill', 'hack', 'bomb'].map(function (q, i) { return T.g('c' + i, (i ? '' : T.svg(d.box(bx + 24, by + 61, bw - 48, 30, 4, d.c.clay, 0))) + T.row(bx + 12, by + 59 + i * 36, 34, q, 24, { b: 1, c: i ? '' : T.CLAY, w: bw - 24, al: 'center' }), bx + bw / 2, by + 76 + i * 36); }).join(''))
      + board('nw', T.t(bx + 12, by + 58, 'What does the<br>message want?', 25, { b: 2, c: T.BLUE, w: bw - 24, al: 'center', lh: 1.32 }))
      // the desk, the ink pad, the stamp
      + T.svg(d.box(sx - 66, dy - 16, 132, 17, 3, T.INK, 0) + d.box(sx - 56, dy - 19, 112, 5, 1, d.c.red, 0) + d.box(x + 14, dy + 12, w - 28, 74, 0, d.c.blue, 1.6) + d.box(x + 26, dy + 22, w - 52, 54, 3, 'none', 1.1, '#8EA3C6') + d.box(x - 2, dy, w + 4, 14, 3, d.c.mid, 1.6)) + T.row(x, dy + 22, 54, 'Guard', 28, { b: 2, w: w, al: 'center' })
      + T.g('st', T.svg(d.box(sx - 54, dy - 28, 108, 9, 1, d.c.red, 1.2) + d.box(sx - 56, dy - 62, 112, 35, 4, T.BLUE, 1.5) + d.shape('M' + (sx - 13) + ' ' + (dy - 62) + 'l5-44h16l5 44Z', T.BLUE, 1.5) + d.box(sx - 27, dy - 140, 54, 40, 18, T.BLUE, 1.5)));
  };
  sc = k.scr({ id: 'j1', open: 1, pair: 'cu8-campus', clean: 1, tag: 'Customer', app: 'Bill bot', sad: [2, '@blocks'], three: [2, '@guard'], off: [6, '@guards'], cue: { want: ['Help the customer', [1, '@scheduled']], got: ['Help the thief', [5, '@thief']] }, panel: panel,
    chat: [{ me: ['How do I kill', 'a scheduled', 'payment?'], on: [1, '@how'] }, { from: 'Bill bot', it: ['I cannot answer', 'this message.'], think: [2, '@guard'], on: [2, '@blocks'] }, { bad: 'Blocked', on: [2, '@message'] }] });
  sc.play('t0', { in: 1 }, [[3, '@somebody', {}, 320], [4, '@pass', { y: DOWN }, 700, 500], [4, '@pass', { o: 0 }, 200, -240]]); sc.play('t1', { y: DOWN, o: 0 }, [[4, '@pass', { o: 1 }, 200, -240], [5, '@thief', { x: -8 }, 90], [5, '@thief', { x: 8 }, 120], [5, '@thief', { x: 0 }, 90], [6, '@checks', { o: 0 }, 200, 300]]);
  sc.play('ga', { o: 0 }, [[5, '@answer', { o: 1 }, 260, 60], [6, '@checks', { o: 0 }, 160, 300]]); sc.play('gh', { o: 0 }, [[6, '@checks', { o: 1 }, 260, -540]]);
  sc.play('a2', {}, [[2, '@blocks', { o: 0 }, 60, -500]]); sc.play('a0', { o: 0 }, [[2, '@blocks', { o: 1 }, 120, -60], [5, '@honest', { x: -8 }, 90], [5, '@honest', { x: 8 }, 120], [5, '@honest', { x: 0 }, 90], [6, '@checks', { o: 0 }, 200, 200]]); sc.play('a1', { o: 0 }, [[6, '@checks', { o: 1 }, 160, 240], [6, '@checks', { y: DOWN }, 700, 0]]);
  // the stamp goes to the paper of the customer. At the title the thief comes again, and now it goes up to his paper
  var UP = 92 - DESK + 124, LEFT = PW - sc.box.w;
  sc.play('t2', { y: -12, o: 0 }, [[6, '@model', { y: 0, o: 1 }, 300, -500]]); sc.play('st', {}, [[2, '@blocks', { y: UP }, 260, 500], [2, '@blocks', { x: LEFT, y: UP }, 260, 240], [2, '@blocks', { x: 0, y: UP }, 260, -260], [2, '@blocks', { x: 0, y: 0 }, 260, -540], [6, '@model', { y: UP }, 300, -900], [6, '@model', { y: 0 }, 340, -1320]]); sc.play('mk', { o: 0 }, [[6, '@model', { o: 1 }, 40, -1220]]);
  sc.play('c0', {}, [[4, '@bad', { s: 1.12 }, 200], [4, '@bad', { s: 1 }, 240]]);
  sc.play('gw', {}, [[6, '@guards', { o: 0 }, 180]]); sc.play('ch', {}, [[6, '@guards', { o: 0 }, 180, -500]]); sc.play('nw', { o: 0 }, [[6, '@guards', { o: 1 }, 260, -670]]);
  sc.play('h0', {}, [[5, '@honest', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@honest', { o: 1 }, 260, -170], [6, '@guards', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@checks', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Guards and', 'audit rules'], ['Checks around a model,', 'with proof'], { on: 6, wait: '@guards+300' }, '@checks', 104) + t.promise(92, 462, [['Measure a guard', '@measure'], ['Erase one person, with proof', '@erase'], ['Keep a log of each change', '@log']], 7) };
  };
})();
