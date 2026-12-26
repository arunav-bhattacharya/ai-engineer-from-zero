/* Step 1, the opening in three parts: a customer on the balcony, the phone with a perfect answer, and behind the scene the team: three agents that only talk, and the payments table, which is empty.
   Beside the title each agent gets its rule, and the agent that can pay writes one row into the table. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, H = 80, BH = 70, TY = 248;
  // the agent, what it says, its rule
  var AG = [['Planner', '“Please pay the power bill.”', 'Writes the tickets, cannot pay'], ['Help agent', '“The fee is $30.”', 'Reads the pages, cannot pay'], ['Billing agent', '“The payment is scheduled.”', 'Only this agent can pay']], RULE = ['@stop', '@writes', '@who'];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, th = 174, F = TY + th + 12, line = function (v) { return '<path d="M' + x + ' ' + v + 'H' + (x + w) + '" stroke="#AEBBD2" stroke-width="1.2"/>'; };
    return T.top('h1', '3', 'agents, and 0 payments') + T.top('h2', '', 'A team with rules')
      + AG.map(function (q, i) { var v = y + i * H, s = function (id, z, c) { return T.g(id, T.row(x + 18, v + 35, 28, z, 21.5, { c: c })); }; return T.g('p' + i, T.bar('a' + i, x, v, w, BH, '', { fill: '#DCE5F2' }) + T.bar('g' + i, x, v, w, BH, '', { fill: i === 2 ? '#CFE8DF' : '#C6D9F6' }) + T.row(x + 18, v + 7, 30, q[0], 24, { b: 1 }) + s('t' + i, q[1], T.MUT) + s('u' + i, q[2], i === 2 ? '#22684A' : '#22498C')) ; }).join('')
      + T.svg(T.box(x, y + TY, w, th, 13, '#fff', 1.3) + '<path d="M' + (x + 1) + ' ' + (y + TY + 50) + 'V' + (y + TY + 13) + 'a12 12 0 0 1 12-12H' + (x + w - 13) + 'a12 12 0 0 1 12 12V' + (y + TY + 50) + 'Z" fill="#E4ECF9"/>' + line(y + TY + 50) + line(y + TY + 112)) + T.row(x + 18, y + TY, 50, 'Payments table', 24, { b: 1 })
      + T.g('n0', T.row(x + w - 138, y + TY, 50, 'empty', 23, { w: 120, al: 'right', c: T.CLAY, b: 2 })) + T.g('n1', T.row(x + w - 138, y + TY, 50, '1 row', 23, { w: 120, al: 'right', c: '#22684A', b: 2 }))
      + T.g('none', [0, 1].map(function (i) { return T.svg('<path d="M' + (x + 18) + ' ' + (y + TY + 81 + i * 62) + 'h150M' + (x + w - 98) + ' ' + (y + TY + 81 + i * 62) + 'h80" stroke="#C3CDDF" stroke-width="3" stroke-dasharray="9 9"/>'); }).join(''))
      + T.svg(T.box(x, y + F, w, 56, 11, '#F3F6FB', 1.2)) + T.g('err', T.row(x + 18, y + F, 56, 'Errors', 23.5) + T.row(x + w - 118, y + F, 56, '0', 24, { w: 100, al: 'right', b: 2 })) + T.g('lim', T.bar('lb', x, y + F, w, 56, 'Limit: 2 tickets, 16 calls', { fill: '#C6D9F6', c: '#22498C', b: 1, z: 24 }))
      + T.g('fee', T.bar('fb', x, y + F, w, 56, 'Another late fee', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 24, right: '$30', rc: T.CLAY, rb: 2, rz: 24 }))
      + T.g('row', T.bar('rb', x + 8, y + TY + 57, w - 16, 48, 'Power bill', { fill: '#CFE8DF', b: 1, z: 23, right: '$84.20', rc: '#22684A', rb: 2, rz: 23 }))
      + T.g('safe', T.bar('sb', x, y + F, w, 56, '', { fill: '#CFE8DF' }) + T.svg(T.tick(x + 32, y + F + 28, 13)) + T.row(x + 58, y + F, 56, 'Safe, also after a restart', 23, { c: '#22684A', b: 1 }));
  };
  sc = k.scr({ id: 'd1', pair: 'cu9-balcony', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [5, '@another'], three: [4, '@but'], off: [6, '@system'], panel: panel,
    chat: [{ me: ['The late fee? And', 'pay my power bill.'], on: [1, '@what'] }, { ok: 'Work is planned', on: [2, '@plans'] }, { ok: 'Pages are read', on: [2, '@reads'] }, { ok: 'Billing is done', on: [2, '@pays'] }, { it: ['The fee is $30.', 'Your payment is', 'scheduled.'], think: [3, '@answer'], on: [3, '@fee'] }] });
  sc.play('h1', {}, [[6, '@needs', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[6, '@needs', { o: 1 }]]);
  AG.forEach(function (q, i) {
    sc.play('p' + i, { in: 1 }, [[4, '@but', {}, 300, -450 - i * 110]]);
    sc.play('t' + i, { o: 0 }, [[4, '@agents', { o: 1 }, 300, -i * 420], [6, RULE[i], { o: 0 }, 160, 160]]); sc.play('u' + i, { o: 0 }, [[6, RULE[i], { o: 1 }]]); sc.fade('g' + i, 0, [[6, RULE[i], 1]]);
  });
  sc.play('n0', { o: 0 }, [[4, '@empty', { o: 1 }], [6, '@pay', { o: 0 }, 160]]); sc.play('none', { o: 0 }, [[4, '@empty', { o: 1 }], [6, '@pay', { o: 0 }, 160]]);
  sc.play('fee', { in: 1 }, [[5, '@another', {}], [6, '@system', { o: 0 }, 200]]);
  sc.play('row', { y: -(TY + 57 - 2 * H - 10), o: 0 }, [[6, '@pay', { o: 1 }, 160], [6, '@pay', { y: 0 }, 650, -160]]); sc.play('n1', { o: 0 }, [[6, '@writes', { o: 1 }, 300, -100]]); sc.play('safe', { in: 1 }, [[7, '@safe', {}]]);
  sc.play('err', {}, [[5, '@another', { o: 0 }, 160, 160]]); sc.play('lim', { in: 1 }, [[6, '@stop', {}], [7, '@safe', { o: 0 }, 160, 160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Multi-agent', 'system'], ['A team of AI agents', 'with clear rules'], { on: 6, wait: '@system+500' }, '@needs+500', 104) + t.promise(92, 474, [['Build such a team', '@build'], ['Set its limits', '@limits'], ['Keep a payment safe', '@safe']], 7) };
  };
})();
