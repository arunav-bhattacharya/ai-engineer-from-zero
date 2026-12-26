/* Step 1, the opening in three parts: a customer in a cafe, the phone with the chat, and behind the scene a page that is torn in two halves. The help bot read only the rule, the smarter bot read only her payment: two half answers.
   At the title the smarter bot reads the rule too, the halves close, and the answer is full. A round lens shows what a bot reads now. */
(function () {
  var k = KIT, S = k.S, t = k.studio, G = '#CFE8DF', C = '#F6D5CB', GT = '#1F5F40', V1 = 84, V2 = 274, V3 = 394, V4 = 460, sc;
  // the panel has the shape of its topic: a page that is torn in two halves. Each bot has one half of the answer. At the title the smarter bot reads both, and the halves close
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 90, w = B.w, h = 542, m = x + w / 2, HW = w / 2 - 8, X = [x + 18, m + 26], CW = HW - 40, CL = T.CLAY, r = d.rnd(23), Z = [], i;
    for (i = 0; i <= 24; i++) Z.push([(i % 2 ? 5 : -5) + (r() - .5) * 5, y + i * h / 24]);
    var zig = function (c, up) { return (up ? Z.slice().reverse() : Z).map(function (q) { return 'L' + (c + q[0]).toFixed(1) + ' ' + q[1].toFixed(1); }).join(''); };
    var half = [d.shape('M' + x + ' ' + (y + h) + 'V' + y + zig(m - 8) + 'Z', '#fff', 1.6), d.shape('M' + (x + w - 22) + ' ' + y + 'L' + (x + w) + ' ' + (y + 22) + 'V' + (y + h) + zig(m + 8, 1) + 'Z', '#fff', 1.6) + d.shape('M' + (x + w - 22) + ' ' + y + 'v22h22Z', d.c.blue, 1.4)];
    var rule = function (v) { return d.line('M' + x + ' ' + (y + v) + 'H' + (m - 18) + 'M' + (m + 18) + ' ' + (y + v) + 'H' + (x + w), '#C3CFE3', 1.3); };
    var read = function (id, i, q, seed) { return T.t(X[i], y + V1, q, 25, { b: 2 }) + T.g(id, T.svg(d.text(X[i], y + V1 + 52, CW - 8, 5, 16, seed, '#8FB0E6') + T.tick(X[i] + 11, y + V1 + 151, 11)) + T.row(X[i] + 32, y + V1 + 136, 30, 'Read', 22, { b: 1, c: GT })); };
    var miss = function (id, i, q, say) { return T.g(id, T.svg(T.box(X[i], y + V2, CW, 104, 6, C, 1.3)) + T.t(X[i] + 12, y + V2 + 9, q, 21, { b: 1 }) + T.svg(T.cross(X[i] + 22, y + V2 + 53, 10)) + T.row(X[i] + 40, y + V2 + 38, 30, 'Not read', 21, { b: 1, c: CL }) + (say || '')); };
    var word = function (id, i, v, q, z, c) { return T.g(id, T.row(X[i], y + v, 50, q, z, { b: 1, c: c })); }, half2 = function (id, i) { return T.g(id, T.svg(T.box(X[i], y + V4, CW, 60, 6, C, 1.3)) + T.row(X[i], y + V4, 60, 'Half an answer', 22, { b: 1, c: CL, w: CW, al: 'center' })); };
    var u = x + w - 43, lens = function (id) { return T.g(id, T.svg('<circle cx="' + u + '" cy="' + (y + 32) + '" r="14" fill="' + T.BLUE + '"/><circle cx="' + (u - 2) + '" cy="' + (y + 30) + '" r="5.4" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M' + (u + 3) + ' ' + (y + 35) + 'l4 4" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>'), u, y + 32); };
    return T.top('h1', '', 'Two bots, one question') + T.top('h2', '', 'Two half answers', CL) + T.top('h3', '', 'The model decides')
      + T.g('L', T.svg(half[0]) + word('n0', 0, 8, 'Help bot', 24) + read('ay', 0, 'The rule', 5) + miss('bn', 0, 'Her payment') + word('k0', 0, V3 - 4, '1 call', 25) + half2('e0', 0))
      + T.g('R', T.svg(half[1]) + word('n1', 1, 8, 'Smarter bot', 23) + read('dy', 1, 'Her payment', 9) + miss('cn', 1, 'The rule', T.g('say', T.t(X[1] + 12, y + V2 + 72, '“No such rule”', 20.5, { c: CL }))) + word('k1', 1, V3 - 4, '3 calls', 25) + half2('e1', 1))
      + T.svg(rule(66)) + T.g('nb', T.row(X[0] + 8, y + 8, 50, 'Smarter bot', 24, { b: 1 })) + T.g('k2', T.svg(T.box(X[0] + 8, y + V2, w - 52, 62, 6, '#C6D9F6', 1.3)) + T.row(X[0] + 8, y + V2, 62, 'More calls', 24, { b: 1, w: w - 52, al: 'center' }))
      + T.g('e2', T.svg(T.box(X[0] + 8, y + V2 + 78, w - 52, 168, 6, G, 1.4) + T.tick(m - 104, y + V2 + 162, 23)) + T.row(m - 66, y + V2 + 132, 60, 'Full answer', 36, { b: 2, c: GT })) + lens('z0') + lens('z1');
  };
  sc = k.scr({ id: 'd1', pair: 'cu1-cafe', clean: 1, open: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [2, '@never'], three: [3, 0], off: [6, '@agentic'], cue: { want: ['A full answer', [1, '@try']], got: ['Half of the answer', [5, '@half']] }, panel: panel,
    chat: [{ me: ['My payment failed.', 'Will you try', 'it again?'], on: [1, '@payment'] }, { from: 'Help bot', it: ['We do not retry', 'a payment.'], think: [2, '@bot'], on: [2, '@rule'] }, { bad: 'Only half of it', on: [2, '@never'] }] });
  var on = function (id, b, w, lead, off) { sc.play(id, { o: 0 }, [[b, w, { o: 1 }, 300, lead || 0]].concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); };
  sc.play('h1', {}, [[5, '@half', { o: 0 }, 180, 100]]); on('h2', 5, '@half', -100, [6, '@agentic', 150]); on('h3', 6, '@agentic', -250);
  // the help bot read the rule, and it did not read her payment. The smarter bot: first her payment, then it stops
  on('dy', 3, '@payment', -200); on('cn', 4, '@reads', 0, [6, '@when', -400]); on('say', 4, '@such', 150); sc.play('bn', {}, [[6, '@when', { o: 0 }, 180, -400]]);
  on('k0', 5, '@one', 100, [6, '@when', -400]); on('k1', 5, '@three', 100, [6, '@when', -400]); on('e0', 5, '@half', 100, [6, '@when', -400]); on('e1', 5, '@half', -250, [6, '@when', -400]);
  // beside the title it reads the rule too: the halves close, and the answer is full
  ['n0', 'n1'].forEach(function (q) { sc.play(q, {}, [[6, '@when', { o: 0 }, 180, 100]]); }); on('nb', 6, '@when', -100); sc.play('L', {}, [[6, '@when', { x: 8 }, 500, -600]]); sc.play('R', {}, [[6, '@when', { x: -8 }, 500, -600]]); on('k2', 6, '@often', -100); on('e2', 6, '@search', -100);
  sc.play('z0', { x: -234, y: 203 }, [[6, '@when', { o: 0 }, 180, 100]]);
  sc.play('z1', {}, [[3, '@looks', { y: 203 }, 620, 150], [4, '@stops', { y: 0 }, 560, 150], [6, '@when', { x: -226, y: 203 }, 560, 150]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Agentic', 'RAG'], ['The model decides when,', 'where and how often to search'], { on: 6, wait: '@agentic+750' }, '@decides', 104) + t.promise(92, 480, [['How it works', '@works'], ['Where it goes wrong', '@wrong'], ['Which bot for which question', '@bot']], 7) };
  };
})();
