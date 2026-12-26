/* Step 1, the opening in three parts: a customer at a bus stop, the phone with the chat, and behind the scene three days. The app says "the next business day", so the payment goes from the holiday to Friday and is too late.
   Your rule is the day before. It stands on the help page that the model never read. When the code finds this page, the payment goes to the right day. */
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
  var DAYS = [['Wed', '3'], ['Thu', '4'], ['Fri', '5']], H = 114, ST = 122;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, cx = x + w - 196, dash = function (v) { return '<path d="M' + (cx + 13) + ' ' + v + 'h154a13 13 0 0 1 13 13v38a13 13 0 0 1-13 13h-154a13 13 0 0 1-13-13v-38a13 13 0 0 1 13-13z" fill="#fff" stroke="' + T.BLUE + '" stroke-width="2.4" stroke-dasharray="8 7"/>'; }, p = y + 3 * ST;
    return T.top('h1', '', 'The payment day') + T.top('h2', '', 'One day too late', T.CLAY) + T.top('h3', '', 'On the right day')
      + DAYS.map(function (q, i) { var v = y + i * ST; return T.svg(T.box(x, v, w, H, 13, i === 1 ? '#DCE5F2' : '#F3F6FB', 1.2)) + T.t(x + 20, v + 14, q[0], 22, { c: T.MUT }) + T.t(x + 20, v + 42, q[1], 46, { b: 1 }) + (i === 1 ? T.row(x + 78, v + 50, 46, 'Holiday', 24, { b: 1 }) : ''); }).join('')
      + T.g('rule', T.svg(dash(y + 25)) + T.row(cx, y + 25, 64, 'Your rule', 24, { w: 180, al: 'center', c: T.BLUE, b: 1 }))
      + T.g('pay', T.bar('pb', cx, y + ST + 25, 180, 64, '', { fill: '#FFFFFF' }) + T.bar('pc', cx, y + ST + 25, 180, 64, '', { fill: '#F6D5CB' }) + T.bar('pg', cx, y + ST + 25, 180, 64, '', { fill: '#CFE8DF' }) + T.row(cx, y + ST + 25, 64, 'Payment', 25, { w: 180, al: 'center', b: 1 }))
      + T.bar('f0', x, p, w, H, '') + T.bar('f1', x, p, w, H, '', { fill: '#F6D5CB' }) + T.bar('f2', x, p, w, H, '', { fill: '#CFE8DF' }) + T.t(x + 20, p + 15, 'Your help page', 22, { c: T.MUT }) + T.g('txt', T.t(x + 20, p + 54, 'Holiday: the day before', 27, { b: 1 }))
      + T.g('nr', T.t(x + w - 200, p + 16, 'Never read', 21, { b: 2, c: T.CLAY, w: 180, al: 'right' })) + T.g('qu', T.t(x + w - 200, p + 16, 'With the question', 21, { b: 2, c: '#2F7D55', w: 180, al: 'right' }));
  };
  sc = k.scr({ id: 'a1', pair: 'cu4-bus', clean: 1, tag: 'Customer', app: 'Support app', sad: [3, '@but'], three: [3, '@company'], off: [6, '@rag'], panel: panel,
    chat: [{ me: ['What if my', 'payment day', 'is a holiday?'], on: [1, '@what'] }, { from: 'Support app', it: ['Then we pay', 'on the next', 'business day.'], think: [2, '@model'], on: [2, '@then'] }, { bad: 'Wrong', on: [3, '@but'] }] });
  sc.play('h1', {}, [[4, '@late', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@late', { o: 1 }, 300, -200], [6, '@with', { o: 0 }, 200, -900]]); sc.play('h3', { o: 0 }, [[6, '@with', { o: 1 }, 300, -1100]]);
  sc.play('rule', { in: 1 }, [[3, '@before', {}, 300, 100], [6, '@with', { o: 0 }, 200, -900]]);
  sc.play('pay', {}, [[4, '@payment', { y: ST }, 700, 100], [6, '@with', { y: -ST }, 900, -500]]); sc.fade('pc', 0, [[4, '@late', 1, 320], [6, '@with', 0, 320, -900]]); sc.fade('pg', 0, [[6, '@with', 1, 320, -900]]);
  sc.play('txt', { in: 1 }, [[5, '@right', {}, 300]]); sc.fade('f1', 0, [[5, '@never', 1], [6, '@finds', 0]]); sc.fade('f2', 0, [[6, '@finds', 1]]);
  sc.play('nr', { in: 1 }, [[5, '@never', {}, 300], [6, '@finds', { o: 0 }, 200, 100]]); sc.play('qu', { in: 1 }, [[6, '@with', {}, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['RAG'], ['Your code finds the right page', 'and sends it with the question'], { on: 6, wait: '@rag+300' }, '@finds', 104) + t.promise(92, 400, [['When you need it', '@need'], ['How it finds a page', '@finds'], ['When to skip it', '@skip']], 7) };
  };
})();
