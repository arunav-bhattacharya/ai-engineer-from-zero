/* Step 1, the opening in three parts: a customer at a bus stop, the phone with the chat, and behind the scene three days. The app says "the next business day", so the customer plans the money for Friday.
   Your rule is the day before: the payment goes to Wednesday, the account is empty, and the payment fails. The rule stands on the help page that the model never read. When the code finds this page, the money stands on Wednesday too. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink, sc;
  k.SIGN.bill = '<path d="M-7,-9 H7 V9 L3.500,6.500 L0,9 L-3.500,6.500 L-7,9 Z" fill="#DCE5F4" stroke="#2C4273" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3.500,-4 H3.500 M-3.500,0 H3.500" stroke="#2C4273" stroke-width="1.6" stroke-linecap="round"/>';      // the sign of a bill, for step 2

  // A 3D diagram in a later step: solid blocks and glass boxes that come in at their words. items: { k, t, w, h, c, p: its place, b: the sentence, at: ms, way: 'drop' | 'side' | [x, y] = where it comes from,
  // hop: [[sentence, ms], ...], off: [sentence, ms, x, y] = where it goes }. A glass box has glass: 1. all(n, more) gives the entries of `go`
  k.blocks = function (id, items, on, cam) {
    var v = k.studio, gone = { x: 0, y: 0, o: 0 }, E = function (p, q) { return Object.assign({}, p, q); };
    items.forEach(function (i) { i.p = E({ rx: -13, ry: -8 }, i.p); });
    var s = v.scene(items.map(function (i) { return i.glass ? v.glass(id + i.k, i.w, i.h, '', { d: i.d || 66, r: 22, e: 7, step: 4 }) : v.solid(id + i.k, i.t, i.w, i.h, i.c, { fs: i.fs || 22, d: i.d || 36, r: i.r }); }).join(''), on || { on: 0 }, id + 'c', cam || [2600, '50% 40%']);
    function rest(n) { items.forEach(function (i) { v.move(id + i.k, false, [[0, n < i.b || i.off && n >= i.off[0] ? gone : i.p]]); }); }
    function play(n, mv) {
      rest(n); if (!mv) return;
      items.forEach(function (i) {
        var p = i.p, a = Math.max(0, i.at || 0), q;
        if (i.b === n && n) { q = i.way === 'drop' || !i.way ? v.drop(p, a, 620, i.up || 90) : i.way === 'side' ? v.slide(p, a, 620, i.dx || 200) : [[0, E(p, { x: i.way[0], y: i.way[1], o: 0 })], [a, E(p, { x: i.way[0], y: i.way[1], z: 40, o: 0 }), v.IO], [a + 200, E(p, { x: i.way[0] + (p.x - i.way[0]) * .25, y: i.way[1] + (p.y - i.way[1]) * .25, z: 60 }), v.IO], [a + 800, p]]; v.move(id + i.k, true, q); }
        if (i.off && i.off[0] === n) { q = E(p, { x: i.off[2], y: i.off[3], s: .0005 });  /* by its size: an opacity makes the block flat from the start */ v.move(id + i.k, true, [[0, p], [i.off[1], p, v.IO], [i.off[1] + 620, q]]); }
        (i.hop || []).forEach(function (h) { if (h[0] === n) v.move(id + i.k, true, [[0, p], [h[1], p, v.IO], [h[1] + 240, E(p, { y: p.y - 9, z: (p.z || 0) + 44 }), v.IO], [h[1] + 620, p]]); });
      });
    }
    return { s: s, all: function (n, more) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { play(i, mv); if (more && more[i]) more[i](mv); }; })(i); return go; } };
  };
  var DAYS = [['Wed', '3'], ['Thu', '4'], ['Fri', '5']], H = 114, ST = 122, SW = 150, SH = 66;
  var panel = function (B, T) {
    // two places in each day: the money of the customer at the left (m), the payment at the right (c)
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, c = x + w - 16 - SW, m = c - 14 - SW, u = (H - SH) / 2, p = y + 3 * ST, coin = function (v) { return T.svg('<circle cx="' + (m + 32) + '" cy="' + (v + SH / 2) + '" r="15" fill="' + T.BLUE + '"/>') + T.row(m + 17, v, SH, '$', 21, { w: 30, al: 'center', c: '#fff', b: 2 }); };
    var three = function (id, X, v, a) { return T.bar(id + 'b', X, v, SW, SH, '', { fill: a }) + T.bar(id + 'c', X, v, SW, SH, '', { fill: '#F6D5CB' }) + T.bar(id + 'g', X, v, SW, SH, '', { fill: '#CFE8DF' }); };
    return T.top('h1', '', 'The payment day') + T.top('h2', '', 'Your rule: the day before') + T.top('h3', '', 'The payment fails', T.CLAY) + T.top('h4', '', 'The payment works')
      + DAYS.map(function (q, i) { var v = y + i * ST; return T.svg(T.box(x, v, w, H, 13, i === 1 ? '#DCE5F2' : '#F3F6FB', 1.2)) + T.t(x + 20, v + 14, q[0], 22, { c: T.MUT }) + T.t(x + 20, v + 42, q[1], 46, { b: 1 }) + (i === 1 ? T.row(m, v, H, 'Holiday', 25, { b: 1, w: SW, al: 'center' }) : ''); }).join('')
      + T.bar('f0', x, p, w, H, '') + T.bar('f1', x, p, w, H, '', { fill: '#F6D5CB' }) + T.bar('f2', x, p, w, H, '', { fill: '#CFE8DF' }) + T.t(x + 20, p + 15, 'Your help page', 22, { c: T.MUT }) + T.g('txt', T.t(x + 20, p + 54, 'Holiday: the day before', 27, { b: 1 }))
      + T.g('nr', T.t(x + w - 200, p + 16, 'Never read', 21, { b: 2, c: T.CLAY, w: 180, al: 'right' })) + T.g('qu', T.t(x + w - 200, p + 16, 'With the question', 21, { b: 2, c: '#2F7D55', w: 180, al: 'right' }))
      + T.g('emp', T.svg(T.dash(m, y + u, SW, SH, 11, T.CLAY)) + T.row(m, y + u, SH, 'Empty', 25, { w: SW, al: 'center', c: T.CLAY, b: 1 }), m + SW / 2, y + H / 2)
      + T.g('mon', three('m', m, y + 2 * ST + u, '#C6D9F6') + coin(y + 2 * ST + u) + T.row(m + 58, y + 2 * ST + u, SH, 'Money', 25, { b: 1 }), m + SW / 2, y + 2 * ST + H / 2)
      + T.g('pay', three('p', c, y + ST + u, '#FFFFFF') + T.row(c, y + ST + u, SH, 'Payment', 25, { w: SW, al: 'center', b: 1 }) + T.g('bad', T.svg(T.cross(c + SW - 4, y + ST + u + 2, 14)), c + SW - 4, y + ST + u + 2), c + SW / 2, y + ST + H / 2);
  };
  sc = k.scr({ id: 'a1', pair: 'cu4-bus', clean: 1, tag: 'Customer', app: 'Support app', sad: [5, '@but'], three: [3, '@customer'], off: [7, '@rag'], panel: panel,
    chat: [{ me: ['What if my payment', 'day is a holiday?'], on: [1, '@what'] }, { from: 'Support app', it: ['Then we pay on the', 'next business day.'], think: [2, '@model'], on: [2, '@then'] }, { bad: 'Wrong', on: [4, '@another'] }, { from: 'Wednesday', it: ['Your payment', 'failed.'], on: [5, '@fails'] }] });
  // the head of the panel
  sc.play('h1', {}, [[4, '@before', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[4, '@before', { o: 1 }, 260, -180], [5, '@fails', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@fails', { o: 1 }, 260, -180], [7, '@with', { o: 0 }, 180, -900]]); sc.play('h4', { o: 0 }, [[7, '@with', { o: 1 }, 260, -1080]]);
  // the money waits on Friday, the payment goes one day back, and there it finds no money
  sc.play('mon', { y: -26, o: 0 }, [[3, '@money', { y: 0, o: 1 }, 340], [7, '@with', { y: -2 * ST }, 900, -300]]);
  sc.play('pay', {}, [[4, '@business', { y: -ST }, 800, 200], [5, '@takes', { s: 1.07 }, 240], [5, '@takes', { s: 1 }, 300, -400]]);
  sc.play('emp', { in: 1 }, [[5, '@account', {}, 300], [7, '@with', { o: 0 }, 200, -900]]);
  sc.play('bad', { s: .4, o: 0 }, [[5, '@fails', { s: 1, o: 1 }, 260], [7, '@with', { o: 0 }, 200, -900]]);
  sc.fade('pc', 0, [[5, '@fails', 1, 300], [7, '@with', 0, 320, -1000]]); sc.fade('pg', 0, [[7, '@with', 1, 320, -1000]]); sc.fade('mc', 0, []); sc.fade('mg', 0, [[7, '@with', 1, 320, -1000]]);
  // the help page: nobody read it, then the code finds it
  sc.play('txt', { in: 1 }, [[6, '@right', {}, 300]]); sc.fade('f1', 0, [[6, '@never', 1], [7, '@finds', 0]]); sc.fade('f2', 0, [[7, '@finds', 1]]);
  sc.play('nr', { in: 1 }, [[6, '@never', {}, 300], [7, '@finds', { o: 0 }, 200, 100]]); sc.play('qu', { in: 1 }, [[7, '@with', {}, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['RAG'], ['Your code finds the right page', 'and sends it with the question'], { on: 7, wait: '@rag+300' }, '@finds', 104) + t.promise(92, 400, [['When you need it', '@need'], ['How it finds a page', '@finds'], ['When to skip it', '@skip']], 8) };
  };
})();
