/* Step 1, the opening in three parts: a customer on the balcony, the phone with a perfect answer, and behind the scene the office of the team: three desks in a row with agents that only talk, the last paper tray is empty, and so is the payments table below.
   Beside the title each agent gets its rule, and the agent that can pay writes one row into the table. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the agent, what it says, its rule (/ = a new line)
  var AG = [['Planner', '“Please pay/the power/bill.”', 'Writes the/tickets,/cannot pay'], ['Help/agent', '“The fee/is $30.”', 'Reads the/pages,/cannot pay'], ['Billing/agent', '“The/payment is/scheduled.”', 'Only this/agent/can pay']], RULE = ['@stop', '@writes', '@who'];
  // the panel is an office: three desks in a row, each with its screen and its paper tray, and the tray of the billing agent is empty. Below them the payments table
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 98, dw = (w - 20) / 3, TY = B.y + 366, F = B.y + 566, X = function (i) { return x + i * (dw + 10); }, lines = function (s) { return s.split('/').join('<br>'); };
    var desk = function (u, i, body, scr) { return d.box(u, y, dw, 96, 6, d.c.ink, 0) + d.box(u + 5, y + 5, dw - 10, 86, 2, scr, 0) + d.box(u + dw / 2 - 9, y + 96, 18, 12, 0, d.c.mid, 1.2) + d.box(u + dw / 2 - 30, y + 107, 60, 6, 2, d.c.mid, 1.2)
      + d.box(u + 8, y + 122, dw - 16, 124, 0, body, 1.4) + d.box(u + 8, y + 246, 10, 8, 0, d.c.ink, 0) + d.box(u + dw - 18, y + 246, 10, 8, 0, d.c.ink, 0) + d.box(u, y + 112, dw, 11, 2, d.c.mid, 1.5)
      // the tray: papers lie in it, only not at the third desk
      + d.box(u + 20, y + 132, dw - 40, 42, 0, '#fff', 0) + d.many([4, 3, 0][i], function (q) { return d.box(u + 28 + (q % 2) * 4, y + 164 - q * 7, dw - 60, 6, 1, '#fff', 1.1); }) + d.line('M' + (u + 20) + ' ' + (y + 132) + 'v42h' + (dw - 40) + 'v-42', 0, 2.2); };
    return T.top('h1', '3', 'agents, and 0 payments') + T.top('h2', '', 'A team with rules')
      + AG.map(function (q, i) { var u = X(i), s = function (id, z, c) { return T.g(id, T.t(u, y + 48 - 12.5 * z.split('/').length, lines(z), 20.5, { c: c, w: dw, al: 'center', lh: 1.22 })); }; return T.g('p' + i, T.svg(desk(u, i, d.c.blue, '#fff')) + T.g('g' + i, T.svg(desk(u, i, i === 2 ? d.c.green : '#C6D9F6', i === 2 ? '#E9F5F0' : '#EEF4FD'))) + T.t(u, y + (i ? 184 : 197), lines(q[0]), 22, { b: 1, w: dw, al: 'center', lh: 1.15 }) + s('t' + i, q[1]) + s('u' + i, q[2], i === 2 ? '#22684A' : '#22498C')); }).join('')
      + T.svg(d.box(x, TY, w, 182, 3, '#fff', 1.6) + d.line('M' + x + ' ' + (TY + 116) + 'h' + w + 'M' + (x + w - 128) + ' ' + (TY + 50) + 'v132', '#8EA3C6', 1.2))
      + T.g('none', T.svg(d.shape('M' + (X(2) + 20) + ' ' + (y + 132) + 'v42h' + (dw - 40) + 'v-42', d.c.clay, 2.2) + d.box(x + 1, TY + 51, w - 2, 130, 2, d.c.clay, 0) + d.line('M' + x + ' ' + (TY + 116) + 'h' + w + 'M' + (x + w - 128) + ' ' + (TY + 50) + 'v132', '#D9A08F', 1.2)))
      + T.g('row', T.svg(d.box(x + 1, TY + 51, w - 2, 64, 0, d.c.green, 1.2)) + T.row(x + 18, TY + 51, 64, 'Power bill', 24, { b: 1 }) + T.row(x + w - 138, TY + 51, 64, '$84.20', 24, { b: 2, c: '#22684A', w: 120, al: 'right' }))
      + T.svg(d.box(x, TY, w, 50, 3, d.c.blue, 1.6)) + T.row(x + 18, TY, 50, 'Payments table', 24, { b: 1 })      // over the row: the row comes out from behind it
      + T.g('n0', T.row(x + w - 138, TY, 50, 'empty', 23, { w: 120, al: 'right', c: T.CLAY, b: 2 })) + T.g('n1', T.row(x + w - 138, TY, 50, '1 row', 23, { w: 120, al: 'right', c: '#22684A', b: 2 }))
      + T.g('err', T.bar('eb', x, F, w, 62, 'Errors', { fill: '#fff', z: 24, r: 3, right: '0', rc: T.INK, rb: 2, rz: 26 })) + T.g('lim', T.bar('lb', x, F, w, 62, 'Limit: 2 tickets, 16 calls', { fill: '#C6D9F6', c: '#22498C', b: 1, z: 24, r: 3 }))
      + T.g('fee', T.bar('fb', x, F, w, 62, 'Another late fee', { fill: d.c.clay, c: T.CLAY, b: 1, z: 24, r: 3, right: '$30', rc: T.CLAY, rb: 2, rz: 26 }))
      + T.g('safe', T.bar('sb', x, F, w, 62, '', { fill: d.c.green, r: 3 }) + T.svg(T.tick(x + 32, F + 31, 13)) + T.row(x + 58, F, 62, 'Safe, also after a restart', 24, { c: '#22684A', b: 1 }));
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'cu9-balcony', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [5, '@another'], three: [4, '@but'], off: [6, '@system'], cue: { want: ['The bill is paid', [1, '@pay']], got: ['No payment was made', [4, '@empty']] }, panel: panel,
    chat: [{ me: ['The late fee? And', 'pay my power bill.'], on: [1, '@what'] }, { ok: 'Work is planned', on: [2, '@plans'] }, { ok: 'Pages are read', on: [2, '@reads'] }, { ok: 'Billing is done', on: [2, '@pays'] }, { it: ['The fee is $30.', 'Your payment is', 'scheduled.'], think: [3, '@answer'], on: [3, '@fee'] }] });
  sc.play('h1', {}, [[6, '@needs', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[6, '@needs', { o: 1 }]]);
  AG.forEach(function (q, i) {
    sc.play('p' + i, { in: 1 }, [[4, '@but', {}, 300, -450 - i * 110]]);
    sc.play('t' + i, { o: 0 }, [[4, '@agents', { o: 1 }, 300, -i * 420], [6, RULE[i], { o: 0 }, 160, 160]]); sc.play('u' + i, { o: 0 }, [[6, RULE[i], { o: 1 }]]); sc.fade('g' + i, 0, [[6, RULE[i], 1]]);
  });
  sc.play('n0', { o: 0 }, [[4, '@empty', { o: 1 }], [6, '@pay', { o: 0 }, 160]]); sc.play('none', { o: 0 }, [[4, '@empty', { o: 1 }], [6, '@pay', { o: 0 }, 160]]);
  sc.play('fee', { in: 1 }, [[5, '@another', {}], [6, '@system', { o: 0 }, 200]]);
  sc.play('row', { y: -52, o: 0 }, [[6, '@pay', { o: 1 }, 160], [6, '@pay', { y: 0 }, 650, -160]]); sc.play('n1', { o: 0 }, [[6, '@writes', { o: 1 }, 300, -100]]); sc.play('safe', { in: 1 }, [[7, '@safe', {}]]);
  sc.play('err', { in: 1 }, [[5, '@nobody', {}], [5, '@another', { o: 0 }, 160, 160]]); sc.play('lim', { in: 1 }, [[6, '@stop', {}], [7, '@safe', { o: 0 }, 160, 160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Multi-agent', 'system'], ['A team of AI agents', 'with clear rules'], { on: 6, wait: '@system+500' }, '@needs+500', 104) + t.promise(92, 474, [['Build such a team', '@build'], ['Set its limits', '@limits'], ['Keep a payment safe', '@safe']], 7) };
  };
})();
