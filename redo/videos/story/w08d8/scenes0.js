/* Step 1, the opening in three parts: a customer in a cafe, the phone with the chat, and behind the scene a table with two bots. The help bot reads only the rule, the smarter bot reads only her payment: two half answers.
   At the title the smarter bot goes on to the rule too, and its answer is full. A round lens shows what a bot reads now. */
(function () {
  var k = KIT, S = k.S, t = k.studio, CW = 198, GAP = 16, CH = 122, R1 = 58, R2 = 194, R3 = 330, R4 = 410, G = '#CFE8DF', C = '#F6D5CB', GT = '#1F5F40', sc;
  var panel = function (B, T) {
    var x = B.x + 20, y = B.y + 126, X = [x, x + CW + GAP], CL = '#A03E28';
    var cell = function (id, i, v, q) { return T.svg(T.box(X[i], y + v, CW, CH, 13, '#F3F6FB', 1.3)) + T.g(id + 'g', T.svg(T.box(X[i], y + v, CW, CH, 13, G, 1.3))) + T.g(id + 'c', T.svg(T.box(X[i], y + v, CW, CH, 13, C, 1.3))) + T.t(X[i] + 16, y + v + 12, q, 24, { b: 2 }) + T.g(id + 'y', T.svg(T.tick(X[i] + 28, y + v + 65, 11)) + T.row(X[i] + 48, y + v + 50, 30, 'Read', 22, { b: 1, c: GT })) + T.g(id + 'n', T.svg(T.cross(X[i] + 28, y + v + 65, 11)) + T.row(X[i] + 48, y + v + 50, 30, 'Not read', 22, { b: 1, c: CL })); };
    var lens = function (id, i) { var u = X[i] + CW - 27, v = y + 25; return T.g(id, T.svg('<circle cx="' + u + '" cy="' + v + '" r="17" fill="' + T.BLUE + '"/><circle cx="' + (u - 2) + '" cy="' + (v - 2) + '" r="6.5" fill="none" stroke="#fff" stroke-width="2.8"/><path d="M' + (u + 3) + ' ' + (v + 3) + 'l5.500 5.500" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>'), u, v); };
    var both = function (id, i, v, h, q, o) { return T.g(id, T.svg(T.box(X[i], y + v, CW, h, 13, o.fill, 1.3)) + T.row(X[i] + 12, y + v, h, q, 23, { b: 1, c: o.c, w: CW - 24, al: 'center' })); };
    return T.top('h1', '', 'Two bots, one question') + T.top('h2', '', 'Two half answers') + T.top('h3', '', 'The model decides')
      + ['Help bot', 'Smarter bot'].map(function (q, i) { return T.bar('n' + i, X[i], y, CW, 50, '', { fill: '#C6D9F6' }) + T.row(X[i] + 16, y, 50, q, 23, { b: 2 }); }).join('')
      + cell('a', 0, R1, 'The rule') + cell('b', 0, R2, 'Her payment') + cell('c', 1, R1, 'The rule') + cell('d', 1, R2, 'Her payment') + T.g('say', T.row(X[1] + 16, y + R1 + 82, 30, '“No such rule”', 21.5, { c: CL }))
      + T.svg(T.box(X[0], y + R3, CW, 66, 13, '#F3F6FB', 1.3) + T.box(X[1], y + R3, CW, 66, 13, '#F3F6FB', 1.3) + T.box(X[0], y + R4, CW, 72, 13, '#F3F6FB', 1.3) + T.box(X[1], y + R4, CW, 72, 13, '#F3F6FB', 1.3))
      + both('k0', 0, R3, 66, '1 call', { fill: '#DCE5F2' }) + both('k1', 1, R3, 66, '3 calls', { fill: '#DCE5F2' }) + both('k2', 1, R3, 66, 'More calls', { fill: '#DCE5F2' })
      + both('e0', 0, R4, 72, 'Half an answer', { fill: C, c: CL }) + both('e1', 1, R4, 72, 'Half an answer', { fill: C, c: CL }) + both('e2', 1, R4, 72, 'Full answer', { fill: G, c: GT }) + lens('z0', 0) + lens('z1', 1);
  };
  sc = k.scr({ id: 'd1', pair: 'cu1-cafe', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [2, '@never'], three: [3, 0], off: [6, '@agentic'], panel: panel,
    chat: [{ me: ['My payment failed.', 'Will you try', 'it again?'], on: [1, '@payment'] }, { from: 'Help bot', it: ['We do not retry', 'a payment.'], think: [2, '@bot'], on: [2, '@rule'] }, { bad: 'Only half of it', on: [2, '@never'] }] });
  var on = function (id, b, w, lead, off) { sc.play(id, { o: 0 }, [[b, w, { o: 1 }, 300, lead || 0]].concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); }, no = function (id) { sc.play(id, { o: 0 }, []); };
  sc.play('h1', {}, [[5, '@half', { o: 0 }, 180, 100]]); on('h2', 5, '@half', -100, [6, '@agentic', 150]); on('h3', 6, '@agentic', -250);
  // the help bot: it read the rule, and it did not read her payment
  ['ac', 'an', 'bg', 'by'].forEach(no);
  // the smarter bot: first her payment, then it stops; beside the title it reads the rule too
  ['dg', 'dy'].forEach(function (q) { on(q, 3, '@payment', -200); }); ['dc', 'dn'].forEach(no);
  ['cc', 'cn'].forEach(function (q) { on(q, 4, '@reads', 0, [6, '@when', -500]); }); on('say', 4, '@such', 150, [6, '@when', -500]); ['cg', 'cy'].forEach(function (q) { on(q, 6, '@when', -560); });
  sc.play('z0', { y: R1 + 40 }, []);
  sc.play('z1', {}, [[3, '@looks', { y: R2 + 40 }, 620, 150], [4, '@stops', { y: 0 }, 560, 150], [6, '@when', { y: R1 + 40 }, 560, 150]]);
  on('k0', 5, '@one', 100); on('k1', 5, '@three', 100, [6, '@often', 100]); on('k2', 6, '@often', -100);
  on('e0', 5, '@half', 100); on('e1', 5, '@half', -250, [6, '@search', 100]); on('e2', 6, '@search', -100);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Agentic', 'RAG'], ['The model decides when,', 'where and how often to search'], { on: 6, wait: '@agentic+750' }, '@decides', 104) + t.promise(92, 480, [['How it works', '@works'], ['Where it goes wrong', '@wrong'], ['Which bot for which question', '@bot']], 7) };
  };
})();
