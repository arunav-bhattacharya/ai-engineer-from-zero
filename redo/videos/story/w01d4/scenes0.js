/* Step 1, the opening in three parts: a customer on the train, the phone with the chat, and behind the scene three doors. The bot promises the first two, and nothing is behind them. The right page stands behind the third door. With RAG the model gets this page first. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var PW = 92, DOOR = ['Our team', 'Support tab', 'Documents'], DW = 122, DH = 292, G = 15;
  var panel = function (B, T) {
    var x = B.x + 28, w = B.w - 56, y = B.y + 124, X = function (i) { return x + i * (DW + G); }, dy = y + 38, ay = y + 352, dash = function (u) { return '<path d="M' + (u + 12) + ' ' + (dy + 70) + 'h72a10 10 0 0 1 10 10v128a10 10 0 0 1-10 10h-72a10 10 0 0 1-10-10v-128a10 10 0 0 1 10-10z" fill="#FBEFEA" stroke="#B24A31" stroke-width="2.2" stroke-dasharray="8 7"/>'; };
    var pg = X(2) + 25, ln = function (v, l) { return '<path d="M' + (pg + 18) + ' ' + (dy + v) + 'h' + l + '" stroke="#7D90B4" stroke-width="4" stroke-linecap="round"/>'; };
    return T.top('h1', '', 'The answer of the bot') + T.top('h2', '', 'All made up', T.CLAY) + T.top('h3', '', 'The real page')
      + DOOR.map(function (q, i) { return T.t(X(i), y, q, 22, { w: DW, al: 'center', b: 1 }) + T.svg(T.box(X(i), dy, DW, DH, 8, '#F3F6FB', 1.3)); }).join('')
      + ['Nobody', 'No tab'].map(function (q, i) { return T.g('e' + i, T.svg(dash(X(i) + 24)) + T.row(X(i) + 25, dy + 70, 148, q, 23, { w: 94, al: 'center', c: T.CLAY, b: 1 })); }).join('')
      + T.g('page', T.svg(T.box(pg, dy + 44, PW, 204, 9, '#FFFFFF', 1.4)) + T.g('pgr', T.svg(T.box(pg, dy + 44, PW, 204, 9, '#CFE8DF', 1.4))) + T.svg(ln(72, 66) + ln(92, 50) + ln(112, 60)) + T.t(pg, dy + 144, 'Refund', 22, { w: PW, al: 'center' }) + T.t(pg, dy + 178, '5 days', 25, { w: PW, al: 'center', b: 2 }), pg + 46, dy + 146)
      + DOOR.map(function (q, i) { return T.g('d' + i, T.svg(T.box(X(i), dy, DW, DH, 8, '#C6D9F6', 1.4) + T.box(X(i) + 18, dy + 22, DW - 36, 92, 7, '#E9F0FB', 1.2) + T.box(X(i) + 18, dy + 132, DW - 36, 132, 7, '#C6D9F6', 1.2) + '<circle cx="' + (X(i) + DW - 13) + '" cy="' + (dy + 150) + '" r="6.500" fill="' + T.INK + '"/>'), X(i), dy + DH / 2); }).join('')
      + T.svg(T.box(x, ay, w, 128, 13, '#DCE5F2', 1.3)) + T.row(x + 20, ay + 8, 40, 'The AI model reads', 23, { b: 1 }) + T.bar('n0', x + 16, ay + 56, w - 32, 56, 'Only the question', { fill: '#FFFFFF', z: 23 }) + T.bar('n1', x + 16, ay + 56, w - 32, 56, 'Refund: 5 days', { fill: '#CFE8DF', z: 23, b: 1 });
  };
  sc = k.scr({ id: 'a1', pair: 'cu3-train', clean: 1, tag: 'Customer', app: 'Support bot', sad: [4, '@made'], three: [2, '@look'], off: [6, '@rag'], panel: panel,
    chat: [{ me: ['Charged twice.', 'When do I get', 'my money back?'], on: [1, '@charged'] }, { from: 'Support bot', it: ['Our team works', 'on it. Look in', 'the support tab.'], think: [2, '@model'], on: [2, '@our'] }] });
  sc.play('h1', {}, [[4, '@made', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@made', { o: 1 }, 300, -200], [5, '@refund', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@refund', { o: 1 }, 300, -200]]);
  [[3, '@no', 0], [3, '@no#2', 100], [5, '@documents', 500]].forEach(function (q, i) { sc.play('d' + i, {}, [[q[0], q[1], { ry: 80 }, 750, q[2]]]); });
  sc.play('e0', { o: 0 }, [[3, '@no', { o: 1 }, 260, -240]]); sc.play('e1', { o: 0 }, [[3, '@no#2', { o: 1 }, 260, -140]]);
  sc.play('page', { o: 0 }, [[5, '@documents', { o: 1 }, 160, 440], [6, '@finds', { y: -10 }, 220], [6, '@finds', { y: 0 }, 300, -230], [6, '@gives', { y: 196, s: .5 }, 600], [6, '@gives', { o: 0 }, 140, -600]]); sc.fade('pgr', 0, [[6, '@finds', 1]]);
  sc.play('n0', {}, [[6, '@gives', { o: 0 }, 160, -500]]); sc.play('n1', { o: 0 }, [[6, '@gives', { o: 1 }, 260, -640]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['RAG'], ['Code finds the right page,', 'and the model reads it first'], { on: 6, wait: '@rag+300' }, '@code', 104) + t.promise(92, 400, [['How code finds a page', '@finds'], ['How the model uses it', '@uses'], ['Why a search fails', '@fails']], 7) };
  };
})();
