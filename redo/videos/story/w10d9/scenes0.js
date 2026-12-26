/* Step 1, the opening in three parts: Sam in his kitchen in the evening, on his phone first the pull request on GitHub, then the support inbox, and behind the scene the way of a new version down to the customers. The gate Tests is green, the two other gates are empty, so version 8 goes through, and all customers have the fault.
   At the title three gates stand in the way: version 8 stops at the gate Eval, the customers keep version 7, and version 9 goes down slowly, first to two customers and then to all. */
(function () {
  var k = KIT, S = k.S, t = k.studio, GATE = ['Tests', 'Eval', 'A few customers'], ASK = ['When is my bill due?', 'Did my money arrive?', 'Can I pay later?'], N = 10, GY = [68, 176, 284], ONE = 108, TWO = 216, END = 324, sc;
  // two pages on the phone: GitHub, and from "messages" on the inbox of the support team
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, head = function (s, pic) { return pic + T.t(x + 46, y - 65, s, 21, { b: 2 }); }, X = x + 18, Y = y - 52;
    var g = head('GitHub', T.svg(k.logo('github', X, Y, 24))) + T.t(x, y - 4, 'Fewer answers', 24, { b: 2 }) + T.t(x, y + 26, 'off topic', 24, { b: 2 }) + T.pill('po', x, y + 72, 'Open', 'open') + T.pill('pm', x, y + 72, 'Merged', 'merged') + T.row(x + 104, y + 72, 30, '#52', 20.5, { c: T.MUT })
      + T.file(x, y + 124, w, 121, 'rag/retrieve.py') + T.diff('d0', x, y + 161, w, ['MIN_SCORE = 0.5'], 0) + T.diff('d1', x, y + 201, w, ['MIN_SCORE = 0.7'], 1)
      + T.g('ts', T.svg(T.tick(x + 14, y + 284, 12)) + T.row(x + 38, y + 268, 32, '17 tests pass', 22, { c: '#2F7D55', b: 2 })) + T.btn('bt', x, y + 330, w, 'Merge') + T.g('dp', T.t(x, y + 330, 'Version 8 goes live', 21.5, { b: 1 }) + T.load('ld', x, y + 368, w, .06)) + T.note('lv', x, y + 330, w, ['Version 8 is live', 'for all customers'], 'ok');
    var m = head('Support inbox', T.svg('<path d="M' + (X - 9) + ' ' + (Y - 6) + 'h18v13h-18zm0 .5l9 7l9-7" fill="#fff" stroke="' + T.INK + '" stroke-width="1.3" stroke-linejoin="round"/>')) + ['12', '31', '48'].map(function (q, n) { return T.line('n' + n + 'u', x, y, w, 'New messages', q, { bad: 1 }); }).join('')
      + ASK.map(function (q, n) { var v = y + 64 + n * 92; return T.g('ma' + n, T.svg(T.box(x, v, w, 78, 12, '#F3F6FB', 1.2)) + T.t(x + 14, v + 11, q, 21.5, { b: 1 }) + T.t(x + 14, v + 41, 'Bot: I do not know.', 21, { c: T.CLAY })); }).join('')
      + T.note('k1', x, y + 354, w, ['Your team: please go', 'back to version 7'], '') + T.note('k2', x, y + 354, w, ['Version 7 is not', 'on the server'], 'bad');
    return T.g('pg', g) + T.g('pc', m);
  };
  var panel = function (B, T) {
    var x = B.x + 18, w = B.w - 36, y = B.y + 122, gx = x + 14, gw = w - 28, tw = (w - 9 * 6) / 10;
    var man = function (X, Y, c) { return '<circle cx="' + X + '" cy="' + (Y - 9) + '" r="8" fill="' + c + '"/><path d="M' + (X - 13) + ' ' + (Y + 16) + 'a13 13 0 0 1 26 0Z" fill="' + c + '"/>'; };
    var cust = Array.apply(0, Array(N)).map(function (_, n) { var X = x + n * (tw + 6), Y = y + 440, lay = function (id, c, m) { return '<div class="a" id="' + T.id(id + n) + '" style="inset:0">' + T.svg(T.box(X, Y, tw, 52, 9, c, 1.2) + man(X + tw / 2, Y + 24, m)) + '</div>'; };
      return T.svg(T.box(X, Y, tw, 52, 9, '#F3F6FB', 1.2) + man(X + tw / 2, Y + 24, '#8FA3C8')) + lay('b', '#C6D9F6', T.BLUE) + lay('r', '#F6D5CB', T.CLAY) + lay('g', '#CFE8DF', '#2F7D55'); }).join('');
    var label = function (id, s, c) { return T.g(id, T.t(x + 4, y + 404, s, 22.5, { b: 1, c: c })); }, block = function (id, s, c) { return T.bar(id, gx, y + 11, gw, 46, s, { fill: c, c: '#FFFFFF', b: 1, mid: 1, z: 25, sw: 0 }); };
    return T.top('h1', '', 'The way of a change') + T.top('h2', '10', 'minutes later', T.CLAY) + T.top('h3', '', 'Version 7 is not ready', T.CLAY) + T.top('h4', '', 'Now with gates') + T.top('h5', '', 'The gate stops version 8') + T.top('h6', '', 'First two, then all')
      + T.svg(T.box(x, y, w, 392, 15, '#EAF0FA', 1.4) + '<path d="M' + (x + w / 2) + ' ' + (y + 62) + 'V' + (y + 334) + '" stroke="#8EA3C6" stroke-width="3" stroke-dasharray="3 10" stroke-linecap="round"/>')
      + ['', 'No eval', 'All at one time'].map(function (q, n) { return n ? T.g('n' + n, T.svg(T.dash(gx, y + GY[n], gw, 40, 11)) + T.row(gx, y + GY[n], 40, q, 22, { c: T.MUT, w: gw, al: 'center' })) : ''; }).join('')
      + GATE.map(function (q, n) { return T.g('t' + n, T.bar('tb' + n, gx, y + GY[n], gw, 40, q, { fill: '#C6D9F6', b: 1, z: 23 }) + '<div class="a" id="' + T.id('tg' + n) + '" style="inset:0">' + T.svg(T.tick(gx + gw - 26, y + GY[n] + 20, 12)) + '</div>' + (n === 1 ? T.g('tx', T.svg(T.cross(gx + gw - 26, y + GY[n] + 20, 12))) : '')); }).join('')
      + label('l1', 'Your customers') + label('l2', 'All have version 8') + label('l3', 'All get no answer', T.CLAY) + label('l4', 'They keep version 7') + label('l5', 'Version 9 for two, then for all') + cust
      + T.g('v', block('v0', '', T.BLUE) + '<div class="a" id="' + T.id('vr') + '" style="inset:0">' + T.svg(T.box(gx, y + 11, gw, 46, 11, '#B24A31', 0)) + '</div>' + T.g('vt', T.row(gx, y + 11, 46, 'Version 8', 25, { c: '#fff', b: 1, w: gw, al: 'center' }))) + block('u', 'Version 9', T.BLUE);
  };
  sc = k.scr({ id: 'g1', pair: 'sam-kitchen', clean: 1, field: false, app: ' ', icon: function () { return ''; }, tag: 'Sam, developer', sad: [3, '@know'], three: [0], off: [6, '@pipeline'], ray: [1, '@change'], small: 1, gap: 40, shift: { x: -150 }, body: body, panel: panel });
  sc.play('pg', {}, [[4, '@messages', { x: -24, o: 0 }, 240]]); sc.play('pc', { x: 24, o: 0 }, [[4, '@messages', { x: 0, o: 1 }, 320, -220]]);
  sc.play('d1', { in: 1 }, [[1, '@number', {}]]); sc.play('ts', { in: 1 }, [[1, '@bot', {}]]); sc.play('po', {}, [[1, '@merge', { o: 0 }, 160]]); sc.play('pm', { o: 0 }, [[1, '@merge', { o: 1 }, 260, -120]]); sc.play('bt', {}, [[1, '@merge', { s: .95 }, 140, 80], [1, '@merge', { o: 0 }, 180, -120]]); sc.play('dp', { in: 1 }, [[1, '@merge', {}, 300, -160], [2, '@everybody', { o: 0 }, 160]]); sc.play('ld', {}, []); sc.play('ldb', {}, [[1, '@rides', { x: 100 }, 1400], [2, '@later', { x: 228 }, 900, 300]]); sc.play('lv', { in: 1 }, [[2, '@everybody', {}, 320, -160]]);
  sc.play('n0u', {}, [[4, '@inbox', { o: 0 }, 10]]); sc.play('n1u', { o: 0 }, [[4, '@inbox', { o: 1 }, 10], [4, '@old', { o: 0 }, 10]]); sc.play('n2u', { o: 0 }, [[4, '@old', { o: 1 }, 10]]);
  ['@messages', '@fill', '@inbox'].forEach(function (q, n) { sc.play('ma' + n, { in: 1 }, [[4, q, {}, 300, n ? 0 : -260]]); });
  sc.play('k1', { in: 1 }, [[4, '@want', {}], [5, '@run', { o: 0 }, 160]]); sc.play('k2', { o: 0 }, [[5, '@run', { o: 1 }, 260, -140]]);
  // version 8: down to the customers, only the tests stand in the way. At the title it starts again and stops at the gate Eval; version 9 goes from gate to gate
  sc.play('v', {}, [[1, '@rides', { y: ONE }, 1200], [2, '@later', { y: END }, 1100], [6, '@fixed', { y: 0 }, 700], [7, '@build', { y: ONE }, 700, 400], [7, '@new', { o: 0 }, 220, 200]]); sc.fade('vr', 0, [[7, '@gates', 1, 260, -240]]);
  sc.play('v0', {}, []); sc.play('vt', {}, []); sc.play('u', { o: 0 }, [[7, '@new', { o: 1 }, 260], [7, '@slowly', { y: TWO }, 1100, 300], [7, '@back', { y: END }, 700, 200]]);
  sc.fade('tg0', 0, [[1, '@rides', 1, 220, -760]]); sc.fade('tg1', 0, [[7, '@slowly', 1, 220, -500]]); sc.fade('tg2', 0, [[7, '@back', 1, 220, -150]]); sc.play('tx', { o: 0 }, [[7, '@gates', { o: 1 }, 220, -240], [7, '@new', { o: 0 }, 160, 60]]);
  [1, 2].forEach(function (n) { sc.play('n' + n, { o: 0 }, [[2, '@nothing', { o: 1 }, 260, -(n - 1) * 320], [6, '@gate', { o: 0 }, 160, -(n - 1) * 260]]); sc.play('t' + n, { x: -30, o: 0 }, [[6, '@gate', { x: 0, o: 1 }, 380, -120 - (n - 1) * 260]]); });
  for (var i = 0; i < N; i++) { sc.fade('b' + i, 0, [[2, '@everybody', 1, 200, -i * 70]]); sc.fade('r' + i, 0, [[3, '@know', 1, 220, -i * 60], [6, '@fixed', 0, 300]]); sc.fade('g' + i, 0, [i < 2 ? [7, '@slowly', 1, 220, -900 - i * 120] : [7, '@open', 1, 220, 100 - i * 70]]); }
  sc.play('l1', {}, [[2, '@everybody', { o: 0 }, 160]]); [['l2', 2, '@everybody', 3, '@know'], ['l3', 3, '@know', 6, '@fixed'], ['l4', 6, '@fixed', 7, '@slowly'], ['l5', 7, '@slowly']].forEach(function (q) { sc.play(q[0], { o: 0 }, [[q[1], q[2], { o: 1 }, 240, -160]].concat(q[3] ? [[q[3], q[4], { o: 0 }, 160]] : [])); });
  sc.play('h1', {}, [[2, '@ten', { o: 0 }, 160]]); [['h2', 2, '@ten', 5, '@run'], ['h3', 5, '@run', 6, '@gate'], ['h4', 6, '@gate', 7, '@gates'], ['h5', 7, '@gates', 7, '@slowly'], ['h6', 7, '@slowly']].forEach(function (q) { sc.play(q[0], { o: 0 }, [[q[1], q[2], { o: 1 }, 260, -160]].concat(q[3] ? [[q[3], q[4], { o: 0 }, 160]] : [])); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Pipeline'], ['A fixed way to your customers,', 'with a gate at each step'], { on: 6, wait: '@pipeline+300' }, '@fixed', 104) + t.promise(92, 400, [['Build the gates', '@build'], ['Let a new version in slowly', '@slowly'], ['Keep the way back open', '@back']], 7) };
  };
})();
