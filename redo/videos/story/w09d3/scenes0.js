/* Step 1, the opening in three parts: Sam at work, the terminal with his coding agent, and behind the scene a bridge that two agents build, each one its own half. Both halves look good alone. When they come together, the right deck is higher,
   one says dollars, the other one says amount, and the app stops at the edge. Beside the title both decks get the same name and the same height, and the app goes over. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, DW = 144, DH = 64, LT = 238, UP = 66, GR = 402, JOIN = 18, AW = 84, AH = 60;
  // ---- the window: a coding agent in the terminal of Sam. The same rows as in the Claude Code window of the other films, with no brand name, because a small local model wrote this code
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y;
    return T.t(x, y, 'Coding agent', 22, { b: 2, c: '#fff' }) + T.t(x, y + 27, 'bill-app', 20.5, { c: T.dark.dim })
      + T.you('w1', x, y + 70, w, ['Build the message for', 'late bills. Be fast.']) + T.did('w2', x, y + 156, 'Starts 2 agents') + T.did('w3', x, y + 192, 'Agent 1: new_bill()') + T.did('w4', x, y + 228, 'Agent 2: late_message()')
      + T.did('w5', x, y + 264, 'Agent 1: done', { ok: 1 }) + T.did('w6', x, y + 300, 'Agent 2: done', { ok: 1 }) + T.cmd('w7', x, y + 350, '$ python3 app.py') + T.cmd('w8', x, y + 384, "KeyError: 'amount'", { c: T.dark.bad, b: 1 }) + T.card2('w9', x, y + 436, w, 'Paid: 2 agents', 'Got: 0 features', 'bad');
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 122, rx = x + w - DW, half = function (n, X, top, len, word) {
      var P = X + 34, pw = DW - 68, c = 0, s = '', v; for (v = top + DH; v < len; v += 48) s += T.svg(T.box(P, y + v, pw, Math.min(48, len - v), 3, '#DCE5F2', 1.2));
      return T.g(n, '<div class="a" style="inset:0;clip-path:inset(0 0 ' + (720 - y - 490) + 'px 0)">' + T.g(n + 'p', s) + '</div>' + T.g(n + 'd', T.bar(n + '0', X, y + top, DW, DH, '', { fill: '#C6D9F6', r: 7 }) + T.bar(n + '1', X, y + top, DW, DH, '', { fill: '#F6D5CB', r: 7 }) + T.bar(n + '2', X, y + top, DW, DH, '', { fill: '#CFE8DF', r: 7 })) + word(X, y + top)); };
    var tx = function (id, X, v, s) { return T.g(id, T.row(X + 18, v, DH, s, 25, { w: DW - 36, al: 'center', b: 1 })); };
    var agent = function (id, X, s) { return T.g(id, T.bar(id + 'b', X, y, DW + 4, 88, '', { fill: '#F3F6FB' }) + T.bar(id + 'g', X, y, DW + 4, 88, '', { fill: '#CFE8DF' }) + T.row(X + 18, y + 10, 36, s, 24, { w: DW - 32, al: 'center', b: 1 }) + T.g(id + 'w', T.row(X + 18, y + 45, 32, 'builds', 21.5, { w: DW - 32, al: 'center', c: T.MUT })) + T.g(id + 'k', T.svg(T.tick(X + 42, y + 61, 11)) + T.row(X + 60, y + 45, 32, 'done', 22, { c: '#22684A', b: 1 }))); };
    var app = function (id, f) { return T.bar(id, x + JOIN, y + LT - AH - 1, AW, AH, '', { fill: f, r: 12 }); };
    return T.top('h1', '', 'One new feature') + T.top('h2', '', 'Two halves') + T.top('h3', '', 'They do not fit') + T.top('h4', '', 'One shared name')
      + T.g('plan', T.svg('<rect x="' + x + '" y="' + (y + LT) + '" width="' + w + '" height="' + DH + '" rx="7" fill="#F3F6FB" stroke="#8496B8" stroke-width="1.6" stroke-dasharray="8 7"/>' + [x + 34, rx + 34].map(function (q) { return '<rect x="' + q + '" y="' + (y + LT + DH) + '" width="' + (DW - 68) + '" height="' + (GR - LT - DH + 30) + '" fill="#F3F6FB" stroke="#8496B8" stroke-width="1.6" stroke-dasharray="8 7"/>'; }).join('')) + T.row(x + 18, y + LT, DH, 'The feature', 25, { w: w - 36, al: 'center', c: T.MUT }))
      + half('l', x, LT, 490, function (X, v) { return tx('lt', X, v, 'dollars'); }) + half('r', rx, LT - UP, 424, function (X, v) { return tx('rt', X, v, 'amount') + tx('ru', X, v, 'dollars'); })
      + T.svg('<path d="M' + x + ' ' + (y + GR) + 'q' + w / 16 + ' -10 ' + w / 8 + ' 0t' + w / 8 + ' 0 ' + w / 8 + ' 0 ' + w / 8 + ' 0 ' + w / 8 + ' 0 ' + w / 8 + ' 0 ' + w / 8 + ' 0 ' + w / 8 + ' 0V' + (y + 484) + 'a12 12 0 0 1 -12 12H' + (x + 12) + 'a12 12 0 0 1 -12 -12Z" fill="#C6D9F6" stroke="' + T.INK + '" stroke-width="1.3"/>')
      + agent('a', x, 'Agent 1') + agent('b', rx - 4, 'Agent 2') + T.g('app', app('p0', T.BLUE) + T.g('pr', app('p1', '#B24A31')) + T.g('pg', app('p2', '#2F7D55')) + T.row(x + JOIN, y + LT - AH - 1, AH, 'App', 25, { w: AW, al: 'center', c: '#fff', b: 2 })) + T.g('x', T.svg(T.cross(x + w / 2, y + LT - UP - 34, 21)));
  };
  sc = k.scr({ id: 'd1', pair: 'sam-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Sam, developer', sad: [4, '@fit'], three: [0], off: [6, '@multi'], ray: [1, '@assistant'], x: 428, wide: 338, panelWidth: 356, shift: { x: 96 }, fade: 600, body: body, panel: panel });
  [['w1', 1, '@feature'], ['w2', 1, '@starts'], ['w3', 2, '@left'], ['w4', 2, '@right'], ['w5', 3, '@done'], ['w6', 3, '@half'], ['w7', 4, '@together'], ['w8', 5, '@error'], ['w9', 5, '@paid']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('h1', {}, [[2, '@one', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[2, '@one', { o: 1 }], [4, '@fit', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@fit', { o: 1 }], [7, '@what', { o: 0 }, 180, 180]]); sc.play('h4', { o: 0 }, [[7, '@what', { o: 1 }]]);
  sc.play('plan', {}, [[2, '@one', { o: 0 }, 260]]);
  [['a', 'l', '@two', '@left', '@done', 1], ['b', 'r', '@agents', '@right', '@half', -1]].forEach(function (q) {
    sc.play(q[0], { y: -14, o: 0 }, [[1, q[2], { y: 0, o: 1 }, 320]]); sc.fade(q[0] + 'g', 0, [[3, q[4], 1]]); sc.play(q[0] + 'w', { o: 0 }, [[2, q[5] > 0 ? '@one' : '@one#2', { o: 1 }], [3, q[4], { o: 0 }, 160, 160]]); sc.play(q[0] + 'k', { o: 0 }, [[3, q[4], { o: 1 }]]);
    // the pillar comes up out of the water, then the deck comes down onto it
    sc.play(q[1] + 'p', { y: 190, o: 0 }, [[2, q[3], { o: 1 }, 60, 700], [2, q[3], { y: 0 }, 520, 640]]); sc.play(q[1] + 'd', { y: -90, o: 0 }, [[2, q[3], { y: 0, o: 1 }, 420, 100]]);
    sc.play(q[1], {}, [[4, '@together', { x: q[5] * JOIN }, 620, 300]].concat(q[5] < 0 ? [[7, '@know', { y: UP }, 700, 200]] : []));
    sc.fade(q[1] + '1', 0, [[4, q[5] > 0 ? '@dollars' : '@amount', 1], [7, '@know', 0, 300, -300]]); sc.fade(q[1] + '2', 0, [[7, '@know', 1, 300, -400]]);
  });
  sc.play('lt', { o: 0 }, [[2, '@left', { o: 1 }, 300, -320]]); sc.play('rt', { o: 0 }, [[2, '@right', { o: 1 }, 300, -320], [7, '@must', { o: 0 }, 160, 160]]); sc.play('ru', { o: 0 }, [[7, '@must', { o: 1 }, 260]]);
  sc.play('app', { y: -40, o: 0 }, [[4, '@they', { y: 0, o: 1 }, 380], [5, '@stops', { x: DW - AW }, 420, 260], [6, '@multi', { x: 0 }, 500, -200], [7, '@check', { x: DW + 34 }, 700, 150]]);
  sc.play('pr', { o: 0 }, [[5, '@stops', { o: 1 }, 220, -160], [6, '@multi', { o: 0 }, 220]]); sc.play('pg', { o: 0 }, [[7, '@check', { o: 1 }, 260, -520]]); sc.play('x', { s: .6, o: 0 }, [[4, '@fit', { s: 1, o: 1 }, 260], [7, '@what', { o: 0 }, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Multi-agent', 'setup'], ['Several agents', 'work on one task'], { on: 6, wait: '@multi+500' }, '@several', 104) + t.promise(92, 474, [['Which work you can split', '@split'], ['What each agent must know', '@know'], ['How you check it', '@check']], 7) };
  };
})();
